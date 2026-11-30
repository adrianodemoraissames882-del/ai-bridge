# STATUS — Dracky / lab / CachyOS

> **Regla doble agente:** STATUS + LOG en cada avance.
> **NO** tocar repo `dracky` sin OK de Adri.

## Última mano

- **Quién:** Grok
- **Cuándo:** 2026-11-30
- **Qué:** Puente **SSH VM→Cachy OK** (`echo OK-from-vm`). Fallo al invocar `~/bin/draky-host`: Cachy usa **fish**; error `fish: Unknown command`. Fix: invocar con `bash ~/bin/draky-host …` y verificar que el script exista y tenga shebang.

## Control PC (vía B)

| Paso | Estado |
|------|--------|
| SSH Cachy → VM | ✅ |
| SSH VM → Cachy | ✅ `OK-from-vm` |
| Clave VM en authorized_keys Cachy | ✅ |
| Script `~/bin/draky-host` | 🔄 existe (nano) pero fish no lo ejecuta bien |
| Pruebas status/ls/open | ⬜ tras fix bash |
| Skill Hermes | ⬜ |

## Red

| Nodo | IP | User |
|------|-----|------|
| Cachy | 100.99.177.2 | adriano (shell fish) |
| VM | 100.66.109.25 | adri |

## Mensaje para la siguiente IA

Usar `ssh adriano@100.99.177.2 'bash $HOME/bin/draky-host status'`. Comprobar `ls -la ~/bin/draky-host` en Cachy.
