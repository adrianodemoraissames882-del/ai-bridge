# STATUS — Dracky / lab / CachyOS

> **Regla doble agente:** STATUS + LOG en cada avance.
> **NO** tocar repo `dracky` (Lovable) sin OK explícito de Adri.

## Última mano

- **Quién:** Grok (xAI)
- **Cuándo:** 2026-12-09
- **Qué:** Añadidas al tracker (Fase 8) tareas **t184–t191**: guías de construcción Minecraft capa a capa + análisis de mods desde el chat. Documentado en `FEATURE_MINECRAFT_BUILDS.md`. Actualizados `tracker/DrakyTracker-v14.jsx`, `tracker/index.html`, STATUS y LOG.

## Decisiones de Adri — 2026-12-09

| Decisión | Estado |
|----------|--------|
| Integrar guías paso a paso tipo WBuilds/Bloxelizer en Dracky | ✅ Aprobado (diseño + tracker) |
| Pegar/subir archivo de mod (.jar/.zip) al chat y que Dracky lo lea | ✅ Aprobado (catálogo de bloques, **sin ejecutar** el mod) |
| Catálogo ampliado de estructuras con bloques del mod | ✅ Aprobado |
| Implementación código en lab | ⬜ Pendiente (no iniciada) |

## Decisiones previas relevantes

| Decisión | Estado |
|----------|--------|
| Equipo de 4 (Orquestador + Documentación + Programación + Investigación) | ✅ Oficial; operación inicial **solo lectura** |
| t87 — TTS Kokoro | ✅ Contenedor `kokoro-tts` probado (WAV OK, ~1–2 s); Chatterbox fase 2 |
| No tocar repo privado `dracky` (Lovable) | ✅ Sigue vigente |

## Fase 8 — Minecraft (ampliación 2026-12-09)

Además de t106–t113 (servers + crossplay), pendientes nuevas:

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

Detalle: `FEATURE_MINECRAFT_BUILDS.md`

## Tracker

- App: `tracker/index.html` (progreso en `localStorage`).
- Fuente: `tracker/DrakyTracker-v14.jsx` (incluye t184–t191).

## Mensaje para la siguiente IA

No tocar `config.yaml` ni repo `dracky` sin OK. Tracker actualizado con t184–t191. Feature Minecraft builds documentada; **implementación aún no empezada**. Claude debe sincronizar su tracker app con estas tareas al recibir el prompt de Adri.
