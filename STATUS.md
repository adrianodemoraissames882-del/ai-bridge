# STATUS — Dracky / lab / CachyOS

> **Regla doble agente:** STATUS + LOG en cada avance.
> **NO** tocar repo `dracky` (Lovable) sin OK explícito de Adri.

## Última mano

- **Quién:** Grok
- **Cuándo:** 2026-12-03
- **Qué:** **Control PC 100% cerrado.** Hermes abre Konsole real en el escritorio Cachy (Wayland). Instantánea VirtualBox creada por Adri.

## Control PC — capas verificadas ✅

| Capa | Qué es | Estado |
|------|--------|--------|
| SSH Tailscale VM→Cachy | `adriano@100.99.177.2` | ✅ |
| Allowlist host | `/home/adriano/bin/draky-host` | ✅ |
| Atajo VM | `~/bin/pc` | ✅ |
| GUI Wayland | `systemd-run --user` + DBUS/XDG | ✅ |
| Skill Hermes | `control-pc` v1.1 | ✅ |
| Prueba agente | Hermes chat → open konsole | ✅ ventana nueva |
| Instantánea VB | lab-ok control-pc GUI | ✅ (Adri) |

Nombre oficial script: **draky-host** (una k).

## Qué puede hacer Draky/Hermes con el PC (allowlist)

| Acción | Comando |
|--------|---------|
| Estado (host, RAM, disco, uptime) | `~/bin/pc status` |
| Listar HOME o subcarpeta relativa | `~/bin/pc ls .` / `ls Documentos` |
| Abrir **nueva** Konsole | `~/bin/pc open konsole` |
| Abrir Firefox | `~/bin/pc open firefox` |
| Abrir Dolphin | `~/bin/pc open dolphin` |
| Abrir VS Code / Codium | `~/bin/pc open code` |
| Script en `~/DrakyHost/allowed/` | `~/bin/pc run-script NOMBRE` |
| Ayuda | `~/bin/pc help` |

**Prohibido por diseño:** rm, sudo, shell libre, rutas con `..`, shutdown, etc.

## Fase 5 — Agente e Investigación

| # | Tarea | Estado |
|---|--------|--------|
| 1 | Investigador autónomo | ✅ |
| 2 | MCP servers | ⬜ |
| 3 | Subagentes ×2 | ⬜ |
| 4 | Control básico del PC | ✅ **completo + GUI** |
| 5 | Open WebUI Tools | ⬜ opcional |

## Mensaje para la siguiente IA

Control PC no reabrir salvo regresión. Siguiente lógico: MCP read-only o subagentes (RAM de la VM). Instantánea ya hecha.
