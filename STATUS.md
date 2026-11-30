# STATUS — Dracky / lab / CachyOS

> **Regla doble agente:** STATUS + LOG en cada avance.
> **NO** tocar repo `dracky` (Lovable) sin OK de Adri.

## Última mano

- **Quién:** Grok
- **Cuándo:** 2026-11-30
- **Qué:** **Control PC vía B OPERATIVO.** VM → Cachy ejecuta allowlist. Nombre oficial del wrapper: **`draky-host`** (una k). No usar `dracky-host`. Script en `/home/adriano/bin/draky-host`. Prueba `ls .` OK desde VM.

## Control PC (vía B) ✅

| Paso | Estado |
|------|--------|
| SSH Cachy → VM | ✅ |
| SSH VM → Cachy | ✅ |
| Wrapper en host real 100.99.177.2 | ✅ `/home/adriano/bin/draky-host` |
| Prueba `status` / `ls` | ✅ `ls .` listó HOME |
| `open` (GUI) | ⬜ probar |
| Skill Hermes | ⬜ siguiente |

### Nombre (importante)

| Correcto | Incorrecto |
|----------|------------|
| **draky-host** | dracky-host |

Producto/personalidad puede escribirse Draky/Dracky en docs; el **binario/script** es siempre `draky-host`.

### Invocación desde VM

```bash
ssh adriano@100.99.177.2 'bash /home/adriano/bin/draky-host status'
ssh adriano@100.99.177.2 'bash /home/adriano/bin/draky-host ls .'
ssh adriano@100.99.177.2 'bash /home/adriano/bin/draky-host open konsole'
ssh adriano@100.99.177.2 'bash /home/adriano/bin/draky-host help'
```

## Red

| Nodo | IP | Hostname |
|------|-----|----------|
| Cachy | 100.99.177.2 | cachyos-x8664 (Tailscale: cachyos-x8664-1) |
| VM | 100.66.109.25 | dracky-1 |

## Pendiente

1. Probar `open konsole` / `open firefox` (puede necesitar DISPLAY).
2. Cablear Hermes para llamar solo a `draky-host`.
3. MCP read-only (Fase 5).

## Mensaje para la siguiente IA

Control host OK. Script = **draky-host** (no dracky-host). Siguiente: Hermes skill + opcional DISPLAY para open.
