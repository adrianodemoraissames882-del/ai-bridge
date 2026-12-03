# STATUS — Dracky / lab / CachyOS

> **Regla doble agente:** STATUS + LOG en cada avance.
> **NO** tocar repo `dracky` (Lovable) sin OK explícito de Adri.

## Última mano

- **Quién:** ChatGPT (OpenAI), con autorización explícita de Adriano
- **Cuándo:** 2026-12-03
- **Qué:** consolidado en `CACHY.md` el inventario histórico del host: hardware, dual boot, mapa de particiones, Btrfs multi-dispositivo, Snapper, Limine, espacio de juegos/Prism/Dracky VM, paquetes, Tailscale/SSH, control remoto y diagnóstico USB del LG K5. Se distinguen datos observados, objetivos y verificaciones pendientes.


## CachyOS — inventario consolidado

- La ficha técnica ampliada vive en [CACHY.md](CACHY.md).
- Incluye el último mapa de particiones comunicado (Windows + p5 /boot + Btrfs p6/p7), la configuración multi-dispositivo Btrfs, Snapper, Limine/Senbonzakura, datos históricos de almacenamiento y juegos/VM que deben conservarse.
- Incluye también paquetes de usuario, Tailscale/SSH, control remoto y las pruebas USB/ADB del LG K5.
- **No es una lectura en vivo:** el documento etiqueta los datos históricos y mantiene como pendientes las pruebas que no se han confirmado. No modificar discos, snapshots, Limine o Windows sin inspección actual y autorización.

## Control PC — base verificada ✅

| Capa | Qué es | Estado |
|------|--------|--------|
| SSH Tailscale VM→Cachy | `adriano@100.99.177.2` | ✅ |
| Allowlist host | `/home/adriano/bin/draky-host` | ✅ |
| Atajo VM | `~/bin/pc` | ✅ según documentación previa |
| GUI Wayland | `systemd-run --user` + DBUS/XDG | ✅ |
| Skill Hermes | `control-pc` v1.1 | ✅ |
| Prueba agente | Hermes chat → open konsole | ✅ ventana nueva |
| Instantánea VB | lab-ok control-pc GUI | ✅ (Adri) |

Nombre oficial del script: **draky-host** (una k).

## Ampliación del allowlist host — 2026-12-03

La ampliación del script se preparó y documentó por ChatGPT (OpenAI), con autorización explícita de Adriano.

| Nueva capacidad | Comando |
|-----------------|---------|
| Abrir Brave | `~/bin/draky-host open brave` |
| Abrir Steam | `~/bin/draky-host open steam` |
| Abrir Dolphin en HOME | `~/bin/draky-host open dolphin` |
| Abrir Dolphin en Descargas | `~/bin/draky-host open dolphin Descargas` |
| Ver árbol de HOME | `~/bin/draky-host tree . 2` |
| Ver listado de una carpeta | `~/bin/draky-host ls Documentos` |
| Lanzar juego por alias o AppID | `~/bin/draky-host steam-game ALIAS_O_APPID` |

Alias Steam incluidos:

| Juego | AppID |
|------|------:|
| Monster Hunter Rise | 1446780 |
| Sonic Frontiers | 1237320 |
| Among Us | 945360 |
| Geometry Dash | 322170 |
| Devil May Cry 5 | 601150 |

Se conservan los comandos anteriores: `status`, `ls`, `open firefox/konsole/dolphin/code`, `run-script` y `help`.

**Seguridad de rutas:** las rutas de archivos y Dolphin se limitan a HOME, se canonicalizan y se rechazan rutas absolutas, componentes `..` y enlaces simbólicos que salgan de HOME. Los scripts siguen limitados a `~/DrakyHost/allowed/`. No se añade shell libre.

**Validación pendiente de registrar:** aún no hay resultados guardados en el repo de pruebas de Brave, Steam, los cinco alias/AppIDs, Dolphin con subcarpeta y los rechazos de rutas externas. No marcar esas pruebas como verificadas hasta registrar sus resultados.

## Qué puede hacer Dracky/Hermes con el PC (allowlist)

| Acción | Comando |
|--------|---------|
| Estado (host, RAM, disco, uptime) | `~/bin/pc status` |
| Listar HOME o subcarpeta relativa | `~/bin/pc ls .` / `ls Documentos` |
| Abrir Konsole | `~/bin/pc open konsole` |
| Abrir Firefox / Brave | `~/bin/pc open firefox` / `open brave` |
| Abrir Steam | `~/bin/pc open steam` |
| Abrir Dolphin | `~/bin/pc open dolphin [ruta-relativa]` |
| Ver árbol | `~/bin/pc tree [ruta-relativa] [nivel 1-4]` |
| Lanzar juego Steam | `~/bin/pc steam-game ALIAS_O_APPID` |
| Abrir VS Code / Codium | `~/bin/pc open code` |
| Script autorizado | `~/bin/pc run-script NOMBRE` |
| Ayuda | `~/bin/pc help` |

**Prohibido por diseño:** shell libre, `sudo`, borrado arbitrario, rutas absolutas, escapes con `..`, shutdown y scripts fuera de la carpeta autorizada.

## Fase 5 — Agente e Investigación

| # | Tarea | Estado |
|---|--------|--------|
| 1 | Investigador autónomo | ✅ |
| 2 | MCP servers | ⬜ |
| 3 | Subagentes ×2 | ⬜ |
| 4 | Control básico del PC | ✅ **base completa + GUI**; ampliación documentada, nuevas pruebas pendientes |
| 5 | Open WebUI Tools | ⬜ opcional |

## Mensaje para la siguiente IA

La arquitectura base del Control PC ya estaba verificada. La ampliación de `draky-host` está documentada en `CONTROL_PC.md`; antes de dar sus nuevas opciones por verificadas, registra las pruebas de Brave, Steam/AppIDs, Dolphin, tree y rutas denegadas. Después continúa con MCP read-only. No modifiques el wrapper de la VM ni el repo `dracky` sin autorización.
