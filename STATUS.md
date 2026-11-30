# STATUS — Dracky / lab / CachyOS

> **Regla doble agente:** STATUS + LOG en cada avance.
> **NO** tocar repo `dracky` sin OK de Adri.

## Última mano

- **Quién:** Grok
- **Cuándo:** 2026-11-30
- **Qué:** Cablear **Hermes skill `control-pc`** → solo comandos `draky-host` vía SSH a Cachy. Control PC verificado; skill en curso en VM (`~/.hermes/skills/draky/control-pc/`).

## Control PC

| Capa | Estado |
|------|--------|
| SSH + `draky-host` allowlist | ✅ verificado |
| Skill Hermes `control-pc` | 🔄 instalar en VM |
| Nombre wrapper | **draky-host** (no dracky-host) |

### Invocación canónica (VM)

```bash
ssh adriano@100.99.177.2 'bash /home/adriano/bin/draky-host status|ls|open|run-script|help …'
```

O wrapper local: `~/bin/pc` → mismos args.

## Fase 5

| Tarea | Estado |
|--------|--------|
| Investigador | ✅ |
| Control PC | ✅ infra + 🔄 Hermes |
| MCP | ⬜ |
| Subagentes | ⬜ |
| WebUI Tools | ⬜ final |

## Mensaje para la siguiente IA

Skill path: `~/.hermes/skills/draky/control-pc/SKILL.md`. Solo terminal + SSH a draky-host.
