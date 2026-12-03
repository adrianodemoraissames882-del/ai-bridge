# Control del PC (Cachy) — documentación completa

## Estado: ✅ VERIFICADO 2026-12-03

Hermes Agent abre apps GUI reales en el escritorio CachyOS (KDE/Wayland) vía allowlist.

## Arquitectura (3 capas)

```
[Hermes en VM] --skill control-pc--> ~/bin/pc
                                        |
                                        | SSH Tailscale
                                        v
[Cachy]  /home/adriano/bin/draky-host  (allowlist)
                                        |
                                        | systemd-run --user
                                        v
                              sesión gráfica (wayland-1, DBUS)
                              konsole / firefox / dolphin / code
```

## Por qué systemd-run --user

SSH no hereda la sesión Wayland. `DISPLAY=:0` solo no basta (en este host: `WAYLAND_DISPLAY=wayland-1`).
`systemd-run --user` lanza el proceso en la sesión de usuario gráfica → ventana visible.

## Comandos del host (Cachy)

```bash
~/bin/draky-host status
~/bin/draky-host ls .
~/bin/draky-host open konsole    # siempre NUEVA ventana
~/bin/draky-host open firefox
~/bin/draky-host open dolphin
~/bin/draky-host open code
~/bin/draky-host run-script NOMBRE
~/bin/draky-host help
```

## Atajo VM

```bash
~/bin/pc status
~/bin/pc open konsole
```

Implementación tipica del atajo:

```bash
ssh adriano@100.99.177.2 "bash /home/adriano/bin/draky-host $(printf '%q ' "$@")"
```

## Skill Hermes

Ruta: `~/.hermes/skills/draky/control-pc/SKILL.md`

Regla clave: **cada** pedido de abrir app → ejecutar el comando; nunca responder “ya está abierta” sin lanzar en ese turno.

## Seguridad

- Solo comandos de la allowlist.
- Sin shell libre en Cachy desde el agente.
- Scripts solo bajo `~/DrakyHost/allowed/`.
