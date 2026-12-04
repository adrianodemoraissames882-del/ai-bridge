# MCP — Hermes lab

## lab-fs (2026-12-04)

Añadido con:

```bash
hermes mcp add lab-fs \
  --command npx \
  --args -y @modelcontextprotocol/server-filesystem /home/adri/dracky-lab
# Seleccionar solo herramientas de lectura (10)
```

Root: `/home/adri/dracky-lab`

### Configuración y permisos

- `hermes mcp list`: `lab-fs` enabled (10 herramientas de lectura).
- `hermes mcp test lab-fs`: conexión correcta; el servidor descubrió 14 herramientas antes de aplicar la selección.
- Herramientas permitidas: lectura, listado, árbol, búsqueda por glob y metadatos.
- Escritura deshabilitada: `write_file`, `edit_file`, `create_directory`, `move_file`.

### Pruebas desde Hermes chat

| Herramienta | Prueba | Resultado |
|---|---|---|
| `read_text_file` | `docs/PROJECT.md` | ✅ |
| `read_text_file` | `modes/RUNICO.md` | ✅ |
| `list_directory` | raíz del laboratorio | ✅ |
| `directory_tree` | árbol completo | ✅ |
| `read_multiple_files` | 11 Markdown | ✅ |
| `search_files` | patrones glob / nombres | ✅ |
| `search_files` | búsqueda de texto dentro de archivos | ❌ No es su función |

**Limitación confirmada:** `search_files` busca archivos/directorios por patrones glob relativos al directorio de trabajo. No es equivalente a `grep`/ripgrep y no busca dentro del contenido. El patrón `**/*.md` permitió identificar las 11 rutas Markdown. Para buscar el contenido del término se leyeron los 11 Markdown con `read_multiple_files` y se revisaron los textos devueltos; esto sirve en un laboratorio pequeño, pero no escala a cientos de ficheros.

### Estructura observada

- Raíz: `README.md`, `SOUL.md`
- `docs/PROJECT.md`
- `modes/README.md` y cinco modos: `RUNICO.md`, `FULMINEO.md`, `IGNEO.md`, `ARCANO.md`, `ETEREO.md`
- `memory/MEMORY.md`
- `notes/2026-12-04.md`
- `exports/` vacío

Hermes pudo leer SOUL y los documentos anidados solicitados. La lectura no demuestra que todos estos documentos estén sincronizados con Open WebUI o con la memoria viva de Hermes.

**Nota de grafía:** `draky-host` y `/draky` son identificadores/comandos técnicos; la personalidad se denomina **Dracky**.

## Candidatos revisados para búsqueda de contenido

### 1. `mcp-rg-search` — Fastunbeaten

Repositorio: https://github.com/Fastunbeaten/mcp-rg-search

- MIT, JavaScript, Node.js ≥20; herramienta única `search_content`.
- Read-only; usa `rg` (ripgrep), sin dependencias npm de terceros.
- Incluye modos literal/regex, filtros include/exclude, límites de archivos/resultados/contexto y redacción de rutas/contenido sensible (`.env*`, claves, certificados, etc.).
- El propio proyecto declara validación en Windows; otros sistemas no han sido verificados.
- **Riesgo decisivo:** `path` puede apuntar a cualquier directorio o fichero legible; el código inspeccionado resuelve el path y comprueba su existencia/tipo, pero no lo restringe a una allowlist fija.
- Decisión: no instalar tal cual en Hermes. Solo reconsiderar con contenedor/usuario aislado que tenga acceso exclusivamente a `/home/adri/dracky-lab` en modo read-only, o tras añadir y revisar confinamiento de root.

### 2. `@j0hanz/filesystem-mcp`

Repositorio: https://github.com/j0hanz/filesystem-mcp

- MIT, activo según la ficha consultada el 2026-12-04; expone `grep` de texto/regex RE2, raíces permitidas y `--read-only`.
- El proyecto declara Node.js ≥24.
- Último runtime comunicado por Adri para la VM: Node v22.22.1.
- Expone varias herramientas de filesystem; con Hermes habría que seleccionar solo las necesarias y mantener el modo read-only.
- Decisión: no instalar ni actualizar Node por este motivo sin revisar impacto y aprobación.

### 3. `mcp-filesearch` — GwylimWilliams

Repositorio: https://github.com/GwylimWilliams/mcp-files

- Diseño root-scoped y read-only basado en ripgrep.
- En la ficha consultada, el propio autor declara que la superficie de búsqueda aún está en construcción y que falta completar el cutover.
- Decisión: no usar como dependencia operativa todavía.

### Decisión actual

Mantener `lab-fs` + `recovery_fs`. Para los 11 Markdown del laboratorio, `read_multiple_files` cubre la necesidad sin un servidor extra. Reconsiderar búsqueda dedicada cuando crezca el volumen, exigiendo root fijo/confinado, solo lectura y soporte comprobado en Linux/Node disponible. No instalar nada ni actualizar Node por ahora.

## recovery_fs

Servidor preexistente, 4 herramientas seleccionadas y enabled. No se ha documentado aquí una reconfiguración reciente.

## Siguiente paso

Diseñar una prueba pequeña de subagentes (máximo 2 simultáneos) y comprobar que la coordinación/uso de herramientas funciona. No habilitar escrituras MCP ni modificar el repositorio privado `dracky` (Lovable) sin autorización.
