# STATUS — Dracky / lab / CachyOS

> **Regla doble agente:** STATUS + LOG en cada avance.
> **NO** tocar repo `dracky` (Lovable) sin OK explícito de Adri.

## Última mano

- **Quién:** Grok
- **Cuándo:** 2026-12-04
- **Qué:** **MCP lab-fs verificado.** Hermes chat usa tools MCP reales (list_allowed_directories, list_directory, search_files, read_text_file) sobre `/home/adri/dracky-lab`. 10 tools de lectura; escritura desactivada.

## MCP

| Servidor | Root / transport | Tools | Estado |
|----------|------------------|-------|--------|
| **lab-fs** | `npx @modelcontextprotocol/server-filesystem` → `/home/adri/dracky-lab` | 10 lectura | ✅ enabled + test chat OK |
| recovery_fs | local node path | 4 selected | ✅ enabled (preexistente) |

**lab-fs allowlist de tools:** read_*, list_directory*, directory_tree, search_files, get_file_info, list_allowed_directories.
**Excluidas:** write_file, edit_file, create_directory, move_file.

Carpetas lab: `docs/`, `notes/`, `exports/`, `README.md`.

## Control PC — base + ampliación

| Capa | Estado |
|------|--------|
| SSH Tailscale + draky-host + GUI Wayland | ✅ |
| Skill control-pc en VM | ✅ (Adri confirmó en VM) |
| Ampliación Brave/Steam/Dolphin/tree | documentada; pruebas individuales según Adri |

## Fase 5 — Agente e Investigación

| # | Tarea | Estado |
|---|--------|--------|
| 1 | Investigador autónomo | ✅ |
| 2 | MCP servers | ✅ **lab-fs read-only verificado** |
| 3 | Subagentes ×2 | ⬜ |
| 4 | Control PC | ✅ base + skill en VM |
| 5 | Open WebUI Tools | ⬜ opcional |

## Mensaje para la siguiente IA

MCP listo. Siguiente: poblar `~/dracky-lab` (SOUL/notas) **o** segundo MCP **o** subagentes. No tocar repo `dracky` (Lovable).
