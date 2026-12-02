# Control del PC — Cachy via Hermes

## Estado: ✅ VERIFICADO 2026-12-02

Hermes Agent v0.21.x cargó skill `control-pc` (categoría draky, enabled) y ejecutó:

- `~/bin/pc status` → hostname/mem/disk Cachy
- `~/bin/pc open konsole` → sin error

## Capas

1. **Host Cachy:** `/home/adriano/bin/draky-host` (allowlist)
2. **VM atajo:** `~/bin/pc` → SSH + draky-host
3. **Skill:** `~/.hermes/skills/draky/control-pc/SKILL.md`

## Uso en chat Hermes

Ejemplos: “¿Cómo está el PC?”, “Abre konsole”, “Lista Documentos”.

El agente debe usar solo `~/bin/pc …`, nunca shell libre en el host.
