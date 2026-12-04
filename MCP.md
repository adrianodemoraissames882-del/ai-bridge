# MCP — Hermes lab

## lab-fs (2026-12-04)

```bash
hermes mcp add lab-fs \
  --command npx \
  --args -y @modelcontextprotocol/server-filesystem /home/adri/dracky-lab
# select: solo tools de lectura (10)
```

Root: `/home/adri/dracky-lab`

Verificación chat: list_allowed_directories + list_directory + read_text_file README.md.

```bash
hermes mcp list
hermes mcp test lab-fs
hermes mcp configure lab-fs   # ajustar tools
```

También presente: `recovery_fs` (4 tools).
