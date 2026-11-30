# Control del PC (Cachy) — vía B

Hermes en VM `adri@100.66.109.25` → host `adriano@100.99.177.2`.

## Estado 2026-11-30

- SSH VM→Cachy: **OK**
- Shell de adriano en Cachy: **fish** → no invocar el script a pelo; usar **bash**

## Invocación correcta desde la VM

```bash
ssh adriano@100.99.177.2 'bash $HOME/bin/draky-host status'
ssh adriano@100.99.177.2 'bash $HOME/bin/draky-host ls .'
ssh adriano@100.99.177.2 'bash $HOME/bin/draky-host open konsole'
```

## Verificar en Cachy

```bash
ls -la ~/bin/draky-host
head -5 ~/bin/draky-host
bash ~/bin/draky-host help
```

Si está vacío o sin shebang, reescribir con `nano` o `tee`.

## Allowlist

status | ls (solo bajo HOME) | open (code, firefox, dolphin, konsole) | run-script (solo ~/DrakyHost/allowed/)
