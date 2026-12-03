# Control del PC (CachyOS) — documentación completa

## Estado

- **Base verificada:** 2026-12-03. Hermes Agent puede abrir aplicaciones GUI reales en el escritorio CachyOS (KDE/Wayland) mediante la allowlist y \`systemd-run --user\`.
- **Ampliación de la allowlist:** documentada el 2026-12-03 con autorización explícita de Adriano. Añade Brave, Steam, lanzamiento de juegos por AppID, Dolphin con ruta relativa y listado en árbol.
- **Verificación de la ampliación:** las nuevas opciones quedan registradas; sus pruebas funcionales individuales aún no constan en este documento.

## Arquitectura (3 capas)

~~~text
[Hermes en VM] --skill control-pc--> ~/bin/pc
                                        |
                                        | SSH Tailscale
                                        v
[Cachy]  /home/adriano/bin/draky-host  (allowlist)
                                        |
                                        | systemd-run --user
                                        v
                              sesión gráfica KDE/Wayland
                              brave / firefox / steam /
                              konsole / dolphin / code
~~~

## Por qué systemd-run --user

SSH no hereda automáticamente la sesión Wayland. En este host, la sesión gráfica se ha documentado con \`WAYLAND_DISPLAY=wayland-1\`; \`DISPLAY=:0\` por sí solo no basta. El mecanismo \`systemd-run --user\` se conserva porque ya se probó para lanzar ventanas visibles desde la sesión de usuario.

## Comandos del host (Cachy)

### Estado y archivos

~~~bash
~/bin/draky-host status
~/bin/draky-host ls .
~/bin/draky-host ls Descargas
~/bin/draky-host tree . 2
~/bin/draky-host tree Documentos 3
~~~

- \`ls\` lista el HOME o una ruta relativa dentro del HOME.
- \`tree\` muestra el árbol de una carpeta; acepta profundidad de 1 a 4.
- Si el ejecutable \`tree\` no está instalado, se usa \`find\` como alternativa.

### Aplicaciones

~~~bash
~/bin/draky-host open brave
~/bin/draky-host open firefox
~/bin/draky-host open steam
~/bin/draky-host open konsole
~/bin/draky-host open dolphin
~/bin/draky-host open dolphin Descargas
~/bin/draky-host open code
~~~

Aplicaciones admitidas: Brave (ejecutable \`brave\` o \`brave-browser\`), Firefox, Steam, Konsole/terminal, Dolphin y VS Code/VSCodium. Dolphin puede recibir una carpeta relativa a HOME; sin argumento abre HOME.

### Juegos de Steam

El comando acepta los alias explícitos siguientes o un AppID numérico:

| Alias | AppID |
|---|---:|
| \`monster-hunter-rise\` | \`1446780\` |
| \`sonic-frontiers\` | \`1237320\` |
| \`among-us\` | \`945360\` |
| \`geometry-dash\` | \`322170\` |
| \`devil-may-cry-5\` | \`601150\` |

Ejemplos:

~~~bash
~/bin/draky-host steam-game monster-hunter-rise
~/bin/draky-host steam-game sonic-frontiers
~/bin/draky-host steam-game 1446780
~~~

El script solicita a Steam el lanzamiento mediante \`steam -applaunch APPID\`. Los alias son una lista cerrada; también se admite un AppID numérico proporcionado explícitamente. Esto no habilita ejecución de comandos de shell.

### Scripts autorizados

~~~bash
~/bin/draky-host run-script nombre.sh
~~~

Los scripts se restringen a \`~/DrakyHost/allowed/\`.

## Atajo de la VM

El wrapper de la VM sigue siendo \`~/bin/pc\`; esta actualización documenta el lado anfitrión y no modifica el wrapper ni la skill de Hermes.

~~~bash
~/bin/pc status
~/bin/pc open brave
~/bin/pc open dolphin Descargas
~/bin/pc steam-game monster-hunter-rise
~~~

Implementación de referencia del wrapper, si se necesita revisar:

~~~bash
ssh adriano@100.99.177.2 "bash /home/adriano/bin/draky-host $(printf '%q ' "$@")"
~~~

## Skill Hermes

Ruta: \`~/.hermes/skills/draky/control-pc/SKILL.md\`

Regla clave: cada pedido de abrir una aplicación debe ejecutar el comando correspondiente; no afirmar que una ventana está abierta sin haber lanzado la acción en ese turno. La skill debe conocer la allowlist vigente para invocar los nuevos comandos.

## Seguridad

- Solo se permiten los comandos incluidos en la allowlist.
- No se ofrece shell libre, \`sudo\`, borrado, apagado ni ejecución arbitraria.
- Las rutas de \`ls\`, \`tree\` y Dolphin deben ser relativas a HOME.
- Se rechazan rutas absolutas y componentes \`..\`; además se canonicalizan con \`realpath\` para impedir escapes mediante enlaces simbólicos.
- Los scripts solo pueden ejecutarse desde \`~/DrakyHost/allowed/\`; se valida el nombre y la ruta real.
- \`steam-game\` solo procesa un alias admitido o un AppID numérico, que se pasa a Steam como argumento.

## Firma y autorización

Actualización del diseño del script y de esta documentación preparada por **ChatGPT (OpenAI)**, con **autorización explícita de Adriano**, el **2026-12-03**. El script operativo reside en el host CachyOS; este repositorio conserva su documentación y estado, no una copia ejecutable del script.
