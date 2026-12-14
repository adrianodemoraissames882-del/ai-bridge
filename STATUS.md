# STATUS — Dracky / lab / CachyOS

> **Regla doble agente:** STATUS + LOG en cada avance.
> **NO** tocar repo `dracky` (Lovable) sin OK explícito de Adri.

## Última mano

- **Quién:** ChatGPT (OpenAI)
- **Cuándo:** 2026-12-14
- **Qué:** Revisado el estado real de Kokoro a partir de las salidas de la VM. Documentados el contenedor, el endpoint, las voces, el script `dracky-tts.sh`, la instalación posterior de FFmpeg y el siguiente test pendiente en `KOKORO_TTS.md`. También se corrigió la discrepancia del tracker t184–t191: el delta y la feature están en el repo, pero esos IDs no están integrados en los snapshots actuales `tracker/DrakyTracker-v14.jsx` ni `tracker/index.html`.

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
| t87 — Kokoro TTS | ✅ Motor Docker instalado y API de voces/prosa probada; voz Smaugish de referencia elegida como muestra. Script de respuesta nuevo creado; **pipeline del script tras instalar FFmpeg pendiente de volver a probar** |
| Voz base oficial | ⬜ Pendiente de comparar la referencia anterior basada en `em_alex` con una muestra procesada de `em_santa` |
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
| WAV Smaugish generado por el script después de FFmpeg | ⬜ Pendiente |
| Voz oficial definitiva | ⬜ Pendiente de comparar muestras procesadas |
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
- **Verificación del 2026-12-14:** ni el JSX ni el HTML actuales contienen los IDs t184–t191. Esas tareas están en el delta y en la documentación, pero todavía deben integrarse realmente en ambos archivos. No afirmar lo contrario.
- Las copias del repo no contienen el progreso vivo que pudiera estar guardado en el navegador o en otro artefacto.

## Mensaje para la siguiente IA

1. Leer `KOKORO_TTS.md` y continuar en la VM ejecutando el script **después** de la instalación de FFmpeg. Probar primero `DRACKY_VOICE=em_alex`, porque la muestra Smaugish que Adri eligió procedía de esa voz; comparar `em_santa` después.
2. No afirmar que el nuevo WAV existe hasta ver el resultado del script y su tamaño. Para SCP desde Fish, citar el argumento remoto entre comillas.
3. Revisar la exposición del puerto 8880 antes de dar acceso a clientes remotos.
4. Si se trabaja en el tracker, integrar t184–t191 en JSX e HTML y verificarlo; actualmente solo están en el delta y en los docs.
5. No tocar `~/.hermes/config.yaml`, permisos, infraestructura, ni el repo privado `dracky` (Lovable) sin OK. No integrar voz automáticamente sin autorización de Adri.

La implementación Minecraft y el cableado voz→chat continúan pendientes.
