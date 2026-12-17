> **Actualización operativa de voz — 2026-12-17:** desde el backend del contenedor `open-webui`, Speaches respondió HTTP 200 a `GET /v1/models` usando Bearer autenticado sin mostrar la clave; Kokoro respondió HTTP 200 a `GET /v1/audio/voices` y confirmó `em_alex`. Se completó auditoría de solo lectura: `open-webui` y `kokoro-tts` no tienen etiquetas Compose; `dracky-speaches` sí pertenece al proyecto `speaches`. Los tres están conectados en runtime a `dracky-voice`, pero aún no de forma persistente. No se recreó ni cambió ningún contenedor, red, puerto, volumen o Compose. t89 sigue en curso: falta persistir la red y probar el ciclo real de audio desde Open WebUI. Detalle: `DOCKER_VOICE_NETWORK.md`.
>
> > **Actualización de Fase 6 — 2026-12-15:** Kokoro TTS y Whisper large-v3 están completados en la capa VM. La validación STT utilizó audio Kokoro y produjo transcripción española casi idéntica; memoria pico ~2,61 GiB/5 GiB y sin OOM. TTS default se alineó a `em_alex`. Integración con Open WebUI/Hermes/web/móvil, visión, generación multimedia, APIs y HUD siguen pendientes.

# STATUS — Dracky / lab / CachyOS

> **Regla doble agente:** STATUS + LOG en cada avance.
> **NO** tocar repo `dracky` (Lovable) sin OK explícito de Adri.

## Última mano

- **Quién:** ChatGPT (OpenAI), con pruebas ejecutadas por Adri en la VM
- **Cuándo:** 2026-12-17
- **Qué:** Paso 8 de voz validado parcialmente: Speaches autenticado HTTP 200 desde Open WebUI; Kokoro `/v1/audio/voices` HTTP 200 y `em_alex` disponible. Auditoría Docker de solo lectura completada. Los tres contenedores comparten `dracky-voice` en runtime, pero la red aún no es persistente para Open WebUI/Kokoro y tampoco está declarada como externa en el Compose de Speaches. No se modificaron servicios. Próximo paso: inspección completa de configuración y preservación de la capa escribible de Kokoro antes de preparar Compose equivalentes.

## Continuidad inmediata — 2026-12-17: voz y redes Docker

- `open-webui`: running, imagen `ghcr.io/open-webui/open-webui:main`, puerto host 3000 → 8080 (publicación en todas las interfaces según HostIp vacío), volumen nombrado `open-webui` → `/app/backend/data` (medición previa ~1,1 GB), redes `bridge` + `dracky-voice`, sin etiquetas Compose.
- `kokoro-tts`: running, imagen `ghcr.io/remsky/kokoro-fastapi-cpu:latest`, puerto host 8880 → 8880 (publicación en todas las interfaces), redes `bridge` + `dracky-voice`, sin mounts y sin etiquetas Compose. Revisar la capa escribible: `docker diff` anterior mostraba cambios bajo `/app`; no recrear antes de preservarla.
- `dracky-speaches`: running, proyecto Compose `speaches` en `/home/adri/dracky-lab/speaches/compose.yaml`; puerto `127.0.0.1:8787 → 8000`; caché persistente `~/dracky-lab/speaches/hf-hub-cache`; redes `speaches_default` + `dracky-voice`.
- La red `bridge` predeterminada (172.17.0.0/16) contiene además `searxng`, `grafana`, `n8n` y `cadvisor`: no modificarla ni desconectar esos servicios. `dracky-voice` es bridge de usuario (172.20.0.0/16); `speaches_default` es bridge de proyecto (172.19.0.0/16).
- `docker inspect` confirmó nombres de variables, puertos, montajes y etiquetas; no se imprimieron valores de secretos. La búsqueda de Compose bajo `/home/adri` (maxdepth 7) encontró Speaches, Hermes y Honcho; no encontró manifiestos de Open WebUI ni Kokoro.
- Backups pre-migración ya existentes: Open WebUI `/home/adri/dracky-lab/backups/open-webui-volume-20261215-172405.tar.gz` (964 MB; SHA-256 `3aed5cde9930f80e8e84efd9c1d33255895c00464decaa3b14306bd64dd439fe`); inventario confidencial en `/home/adri/dracky-lab/backups/voice-pre-migration-20261215-173712` (permisos 700/600, contiene inspect/env; no subir ni compartir).
- **Pendiente:** contrastar archivos Compose y backups locales; reconstruir la configuración exacta de Open WebUI/Kokoro sin perder Ollama, variables, volúmenes, puertos ni la capa de Kokoro; diseñar conexión externa persistente a `dracky-voice`; validar cada Compose antes de cualquier recreación. No ejecutar cambios hasta revisar plan.
- **Estado de t89:** conectividad y autenticación validadas; catálogo Kokoro y `em_alex` disponibles. Aún no se ha probado audio real desde Open WebUI ni el filtro Smaugish en la ruta integrada. No marcar t89 completa.

Documentación operativa: `DOCKER_VOICE_NETWORK.md`, `KOKORO_TTS.md`, `SPEACHES_DOCKER.md`, `WHISPER_STT.md` y `DRACKY_WEB_MOBILE_INTEGRATION.md`.

## Continuidad inmediata — 2026-12-15

- **Inventario runtime:** 13 contenedores en ejecución; `dracky-speaches` está healthy en `127.0.0.1:8787`. Open WebUI y Kokoro están en la red Docker `bridge`; Speaches está en `speaches_default`. No se cambiaron redes ni contenedores.
- **Accesibilidad:** Nginx escucha en el puerto 80 y ambos endpoints locales de `/hub/` devuelven HTTP 200. Las fuentes del Hub y su copia servida están localizadas.
- **Red/seguridad pendiente de auditoría:** Open WebUI (3000), Kokoro (8880), n8n (5678), Grafana (3001), cAdvisor (8081), SearXNG (8080), Ollama (11434), Prometheus (9090) y Node Exporter (9100) escuchan en todas las interfaces según `ss -lntp`. Esto no demuestra exposición pública por sí solo; verificar firewall, modo de red y acceso real antes de cualquier cambio. No cerrar ni abrir puertos sin revisión.
- **Siguiente trabajo técnico:** integrar Speaches STT y Kokoro TTS en Open WebUI. La documentación oficial confirma que Open WebUI admite servidores OpenAI-compatibles para `/v1/audio/transcriptions` y `/v1/audio/speech`; las URL se resuelven desde el backend y requieren conectividad entre contenedores. El filtro de voz `0.78/0.92` puede requerir un adaptador porque la configuración TTS directa no aplica por sí misma el postprocesado FFmpeg.
- **Regla:** antes de cambiar redes/variables/configuración, revisar conectividad y configuración de audio en solo lectura, sin imprimir secretos. No modificar el repo privado `dracky` (Lovable).

## Decisiones de Adri — 2026-12-14

| Decisión / dirección | Estado |
|----------|--------|
| La web Lovable actual está conectada a Open WebUI | ✅ Confirmado por Adri |
| Kokoro y los agentes de Hermes aún no están integrados como funciones de la web | ✅ Confirmado por Adri |
| Las funciones desarrolladas en la VM deben poder utilizarse desde Lovable y la futura app móvil | ✅ Dirección acordada conceptualmente |
| Una sola infraestructura/capacidades compartidas, sin duplicar motores entre web y móvil | ✅ Dirección acordada conceptualmente |
| API central de Dracky para enrutar y proteger el acceso a servicios internos | 🟡 Arquitectura propuesta; por diseñar e implementar |
| Reutilizar Kokoro de la VM desde la web/app mediante API | 🟡 Objetivo; integración pendiente |
| Exponer agentes Hermes mediante API controlada | 🟡 Objetivo; integración pendiente |
| PWA primero y valorar empaquetado nativo después | 🟡 Recomendación de arquitectura; pendiente de validar tras auditoría |
| Auditoría de repo privado `dracky` en solo lectura | ⬜ Autorización explícita pendiente |
| Modificar/desplegar repo privado `dracky` | ⛔ No autorizado |

Detalle completo, diagramas, flujos, seguridad, etapas, plan y criterios de aceptación: `DRACKY_WEB_MOBILE_INTEGRATION.md`.

## Decisiones de Adri — 2026-12-09

| Decisión | Estado |
|----------|--------|
| Integrar guías paso a paso tipo WBuilds/Bloxelizer en Dracky | ✅ Aprobado (diseño + tracker delta) |
| Pegar/subir archivo de mod (.jar/.zip) al chat y que Dracky lo lea | ✅ Aprobado (catálogo de bloques, **sin ejecutar** el mod) |
| Catálogo ampliado de estructuras con bloques del mod | ✅ Aprobado |
| Implementación código en lab | ⬜ Pendiente (no iniciada) |

## Decisiones previas relevantes

| Decisión | Estado |
|----------|--------|
| Equipo de 4 (Orquestador + Documentación + Programación + Investigación) | ✅ Oficial; operación inicial **solo lectura** |
| t87 — Kokoro TTS | ✅ Completada en capa VM: contenedor/API disponibles, WAV generado con `em_alex`, transferido y aprobado auditivamente por Adri. El registro del 15/12 confirma que el default del script ya se alineó con `em_alex`. Integración de respuesta por voz en chat/API/web/móvil pendiente |
| Voz base oficial | ✅ Elegida por Adri: `em_alex` procesada con `asetrate=24000*0.78,aresample=24000,atempo=0.92` (`dracky-smaugish-078.wav`) |
| Whisper STT | ✅ Speaches en Docker + large-v3 CPU INT8; modelo descargado y visible en API; transcripción real en español validada el 15/12, sin OOM. Integración con clientes pendiente |
| Paquetes de voces Kokoro | ✅ Auditoría: 72 archivos ocupan 37 MB; `em_alex.pt` pesa 512 KB. Se conservan las demás voces: borrarlas recuperaría solo ~36,5 MB y no compensa modificar la imagen |
| Respuesta automática por voz en chat | ⬜ Pendiente; no integrado con Hermes/Open WebUI/web |
| No tocar repo privado `dracky` (Lovable) | ✅ Sigue vigente |

## Fase 6 — decisiones técnicas y orden de implementación (2026-12-15)

**Se conservan exactamente las 14 tareas t87–t100.** La propuesta cambia herramientas y secuencia, no crea más tareas en esta fase. Estados distinguidos por capa: VM, API e interfaz/producto.

| ID | Decisión vigente | Estado / criterio |
|---|---|---|
| t87 | Kokoro + `em_alex` + filtro Smaugish 0.78/0.92 | ✅ VM validada; conectar después con Open WebUI/API/web |
| t88 | Speaches + faster-whisper large-v3 CPU INT8 | ✅ VM validada con transcripción real en español; conectar después con Open WebUI/API/web |
| t89 | Open WebUI Standard Voice Mode + Speaches STT + Kokoro TTS | 🔜 Primera prioridad; Gemini opcional, sin dependencia obligatoria de Gemini ni del código Mark-LVIII |
| t90 | Qwen3-VL:2b vía Ollama | ⬜ Comprobar Ollama >=0.12.7, RAM/disco/carga antes de descargar o activar |
| t91 | ComfyUI + modelo compatible con recursos disponibles | ⏸ Aplazado; no instalar SDXL en la VM actual |
| t92 | Generación de vídeo, motor sustituible | ⏸ Aplazado; no instalar CogVideoX/Wan en la VM actual |
| t93 | Shap-E texto→3D; TripoSR imagen→3D | ⬜ Prueba experimental futura, no servicio desplegado |
| t94 | ClamAV + YARA-X para análisis local | ⬜ Implementar primero el análisis seguro de archivos |
| t95 | HIBP NotifyMe + Pwned Passwords | ⬜ Uso personal/gratuito parcial; no asumir API de búsquedas de correos gratis |
| t96 | PhishTank + URLhaus/ThreatFox + proveedor IP según condiciones | ⬜ Revisar cuotas/licencias; privacidad de URLs antes de URLScan |
| t97 | Telegram Bot API | ⬜ El bot ya existe; falta conectar y probar una alerta real. No crear otro bot |
| t98 | Monitor de archivos + ClamAV + YARA-X + Hermes | ⬜ Detección, notificación y cuarentena controlada; nunca borrado/acciones privilegiadas autónomas |
| t99 | HUD del frontend con Three.js + React/CSS/SVG propio | ⬜ Implementar en interfaz, no como motor/servicio Docker |
| t100 | HUD ligado a estados de voz compartidos | ⬜ Después de t89; estados idle/listening/transcribing/processing/speaking/error |

### Orden de implementación aprobado

1. **t89 — voz estándar en Open WebUI (no Realtime inicialmente):** primero inventario de solo lectura y conectividad desde el backend de Open WebUI hacia Speaches/Kokoro; probar micrófono → transcripción → respuesta → audio. Preservar el filtro oficial 0.78/0.92; añadir adaptador TTS solo si la integración directa no lo reproduce.
2. **API central de Dracky:** diseñar adaptadores/contratos seguros para reutilizar STT/TTS desde Lovable y la futura PWA. La API sigue siendo una pieza por diseñar, no instalada.
3. **t90 — visión:** verificar versión de Ollama y recursos antes de probar Qwen3-VL:2b.
4. **t94 + t97 + t98 — seguridad local y alertas:** ClamAV/YARA-X, monitor acotado y primera notificación real por el bot Telegram existente; cuarentena controlada.
5. **t95 + t96 — filtraciones y reputación:** integrar únicamente fuentes y planes cuyas condiciones permitan el uso previsto.
6. **t99 + t100 — HUD:** construirlo en el frontend y conectarlo a los mismos estados/eventos de voz.
7. **t91–t93 — multimedia:** dejar imagen/vídeo/3D para experimentos con recursos medidos; no instalar ahora modelos pesados.

**Restricciones vigentes:** todos los motores Dracky viven en la VM Ubuntu; no duplicarlos en CachyOS, Lovable ni Android. La futura API central media el acceso. No exponer directamente puertos internos. Hermes puede explicar/notificar y proponer cuarentena, pero no borrar archivos ni ejecutar acciones privilegiadas por su cuenta. Mark-LVIII (CC BY-NC 4.0) solo puede inspirar diseño/flujo; no incorporarlo como dependencia del producto.

## Fase 6 — Voz, visión, imágenes y antivirus (actualización 2026-12-14)

| Elemento | Estado real |
|----------|-------------|
| Kokoro en Docker + endpoint | ✅ Arranca en CPU; logs con modelo calentado y 72 voice packs |
| API de voces | ✅ Consulta devolvió lista con `em_alex` y `em_santa` |
| MP3 de prueba con `em_santa` | ✅ Generado (38.060 bytes); no consta escuchado |
| Script `~/bin/dracky-tts.sh` | ✅ Creado y ejecutado tras instalar FFmpeg; generó dos WAV además de los MP3 crudos. El valor por defecto actual es `em_santa` |
| FFmpeg en VM | ✅ Instalado; dos conversiones MP3→WAV completadas el 2026-12-14 |
| WAV Smaugish | ✅ Generados y transferidos. Adri reprodujo `dracky-20261214-175810-smaugish.wav` con `ffplay` y confirmó que le gusta. Se conservaron esa prueba y `dracky-smaugish-078.wav`; los dos WAV antiguos `em_santa` se eliminaron con `rm -f` y se verificó la lista restante |
| Espacio de voces Kokoro | ✅ 72 archivos = 37 MB; `em_alex.pt` = 512 KB; modelos = 335 MB; imagen Kokoro = 4,87 GB. No se borran voces: ahorro estimado ~36,5 MB, no compensa |
| Voz oficial definitiva | ✅ Seleccionada y validada auditivamente por Adri: `em_alex` + filtro 0.78/0.92. El default del script sigue en `em_santa`; queda alinearlo tras revisar el archivo |
| Integración automática con Hermes/Open WebUI/web/HUD | ⬜ Pendiente |

Detalle y comandos de continuidad: `KOKORO_TTS.md`.

**Whisper large-v3 está completado en la capa STT de la VM:** el modelo fue descargado mediante Speaches, aparece en `/v1/models` y una transcripción real de audio Kokoro en español fue validada el 15/12; el pico observado fue ~2,61 GiB / límite 5 GiB, sin OOM. La integración en Open WebUI/Hermes/web/móvil sigue pendiente. LLaVA, ComfyUI/SDXL, CogVideoX, TripoSR y las APIs antivirus no se instalaron. Tampoco está integrada la respuesta automática por voz en el chat.

## Fase 6 — Whisper STT: Speaches en Docker (actualización 2026-12-14)

**Decisión aprobada por Adri:** Speaches como servidor/API STT en Docker dentro de Ubuntu VM, con faster-whisper + Systran/faster-whisper-large-v3, CPU INT8. Kokoro sigue como servicio TTS independiente. CachyOS/RTX 3050 quedan fuera de Dracky.

| Elemento | Estado real |
|---|---|
| Ubuntu VM | Ubuntu 26.04.1 LTS x86_64, kernel 7.0.0-48-generic, 4 vCPU, 9 GiB RAM y 4 GiB swap |
| Docker / Compose | Docker activo tras reinicio; Compose v2.32.4 |
| Contenedores existentes | 12 activos tras reinicio; no se detuvieron ni recrearon |
| Hermes | hermes-gateway.service activo en systemd --user; no existe unidad de sistema con ese nombre |
| Entorno Python de prueba | ~/dracky-lab/whisper/.venv, Python 3.14.4, pip 25.1.1 |
| faster-whisper | 1.2.1 instalado en el venv de prueba |
| PyAV | 18.1.1 fijado para evitar incompatibilidad de faster-whisper 1.2.1 con PyAV 19 |
| CTranslate2 / ONNX Runtime | 4.9.3 / 1.32.0 |
| Importaciones y CPU INT8 | ✅ importaciones correctas; CTranslate2 reporta int8 entre los compute types CPU |
| large-v3 manual | ✅ descargado en ~/dracky-lab/whisper/models/large-v3/, ocupa 2,9 GB; todavía no se ha cargado ni transcrito audio |
| Imagen Speaches CPU | ✅ Pull completado, 11/11 capas; digest `ghcr.io/speaches-ai/speaches@sha256:21e3df06d842fb7802ab470dd77c25f0e8c0d22950e8d8c6ae886e851af53ef8`, Image ID `21e3df06d842`, 3.04 GB en disco / 852 MB content size según Docker |
| Contenedor Speaches Docker | ✅ `dracky-speaches` running + healthy; healthcheck autenticado con dos checks código 0 |
| API /health | ✅ HTTP 200 con Bearer API key; 403 sin credenciales |
| Healthcheck Docker | ✅ Autenticado; `healthy`; dos últimos checks código 0 |
| Registro de modelos | ✅ La API autenticada lista `Systran/faster-whisper-large-v3` e incluye `es` entre los idiomas |
| Descarga del modelo en caché Speaches / transcripción española | ⬜ Pendiente |
| Integración Open WebUI / Hermes / web / móvil | ⬜ Pendiente, posterior a la validación |

Línea base inmediatamente antes de descargar el modelo (2026-12-14): `free -h` informó 9,0 GiB RAM total, 3,3 GiB usados, 5,7 GiB disponibles; swap 4,0 GiB total / 1,5 GiB usada / 2,5 GiB libre. `df -h ~/dracky-lab` mostró 84 GB total, 45 GB usados y 36 GB libres. `docker stats --no-stream dracky-speaches`: 132,6 MiB / 5 GiB, 0,15% CPU, 6 PIDs. Estos valores son una captura puntual; volver a medir después de descargar y durante la inferencia.

### Despliegue decidido

- Documento operativo: SPEACHES_DOCKER.md.
- Imagen CPU descargada con `docker compose pull speaches`; digest registrado: `ghcr.io/speaches-ai/speaches@sha256:21e3df06d842fb7802ab470dd77c25f0e8c0d22950e8d8c6ae886e851af53ef8`.
- `docker compose up -d` ejecutado: red `speaches_default` creada y contenedor `dracky-speaches` arrancado en `127.0.0.1:8787`; Uvicorn completó startup. Healthcheck corregido para usar Bearer con `$API_KEY` en runtime; recreado solo Speaches. `docker compose ps` mostró `healthy`; `docker inspect` confirmó `running/healthy` y dos últimos checks con código 0. `/health` da 403 sin auth y 200 con Bearer.
- Imagen: ghcr.io/speaches-ai/speaches:latest-cpu.
- Servicio independiente dracky-speaches, proyecto en ~/dracky-lab/speaches.
- CPU only: WHISPER__INFERENCE_DEVICE=cpu, WHISPER__COMPUTE_TYPE=int8, dos hilos y un worker.
- STT_MODEL_TTL=300; API key aleatoria en .env local; UI deshabilitada.
- Puerto temporal de prueba solo en 127.0.0.1:8787; no publicar a LAN/Internet.
- Caché HF Hub persistente de Speaches en ~/dracky-lab/speaches/hf-hub-cache.
- No asumir que Speaches reutiliza la carpeta models/large-v3 ya descargada; conservarla hasta validar. Speaches gestiona sus propias descargas/versiones mediante la API.
- Primer Compose aislado. No conectar/recrear los otros contenedores todavía. Open WebUI usa la red bridge; Honcho usa honcho-local_default. Resolver conectividad privada más adelante, con revisión.

### Criterios para marcar la tarea original de Whisper como hecha

1. Speaches estable y healthy en Docker.
2. Modelo Systran/faster-whisper-large-v3 descargado y visible en /v1/models.
3. Transcripción de audio real en español correcta por /v1/audio/transcriptions.
4. Registrar duración, CPU, memoria pico y comportamiento de descarga por TTL.
5. Ningún OOM ni caída de servicios existentes.

La instalación del venv y la descarga de archivos del modelo **no completan** la tarea del tracker. La integración de voz con Open WebUI/Hermes/web/móvil también sigue pendiente.

Detalle y comandos de continuidad: WHISPER_STT.md y SPEACHES_DOCKER.md.


### Autenticación y salud (medición posterior al arranque)

- Petición GET `/health` sin Authorization: HTTP 403 `Not authenticated`.
- Petición con `Authorization: Bearer` y clave leída desde `.env`: HTTP 200 OK.
- El healthcheck actual consulta sin credenciales, por lo que Docker no pasa a `healthy` pese a que Uvicorn está operativo. Pendiente ajustarlo con `CMD-SHELL`, `printf` hacia stdin de curl y expansión de `$API_KEY` en tiempo de ejecución. No desactivar la autenticación.
- `dracky-speaches`: 117.5 MiB / 5 GiB, 3.04% CPU, 6 PIDs; VM 5.8 GiB disponibles, 1.5 GiB swap usada.
- Los 12 contenedores existentes seguían activos después del arranque.
## Fase 8 — Minecraft (ampliación 2026-12-09)

Además de t106–t113 (servers + crossplay), se documentaron estas tareas nuevas:

| ID | Tarea |
|----|--------|
| t184 | Skill análisis mods → `blocks.json` |
| t185 | `/mod analyze` con adjunto |
| t186 | Guías vanilla capa a capa |
| t187 | Guías con bloques de mods indexados |
| t188 | Plantillas casa/torre/granja + paleta |
| t189 | Lista de materiales exacta |
| t190 | Export opcional Litematica / Bedrock |
| t191 | Documentar límites (no ejecutar mods) |

Detalle: `FEATURE_MINECRAFT_BUILDS.md` y `tracker/TRACKER_DELTA_t184-t191.md`.

## Tracker — estado verificado 2026-12-14

- App interactiva archivada: `tracker/index.html`; progreso local en el navegador mediante `localStorage`.
- Fuente React archivada: `tracker/DrakyTracker-v14.jsx`; copia con candidatos: `tracker/DrakyTracker-v14-candidates.jsx`.
- **Recuento corregido:** JSX original, JSX con candidatos e HTML contienen **183 tareas únicas** (12 fases numeradas / 16 bloques). La afirmación anterior de 162 tareas era errónea: contaba solo la secuencia base t1–t162 e ignoraba 21 identificadores con sufijos (por ejemplo `t15b`, `t36f`…`t36ab`).
- Los tres snapshots no contienen `t184–t191`; esas 8 tareas siguen solo en `tracker/TRACKER_DELTA_t184-t191.md` y `FEATURE_MINECRAFT_BUILDS.md`. Total conceptual si se integran: 191, pero el tracker publicado aún muestra 183.
- `tracker/index.html` muestra 183 tareas y tiene 16 casillas iniciales en `DEFAULT_DONE` (`t1–t13`, `t34`, `t52`, `t70`). Son valores iniciales cuando no hay datos locales; no prueban el progreso real guardado en el navegador de Claude ni en otra instancia.
- GitHub no contiene el estado vivo de `localStorage`/ `window.storage`; no se puede deducir desde los snapshots qué casillas ya marcó Adri en Claude.
- No se ha modificado la interfaz ni el almacenamiento del tracker durante esta actualización.

### Tracker original de Adri — fuente de verdad para las casillas de Claude (TXT recibido 2026-12-14)

Este archivo original es una versión consolidada en texto, distinta de los snapshots interactivos JSX/HTML archivados en `tracker/`. El original incluye también las ocho tareas adicionales de análisis de mods y guías de construcción en la Fase 8. Los snapshots del repositorio siguen teniendo 183 tareas; el original consolidado contiene 191 (183 + 8). **Para decidir qué casillas marcar en la instancia de Claude que usa este original, prevalecen las marcas ✓ del TXT de Adri.** El TXT no asigna IDs; no usar automáticamente IDs como `t15b` o `t87` para referirse a sus filas.

Recuento del original, siguiendo los contadores de fase y sus marcas:

| Fase | Completadas | Total | Pendientes |
|------|------------:|------:|-----------:|
| 1 — Base VM | 16 | 16 | 0 |
| 1B — Hermes Agent + Personalidad | 10 | 11 | 1 |
| 2 — Lovable Frontend + SEO | 29 | 30 | 1 |
| 2B — Diseño Premium y UX | 11 | 11 | 0 |
| 2C — Diseño 3D + Logo | 7 | 7 | 0 |
| 2D — Seguridad Web | 9 | 9 | 0 |
| 3 — Memoria Persistente | 9 | 10 | 1 |
| 4 — Infraestructura y Monitorización | 8 | 8 | 0 |
| 5 — Agente e Investigación | 5 | 5 | 0 |
| 6 — Voz, Visión, Imágenes y Antivirus | 2 | 14 | 12 |
| 7 — Integraciones personales y Gaming | 0 | 5 | 5 |
| 8 — Servidores Minecraft + Crossplay | 0 | 16 | 16 |
| 9 — VPS 24/7 + Dokploy + Anti-DDoS | 0 | 17 | 17 |
| 10 — Preparación para el mercado | 0 | 14 | 14 |
| 11 — Independización del stack | 0 | 8 | 8 |
| 12 — Personalización del sistema | 0 | 10 | 10 |
| **Total** | **105** | **191** | **86** |

Tareas sin marca ✓ que el original deja pendientes en las primeras fases: conexión de WhatsApp con Hermes (Fase 1B), ocultar el badge “Edit with Lovable” en producción (Fase 2), y descargar Qwen2.5:14b (Fase 3). En la Fase 6, Kokoro TTS y Whisper large-v3 ya tienen evidencia para estar marcados; quedan 12 tareas pendientes. Las fases 7–12 están completamente pendientes según el original.

**Instrucción de reconciliación:** conservar como completadas todas las tareas que ya aparecen marcadas en el TXT, incluidas las que puedan parecer antiguas o sospechosas: Adri aclara que esas tareas se realizaron anteriormente. No reabrirlas ni desmarcarlas por el mero hecho de que no se hayan repetido en esta sesión. El hito “Kokoro TTS instalado” ya estaba marcado; la escucha aprobada de `em_alex` aporta evidencia adicional y queda detallada en `KOKORO_TTS.md`, pero no requiere añadir otra casilla al original.

La versión interactiva archivada de 183 tareas y el delta de ocho elementos siguen conservados; no se modificó el código ni el almacenamiento local del tracker.

## Tareas del tracker con evidencia para actualizar en Claude

A partir de la documentación de este repositorio y las confirmaciones directas de Adri, estas tareas pueden marcarse como hechas si siguen pendientes en la instancia de Claude:

| ID | Tarea | Evidencia y límite |
|----|-------|-------------------|
| `t15b` | Regla de personalidad: no validar por defecto | Está incorporada en `SOUL.md` y `MEMORY.md`. |
| `t18` | `SOUL.md` de Draky creado en GitHub | El archivo canónico existe en el repo y `RESTORE.md` documenta su copia al runtime. |
| `t19` | `MEMORY.md` creado | Existe el documento curado en el repo; no confundirlo con la memoria viva de Hermes. |
| `t36` | Lovable conectado a Open WebUI backend real | Confirmado directamente por Adri en la conversación; no implica que Kokoro/Hermes ya estén integrados en Lovable. |
| `t84` | Control básico del PC habilitado | La apertura de Konsole desde Hermes en KDE/Wayland está documentada como verificada. Las ampliaciones Brave/Steam/Dolphin/AppIDs aún no tienen pruebas individuales documentadas. |
| `t85` | MCP servers conectados a Hermes | `lab-fs` se probó correctamente; `recovery_fs` aparece habilitado. Herramientas de filesystem limitadas a lectura. |
| `t86` | Subagentes: hasta 3 simultáneos | Pruebas de 2 y 3 especialistas simultáneos auditadas y validadas en modo solo lectura (`AGENT_TEAM.md`). |
| `t87` | Kokoro TTS instalado (voz personalizada de dragón) | Contenedor/API disponibles y voz `em_alex` generada, transferida y aprobada auditivamente por Adri. Se completa solo la capa VM. |

No marcar todavía `t20` basándose únicamente en `memory/2026-10-02.md`: el repositorio tiene esa nota, pero `RESTORE.md` distingue la memoria documental de la memoria viva que Hermes utiliza en runtime. Tampoco marcar `t17`, `t21–t26`, `t70–t73`, `t82–t83` ni etapas de integración voz/web por deducción: falta evidencia directa suficiente o los requisitos del tracker no están completos.

## Mensaje para la siguiente IA

1. **Arquitectura web/móvil:** leer `DRACKY_WEB_MOBILE_INTEGRATION.md`. Adri quiere que cada capacidad construida en la VM (por ejemplo Kokoro y agentes Hermes) pueda utilizarse desde Lovable y la futura app móvil a través de una capa de integración común. Distinguir siempre VM → API → interfaz; no declarar completa una función solo porque opere en la VM.
2. La web Lovable está conectada actualmente a Open WebUI; Kokoro y los agentes no están integrados en la web. No asumir detalles internos del repo Lovable ni de su backend.
3. La siguiente acción es pedir/esperar autorización de Adri para auditar el repo privado `dracky` en **solo lectura**. No editar ni desplegarlo. Esta actualización solo modificó `ai-bridge`.
4. No diseñar acceso remoto abriendo puertos de servicios internos. Revisar firewall, Docker, Tailscale/Funnel/Serve y limitar el puerto 8880; no exponerlo públicamente.
5. No volver a comparar voces: Adri eligió y aprobó auditivamente `em_alex` con el filtro 0.78/0.92. La muestra `dracky-20261214-175810-smaugish.wav` ya se transfirió y escuchó. Siguiente paso: revisar el script y, con aprobación para ese cambio, alinear el default de `em_santa` a `em_alex`; no se ha modificado aún.
6. Auditoría de espacio Kokoro completada: voces 37 MB (72 archivos), `em_alex.pt` 512 KB, modelos 335 MB e imagen Docker 4,87 GB. Mantener todos los archivos de voz por ahora; no ejecutar borrados ni `docker prune` para recuperar solo ~36,5 MB.
7. Si se trabaja en el tracker, integrar t184–t191 en JSX e HTML y verificarlo. Los snapshots actuales contienen 183 tareas únicas; corregir cualquier documento que repita el recuento erróneo de 162.
8. No tocar `~/.hermes/config.yaml`, permisos, infraestructura, red ni el repo privado `dracky` sin OK. No integrar voz automáticamente sin autorización de Adri.

La implementación Minecraft, el cableado voz→chat y la integración web/móvil continúan pendientes. Kokoro t87 está completada en la capa VM y la voz `em_alex` ha sido aprobada auditivamente. Queda alinear el default del script (aún `em_santa`) tras revisar su contenido.


## Limpieza de pruebas WAV locales — 2026-12-14

Adri eliminó directamente desde CachyOS, sin papelera, los dos WAV antiguos con `em_santa` mediante `rm -f -- "$HOME/dracky-20261214-174924-smaugish.wav" "$HOME/dracky-20261214-174956-smaugish.wav"`. Verificación posterior: solo quedan `dracky-20261214-175810-smaugish.wav` (prueba nueva con `em_alex`) y `dracky-smaugish-078.wav` (referencia oficial). No se tocaron snapshots, Btrfs, Snapper, papelera ni backups. `rm` no garantiza borrado forense en SSD/Btrfs. Detalle en `KOKORO_TTS.md`.


## Mantenimiento de CachyOS — Snapper/Btrfs (2026-12-15)

- Adri autorizó retirar snapshots antiguos para reducir ocupación. Diagnóstico previo: snapshots #6 y #49–#98; el #6 era `Fresh CachyOS Installation` con `important=yes`; #97–98 eran el par pre/post más reciente.
- Ejecutado `sudo snapper -c root delete --sync 49-96`. Resultado verificado con `snapper -c root list`: se conservan #6, #97 y #98. Los snapshots #49–#96 desaparecieron de la lista.
- Espacio tras la limpieza: `df -h /` = 212G total, 165G usados, 45G disponibles, 79%; Btrfs = 164,70 GiB usados y 44,61 GiB libres estimados. Antes: 35G en df y 34,19 GiB libres por Btrfs. Mejora aproximada: +10G según df.
- `btrfs qgroup show -reF /` confirmó que las cuotas no están habilitadas; no se activaron.
- Adri ejecutó `sudo snapper -c root set-config "NUMBER_LIMIT=2" "NUMBER_LIMIT_IMPORTANT=1"`. La lectura posterior con `get-config` aún está pendiente. Los límites normal e importante se contabilizan independientemente; no significan dos snapshots totales.
- No se tocaron particiones, subvolúmenes, Limine, Windows, VM Dracky ni datos de usuario.


## Verificación final de limpieza automática Snapper — 2026-12-15

Adri compartió la salida de `snapper -c root get-config`: `NUMBER_LIMIT=2`, `NUMBER_LIMIT_IMPORTANT=1`, `NUMBER_CLEANUP=yes` y `NUMBER_MIN_AGE=1800` están persistidos. `systemctl is-enabled snapper-cleanup.timer` devolvió `enabled`; `systemctl is-active snapper-cleanup.timer` devolvió `active`. `systemctl list-timers --all` mostró el temporizador con próxima ejecución programada y el servicio `snapper-cleanup.service`. La limpieza automática queda habilitada; no se modificaron más valores ni servicios.
