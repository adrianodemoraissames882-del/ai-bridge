# STATUS — Dracky / lab / CachyOS

> **Regla doble agente:** STATUS + LOG en cada avance.
> **NO** tocar repo `dracky` (Lovable) sin OK explícito de Adri.

## Última mano

- **Quién:** ChatGPT (OpenAI)
- **Cuándo:** 2026-12-04
- **Qué:** validación ampliada de `lab-fs` desde Hermes. Lectura de documentos anidados, listado del laboratorio, árbol de directorios y lectura múltiple de 11 Markdown completadas. Detectada la limitación: `search_files` busca rutas/nombres por glob, no texto dentro de archivos. No se modificó ningún archivo de `~/dracky-lab`.

## MCP

| Servidor | Root / transport | Tools | Estado |
|----------|------------------|-------|--------|
| **lab-fs** | `npx @modelcontextprotocol/server-filesystem` → `/home/adri/dracky-lab` | 10 herramientas de lectura | ✅ enabled; test de conexión, lectura, listado y lectura múltiple confirmados |
| **recovery_fs** | servidor local preexistente | 4 seleccionadas | ✅ enabled |

**lab-fs allowlist:** herramientas `read_*`, `list_directory*`, `directory_tree`, `search_files`, `get_file_info`, `list_allowed_directories`.
**Deshabilitadas:** `write_file`, `edit_file`, `create_directory`, `move_file`.
**Límite confirmado:** `search_files` usa patrones glob para nombres/rutas. No hace búsqueda de texto dentro del contenido. Para un laboratorio pequeño se pudo revisar contenido mediante `read_multiple_files`; no escalar ese método a cientos de documentos.

## Lab `~/dracky-lab`

Según los últimos datos compartidos por Adri y las pruebas de Hermes:

- `README.md`
- `SOUL.md`
- `docs/PROJECT.md`
- `modes/README.md`
- `modes/RUNICO.md`
- `modes/FULMINEO.md`
- `modes/IGNEO.md`
- `modes/ARCANO.md`
- `modes/ETEREO.md`
- `notes/2026-12-04.md`
- `memory/MEMORY.md`
- `exports/` está vacío

Pruebas MCP completadas:
- `read_text_file` sobre `docs/PROJECT.md`: ✅
- `read_text_file` sobre `modes/RUNICO.md`: ✅
- `list_directory` en la raíz: ✅
- `directory_tree`: ✅, 11 archivos Markdown identificados
- `read_multiple_files`: ✅, lectura de los 11 Markdown
- `search_files`: ✅ para glob/nombres; ❌ no sirve como grep de contenido

La revisión de contenido encontró el identificador `draky-host` y los comandos `/draky`; no confundir esa grafía técnica con la marca/personaje `Dracky`.

**Importante sobre memoria:** `~/dracky-lab/memory/MEMORY.md` es un documento de trabajo, no la memoria viva que Hermes inyecta. Esa memoria está separada en `~/.hermes/memories/MEMORY.md` y `~/.hermes/memories/USER.md`. No sobrescribirla copiando SOUL.

## Control PC — base + ampliación

| Capa | Estado |
|------|--------|
| SSH Tailscale + `draky-host` + GUI Wayland | ✅ base verificada |
| Skill `control-pc` en VM | ✅ Adri confirmó en VM |
| Ampliación Brave/Steam/Dolphin/tree/juegos por AppID | 🟡 documentada; pruebas funcionales individuales pendientes de confirmar |

## Fase 5 — Agente e Investigación

| # | Tarea | Estado |
|---|------|--------|
| 1 | Investigador autónomo | ✅ según estado anterior registrado |
| 2 | MCP servers | ✅ `lab-fs` read-only conectado y probado; `recovery_fs` preexistente |
| 3 | Subagentes ×2 | ⬜ |
| 4 | Control PC | ✅ base + skill en VM |
| 5 | Open WebUI Tools | ⬜ opcional |

## Tracker v14 — referencia de planificación

Adri compartió el código del tracker v14: **183 tareas únicas**, repartidas en **12 fases numeradas** y **16 bloques** al contar las subfases 1B, 2B, 2C y 2D.

- El tracker no se duplica completo en este repositorio.
- El código contiene `COMPLETED_DEFAULT`, pero el estado real se carga desde `window.storage` con claves `draky-v14`, `draky-notes-v14` y `draky-ls-v14`.
- El código compartido no permite conocer todas las casillas marcadas actualmente. No declarar tareas completadas basándose solo en `COMPLETED_DEFAULT`.
- Cualquier actualización del tracker debe respetar el lugar donde vive la aplicación; no modificar el repo privado `dracky` sin autorización explícita.

## Pendiente — orden recomendado

1. **Decidir si necesitamos búsqueda de contenido dentro de lab-fs.** Si sí, evaluar un mecanismo MCP dedicado a grep/ripgrep, con alcance limitado a `/home/adri/dracky-lab` y solo lectura; no instalar nada sin revisar mantenimiento, código y permisos.
2. **Definir el propósito del segundo MCP** antes de instalarlo. Puede resolver búsqueda de contenido si esa necesidad se confirma; evitar añadir servidores que dupliquen capacidades.
3. **Subagentes:** diseñar y probar primero con un máximo de 2 simultáneos; no asumir que ya están activos.
4. Después, actualizar el tracker desde su propia aplicación cuando se confirme el estado real de cada tarea.

## Mensaje para la siguiente IA

`lab-fs` está validado para lectura/listado y lectura múltiple. Su `search_files` es glob de nombres/rutas, NO búsqueda de contenido. No tocar `~/dracky-lab` sin autorización, no activar herramientas de escritura MCP y no tocar el repo `dracky` (Lovable). Antes de instalar el segundo MCP, definir si debe añadir búsqueda de contenido u otra capacidad concreta.
