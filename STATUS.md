# STATUS — Dracky / lab / CachyOS

> **Regla doble agente:** STATUS + LOG en cada avance.
> **NO** tocar repo `dracky` sin OK de Adri.

## Última mano

- **Quién:** Grok
- **Cuándo:** 2026-11-29
- **Qué:** Adri elige **control del PC con permisos** (Cachy). Vía **B**: Hermes en VM → SSH a `adriano@100.99.177.2` + script allowlist en Cachy. En curso setup.

## Control PC (en curso)

| Paso | Estado |
|------|--------|
| SSH Cachy → VM | ✅ |
| SSH VM → Cachy (clave) | 🔄 |
| Script allowlist `draky-host` en Cachy | 🔄 |
| Probar 2–3 acciones seguras | ⬜ |
| Cablear skill Hermes | ⬜ |

**Reglas de permiso:** solo comandos de la lista; nada de `rm -rf`, `mkfs`, `dd`, shutdown sin confirmación humana explícita en chat.

## Red

| Nodo | IP |
|------|-----|
| Cachy adriano | 100.99.177.2 |
| VM adri | 100.66.109.25 |

## Mensaje para la siguiente IA

Implementando puente B + allowlist. Seguir CONTROL_PC.md si existe.
