# Control del PC (Cachy) — vía B

## Nombre oficial del wrapper

**`draky-host`** — una sola **k**.  
No existe / no usar: `dracky-host`.

Ruta en el host: `/home/adriano/bin/draky-host`

## Estado 2026-11-30

- SSH VM (`adri@100.66.109.25`) → Cachy (`adriano@100.99.177.2`): OK
- Allowlist operativa (`ls .` verificado)
- Crear el script **siempre en el nodo 100.99.177.2** (por SSH si hace falta). Una sesión local distinta puede no ser la misma máquina.

## Comandos desde la VM

```bash
ssh adriano@100.99.177.2 'bash /home/adriano/bin/draky-host status'
ssh adriano@100.99.177.2 'bash /home/adriano/bin/draky-host ls .'
ssh adriano@100.99.177.2 'bash /home/adriano/bin/draky-host ls Documentos'
ssh adriano@100.99.177.2 'bash /home/adriano/bin/draky-host open konsole'
ssh adriano@100.99.177.2 'bash /home/adriano/bin/draky-host open firefox'
ssh adriano@100.99.177.2 'bash /home/adriano/bin/draky-host run-script nombre'
ssh adriano@100.99.177.2 'bash /home/adriano/bin/draky-host help'
```

## Allowlist

| Comando | Qué hace |
|---------|----------|
| status | hostname, uptime, free, df |
| ls \<ruta-rel\> | listar bajo $HOME (sin `..` ni rutas absolutas) |
| open \<app\> | code, firefox, dolphin, konsole |
| run-script \<nombre\> | solo scripts en ~/DrakyHost/allowed/ |

Prohibido por diseño: rm masivo, sudo libre, format, shutdown sin flujo humano.
