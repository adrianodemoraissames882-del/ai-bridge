# STATUS — Dracky / lab / CachyOS

> **Regla doble agente:** STATUS + LOG en cada avance.
> **NO** tocar repo `dracky` (Lovable) sin OK explícito de Adri.

## Última mano

- **Quién:** ChatGPT (OpenAI)
- **Cuándo:** 2026-12-05
- **Qué:** creada `tracker/index.html`, aplicación independiente con diseño Dracky, 183 tareas interactivas, progreso global y por fase, búsqueda/filtros, notas, guardado automático local e importación/exportación JSON. Integra los 26 candidatos al final y enlaza el informe ampliado. Las fuentes originales y el progreso de Lovable siguen intactos; el guardado local no sincroniza con la antigua instancia.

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
| 3 | Subagentes (hasta 3 simultáneos) | ✅ 3 especialistas simultáneos validados en prueba read-only; sincronizar t86 en el tracker vivo sigue pendiente |
| 4 | Control PC | ✅ base + skill en VM |
| 5 | Open WebUI Tools | ⬜ opcional |

- Aplicación interactiva: [`tracker/index.html`](tracker/index.html), generada desde la fuente original y la lista de candidatos.
- Guarda progreso/notas en `localStorage` con clave `draky-tracker-v14-progress-v1`; exporta/importa JSON.
- El progreso es local al navegador/origen y no sincroniza con Lovable/Window Storage. Primera apertura usa solo los 16 defaults del código, no el estado real de la antigua instancia.

## Tracker v14 — referencia de planificación

Adri compartió el código del tracker v14: **183 tareas únicas**, repartidas en **12 fases numeradas** y **16 bloques** al contar las subfases 1B, 2B, 2C y 2D.

- Fuente original preservada en [`tracker/DrakyTracker-v14.jsx`](tracker/DrakyTracker-v14.jsx), recuperada del artefacto compartido por Adri el 2026-12-04.
- Copia separada con el bloque visual de candidatos añadido al final de la interfaz: [`tracker/DrakyTracker-v14-candidates.jsx`](tracker/DrakyTracker-v14-candidates.jsx).
- Informe ampliado por fase, con enlaces, licencias, costes indirectos, limitaciones y orden de evaluación: [`tracker/CANDIDATES.md`](tracker/CANDIDATES.md).
- La sección visual usa datos independientes de `PHASES`; no altera las 183 tareas, su progreso ni las claves de persistencia.
- El código contiene `COMPLETED_DEFAULT`, pero el estado real se carga desde `window.storage` con claves `draky-v14`, `draky-notes-v14` y `draky-ls-v14`.
- La copia archivada es el código fuente, no un volcado de los datos guardados. No permite conocer todas las casillas marcadas actualmente. No declarar tareas completadas basándose solo en `COMPLETED_DEFAULT`.
- La copia en `ai-bridge` es documental y no reemplaza la instancia viva del tracker. La inspección del árbol del repo privado Lovable `dracky` no encontró el código fuente del Tracker. No se ha desplegado ni actualizado el tracker vivo. Cualquier cambio allí debe localizar primero su fuente real y contar con autorización explícita.
- No se lanzó un segundo agente en esta sesión: no había herramienta de delegación conectada. La búsqueda de GitHub y documentación oficial se hizo directamente; el informe deja constancia de ello.

## Pendiente — orden recomendado

1. **Formalización del equipo multiagente:** revisar la propuesta de Hermes y obtener aprobación expresa antes de implementar cambios. La prueba read-only con tres especialistas ya está validada. No cambiar `config.yaml`, toolsets, skills ni límites globales. Ver `AGENT_TEAM.md`.
2. Seguir poblando/revisando `~/dracky-lab` solo cuando Adri indique el próximo contenido y permita la escritura correspondiente.
3. Reconsiderar MCP de búsqueda de contenido cuando haya más documentos o se repita la necesidad. Exigir root fijo/confinado y modo de solo lectura; no actualizar Node solo por una herramienta opcional.
4. Después, actualizar el tracker desde su propia aplicación cuando se confirme el estado real de cada tarea.

## Prueba de tres especialistas — 2026-12-04

- Delegación: `deleg_712931d9`, una única llamada con tres tareas.
- `sa-0-79f2b4fe` Documentación: completed, 18.22 s, 6 api_calls.
- `sa-1-bc406627` Programación: completed, 9.53 s, 5 api_calls.
- `sa-2-5aacddb5` Investigación: completed, 15.30 s, 5 api_calls.
- Lote: 18.26 s de reloj; suma de tiempos individuales 43.05 s. Los tres empezaron a las 16:18:58; hubo llamadas de lectura solapadas y un hijo terminó mientras otro seguía activo. Evidencia de paralelismo real.
- Auditoría: transcripciones revisadas. Solo lectura MCP de `lab-fs` para archivos locales; `tool_describe` para cargar esquemas; el investigador usó `web_search` y `web_extract` (este último falló por backend search-only). Sin escrituras, terminal, ejecución de código, delegación anidada, cambio de configuración ni acceso al repo Lovable.
- Hallazgo documental: `~/dracky-lab/memory/MEMORY.md` parece ser copia literal de `SOUL.md`, no memoria operativa curada. No modificarla hasta aprobar su propósito y destino.
- Propuesta de reparto: un dato/un dueño; Documentación mantiene canon, Programación diseña/propone implementación, Investigación mantiene evidencia externa; Dracky orquesta y verifica. Se prefiere `INDEX.md` + `DECISIONS.md` frente a añadir además un CHANGELOG independiente (Git ya conserva historial).
- **Estado:** capacidad para hasta 3 subagentes validada (candidata a marcar `t86` completada en el tracker), pero el tracker en Lovable no se ha modificado. La formalización del equipo y cualquier cambio en archivos/skills/permisos quedan pendientes de aprobación de Adri.
- **Nota de cronología:** el informe final de Hermes contiene una errata aislada `16:08:58`; el batch y la secuencia de eventos indican `16:18:58`.

## Diseño multiagente — 2026-12-04

- Borrador inicial en [AGENT_TEAM.md](AGENT_TEAM.md): orquestador Dracky + especialistas de documentación, programación e investigación.
- Define contrato de delegación, flujo, aprobación humana y límites de seguridad. No crea skills, perfiles ni automatizaciones.
- Prueba combinada completada el 2026-12-04: tres especialistas independientes en una misma delegación; solo lectura, sin terminal ni cambios de archivos. La formalización/implementación sigue pendiente de aprobación.

## Prueba de subagentes — 2026-12-04

- Delegación: `deleg_bdab1ede`.
- Hijo 1: documentación / `docs/PROJECT.md`; completado en 8.81 s.
- Hijo 2: personalidad / `modes/RUNICO.md`; completado en 13.62 s.
- Lote: 13.74 s de reloj; ejecución paralela real.
- Auditoría de transcripts: 2 llamadas MCP de lectura del lab-fs para el hijo 1 y 5 para el hijo 2. También usaron `tool_describe` para cargar esquemas MCP. Sin terminal, web, ejecución general ni herramientas de escritura. Cero errores y resultados recibidos por el agente principal.
- Verificación adicional con `get_file_info`: los mtime de `PROJECT.md` y `RUNICO.md` precedían la prueba; no se modificaron.
- Matiz: el hijo 2 amplió su lectura a `modes/README.md`, el listado de `modes/` y `SOUL.md` para explicar la herencia de personalidad; permaneció en lectura MCP.
- Resultado de aquella prueba inicial: 2 subagentes simultáneos demostrados. **Actualización posterior:** la delegación independiente de tres especialistas del 2026-12-04, documentada arriba en «Prueba de tres especialistas», validó la concurrencia de 3. La sincronización de t86 en el tracker vivo sigue pendiente.

## Mensaje para la siguiente IA

La capacidad de 3 subagentes simultáneos está validada. Revisar la propuesta devuelta por Hermes junto con [AGENT_TEAM.md](AGENT_TEAM.md). No crear `INDEX.md`/`DECISIONS.md`, no transformar `memory/MEMORY.md`, no crear skills/perfiles ni habilitar permisos hasta aprobación expresa de Adri. `t86` está validada técnicamente, pero no se ha tocado el tracker de Lovable. No cambiar `config.yaml` ni tocar el repo privado `dracky`.
