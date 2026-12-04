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

Estado compartido:
- `hermes mcp list`: `lab-fs` enabled (10 herramientas de lectura).
- `hermes mcp test lab-fs`: conexión correcta; 14 tools descubiertas por el servidor antes de aplicar la selección.
- Prueba en Hermes chat: `list_allowed_directories`, `list_directory` y `read_text_file` funcionaron sobre el laboratorio.
- Se leyó `SOUL.md` y se listó `modes/`.
- La escritura sigue deshabilitada: `write_file`, `edit_file`, `create_directory`, `move_file`.

Contenido del laboratorio reportado por Adri:
- `README.md`, `SOUL.md`
- `docs/PROJECT.md`
- `modes/README.md` y los cinco ficheros de modo: `RUNICO.md`, `FULMINEO.md`, `IGNEO.md`, `ARCANO.md`, `ETEREO.md`
- `notes/` con nota fechada
- `memory/MEMORY.md`
- `exports/`

La presencia de `memory/MEMORY.md` bajo `dracky-lab` no significa que sea la memoria viva de Hermes. Esta vive en `~/.hermes/memories/`.

## recovery_fs

Servidor preexistente, 4 herramientas seleccionadas y enabled. No se ha documentado aquí una reconfiguración reciente.

## Siguiente paso

1. Probar lectura y búsqueda en documentos anidados de `lab-fs` desde Hermes.
2. Definir qué debe resolver el segundo MCP antes de instalarlo.
3. Mantener los permisos mínimos y no habilitar escritura hasta que exista una necesidad concreta.
