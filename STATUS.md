# STATUS — Dracky / lab / CachyOS

> **Regla doble agente:** STATUS + LOG en cada avance.
> **NO** tocar repo `dracky` (Lovable) sin OK explícito de Adri.

## Última mano

- **Quién:** ChatGPT (OpenAI)
- **Cuándo:** 2026-12-14
- **Qué:** Revisados los documentos y el tracker completo de `ai-bridge`; actualizada la documentación de TTS tras la escucha final de Adri. La muestra `dracky-20261214-175810-smaugish.wav`, generada con `em_alex`, fue transferida a CachyOS y reproducida con `ffplay`; Adri confirmó que le gusta. Se cierra la selección de voz: `em_alex` + filtro `asetrate=24000*0.78,aresample=24000,atempo=0.92`. `t87` queda completada en la capa VM. El default de `~/bin/dracky-tts.sh` sigue siendo `em_santa`; revisarlo y cambiarlo a `em_alex` queda pendiente, sin modificarlo en esta actualización. En CachyOS se eliminaron con `rm -f` los dos WAV antiguos con `em_santa`; se verificó que siguen la muestra `dracky-20261214-175810-smaugish.wav` y la referencia `dracky-smaugish-078.wav`. Se corrigió el recuento documental del tracker: 183 tareas únicas en snapshots JSX/HTML; `t184–t191` siguen fuera del tracker interactivo. Solo se actualizaron documentos de `ai-bridge`; no se tocó VM, Docker, script, red ni repo privado `dracky`.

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
| t87 — Kokoro TTS | ✅ Completada en capa VM: contenedor/API disponibles, WAV generado con `em_alex`, transferido a CachyOS y escuchado/aprobado por Adri. Pendiente alinear default del script (aún `em_santa`) e integrar la respuesta por voz en chat/API/web/móvil |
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
| WAV Smaugish | ✅ Generados y transferidos. Adri reprodujo `dracky-20261214-175810-smaugish.wav` con `ffplay` y confirmó que le gusta. Se conservaron esa prueba y `dracky-smaugish-078.wav`; los dos WAV antiguos `em_santa` se eliminaron con `rm -f` y se verificó la lista restante |
| Espacio de voces Kokoro | ✅ 72 archivos = 37 MB; `em_alex.pt` = 512 KB; modelos = 335 MB; imagen Kokoro = 4,87 GB. No se borran voces: ahorro estimado ~36,5 MB, no compensa |
| Voz oficial definitiva | ✅ Seleccionada y validada auditivamente por Adri: `em_alex` + filtro 0.78/0.92. El default del script sigue en `em_santa`; queda alinearlo tras revisar el archivo |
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

## Tracker — estado verificado 2026-12-14

- App interactiva archivada: `tracker/index.html`; progreso local en el navegador mediante `localStorage`.
- Fuente React archivada: `tracker/DrakyTracker-v14.jsx`; copia con candidatos: `tracker/DrakyTracker-v14-candidates.jsx`.
- **Recuento corregido:** JSX original, JSX con candidatos e HTML contienen **183 tareas únicas** (12 fases numeradas / 16 bloques). La afirmación anterior de 162 tareas era errónea: contaba solo la secuencia base t1–t162 e ignoraba 21 identificadores con sufijos (por ejemplo `t15b`, `t36f`…`t36ab`).
- Los tres snapshots no contienen `t184–t191`; esas 8 tareas siguen solo en `tracker/TRACKER_DELTA_t184-t191.md` y `FEATURE_MINECRAFT_BUILDS.md`. Total conceptual si se integran: 191, pero el tracker publicado aún muestra 183.
- `tracker/index.html` muestra 183 tareas y tiene 16 casillas iniciales en `DEFAULT_DONE` (`t1–t13`, `t34`, `t52`, `t70`). Son valores iniciales cuando no hay datos locales; no prueban el progreso real guardado en el navegador de Claude ni en otra instancia.
- GitHub no contiene el estado vivo de `localStorage`/ `window.storage`; no se puede deducir desde los snapshots qué casillas ya marcó Adri en Claude.
- No se ha modificado la interfaz ni el almacenamiento del tracker durante esta actualización.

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
