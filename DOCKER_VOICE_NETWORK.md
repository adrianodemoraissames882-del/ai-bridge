# Auditoría de red Docker para voz — Dracky

**Última actualización:** 2026-12-17  
**Estado:** auditoría de solo lectura completada. Los tres servicios están en ejecución y comparten la red de usuario `dracky-voice` en runtime. La comunicación Open WebUI → Speaches autenticada y Open WebUI → Kokoro (lista de voces) está comprobada. La conexión no es todavía persistente para los tres contenedores y no se ha probado aún la generación/reproducción de audio desde Open WebUI.

> Este documento registra únicamente hechos observados en la VM y decisiones de continuidad. No contiene valores de API keys, tokens, secretos ni el contenido de archivos `.env` o `inspect.json`.

## 1. Resultado funcional — 2026-12-17

Las pruebas se ejecutaron desde el contenedor `open-webui` usando Python y resolución DNS de Docker:

| Origen → destino | Prueba | Resultado |
|---|---|---|
| `open-webui` → `dracky-speaches:8000` | `GET /v1/models` con `Authorization: Bearer` obtenido internamente desde `docker inspect`, sin imprimir la clave | **HTTP 200** |
| `open-webui` → `kokoro-tts:8880` | `GET /v1/audio/voices` | **HTTP 200** |
| Kokoro | Búsqueda de `em_alex` en la respuesta de voces | **Disponible: True** |

- La petición a Kokoro por el puerto `8888` devolvió `Connection refused`. Era el puerto incorrecto; el servicio publicado e interno utiliza `8880`.
- La repetición por `http://kokoro-tts:8880/v1/audio/voices` devolvió HTTP 200.
- La primera prueba de voces que no imprimió salida se debió a que el heredoc se envió a `docker exec` sin `-i`; al repetir con `docker exec -i`, el resultado fue visible.
- Speaches también había devuelto HTTP 403 cuando se consultó sin autenticación en la fase previa. La prueba actual autenticada de `/v1/models` devuelve HTTP 200; la autenticación no se ha desactivado.

**Alcance exacto de la validación:** se ha probado conectividad HTTP, autenticación de Speaches y disponibilidad de la voz Kokoro. Todavía no se ha generado audio desde la configuración de Open WebUI ni se ha probado el recorrido micrófono → STT → respuesta → TTS → reproducción. Tampoco se ha probado que Open WebUI aplique el postprocesado Smaugish `0.78/0.92`.

## 2. Estado de los contenedores observado

Auditoría ejecutada con `docker inspect` el 2026-12-17. Se imprimieron solo nombres de variables de entorno, nunca sus valores.

### 2.1 Open WebUI

- Contenedor: `open-webui`.
- Imagen: `ghcr.io/open-webui/open-webui:main`.
- Estado observado: `running`.
- Usuario: `0:0`.
- Política de reinicio: `always`.
- Red original de contenedor: `bridge`; además conectado a `dracky-voice`.
- Puertos: `8080/tcp` del contenedor publicado como host `:3000` (HostIp vacío en el resultado, es decir, publicación en todas las interfaces).
- Volumen nombrado: `open-webui` montado en `/app/backend/data`, RW. La medición anterior registró aproximadamente 1,1 GB (1,119 GB en la salida de Docker).
- No aparecieron etiquetas `com.docker.compose.*` en el contenedor.
- La búsqueda limitada a `/home/adri` no encontró un Compose de Open WebUI.
- Variables relevantes detectadas por nombre: `OLLAMA_BASE_URL`, `USE_OLLAMA_DOCKER`, `USE_CUDA_DOCKER`, `WHISPER_MODEL`, `WHISPER_MODEL_DIR`, además de variables de configuración y secretos. **No registrar ni compartir valores de estas variables.**
- Preservar el volumen `open-webui`, la conexión con Ollama mediante `host.docker.internal` y la configuración completa antes de considerar cualquier recreación.

### 2.2 Kokoro TTS

- Contenedor: `kokoro-tts`.
- Imagen: `ghcr.io/remsky/kokoro-fastapi-cpu:latest`.
- Estado observado: `running`.
- Usuario: `appuser`.
- Política de reinicio: `unless-stopped`.
- Red original de contenedor: `bridge`; además conectado a `dracky-voice`.
- Puerto: `8880/tcp` publicado como host `:8880` (HostIp vacío en el resultado, publicación en todas las interfaces).
- No aparecen montajes/volúmenes en el resultado de `docker inspect`.
- No aparecieron etiquetas `com.docker.compose.*` y la búsqueda limitada de archivos Compose bajo `/home/adri` no encontró un Compose de Kokoro.
- La API de voces responde HTTP 200 desde Open WebUI y enumera `em_alex`.
- **Riesgo antes de recrear:** el registro anterior de `docker diff kokoro-tts` observó cambios en la capa escribible (incluidos directorios de código bajo `/app`, `__pycache__` y `/tmp`). `/app/api/temp_files` estaba vacío y medía 4 KB, pero eso no demuestra que todos los cambios de la capa sean prescindibles. No hay un snapshot `docker commit` o `docker export` documentado todavía. Preservar/investigar esa capa antes de recrear el contenedor.
- No reconstruir ni recrear Kokoro hasta comparar el `inspect.json` de respaldo, revisar `docker diff` y acordar un mecanismo de reversión.

### 2.3 Speaches STT

- Contenedor: `dracky-speaches`.
- Imagen: `ghcr.io/speaches-ai/speaches:latest-cpu`.
- Estado observado: `running`. Una verificación previa de Compose/health había registrado `healthy`; la auditoría del 17/12 no imprimió el campo `Health.Status`, por lo que no se declara una nueva lectura de salud en este resultado.
- Usuario: `ubuntu`.
- Política de reinicio: `unless-stopped`.
- Proyecto Compose: `speaches`.
- Servicio Compose: `speaches`.
- Directorio de trabajo: `/home/adri/dracky-lab/speaches`.
- Archivo Compose: `/home/adri/dracky-lab/speaches/compose.yaml`.
- Puerto de host: `127.0.0.1:8787 -> 8000/tcp`. Mantenerlo limitado al loopback del invitado.
- Caché persistente: bind mount `/home/adri/dracky-lab/speaches/hf-hub-cache` → `/home/ubuntu/.cache/huggingface/hub`, RW.
- Variables relevantes detectadas por nombre: `API_KEY`, `WHISPER__INFERENCE_DEVICE`, `WHISPER__COMPUTE_TYPE`, `WHISPER__CPU_THREADS`, `WHISPER__NUM_WORKERS`, `STT_MODEL_TTL`, flags de telemetría y configuración. No registrar valores secretos.
- Redes: `speaches_default` y `dracky-voice`. En `speaches_default` tiene los aliases `dracky-speaches` y `speaches`.
- La clave de API se conserva en el `.env` local protegido; no subir ni mostrar el contenido.

## 3. Topología Docker observada

Las direcciones IP son datos de la lectura puntual y no deben tratarse como IP estáticas. La resolución por nombre de contenedor funcionó en las pruebas HTTP.

| Red | Subred / gateway | Contenedores relevantes | Observaciones |
|---|---|---|---|
| `bridge` | `172.17.0.0/16`, gateway `172.17.0.1` | `open-webui`, `kokoro-tts`, además `searxng`, `grafana`, `n8n`, `cadvisor` | Red bridge predeterminada compartida con servicios ajenos al cambio de voz. No sustituirla ni desconectar sus miembros. |
| `dracky-voice` | `172.20.0.0/16`, gateway `172.20.0.1` | `open-webui`, `kokoro-tts`, `dracky-speaches` | Red bridge de usuario creada previamente y conectada manualmente en runtime. `Attachable=false`. |
| `speaches_default` | `172.19.0.0/16`, gateway `172.19.0.1` | `dracky-speaches` | Red creada por el proyecto Compose `speaches`; Speaches mantiene además su red de proyecto original. |

### Miembros adicionales de la red predeterminada `bridge`

En la auditoría aparecieron también `cadvisor`, `searxng`, `grafana` y `n8n`. Son ajenos al alcance de esta integración y deben permanecer conectados como están. No ejecutar `docker network prune`, no borrar la red `bridge` y no cambiar su configuración global.

## 4. Persistencia: estado real

- Los tres contenedores están conectados actualmente a `dracky-voice`.
- Esa conexión se hizo mediante `docker network connect` y, por tanto, es una conexión runtime; **no está declarada en Compose para los tres servicios**.
- Solo Speaches tiene etiquetas de Compose y un archivo Compose localizado.
- Open WebUI y Kokoro no tienen etiquetas Compose en la inspección actual y no se encontró un Compose para ellos en la búsqueda:
  `find /home/adri -maxdepth 7 -type f (compose.yaml|compose.yml|docker-compose.yaml|docker-compose.yml)`.
- Esa búsqueda sí encontró:
  - `/home/adri/dracky-lab/speaches/compose.yaml`
  - `/home/adri/.hermes/hermes-agent/docker-compose.yml`
  - `/home/adri/.honcho/profiles/local/docker-compose.yml`
- No modificar los Compose de Hermes ni Honcho: no forman parte del alcance de voz.

**Conclusión:** todavía no se ha hecho persistente la red compartida. No escribir Compose parciales ni recrear contenedores con información incompleta.

## 5. Copias de seguridad existentes antes de la migración

### Datos de Open WebUI

- Archivo: `/home/adri/dracky-lab/backups/open-webui-volume-20261215-172405.tar.gz`.
- Tamaño registrado: 964 MB.
- `gzip -t` y `tar -tzf` terminaron correctamente; se registró “Archivo íntegro”.
- SHA-256: `3aed5cde9930f80e8e84efd9c1d33255895c00464decaa3b14306bd64dd439fe`.

### Inventario/configuración pre-migración

- Directorio: `/home/adri/dracky-lab/backups/voice-pre-migration-20261215-173712`.
- Contiene `open-webui.inspect.json`, `kokoro-tts.inspect.json`, `dracky-speaches.inspect.json`, `speaches-compose.yaml` y `speaches.env`.
- Permisos registrados: directorio `700`, archivos `600`.
- Los `inspect.json` y `speaches.env` pueden contener secretos. Permanecen locales; no adjuntar, pegar, publicar ni subir al repositorio.

Estas copias son anteriores a la conexión runtime de los tres contenedores a `dracky-voice`; no sustituyen una copia nueva de configuración si hay cambios futuros aprobados.

## 6. Reglas de seguridad y conservación

1. No mostrar valores de `API_KEY`, `WEBUI_SECRET_KEY`, `OPENAI_API_KEY` u otros secretos.
2. No subir `.env`, `inspect.json` ni backups binarios a GitHub.
3. No exponer directamente Speaches, Kokoro, Ollama, Hermes, Open WebUI o MCP a Internet.
4. Mantener Speaches publicado en el loopback del invitado: `127.0.0.1:8787:8000`.
5. Revisar más adelante la publicación actual de Open WebUI (3000) y Kokoro (8880), que aparece en todas las interfaces. La auditoría no demuestra por sí sola exposición pública; no cambiar firewall o puertos sin comprobar rutas y reglas.
6. Preservar el volumen `open-webui`, la caché HF de Speaches y la capa modificada de Kokoro.
7. No conectar ni desconectar servicios de terceros de `bridge`; no limpiar redes.
8. No recrear ningún contenedor hasta tener Compose equivalente, copia de seguridad comprobada, plan de reversión y revisión explícita de los cambios.

## 7. Próximos pasos — todavía pendientes

1. Leer y contrastar el Compose real de Speaches y los respaldos locales de inspección, sin revelar valores secretos.
2. Obtener/confirmar la configuración completa original de Open WebUI y Kokoro (imagen, command, entrypoint, entorno, puertos, mounts, capabilities, host-gateway y política de reinicio).
3. Investigar y preservar los cambios de la capa escribible de Kokoro antes de cualquier recreación.
4. Preparar una propuesta de Compose que declare `dracky-voice` como red externa, preservando la red `bridge` original de Open WebUI/Kokoro y `speaches_default` de Speaches.
5. Validar cada Compose con `docker compose config -q` sin imprimir la configuración interpolada ni secretos.
6. Revisar diff y reversión con Adri antes de aplicar cambios.
7. Tras hacer persistente la red, configurar Open WebUI y probar un ciclo real STT/TTS; comprobar por separado si hace falta el adaptador para el filtro Smaugish 0.78/0.92.

**Estado t89:** en curso. Se validaron la conectividad Docker, la autenticación de Speaches y el catálogo de voces Kokoro. No marcar t89 como completada hasta demostrar micrófono → transcripción → respuesta → audio reproducible desde Open WebUI.

## 8. Historial de alcance

- **2026-12-15:** backups del volumen de Open WebUI e inventario de configuración antes de la migración; se creó la red `dracky-voice` y se conectaron manualmente los tres contenedores. La red quedó pendiente de declarar persistentemente.
- **2026-12-17:** auditoría de solo lectura de tres contenedores y tres redes; Speaches autenticado HTTP 200 desde Open WebUI; Kokoro voces HTTP 200 y `em_alex` disponible. Sin cambios de contenedores, redes, puertos, volúmenes o Compose.
