# Control del PC (Cachy) — vía B

Hermes vive en la **VM** (`adri@100.66.109.25`).
El host a controlar es **Cachy** (`adriano@100.99.177.2`).

## Modelo de permisos

1. La VM solo puede ejecutar el wrapper `~/bin/draky-host` en Cachy (o comandos de la allowlist).
2. Allowlist inicial (seguros):
   - `status` — uptime, disco, memoria
   - `ls` — listar rutas bajo `$HOME` (no `/` ni sistema)
   - `open` — apps permitidas (code, firefox, dolphin, konsole…)
   - `run-script` — solo scripts en `~/DrakyHost/allowed/`
3. Prohibido sin aprobación humana en el chat: borrar masivo, format, shutdown/reboot, sudo arbitrario.

## Setup

### 1) Clave en la VM → authorized_keys de Cachy

En VM:
```bash
ls ~/.ssh/id_ed25519.pub 2>/dev/null || ssh-keygen -t ed25519 -C "adri@dracky-vm" -f ~/.ssh/id_ed25519 -N ""
cat ~/.ssh/id_ed25519.pub
```

En Cachy:
```bash
mkdir -p ~/.ssh && chmod 700 ~/.ssh
echo 'LINEA_PUB_DE_LA_VM' >> ~/.ssh/authorized_keys
chmod 600 ~/.ssh/authorized_keys
```

Probar desde VM:
```bash
ssh adriano@100.99.177.2 'echo OK-from-vm'
```

### 2) Wrapper allowlist en Cachy

Archivo `~/bin/draky-host` (ver comandos en el chat Grok 2026-11-29).

### 3) Uso desde VM / Hermes

```bash
ssh adriano@100.99.177.2 '~/bin/draky-host status'
ssh adriano@100.99.177.2 '~/bin/draky-host ls Documents'
ssh adriano@100.99.177.2 '~/bin/draky-host open code'
```
