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

**Limitación confirmada:** `search_files` busca archivos/directorios por patrones glob relativos al directorio de trabajo. No es equivalente a `grep`/ripgrep y no busca dentro del contenido. El patrón `**/*.md` permitió identificar las 11 rutas Markdown. Para buscar el contenido del término se leyeron los 11 Markdown con `read_multiple_files` y se revisaron los textos devueltos; esto es viable para un laboratorio pequeño, pero no escala a cientos de ficheros.

### Estructura observada

- Raíz: `README.md`, `SOUL.md`
- `docs/PROJECT.md`
- `modes/README.md` y cinco modos: `RUNICO.md`, `FULMINEO.md`, `IGNEO.md`, `ARCANO.md`, `ETEREO.md`
- `memory/MEMORY.md`
- `notes/2026-12-04.md`
- `exports/` vacío

Hermes pudo leer SOUL y los documentos anidados solicitados. La lectura no demuestra que todos estos documentos estén sincronizados con Open WebUI o con la memoria viva de Hermes.

**Nota de grafía:** `draky-host` y `/draky` son identificadores/comandos técnicos; la personalidad se denomina **Dracky**.

## recovery_fs

Servidor preexistente, 4 herramientas seleccionadas y enabled. No se ha documentado aquí una reconfiguración reciente.

## Siguiente paso

Antes de instalar un segundo MCP, decidir qué capacidad falta realmente. La necesidad técnica identificada es búsqueda de contenido (grep/ripgrep) dentro del root del laboratorio. Evaluar primero opciones de solo lectura y su alcance; no habilitar escritura.
