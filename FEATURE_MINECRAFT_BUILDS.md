# FEATURE — Minecraft builds + análisis de mods (Dracky)

**Estado:** aprobado en diseño y en tracker (t184–t191). Implementación pendiente.
**Fase:** 8 — Servidores Minecraft + Crossplay (ampliación).
**Fecha:** 2026-12-09
**Solicitado por:** Adri

## Objetivo

Que Dracky haga algo parecido a WBuilds / Bloxelizer (guías **capa a capa** / bloque a bloque) y, además:

1. El usuario **pega o sube el archivo del mod** (`.jar` / `.zip`) en el chat.
2. Dracky **lee el mod sin ejecutarlo** y extrae un catálogo de bloques (ids, nombres, uso sugerido).
3. Las guías de construcción pueden usar **vanilla + bloques del mod** → catálogo de estructuras más amplio.

## Tareas tracker

| ID | Descripción |
|----|-------------|
| t184 | Skill análisis de mods → `blocks.json` |
| t185 | Comando `/mod analyze` con adjunto |
| t186 | Generador de guías vanilla capa a capa |
| t187 | Guías con bloques de mods indexados |
| t188 | Plantillas (casa, torre, granja…) + paleta |
| t189 | Lista de materiales exacta (ids) |
| t190 | Export opcional Litematica / Bedrock structure |
| t191 | Documentar límites (no ejecutar mods; ofuscación) |

## Flujo previsto

```
Usuario adjunta decorative_mod.jar
  → /mod analyze
  → sandbox: listar assets/blockstates + lang
  → mods/<nombre>/blocks.json
Usuario: "casa 9x11, 2 plantas, usa pilares del mod"
  → guía capas Y=0…N + materiales
```

## Límites

- No ejecutar el bytecode del mod en la VM.
- Catálogo incompleto si el mod está ofuscado o sin assets claros.
- Builds generadas = plantillas + paleta; no 650 builds humanas curadas de golpe.

## Dependencias

- Hermes + skill filesystem (lab).
- No requiere server Minecraft vivo para t184–t189.
- Server (t106+) entra al aplicar builds en mundo real.

## Referencias de producto (inspiración, no dependencia)

- Bloxelizer (layer-by-layer)
- WBuilds (paso a paso + materiales)
