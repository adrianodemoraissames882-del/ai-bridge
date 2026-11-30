# Control del PC (Cachy) — vía B

## Estado: ✅ VERIFICADO 2026-11-30

Adri confirmó desde la VM:

- `status` OK
- `ls .` OK
- `open konsole` OK

## Nombre oficial

**`draky-host`** (una k). No `dracky-host`.

Ruta: `/home/adriano/bin/draky-host`

## Comandos canónicos (ejecutar en la VM)

```bash
ssh adriano@100.99.177.2 'bash /home/adriano/bin/draky-host status'
ssh adriano@100.99.177.2 'bash /home/adriano/bin/draky-host ls .'
ssh adriano@100.99.177.2 'bash /home/adriano/bin/draky-host open konsole'
ssh adriano@100.99.177.2 'bash /home/adriano/bin/draky-host open firefox'
ssh adriano@100.99.177.2 'bash /home/adriano/bin/draky-host open dolphin'
ssh adriano@100.99.177.2 'bash /home/adriano/bin/draky-host ls Documentos'
ssh adriano@100.99.177.2 'bash /home/adriano/bin/draky-host run-script NOMBRE'
ssh adriano@100.99.177.2 'bash /home/adriano/bin/draky-host help'
```

## Allowlist

status | ls (solo $HOME relativo) | open (code, firefox, dolphin, konsole) | run-script (~/DrakyHost/allowed/)

## Hermes (siguiente)

El agente solo debe invocar estos comandos SSH, nunca shell libre en el host.
