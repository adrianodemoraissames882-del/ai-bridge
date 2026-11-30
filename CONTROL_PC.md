# Control del PC + Hermes

## Wrapper host (Cachy)

`/home/adriano/bin/draky-host` — **nombre oficial (una k)**.

## Desde la VM

```bash
ssh adriano@100.99.177.2 'bash /home/adriano/bin/draky-host status'
ssh adriano@100.99.177.2 'bash /home/adriano/bin/draky-host ls .'
ssh adriano@100.99.177.2 'bash /home/adriano/bin/draky-host open konsole'
```

## Hermes skill

Ruta en la VM: `~/.hermes/skills/draky/control-pc/SKILL.md`

El agente **solo** puede controlar el PC con esos comandos SSH (o `~/bin/pc`).  
Prohibido: shell libre en Cachy, `rm`, `sudo` arbitrario, rutas fuera de allowlist.

Verificación:
```bash
hermes skills list | grep -i control
```
