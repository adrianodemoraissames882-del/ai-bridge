> **Nota de cronología:** los apartados posteriores que dicen “pendiente de descarga” o “pendiente de inferencia” documentan el estado anterior al 15/12/2026. Para el estado actual prevalece el resultado validado que figura arriba.

# Speaches en Docker — Dracky STT

**Fecha:** 2026-12-14  
**Estado vigente (2026-12-17):** despliegue CPU y STT large-v3 en VM validados previamente; desde el contenedor `open-webui`, la consulta autenticada `GET http://dracky-speaches:8000/v1/models` devuelve HTTP 200. Open WebUI y Speaches se comunican mediante la red runtime `dracky-voice`. La conexión aún no está declarada como red externa persistente en Compose; la configuración de Audio de Open WebUI y el recorrido real STT→respuesta→TTS siguen pendientes.

## Objetivo

Desplegar un servicio de reconocimiento de voz autohospedado en la VM Ubuntu Dracky. Speaches proporciona la API HTTP compatible con OpenAI; faster-whisper/CTranslate2 ejecuta el modelo Whisper large-v3 en CPU INT8. Kokoro permanece como servicio TTS independiente.

## Decisiones

- Todo Dracky permanece dentro de Ubuntu VM; CachyOS y su RTX 3050 no participan.
- Servicio independiente Docker: dracky-speaches.
- Imagen CPU: ghcr.io/speaches-ai/speaches:latest-cpu (documentación oficial).
- Modelo STT: Systran/faster-whisper-large-v3.
- WHISPER__INFERENCE_DEVICE=cpu, WHISPER__COMPUTE_TYPE=int8, WHISPER__CPU_THREADS=2, WHISPER__NUM_WORKERS=1.
- STT_MODEL_TTL=300: descargar modelo de RAM después de cinco minutos sin uso.
- ENABLE_UI=false y API_KEY aleatoria.
- Primer acceso solo por 127.0.0.1 del invitado; no publicar en LAN/Internet.
- El nuevo proyecto Compose mantiene su red separada. No conectar ni recrear Open WebUI, Kokoro, Hermes u otros contenedores todavía.

## Por qué Speaches

Speaches es el servidor/API; Whisper large-v3 es el modelo. Speaches utiliza faster-whisper para STT y proporciona una API compatible con OpenAI, streaming y gestión dinámica de modelos. No se instala un segundo motor Whisper a mano para producción. La integración de clientes llega tras validar STT.

## Compose previsto

Crear ~/dracky-lab/speaches/compose.yaml con:

~~~yaml
services:
  speaches:
    image: ghcr.io/speaches-ai/speaches:latest-cpu
    container_name: dracky-speaches
    restart: unless-stopped
    init: true
    ports:
      - "127.0.0.1:8787:8000"
    environment:
      API_KEY: "\${SPEACHES_API_KEY:?Define SPEACHES_API_KEY en .env}"
      ENABLE_UI: "false"
      LOG_LEVEL: "info"
      STT_MODEL_TTL: "300"
      WHISPER__INFERENCE_DEVICE: "cpu"
      WHISPER__COMPUTE_TYPE: "int8"
      WHISPER__CPU_THREADS: "2"
      WHISPER__NUM_WORKERS: "1"
    volumes:
      - ./hf-hub-cache:/home/ubuntu/.cache/huggingface/hub
    mem_limit: 5g
    memswap_limit: 6g
    cpus: 2.0
    security_opt:
      - no-new-privileges:true
    stop_grace_period: 30s
    logging:
      driver: json-file
      options:
        max-size: "10m"
        max-file: "3"
    healthcheck:
      test:
        - CMD-SHELL
        - >-
          printf 'header = "Authorization: Bearer %s"\n' "$API_KEY" |
          curl --config - --fail --silent http://127.0.0.1:8000/health >/dev/null
      interval: 30s
      timeout: 10s
      retries: 5
      start_period: 30s
~~~

**Límite de recursos:** 5 GiB RAM, 6 GiB incluyendo memoria+swap y 2 CPU es un límite inicial de contención, no una garantía de que large-v3 vaya a caber en cualquier momento. Medir durante la primera inferencia. Si hay OOM, no aumentar el límite ni cerrar otros servicios automáticamente: parar solo Speaches y revisar.

**Puerto:** comprobar antes que 8787 está libre. La asignación 127.0.0.1:8787:8000 limita acceso al loopback de Ubuntu. No sustituir por 8787:8000 ni 0.0.0.0:8787:8000.

## Estado real de la descarga de imagen — 2026-12-14

- Comando ejecutado desde `~/dracky-lab/speaches`: `docker compose pull speaches`.
- Resultado: **Pull correcto, 11/11 capas completadas**.
- Tag descargado: `ghcr.io/speaches-ai/speaches:latest-cpu`.
- Image ID observado: `21e3df06d842`.
- Uso en disco reportado por Docker: **3.04 GB**.
- Content size reportado por Docker: **852 MB** (conservar esta métrica tal como la mostró el CLI; no equipararla al uso en disco).
- RepoDigest registrado: `ghcr.io/speaches-ai/speaches@sha256:21e3df06d842fb7802ab470dd77c25f0e8c0d22950e8d8c6ae886e851af53ef8`.
- La imagen quedó descargada y después se creó/arrancó `dracky-speaches`; detalles en la sección siguiente.
- El Compose fue validado con `docker compose config -q`; se comprobó el puerto loopback `127.0.0.1:8787`, CPU INT8, 2 hilos, 1 worker, límites de memoria y el healthcheck mediante comparación del valor efectivo esperado.

## Estado real del primer arranque — 2026-12-14

Desde `~/dracky-lab/speaches`, Adri ejecutó:

~~~bash
docker compose up -d
docker compose ps
docker compose logs --tail=80 speaches
~~~

Resultado observado:
- Red nueva `speaches_default`: creada correctamente.
- Contenedor `dracky-speaches`: creado y `Started`.
- Imagen: `ghcr.io/speaches-ai/speaches:latest-cpu`.
- Publicación observada: `127.0.0.1:8787->8000/tcp`, limitada al loopback del invitado.
- `docker compose ps` en la consulta realizada inmediatamente después del arranque mostró `Up Less than a second (health: starting)`.
- `docker compose logs --tail=80 speaches` no devolvió líneas en esa lectura temprana.
- **No está confirmado todavía como healthy**. La siguiente tarea es repetir comprobaciones después de que termine el arranque: `/health`, `docker compose ps`, `docker inspect` del health status y logs. No descargar el modelo hasta verificar health/API.

Los 12 contenedores preexistentes no se recrearon ni modificaron; Speaches es un proyecto Compose independiente.
## Diagnóstico de autenticación y healthcheck — 2026-12-14

Después del primer arranque, Uvicorn completó el startup y quedó escuchando en el puerto 8000 del contenedor. La petición no autenticada a `/health` devolvió HTTP 403 (`Not authenticated`); Docker intentaba usar esa misma ruta sin credenciales, por lo que su healthcheck permaneció en `starting`.

Adri probó la misma ruta pasando `Authorization: Bearer` con `SPEACHES_API_KEY` leída de `.env`: **HTTP 200 OK**. Se confirmó también que el contenedor incluye `/usr/bin/curl` y Python en `/home/ubuntu/speaches/.venv/bin/python3`.

Consumo observado antes de cargar el modelo: `dracky-speaches` 117.5 MiB / límite 5 GiB, CPU 3.04%, 6 PIDs. RAM disponible en la VM 5.8 GiB; swap usada 1.5 GiB. Los 12 contenedores preexistentes seguían activos.

**Corrección aplicada y validada:** el healthcheck usa `CMD-SHELL`, `printf` y `curl --config -`. La variable `API_KEY` se lee desde el entorno del contenedor y el encabezado se pasa por stdin, sin escribir el secreto literal en `compose.yaml` ni en argumentos de `curl`. Adri ejecutó `docker compose up -d --force-recreate speaches`; tras 35 segundos, `docker compose ps` mostró `healthy` y `docker inspect` devolvió `Estado=running | Salud=healthy`; los dos últimos checks registraron código `0`. No se desactivó la autenticación.

## Estado final del healthcheck — 2026-12-14

- El `healthcheck` actual de `compose.yaml` envía el encabezado Bearer sin hardcodear la clave: `CMD-SHELL` + `printf` + `curl --config -`, expandiendo `$API_KEY` desde el entorno del contenedor.
- Compose se validó con `docker compose config --format json` y `docker compose config -q`.
- Se recreó únicamente `dracky-speaches` mediante `docker compose up -d --force-recreate speaches`.
- Tras esperar 35 segundos, `docker compose ps` mostró `Up 35 seconds (healthy)`.
- `docker inspect` informó `Estado=running | Salud=healthy`; los dos últimos health checks finalizaron con código `0`.
- `/health` autenticado responde HTTP 200; sin autenticación responde HTTP 403. La API permanece protegida.
- El puerto sigue publicado solo en `127.0.0.1:8787->8000/tcp`.
- Los 12 contenedores preexistentes siguieron ejecutándose; no se modificaron.
- Siguiente paso pendiente tras esta comprobación: descargar `Systran/faster-whisper-large-v3` mediante `POST /v1/models/{id}`. El registro y la línea base de recursos ya se comprobaron el 2026-12-14; ver la sección ‘Verificación del registro y pre-descarga’.
## Preparación paso a paso (VM Ubuntu)

### 1. Comprobaciones antes de escribir

~~~bash
echo "===== PUERTO 8787 ====="
ss -ltnp | grep -E ':(8787)\\b' || echo "8787 libre"

echo "===== HERRAMIENTAS ====="
command -v docker
docker compose version
command -v curl
python3 --version

echo "===== ESPACIO Y RAM ====="
df -h ~/dracky-lab
free -h
~~~

Si 8787 está ocupado, detenerse y escoger otro puerto loopback libre; no matar el proceso que lo usa.

### 2. Crear directorio y .env privado

~~~bash
mkdir -p ~/dracky-lab/speaches/hf-hub-cache
cd ~/dracky-lab/speaches
umask 077
python3 -c 'import secrets; print("SPEACHES_API_KEY=" + secrets.token_urlsafe(48))' > .env
chmod 600 .env
~~~

No imprimir .env, no pegar su contenido en chat y no subirlo a Git. La clave se usará desde el archivo local de entorno.

### 3. Crear el Compose

Pegar exactamente el bloque YAML de la sección “Compose previsto” en:

~/dracky-lab/speaches/compose.yaml

Después validar sin arrancar servicios:

~~~bash
cd ~/dracky-lab/speaches
docker compose config -q && echo "COMPOSE VALIDADO"
~~~

No usar docker compose config sin -q al compartir la salida, porque puede mostrar la API key ya interpolada.

### 4. Pull y arranque del nuevo servicio

**Ya completado:** el pull de la imagen CPU se realizó correctamente el 2026-12-14. El digest observado es:

```text
ghcr.io/speaches-ai/speaches@sha256:21e3df06d842fb7802ab470dd77c25f0e8c0d22950e8d8c6ae886e851af53ef8
```

El Image ID corto fue `21e3df06d842`; Docker mostró 3.04 GB de uso en disco y 852 MB de content size. No repetir el pull es necesario salvo que se quiera actualizar el tag. El primer `docker compose up -d` ya se ejecutó correctamente. El contenedor aparece `Up` pero con health `starting` en la lectura inmediata; logs todavía vacíos. Próximo paso: comprobar salud real y endpoint API antes de descargar el modelo.


~~~bash
cd ~/dracky-lab/speaches
docker compose pull
docker image inspect ghcr.io/speaches-ai/speaches:latest-cpu --format '{{index .RepoDigests 0}}'
docker compose up -d
docker compose ps
docker compose logs --tail=80 speaches
~~~

Registrar el digest devuelto para reproducibilidad. Solo debe aparecer el servicio dracky-speaches en este proyecto. No ejecutar comandos Compose desde otra carpeta ni usar -f con los proyectos existentes.

### 5. Verificar salud y API

~~~bash
cd ~/dracky-lab/speaches
set -a
. ./.env
set +a
printf 'header = "Authorization: Bearer %s"\n' "$SPEACHES_API_KEY" | \
  curl --config - --fail --silent --show-error http://127.0.0.1:8787/health
unset SPEACHES_API_KEY
~~~

Para consultar registry/modelos, usar la clave desde el .env sin mostrarla:

~~~bash
cd ~/dracky-lab/speaches
set -a
. ./.env
set +a
curl --fail --silent \\
  -H "Authorization: Bearer $SPEACHES_API_KEY" \\
  http://127.0.0.1:8787/v1/registry?task=automatic-speech-recognition
~~~

En la imagen probada, `/health` devuelve 403 sin credenciales y 200 con Bearer API key. El healthcheck autenticado documentado ya se aplicó y Docker muestra `healthy`. Mantener `API_KEY`; no poner el secreto literal en `compose.yaml`.

### 6. Descargar el modelo desde Speaches

Speaches recomienda que su propio gestor descargue/controle los modelos. El directorio ~/dracky-lab/whisper/models/large-v3 fue descargado previamente mediante faster-whisper.utils.download_model; no se ha demostrado que sea una caché HF Hub reutilizable directamente por Speaches. No fabricar symlinks ni copiar metadata a mano.

~~~bash
cd ~/dracky-lab/speaches
set -a
. ./.env
set +a
curl --fail --show-error --silent \\
  -X POST \\
  -H "Authorization: Bearer $SPEACHES_API_KEY" \\
  http://127.0.0.1:8787/v1/models/Systran/faster-whisper-large-v3
~~~

La primera descarga puede ocupar unos 3 GB adicionales en hf-hub-cache. Hay espacio libre en la VM para mantener ambas copias. No borrar la anterior hasta terminar la prueba y confirmar la copia gestionada por Speaches.

Comprobar el listado:

~~~bash
curl --fail --silent \\
  -H "Authorization: Bearer $SPEACHES_API_KEY" \\
  http://127.0.0.1:8787/v1/models
~~~

### 7. Transcripción

Usar un audio de prueba corto en español, por ejemplo un WAV/MP3 de 5–15 segundos, y sustituir /ruta/al/audio-espanol.wav por su ruta real:

~~~bash
curl --fail --show-error \\
  -H "Authorization: Bearer $SPEACHES_API_KEY" \\
  -F "file=@/ruta/al/audio-espanol.wav" \\
  -F "model=Systran/faster-whisper-large-v3" \\
  -F "language=es" \\
  http://127.0.0.1:8787/v1/audio/transcriptions
~~~

Registrar resultado textual, tiempo de respuesta y consumo máximo. Durante la prueba, en otra terminal:

~~~bash
watch -n 2 'free -h; echo; docker stats --no-stream dracky-speaches'
~~~

Después de 5 minutos sin llamadas, verificar en logs/estadísticas que el modelo se descarga de RAM (el contenedor seguirá activo). Repetir la petición para comprobar que vuelve a cargar.

### 8. Parada de emergencia del servicio nuevo

Solo desde su directorio:

~~~bash
cd ~/dracky-lab/speaches
docker compose stop speaches
~~~

Esto detiene solo Speaches, no usa down, no toca volúmenes y no modifica los otros contenedores.

## Integración posterior (NO ejecutar todavía)

- Integrar Open WebUI mediante su configuración de Audio (motor OpenAI, base URL http://speaches:8000/v1, modelo Systran/faster-whisper-large-v3 y API key no vacía) una vez que open-webui y Speaches compartan una red Docker privada.
- El contenedor Open WebUI actual usa la red legacy bridge; Speaches tendrá su propia red Compose. No asumir DNS entre redes ni configurar http://speaches hasta preparar esa conectividad.
- No cambiar/recrear Open WebUI ahora. Documentar primero cómo se inició y guardar una copia segura de su configuración antes de integrar.
- Después evaluar API central Dracky y Hermes. Web y móvil no deben llamar directamente al puerto interno de Speaches.

## Verificación del registro y pre-descarga — 2026-12-14

Adri consultó el registro de Speaches desde la VM con autenticación Bearer. La respuesta de `GET /v1/registry?task=automatic-speech-recognition` incluye exactamente `Systran/faster-whisper-large-v3`; el objeto del modelo declara `es` entre los idiomas admitidos. El ID coincide con el elegido para Dracky.

Línea base inmediatamente antes de descargar el modelo:
- `free -h`: RAM total 9,0 GiB; usada 3,3 GiB; libre 285 MiB; buff/cache 5,7 GiB; **disponible 5,7 GiB**. Swap total 4,0 GiB; usada 1,5 GiB; libre 2,5 GiB.
- `df -h ~/dracky-lab`: volumen raíz 84 GB; usados 45 GB; **36 GB disponibles** (56%).
- `docker stats --no-stream dracky-speaches`: 132,6 MiB / límite 5 GiB, CPU 0,15%, 6 PIDs.

La consulta fue de solo lectura y no descargó el modelo. Documentación oficial: `POST /v1/models/{model_id}` inicia la descarga; el modelo descargado debe aparecer en `GET /v1/models`. Siguiente operación prevista: POST autenticado a `/v1/models/Systran/faster-whisper-large-v3`, manteniendo el secreto fuera de los argumentos de proceso. La descarga añadirá aproximadamente 3 GB a `hf-hub-cache`; la copia manual existente en `~/dracky-lab/whisper/models/large-v3/` se conserva, sin borrar ni enlazarla manualmente.

**No se ha ejecutado todavía el POST de descarga, no se ha cargado el modelo y no existe aún una transcripción de prueba.** Mantener los límites actuales y medir memoria/disco tras la descarga y especialmente durante la primera inferencia. No integrar Open WebUI, Hermes, web o móvil en esta fase.

## Referencias

- https://speaches.ai/installation/
- https://speaches.ai/configuration/
- https://speaches.ai/usage/model-discovery/
- https://speaches.ai/usage/speech-to-text/
- https://speaches.ai/usage/open-webui-integration/
- https://github.com/speaches-ai/speaches


## Integración de red con Open WebUI — 2026-12-17

- Adri extrajo `API_KEY` desde `docker inspect dracky-speaches` sin imprimirla y la pasó temporalmente al proceso Python dentro de `open-webui`.
- Desde `open-webui`, `GET http://dracky-speaches:8000/v1/models` con encabezado Bearer devolvió **HTTP 200**.
- La prueba demuestra resolución por nombre y aceptación de la API key desde el backend de Open WebUI. No se imprimió el valor del secreto.
- La petición anterior no autenticada a un endpoint protegido devolvió HTTP 403; la autenticación sigue habilitada.
- `dracky-speaches` está conectado a `speaches_default` y, por una conexión runtime manual, a `dracky-voice`. La auditoría encontró también a `open-webui` y `kokoro-tts` en `dracky-voice`.
- El Compose del proyecto está en `/home/adri/dracky-lab/speaches/compose.yaml`; la etiqueta de proyecto es `speaches`. La red `dracky-voice` aún no está declarada como externa en ese Compose.
- Publicación host preservada: `127.0.0.1:8787 -> 8000/tcp`. La comunicación entre contenedores utiliza el puerto interno 8000, no el puerto de host 8787.
- Bind mount preservado: `/home/adri/dracky-lab/speaches/hf-hub-cache` → `/home/ubuntu/.cache/huggingface/hub`.
- No se modificó el Compose, `.env`, red, contenedor, publicación ni caché durante la prueba.

**Límite:** listar modelos autenticadamente no constituye una transcripción desde Open WebUI. Falta configurar/probar el Audio Engine y comprobar el flujo de audio de extremo a extremo. La red persistente se tratará en `DOCKER_VOICE_NETWORK.md`.
