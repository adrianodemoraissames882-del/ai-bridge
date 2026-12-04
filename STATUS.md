# STATUS — Dracky / lab / CachyOS

> **Regla doble agente:** STATUS + LOG en cada avance.
> **NO** tocar repo `dracky` (Lovable) sin OK explícito de Adri.

## Última mano

- **Quién:** ChatGPT (OpenAI)
- **Cuándo:** 2026-12-04
- **Qué:** validación ampliada de `lab-fs` y revisión técnica de candidatos para búsqueda de contenido. `lab-fs` funciona para lectura/listado; `search_files` solo busca nombres/rutas por glob. No se instaló otro MCP porque los candidatos revisados presentan limitaciones de confinamiento o runtime.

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

## Revisión de búsqueda de contenido — 2026-12-04

Se revisaron tres opciones:
- **`mcp-rg-search` (Fastunbeaten):** encaja en runtime (Node ≥20) y solo expone `search_content`; MIT, sin dependencias npm de terceros, utiliza `rg` y tiene límites de escaneo y exclusión predeterminada de varios secretos. **No instalar todavía:** el parámetro `path` acepta cualquier ruta legible; el código no impone una allowlist del laboratorio. El proyecto declara validación en Windows y otros sistemas no verificados. Requeriría aislarlo (por ejemplo, contenedor montando exclusivamente el lab como solo lectura) o modificarlo para fijar/validar el root.
- **`@j0hanz/filesystem-mcp`:** ofrece `grep`, roots explícitos y `--read-only`, con licencia MIT y actividad reciente. **No instalar ahora:** requiere Node.js ≥24; la última versión comunicada en la VM era Node 22.22.1. Además, expone bastantes herramientas, por lo que Hermes debería permitir solo las necesarias.
- **`mcp-filesearch` (GwylimWilliams):** root-scoped y read-only según su diseño, pero el propio proyecto está todavía en construcción y la ficha consultada dice que la superficie de búsqueda no está completa. No elegirlo como dependencia operativa.

**Decisión:** conservar `lab-fs` actual. Para 11 Markdown, `read_multiple_files` es suficiente; no justificar un servidor adicional hasta que el laboratorio crezca o la búsqueda sea una necesidad frecuente. No ejecutar instalaciones ni actualizar Node por ahora.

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

1. **Subagentes:** probar exactamente 2 tareas independientes mediante `delegate_task(tasks=[...])`, solo lectura MCP de `lab-fs`; no cambiar `config.yaml` ni el límite global. Cada hijo debe recibir en `context` la ruta completa y las restricciones, porque no hereda el historial del padre. Verificar que ambos devuelven resumen y no modifican archivos.
2. Seguir poblando/revisando `~/dracky-lab` solo cuando Adri indique el próximo contenido y permita la escritura correspondiente.
3. Reconsiderar MCP de búsqueda de contenido cuando haya más documentos o se repita la necesidad. Exigir root fijo/confinado y modo de solo lectura; no actualizar Node solo por una herramienta opcional.
4. Después, actualizar el tracker desde su propia aplicación cuando se confirme el estado real de cada tarea.

## Mensaje para la siguiente IA

`lab-fs` está validado para lectura/listado y lectura múltiple. Su `search_files` es glob de nombres/rutas, NO búsqueda de contenido. Se evaluaron candidatos de grep: no instalar todavía por riesgo de acceso fuera del lab o requisito Node 24. Siguiente trabajo: probar exactamente 2 subagentes con `delegate_task(tasks=[...])`, en tareas de lectura separadas de `docs/PROJECT.md` y `modes/RUNICO.md`, usando solo herramientas de lectura de `lab-fs`. No cambiar `config.yaml`, no habilitar escritura y no tocar el repo `dracky` (Lovable).
