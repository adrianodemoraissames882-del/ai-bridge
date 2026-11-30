# STATUS — Dracky / lab / CachyOS

> **Regla doble agente:** STATUS + LOG en cada avance.
> **NO** tocar repo `dracky` (Lovable) sin OK de Adri.

## Última mano

- **Quién:** Grok
- **Cuándo:** 2026-11-30
- **Qué:** Adri confirma **status, ls y open konsole** OK desde la VM. Control básico del PC (Cachy) con allowlist = **hecho**. Wrapper: **`draky-host`** (no dracky-host).

## Fase 5 — Agente e Investigación

| # | Tarea | Estado |
|---|--------|--------|
| 1 | Investigador autónomo | ✅ |
| 2 | MCP servers Hermes | ⬜ |
| 3 | Subagentes (×2) | ⬜ |
| 4 | **Control básico del PC** | ✅ **Verificado 2026-11-30** |
| 5 | Open WebUI Tools | ⬜ final / opcional |

## Control PC (vía B) ✅ VERIFICADO

| Prueba | Resultado |
|--------|-----------|
| `status` | OK |
| `ls .` | OK (lista HOME Cachy) |
| `open konsole` | OK (confirmado Adri) |

**Nombre script:** `draky-host` (una k) — ruta `/home/adriano/bin/draky-host`

### Comandos canónicos (VM → Cachy)

```bash
ssh adriano@100.99.177.2 'bash /home/adriano/bin/draky-host status'
ssh adriano@100.99.177.2 'bash /home/adriano/bin/draky-host ls .'
ssh adriano@100.99.177.2 'bash /home/adriano/bin/draky-host open konsole'
ssh adriano@100.99.177.2 'bash /home/adriano/bin/draky-host open firefox'
ssh adriano@100.99.177.2 'bash /home/adriano/bin/draky-host help'
```

## Red

| Nodo | IP |
|------|-----|
| Cachy adriano | 100.99.177.2 |
| VM adri | 100.66.109.25 |

## Pendiente

1. Cablear **Hermes** para usar solo `draky-host` (skill/shell).
2. MCP read-only.
3. Subagentes ×2 + RAM.

## Mensaje para la siguiente IA

Control PC verificado. Siguiente lógico: skill Hermes → `draky-host`. Nombre: draky-host no dracky-host.
