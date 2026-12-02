# STATUS — Dracky / lab / CachyOS

> **Regla doble agente:** STATUS + LOG en cada avance.
> **NO** tocar repo `dracky` sin OK de Adri.

## Última mano

- **Quién:** Grok
- **Cuándo:** 2026-12-02
- **Qué:** **Skill Hermes `control-pc` VERIFICADO.** Chat: “¿Cómo está el PC? o Abre konsole” → skill_view + `~/bin/pc status` + `~/bin/pc open konsole` → respuesta correcta. Fase 5 control PC cerrado a nivel agente.

## Control PC (completo) ✅

| Capa | Estado |
|------|--------|
| SSH VM ↔ Cachy | ✅ |
| `/home/adriano/bin/draky-host` | ✅ |
| `~/bin/pc` en VM | ✅ |
| Skill `~/.hermes/skills/draky/control-pc/` | ✅ enabled |
| Prueba en `hermes chat` | ✅ status + open konsole |

Nombre: **draky-host** (una k).

## Fase 5 — Agente e Investigación

| # | Tarea | Estado |
|---|--------|--------|
| 1 | Investigador autónomo | ✅ |
| 2 | MCP servers | ⬜ |
| 3 | Subagentes ×2 | ⬜ |
| 4 | Control básico del PC | ✅ **agente + allowlist** |
| 5 | Open WebUI Tools | ⬜ final / opcional |

## Pendiente lógico

1. MCP read-only (opcional).
2. Subagentes + RAM.
3. Instantánea VirtualBox “lab-ok-control-pc”.

## Mensaje para la siguiente IA

Control PC vía Hermes OK. No reabrir unless regression. Siguiente: MCP o subagentes según prioridad Adri.
