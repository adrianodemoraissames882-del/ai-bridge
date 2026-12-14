# STATUS — Dracky / lab / CachyOS

> **Regla doble agente:** STATUS + LOG en cada avance.
> **NO** tocar repo `dracky` (Lovable) sin OK explícito de Adri.

## Última mano

- **Quién:** ChatGPT (OpenAI)
- **Cuándo:** 2026-12-14
- **Qué:** Documentada la arquitectura común VM→API→Lovable/PWA Android y, además, validado el pipeline TTS después de instalar FFmpeg: dos WAV generados por `dracky-tts.sh` con el valor por defecto actual `em_santa` y transferidos con SCP a CachyOS. El intento anterior de `ffplay` pasó dos archivos a la vez por el comodín y por eso falló; no era un fallo de generación. Después, Adri ejecutó `DRACKY_VOICE=em_alex dracky-tts.sh ...`: el script confirmó `em_alex` y creó `dracky-20261214-175810-smaugish.wav` (294 KiB; 24 kHz, mono, PCM s16le; 6,26 s). La generación con la voz oficial ya está validada; queda transferir y escuchar ese archivo concreto y alinear el valor por defecto del script (todavía `em_santa`). Auditoría de espacio en el contenedor Kokoro: 72 archivos de voz ocupan 37 MB, `em_alex.pt` ocupa 512 KB, el directorio de modelos 335 MB y la imagen Docker figura con 4,87 GB. Retirar las otras voces ahorraría solo ~36,5 MB, por lo que se decidió conservarlas y no alterar el contenedor. Solo se actualizó `ai-bridge`; no se tocó el script, la VM, Docker, la red ni el repo privado `dracky`.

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
| t87 — Kokoro TTS | 🟡 Motor Docker y API disponibles; FFmpeg genera WAV y SCP ya transfirió los archivos de prueba. También está validada la generación con la voz oficial `em_alex` (`dracky-20261214-175810-smaugish.wav`, 294 KiB, 6,26 s); falta transferir/escuchar esta muestra concreta, alinear el default del script (aún `em_santa`) y completar el flujo de respuesta de Dracky |
| Voz base oficial | ✅ Elegida por Adri: `em_alex` procesada con `asetrate=24000*0.78,aresample=24000,atempo=0.92` (`dracky-smaugish-078.wav`) |
| Paquetes de voces Kokoro | ✅ Auditoría: 72 archivos ocupan 37 MB; `em_alex.pt` pesa 512 KB. Se conservan las demás voces: borrarlas recuperaría solo ~36,5 MB y no compensa modificar la imagen |
| Respuesta automática por voz en chat | ⬜ Pendiente; no integrado con Hermes/Open WebUI/web |
| No tocar repo privado `dracky` (Lovable) | ✅ Sigue vigente |

## Fase 6 — Voz, visión, imágenes y antivirus (actualización 2026-12-14)

| Elemento | Estado real |
|----------|-------------|
| Kokoro en Docker + endpoint | ✅ Arranca en CPU; logs con modelo calentado y 72 voice packs |
| API de voces | ✅ Consulta devolvió lista con `em_alex` y `em_santa` |
| MP3 de prueba con `em_santa` | ✅ Generado (38.060 bytes); no consta escuchado |
| Script `~/bin/dracky-tts.sh` | ✅ Creado y ejecutado tras instalar FFmpeg; generó dos WAV además de los MP3 crudos. El valor por defecto actual es `em_santa` |
| FFmpeg en VM | ✅ Instalado; dos conversiones MP3→WAV completadas el 2026-12-14 |
| WAV Smaugish | ✅ Generados `dracky-20261214-174924-smaugish.wav` y `dracky-20261214-174956-smaugish.wav` con `em_santa` y transferidos a CachyOS. Generado también `dracky-20261214-175810-smaugish.wav` con `em_alex` (294 KiB, 6,26 s); falta transferir y escuchar esta muestra concreta. `ffplay` debe recibir un único archivo por ejecución |
| Espacio de voces Kokoro | ✅ 72 archivos = 37 MB; `em_alex.pt` = 512 KB; modelos = 335 MB; imagen Kokoro = 4,87 GB. No se borran voces: ahorro estimado ~36,5 MB, no compensa |
| Voz oficial definitiva | ✅ Seleccionada por Adri: `em_alex` + filtro 0.78/0.92. Generación con `DRACKY_VOICE=em_alex` validada el 2026-12-14; falta escuchar la nueva muestra y cambiar el default del script, que sigue en `em_santa` |
| Integración automática con Hermes/Open WebUI/web/HUD | ⬜ Pendiente |

Detalle y comandos de continuidad: `KOKORO_TTS.md`.

**No se ha instalado Whisper large-v3, LLaVA, ComfyUI/SDXL, CogVideoX, TripoSR ni las APIs antivirus en esta actualización.** Tampoco se ha cableado Kokoro al chat.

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

## Tracker — discrepancia que queda abierta

- App archivada: `tracker/index.html` (el progreso se guarda localmente).
- Fuente: `tracker/DrakyTracker-v14.jsx`.
- **Verificación del 2026-12-14:** los tres snapshots versionados (`tracker/index.html`, `tracker/DrakyTracker-v14.jsx` y `tracker/DrakyTracker-v14-candidates.jsx`) contienen 162 tareas únicas, t1–t162. Ninguno contiene t184–t191; esas ocho tareas solo están en el delta y la documentación.
- `tracker/index.html` conserva textos de contador codificados como «183 tareas» aunque el array de tareas contiene 162. Queda pendiente corregir el contador y decidir cómo integrar t184–t191.
- Las copias del repo no contienen el progreso vivo guardado en `window.storage`/`localStorage` del navegador; no se puede deducir desde Git qué casillas ha marcado Adri.

## Mensaje para la siguiente IA

1. **Arquitectura web/móvil:** leer `DRACKY_WEB_MOBILE_INTEGRATION.md`. Adri quiere que cada capacidad construida en la VM (por ejemplo Kokoro y agentes Hermes) pueda utilizarse desde Lovable y la futura app móvil a través de una capa de integración común. Distinguir siempre VM → API → interfaz; no declarar completa una función solo porque opere en la VM.
2. La web Lovable está conectada actualmente a Open WebUI; Kokoro y los agentes no están integrados en la web. No asumir detalles internos del repo Lovable ni de su backend.
3. La siguiente acción es pedir/esperar autorización de Adri para auditar el repo privado `dracky` en **solo lectura**. No editar ni desplegarlo. Esta actualización solo modificó `ai-bridge`.
4. No diseñar acceso remoto abriendo puertos de servicios internos. Revisar firewall, Docker, Tailscale/Funnel/Serve y limitar el puerto 8880; no exponerlo públicamente.
5. No volver a comparar voces: Adri ya eligió `em_alex` procesada con el filtro 0.78/0.92. Tras instalar FFmpeg, el script generó dos WAV con `em_santa` y el SCP los transfirió correctamente. Después se ejecutó con `DRACKY_VOICE=em_alex` y se generó `dracky-20261214-175810-smaugish.wav` (294 KiB, 24 kHz mono PCM s16le, 6,26 s): generación oficial validada. Siguiente paso: transferir y escuchar este archivo exacto; luego revisar y cambiar el default del script de `em_santa` a `em_alex`. Pasar un solo archivo cada vez a `ffplay`.
6. Auditoría de espacio Kokoro completada: voces 37 MB (72 archivos), `em_alex.pt` 512 KB, modelos 335 MB e imagen Docker 4,87 GB. Mantener todos los archivos de voz por ahora; no ejecutar borrados ni `docker prune` para recuperar solo ~36,5 MB.
7. Si se trabaja en el tracker, integrar t184–t191 en JSX e HTML y verificarlo; actualmente solo están en el delta y en los docs.
8. No tocar `~/.hermes/config.yaml`, permisos, infraestructura, red ni el repo privado `dracky` sin OK. No integrar voz automáticamente sin autorización de Adri.

La implementación Minecraft, el cableado voz→chat y la integración web/móvil continúan pendientes. El pipeline WAV tras FFmpeg está probado con `em_santa` y la generación con la voz oficial `em_alex`; falta escuchar la última muestra y alinear el default del script.


## Limpieza de pruebas WAV locales — 2026-12-14

Adri eliminó directamente desde CachyOS, sin papelera, los dos WAV antiguos con `em_santa` mediante `rm -f -- "$HOME/dracky-20261214-174924-smaugish.wav" "$HOME/dracky-20261214-174956-smaugish.wav"`. Verificación posterior: solo quedan `dracky-20261214-175810-smaugish.wav` (prueba nueva con `em_alex`) y `dracky-smaugish-078.wav` (referencia oficial). No se tocaron snapshots, Btrfs, Snapper, papelera ni backups. `rm` no garantiza borrado forense en SSD/Btrfs. Detalle en `KOKORO_TTS.md`.
