# STATUS — Dracky / lab / CachyOS

> **Regla doble agente:** STATUS + LOG en cada avance.
> **NO** tocar repo `dracky` (Lovable) sin OK explícito de Adri.

## Última mano

- **Quién:** ChatGPT (OpenAI)
- **Cuándo:** 2026-12-14
- **Qué:** Documentada en `DRACKY_WEB_MOBILE_INTEGRATION.md` la dirección de arquitectura acordada con Adri: una infraestructura común en la VM para Lovable y la futura app móvil, API central como capa de integración, reutilización de Kokoro y Hermes/agentes, Open WebUI como conexión actual/laboratorio durante transición, PWA primero y regla de tres etapas (VM → API → interfaz). Solo se actualizó `ai-bridge`; no se inspeccionó, modificó ni desplegó el repo privado `dracky`, ni se cambiaron servicios o red.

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
| t87 — Kokoro TTS | 🟡 Motor Docker instalado y voz definitiva elegida (`em_alex` + filtro 0.78/0.92). Script creado; falta validar su salida procesada tras instalar FFmpeg y completar el flujo de respuesta de Dracky |
| Voz base oficial | ✅ Elegida por Adri: `em_alex` procesada con `asetrate=24000*0.78,aresample=24000,atempo=0.92` (`dracky-smaugish-078.wav`) |
| Respuesta automática por voz en chat | ⬜ Pendiente; no integrado con Hermes/Open WebUI/web |
| No tocar repo privado `dracky` (Lovable) | ✅ Sigue vigente |

## Fase 6 — Voz, visión, imágenes y antivirus (actualización 2026-12-14)

| Elemento | Estado real |
|----------|-------------|
| Kokoro en Docker + endpoint | ✅ Arranca en CPU; logs con modelo calentado y 72 voice packs |
| API de voces | ✅ Consulta devolvió lista con `em_alex` y `em_santa` |
| MP3 de prueba con `em_santa` | ✅ Generado (38.060 bytes); no consta escuchado |
| Script `~/bin/dracky-tts.sh` | ✅ Creado; ejecutado antes de instalar FFmpeg y generó solo MP3 crudo |
| FFmpeg en VM | ✅ Instalación APT terminó correctamente el 2026-12-14 |
| WAV Smaugish generado por el script después de FFmpeg | ⬜ Pendiente de validar (la muestra definitiva ya existe; no repetir la comparación de voces) |
| Voz oficial definitiva | ✅ Seleccionada por Adri: `em_alex` + filtro 0.78/0.92 |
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
5. No volver a comparar voces: Adri ya eligió `em_alex` procesada con el filtro 0.78/0.92. El siguiente trabajo TTS es alinear el valor por defecto de `dracky-tts.sh` con esa elección y validar el pipeline tras FFmpeg, sin sustituir ni borrar la muestra de referencia.
6. Si se trabaja en el tracker, integrar t184–t191 en JSX e HTML y verificarlo; actualmente solo están en el delta y en los docs.
7. No tocar `~/.hermes/config.yaml`, permisos, infraestructura, red ni el repo privado `dracky` sin OK. No integrar voz automáticamente sin autorización de Adri.

La implementación Minecraft, el cableado voz→chat y la integración web/móvil continúan pendientes.
