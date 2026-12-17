> **Nota de cronología:** las secciones de diagnóstico/preparación del 14/12 describen el estado anterior a la descarga e inferencia. El resultado vigente del 15/12, añadido al comienzo de este documento, las supersede.

# Whisper STT — reconocimiento de voz de Dracky

**Última actualización:** 2026-12-17  
**Estado vigente (2026-12-15): COMPLETADO en la capa STT de la VM.** Speaches funciona en Docker, `Systran/faster-whisper-large-v3` se descargó y aparece en `/v1/models`; una prueba con audio generado por Kokoro produjo una transcripción correcta en español, descrita en el último registro como casi idéntica al texto. Durante la inferencia el contenedor alcanzó aproximadamente 2,61 GiB de su límite de 5 GiB, sin OOM.  
**Tarea original del tracker:** “Whisper large-v3 instalado (reconocimiento de voz)” — **SÍ marcar como completada**.  
**No incluido en este hito:** integración de STT con Open WebUI, Hermes, Lovable o móvil; sigue pendiente.

## Estado de acceso desde Open WebUI — 2026-12-17

- Desde el contenedor `open-webui`, una petición autenticada a `http://dracky-speaches:8000/v1/models` devolvió HTTP 200.
- El secreto se obtuvo dentro de la VM desde la configuración de `dracky-speaches` y se inyectó temporalmente al proceso de prueba; no se imprimió ni documentó su valor.
- La prueba valida conectividad por la red compartida runtime `dracky-voice` y autenticación Bearer. No valida todavía una transcripción enviada desde el Audio Engine de Open WebUI.
- La red todavía no está declarada de forma persistente para todos los contenedores. No afirmar que la integración STT de Open WebUI está completada.

## 1. Decisión vigente

Adri ha aprobado continuar con **Speaches en Docker dentro de la VM Ubuntu**, utilizando faster-whisper y el modelo Systran/faster-whisper-large-v3 en **CPU INT8**.

Distinción de componentes:

- **Whisper large-v3:** modelo que reconoce/transcribe el audio.
- **faster-whisper / CTranslate2:** motor optimizado que ejecuta el modelo.
- **Speaches:** servidor/API autohospedado, compatible con la API de audio de OpenAI, que utiliza faster-whisper para STT. Aporta gestión de modelos, streaming y carga/descarga dinámica.
- **Kokoro:** sigue siendo el servicio TTS independiente ya desplegado en su contenedor. No se moverá ni se duplicará dentro de Speaches.

El objetivo es una API STT reutilizable por Open WebUI, Hermes y, más adelante, la API común de Dracky para web y móvil. La integración con esos clientes queda para después de validar el contenedor y una transcripción real.

Repositorio oficial y licencia: https://github.com/speaches-ai/speaches  
Documentación oficial: https://speaches.ai/

## 2. Regla arquitectónica no negociable

**Todo Dracky se ejecuta dentro de la VM Ubuntu.** No instalar motores de Dracky en CachyOS como dependencia ni utilizar la RTX 3050 del host. La VM no detecta GPU; la primera configuración será CPU-only.

Flujo objetivo:

audio → Speaches (Docker, VM Ubuntu) → faster-whisper / large-v3 (CPU INT8) → API STT → Hermes / Open WebUI

No exponer el servicio directamente a Internet. Para la primera validación, publicar el puerto solo en 127.0.0.1 del invitado Ubuntu. No modificar la configuración de red de los contenedores actuales durante el despliegue inicial.

## 3. Diagnóstico de hardware y estado real de la VM

### Ubuntu Dracky — última medición 2026-12-14

- Ubuntu 26.04.1 LTS (resolute), arquitectura x86_64.
- Kernel tras reinicio: 7.0.0-48-generic.
- CPU: 4 vCPU.
- RAM: 9,0 GiB asignados.
- Swap: 4,0 GiB.
- Última captura previa a carga del modelo: 6,0 GiB disponibles; 3,0 GiB usados; swap con 1,0 GiB usado y 3,0 GiB disponible. La disponibilidad varía con la carga.
- Disco raíz: 84 GiB; 41 GB libres tras descargar el modelo.
- Docker Compose: v2.32.4.
- Docker, containerd y Ollama activos después del reinicio.
- Hermes Gateway está activo como servicio de usuario: systemctl --user is-active hermes-gateway. No existe una unidad de sistema hermes-gateway.service; no confundir ambos ámbitos.

### Contenedores existentes

Los 12 contenedores estaban en ejecución después del reinicio: kokoro-tts, open-webui, n8n, grafana, prometheus, cadvisor, node-exporter, searxng, honcho-local-deriver-1, honcho-local-api-1, honcho-local-database-1 y honcho-local-redis-1.

Redes observadas:
- La mayoría (incluido open-webui y kokoro-tts) usan la red Docker bridge.
- Los cuatro servicios Honcho usan honcho-local_default.
- prometheus y node-exporter usan host.
- docker compose ls reconoce el proyecto honcho-local; los otros contenedores no aparecen como proyecto Compose.

No detener, recrear ni cambiar redes de estos contenedores para instalar Speaches. Inicialmente Speaches tendrá su propia red de proyecto. La comunicación con Open WebUI/Hermes se configurará después, con una modificación de red revisada y explícita.

## 4. Trabajo ya realizado en la VM (2026-12-14)

### 4.1 Preparación del entorno Python de prueba

- python3 --version: Python 3.14.4.
- python3 -m pip --version: pip 25.1.1.
- venv disponible.
- Se creó ~/dracky-lab/whisper/.venv, sin modificar el Python del sistema.
- Se instaló en ese entorno de prueba:
  - faster-whisper==1.2.1
  - av==18.1.1
  - ctranslate2==4.9.3
  - onnxruntime==1.32.0
- Prueba de importaciones correcta: faster_whisper, av, ctranslate2 y hf_hub_download.
- ctranslate2.get_supported_compute_types("cpu") devolvió float32, int8 e int8_float32.

Este venv fue una prueba de compatibilidad; **no es el despliegue final de STT**. Speaches se ejecutará en su imagen Docker oficial CPU. No borrar el venv hasta terminar las pruebas y decidir si conservarlo como diagnóstico/fallback.

### 4.2 Descarga inicial de large-v3

Se descargó con faster_whisper.utils.download_model("large-v3") en:

~/dracky-lab/whisper/models/large-v3/

Archivos observados: model.bin (aprox. 2,9 GB), config.json, preprocessor_config.json, tokenizer.json y vocabulary.json.

La descarga terminó correctamente y el modelo ocupa aproximadamente 2,9 GB en disco. No se ha cargado aún para inferencia ni se ha probado una transcripción.

**Importante sobre la caché:** Speaches documenta que gestiona sus propios modelos mediante su API y que su caché persistente habitual es ~/.cache/huggingface/hub. La carpeta descargada manualmente arriba no es necesariamente una caché Hugging Face con estructura/metadata equivalente. No asumir que Speaches la reutilizará ni crear enlaces simbólicos manuales. Se conservará intacta como copia de prueba hasta confirmar el despliegue. Si Speaches necesita descargar otra copia en su volumen de caché, hay espacio suficiente; no borrar la anterior sin validación y autorización.

### 4.3 Imagen Docker oficial Speaches descargada

- Comando: `docker compose pull speaches` desde `~/dracky-lab/speaches`.
- Resultado: **11/11 capas descargadas correctamente**.
- Imagen: `ghcr.io/speaches-ai/speaches:latest-cpu`.
- Image ID corto: `21e3df06d842`.
- Uso en disco mostrado por Docker: 3.04 GB; content size mostrado: 852 MB.
- Digest inmutable observado: `ghcr.io/speaches-ai/speaches@sha256:21e3df06d842fb7802ab470dd77c25f0e8c0d22950e8d8c6ae886e851af53ef8`.
- El Compose fue validado. La prueba de salud confirmó que el test efectivo es `curl --fail` contra la ruta local de health; el texto Markdown que aparecía en la salida compartida era el formato visual del enlace, no el valor real del Compose.
- **No se ha creado ni arrancado el contenedor.** Los 12 servicios existentes siguen intactos según la última comprobación anterior al pull.

### 4.4 Primer arranque de Speaches

- Ejecutado `docker compose up -d` desde `~/dracky-lab/speaches`.
- Docker creó la red independiente `speaches_default`.
- Contenedor `dracky-speaches` creado y `Started`, usando la imagen CPU descargada y con el puerto `127.0.0.1:8787->8000/tcp`.
- En la consulta inmediata, `docker compose ps` mostró `Up Less than a second (health: starting)`.
- Los logs posteriores mostraron `Application startup complete` y Uvicorn escuchando en `0.0.0.0:8000`; las peticiones sin Bearer quedaron registradas como 403.
- Uvicorn completó el startup. `/health` sin credenciales devuelve HTTP 403; con `Authorization: Bearer` y SPEACHES_API_KEY devuelve HTTP 200. El healthcheck se corrigió con `CMD-SHELL`, `printf` y `curl --config -` leyendo `$API_KEY` en tiempo de ejecución. Tras recrear solo Speaches y esperar 35 segundos, `docker compose ps` mostró `healthy`; `docker inspect` informó `Estado=running | Salud=healthy` y los dos últimos health checks registraron código `0`.
- `dracky-speaches` consumía 117.5 MiB / límite 5 GiB, CPU 3.04%, 6 PIDs. La VM mostró 5.8 GiB disponibles y 1.5 GiB de swap usada. Los 12 contenedores existentes seguían activos.
- El contenedor incluye `/usr/bin/curl` y Python; el healthcheck autenticado está aplicado y confirmado healthy sin hardcodear el secreto.
- Todavía no se ha descargado el modelo mediante Speaches ni se ha probado inferencia.
### 4.5 Registro de modelos y línea base antes de descargar — 2026-12-14

Adri consultó `GET /v1/registry?task=automatic-speech-recognition` con Bearer. El registro devuelve `Systran/faster-whisper-large-v3` y la lista de idiomas incluye `es`; por tanto, el identificador de modelo seleccionado está disponible para la API de Speaches y declara soporte para español.

Medición tomada inmediatamente antes de solicitar la descarga:
- RAM VM: 9,0 GiB total; 3,3 GiB usada; 285 MiB libre; 5,7 GiB buff/cache; **5,7 GiB disponible**.
- Swap: 4,0 GiB total; 1,5 GiB usada; 2,5 GiB libre.
- Disco raíz: 84 GB total, 45 GB usados, **36 GB libres** (56%).
- Speaches en reposo: **132,6 MiB / 5 GiB**, 0,15% CPU, 6 PIDs.

La consulta no descargó ni cargó el modelo. El paso siguiente es el POST autenticado documentado por Speaches: `/v1/models/Systran/faster-whisper-large-v3`. La caché persistente del servicio es `~/dracky-lab/speaches/hf-hub-cache/`; se espera que la descarga necesite alrededor de 3 GB adicionales. Se conserva sin modificar la copia manual de 2,9 GB en `~/dracky-lab/whisper/models/large-v3/`.

**Estado exacto al cerrar esta comprobación:** no se ha ejecutado el POST, no se ha confirmado el modelo en `GET /v1/models`, no se ha hecho inferencia y la tarea del tracker sigue pendiente. No conectar aún clientes ni cambiar límites Docker. Medir recursos tras la descarga y durante la primera transcripción antes de decidir si el límite inicial de 5 GiB RAM / 6 GiB memoria+swap y 2 CPU es suficiente.

## 5. Despliegue Speaches previsto

Directorio independiente en la VM:

~/dracky-lab/speaches/

Imagen CPU oficial recomendada por la documentación de instalación: ghcr.io/speaches-ai/speaches:latest-cpu. Registrar el digest real después del pull para poder reproducir el despliegue. No usar la imagen CUDA: la VM no tiene GPU visible.

Configuración prevista:
- WHISPER__INFERENCE_DEVICE=cpu
- WHISPER__COMPUTE_TYPE=int8
- WHISPER__CPU_THREADS=2
- WHISPER__NUM_WORKERS=1
- STT_MODEL_TTL=300 (descargar el modelo de memoria tras 5 minutos sin uso)
- ENABLE_UI=false
- LOG_LEVEL=info
- API_KEY aleatoria guardada solo en .env local con permisos 600; nunca subirla a Git.
- Caché Hugging Face persistente bajo ~/dracky-lab/speaches/hf-hub-cache/.
- Modelo gestionado por Speaches: Systran/faster-whisper-large-v3.
- Límite inicial del contenedor a valorar: 5 GiB RAM / 6 GiB memoria+swap, 2 CPU. Vigilar el uso real y no suponer que el límite garantiza que large-v3 vaya a caber; si el contenedor sufre OOM, parar y revisar medidas antes de aumentar recursos o detener servicios.
- Puerto temporal de pruebas 127.0.0.1:8787:8000 (solo loopback del invitado). Confirmar que 8787 está libre antes de arrancar. Nunca publicar como 0.0.0.0:8787.
- Red Compose aislada para el primer arranque. No conectar todavía open-webui, Hermes ni Kokoro.

La documentación oficial confirma:
- Instalación recomendada por Docker Compose y la imagen CPU latest-cpu.
- Variables anidadas WHISPER__..., entre ellas INFERENCE_DEVICE, COMPUTE_TYPE, CPU_THREADS y NUM_WORKERS.
- STT_MODEL_TTL: segundos hasta descargar el modelo STT de memoria; -1 nunca, 0 inmediatamente.
- API_KEY protege las peticiones API; /health, /docs, /openapi.json y la UI (si está habilitada) tienen excepciones. Por eso se deshabilitará la UI y se mantendrá el puerto en loopback.
- Modelo descargable a través de POST /v1/models/{model_id}; transcripciones por POST /v1/audio/transcriptions.

## 6. Plan por fases y validación

1. Confirmar que el puerto de pruebas está libre y que curl está disponible.
2. Crear ~/dracky-lab/speaches/compose.yaml y .env local; generar una API key aleatoria sin mostrarla en pantalla.
3. Ejecutar docker compose config -q (validación, sin arrancar contenedor) y revisar que solo publica en loopback.
4. ✅ Descargar la imagen latest-cpu y registrar su digest: `ghcr.io/speaches-ai/speaches@sha256:21e3df06d842fb7802ab470dd77c25f0e8c0d22950e8d8c6ae886e851af53ef8`.
5. ✅ Crear y arrancar solo dracky-speaches; healthcheck autenticado confirmado `healthy` (dos últimos checks código 0). API `/health` devuelve 200 con Bearer. No alterar los demás contenedores.
6. Descargar el modelo mediante la API de Speaches (no preload_models en el primer arranque); verificar /v1/models.
7. Hacer una transcripción breve en español con large-v3, pasando la API key. Medir duración, CPU, RSS/memoria del contenedor y memoria disponible de la VM. La prueba debe conservarse mientras dure la validación.
8. Repetir tras el TTL de 300 segundos para verificar descarga de memoria y nueva carga.
9. Solo si la API STT y la memoria se comportan correctamente, estudiar la conexión de open-webui en una red privada Docker. No reconfigurar Open WebUI en este paso.
10. Más adelante, conectar STT con Hermes y la API central de Dracky; web y móvil consumirán la misma API autenticada.

### Criterios para marcar Whisper completado en el tracker

- Contenedor Speaches estable y healthcheck saludable.
- Modelo Systran/faster-whisper-large-v3 visible en /v1/models.
- Transcripción de audio real en español correcta, no solo importación de bibliotecas o descarga.
- Sin OOM ni caída de otros contenedores durante la prueba.
- Medidas registradas: consumo pico de memoria, duración de inferencia, CPU y resultado lingüístico.

La integración con Open WebUI/Hermes/web/móvil es un trabajo posterior y no debe darse por completado al validar solamente el STT en la VM.

## 7. Seguridad y límites

- No publicar el puerto en todas las interfaces ni abrir firewall, Tailscale Funnel/Serve o router para Speaches.
- No introducir API keys en Git, mensajes, capturas ni logs.
- .env local con chmod 600, excluido de sincronización/commit.
- No tocar los Compose existentes, el contenedor Kokoro, ~/.hermes/config.yaml, redes actuales, asignaciones de CPU/RAM de VirtualBox ni el repo privado dracky (Lovable).
- No usar CachyOS ni la RTX 3050 como backend o dependencia de Dracky.
- No hacer docker compose down global, docker prune, apt autoremove ni borrar la copia de modelo/venv sin revisar y obtener autorización.
- Si Speaches alcanza su límite de memoria, falla o provoca presión crítica, detener solamente el nuevo servicio con docker compose stop dentro de ~/dracky-lab/speaches y evaluar opciones antes de continuar.

## 8. Referencias oficiales

- Speaches, repositorio/licencia: https://github.com/speaches-ai/speaches
- Instalación Docker: https://speaches.ai/installation/
- Configuración (TTL, API key, CPU INT8): https://speaches.ai/configuration/
- Descubrimiento y descarga de modelos: https://speaches.ai/usage/model-discovery/
- Transcripción STT: https://speaches.ai/usage/speech-to-text/
- Integración Open WebUI: https://speaches.ai/usage/open-webui-integration/
- faster-whisper: https://github.com/SYSTRAN/faster-whisper
- Nota PyAV 19/faster-whisper 1.2.1: https://github.com/SYSTRAN/faster-whisper/discussions/1739


## Prueba de API desde Open WebUI — 2026-12-17

Adri ejecutó una petición desde `open-webui` a `http://dracky-speaches:8000/v1/models`. La clave Bearer se leyó desde las variables del contenedor `dracky-speaches` sin imprimir su valor. Resultado: **Speaches autenticado: HTTP 200**.

Esta comprobación verifica acceso y autenticación entre contenedores. No equivale a enviar un audio a `/v1/audio/transcriptions` desde Open WebUI ni a validar el modo de conversación de voz. Mantener t89 en curso hasta la prueba vertical completa.
