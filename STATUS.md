# STATUS — Dracky / lab / CachyOS

> **Regla doble agente:** STATUS + LOG en cada avance.
> **NO** tocar repo `dracky` (Lovable) sin OK explícito de Adri.

## Última mano

- **Quién:** ChatGPT (OpenAI)
- **Cuándo:** 2026-12-04
- **Qué:** reconciliación del estado de `ai-bridge` con los últimos datos que Adri compartió de las sesiones Grok/Claude. Se documenta el contenido adicional de `~/dracky-lab` y el alcance real del tracker v14. No se ha modificado la VM ni el código Lovable.

## MCP

| Servidor | Root / transport | Tools | Estado |
|----------|------------------|-------|--------|
| **lab-fs** | `npx @modelcontextprotocol/server-filesystem` → `/home/adri/dracky-lab` | 10 herramientas de lectura | ✅ enabled; test de Hermes y lectura/listado confirmados en la sesión compartida |
| **recovery_fs** | servidor local preexistente | 4 seleccionadas | ✅ enabled |

**lab-fs allowlist:** herramientas `read_*`, `list_directory*`, `directory_tree`, `search_files`, `get_file_info`, `list_allowed_directories`.
**Deshabilitadas:** `write_file`, `edit_file`, `create_directory`, `move_file`.
**Límite:** `lab-fs` es de solo lectura; no usarlo como si pudiera crear o modificar archivos.

## Lab `~/dracky-lab`

Según los últimos datos compartidos por Adri, el laboratorio contiene:

- `README.md`
- `SOUL.md`
- `docs/PROJECT.md`
- `modes/README.md`
- `modes/RUNICO.md`
- `modes/FULMINEO.md`
- `modes/IGNEO.md`
- `modes/ARCANO.md`
- `modes/ETEREO.md`
- `notes/` con nota fechada
- `memory/MEMORY.md`
- `exports/`

Hermes pudo leer `SOUL.md` y listar `modes/` mediante las herramientas MCP. No consta una lectura completa de cada documento, ni que se haya validado que todos los contenidos coincidan con Open WebUI o con la memoria activa de Hermes.

**Importante sobre memoria:** `~/dracky-lab/memory/MEMORY.md` es una copia de trabajo creada a partir de `SOUL.md`, según lo compartido. No es la memoria viva que Hermes inyecta. Esa memoria está separada en `~/.hermes/memories/MEMORY.md` y `~/.hermes/memories/USER.md`; no sobrescribirla copiando SOUL.

## Control PC — base + ampliación

| Capa | Estado |
|------|--------|
| SSH Tailscale + `draky-host` + GUI Wayland | ✅ base verificada |
| Skill `control-pc` en VM | ✅ Adri confirmó en VM |
| Ampliación Brave/Steam/Dolphin/tree/juegos por AppID | 🟡 documentada; pruebas funcionales individuales pendientes de confirmar |

## Fase 5 — Agente e Investigación

| # | Tarea | Estado |
|---|--------|--------|
| 1 | Investigador autónomo | ✅ según estado anterior registrado |
| 2 | MCP servers | ✅ `lab-fs` read-only conectado y probado; `recovery_fs` preexistente |
| 3 | Subagentes ×2 | ⬜ |
| 4 | Control PC | ✅ base + skill en VM |
| 5 | Open WebUI Tools | ⬜ opcional |

## Tracker v14 — referencia de planificación

Adri compartió el código del tracker v14: **183 tareas únicas**, repartidas en **12 fases numeradas** y **16 bloques** al contar las subfases 1B, 2B, 2C y 2D.

- El tracker no se duplica completo en este repositorio.
- El código contiene `COMPLETED_DEFAULT`, pero el estado real se carga desde `window.storage` con claves `draky-v14`, `draky-notes-v14` y `draky-ls-v14`.
- Por tanto, el código compartido no permite conocer todas las casillas marcadas actualmente. No declarar tareas completadas basándose solo en `COMPLETED_DEFAULT`.
- Cualquier actualización del tracker debe respetar el lugar donde vive la aplicación; no modificar el repo privado `dracky` sin autorización explícita.

## Pendiente — orden recomendado

1. **Validación final de lab-fs:** desde Hermes, leer `docs/PROJECT.md` y al menos un fichero de modo y comprobar que la búsqueda/listado funciona en subcarpetas. Mantener la escritura deshabilitada.
2. **Definir el propósito del segundo MCP** antes de instalarlo. Revisar catálogo y permisos; preferir acceso mínimo y solo lectura mientras se evalúa.
3. **Subagentes:** diseñar y probar primero con un máximo de 2 simultáneos; no asumir que ya están activos.
4. Después, actualizar el tracker desde su propia aplicación cuando se confirme el estado real de cada tarea.

## Mensaje para la siguiente IA

Continúa por la validación de lectura de `lab-fs` en documentos anidados. Después propone el segundo MCP con su propósito, permisos y riesgos antes de instalarlo. No toques el repo `dracky` (Lovable), no actives herramientas de escritura MCP y no afirmes que una tarea del tracker está completada sin verificarla.
