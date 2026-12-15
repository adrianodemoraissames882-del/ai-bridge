# CachyOS — host físico Adri

> **Alcance y fiabilidad:** inventario consolidado con información comunicada y salidas de diagnóstico compartidas hasta el **2026-12-15**. Las cifras de disco/Snapper de esta fecha son una captura puntual posterior a la limpieza; el resto de apartados puede seguir conteniendo datos históricos. No es una lectura en vivo del PC. Cada dato está etiquetado como último dato registrado, histórico, objetivo o pendiente de verificar. Antes de tocar particiones, Btrfs, Snapper, Limine o Windows hay que volver a inspeccionar el equipo.
>
> **Seguridad:** este repositorio es público. No guardar aquí contraseñas, tokens, claves privadas SSH, archivos .env, números de serie ni datos de autenticación.

## 1. Equipo y función de cada sistema

### Hardware del host

| Elemento | Último dato registrado |
|---|---|
| Equipo | HP Victus 15L TG02 (familia TG02-0xxx) |
| CPU | AMD Ryzen 5 5600G |
| GPU | NVIDIA GeForce RTX 3050, 8 GB |
| RAM | 16 GB (2 × 8 GB); los dos zócalos registrados estaban ocupados |
| NVMe original | WD PC SN740 SDDPNQD-512G |
| Capacidad visible del NVMe | Aproximadamente 476,9 GiB |

No se documentan aquí números de serie ni identificadores únicos del hardware.

### Dual boot

- **CachyOS:** sistema principal para desarrollo, administración del PC, juegos compatibles con Linux y el laboratorio Dracky.
- **Windows 11:** se conserva para Microsoft 365/Office, Fortnite y Minecraft de Microsoft Store/Bedrock; también se mantiene para compatibilidad de juegos y aplicaciones.
- El usuario quiere conservar ambos sistemas. No borrar particiones, EFI, Recovery, entradas de arranque ni datos de ninguno de los dos sin revisar primero el esquema actual y obtener autorización expresa.

## 2. Disco, particiones y Btrfs

### Último esquema de particiones comunicado

Disco: /dev/nvme0n1, NVMe de aproximadamente 476,9 GiB.

| Partición | Tamaño registrado | Formato / función | Notas |
|---|---:|---|---|
| p1 | 260 MiB | EFI | Partición EFI del equipo |
| p2 | 16 MiB | MSR | Reservada de Microsoft |
| p3 | 260,3 GiB | NTFS | Windows 11 |
| p4 | 959 MiB | Recovery | Recuperación de Windows |
| p5 | 4 GiB | VFAT | Montada en /boot |
| p6 | 139,2 GiB | Btrfs | Primer dispositivo del sistema de archivos raíz |
| p7 | 72,2 GiB | Btrfs | Etiqueta registrada: CachyOS-extra; añadida al Btrfs existente |

**Importante:** p6 y p7 no son dos instalaciones independientes. Se comunicó que p7 se añadió al sistema de archivos Btrfs ya existente con `btrfs device add`. El sistema de archivos Btrfs pasó a tener dos dispositivos.

### Btrfs: último estado registrado

- UUID comunicado de forma parcial: comienza por `34b69…`. El UUID completo no se conserva aquí.
- Dispositivos: 2 (p6 + p7).
- Tamaño total mostrado: aproximadamente 211,38 GiB.
- Usado en esa consulta: aproximadamente 95,68 GiB.
- Libre estimado en esa consulta: aproximadamente 113,53 GiB.
- Subvolúmenes vistos: `@`, `@home`/home, root, srv, var y snapshots (la nomenclatura exacta debe verificarse con `btrfs subvolume list` antes de usarla para operaciones).
- Opciones de montaje registradas: `noatime`, `compress=zstd:1`, `discard=async`.
- `zram0`: aproximadamente 15 GiB de swap.

Las cifras anteriores son una fotografía de una sesión, no el espacio disponible actual.

### Snapper y snapshots

- Snapper está en uso para proteger CachyOS (configuración `root`, subvolumen `/`).
- Snapshot histórico conservado: **#6 — Fresh CachyOS Installation**, marcado `important=yes` (13/11/2026 20:19:20).
- Limpieza autorizada y ejecutada el **15/12/2026**: `sudo snapper -c root delete --sync 49-96`. Se eliminaron los 48 snapshots #49–#96 (pares pre/post de instalaciones, actualizaciones y retiradas de paquetes). No se eliminaron subvolúmenes manualmente.
- Snapshots que quedaron tras la limpieza: **#6**, **#97 (pre)** y **#98 (post)**. #97–98 son el par de la retirada de KDE Connect del 13/12/2026.
- Resultado después de la limpieza: `df -h /` mostró 212G de tamaño, 165G usados, **45G disponibles (79%)**. `btrfs filesystem usage /` mostró 211,38 GiB de tamaño, 164,70 GiB usados y **44,61 GiB libres estimados** (mínimo 30,93 GiB). Antes de borrar, el dato comunicado era 35G disponibles en `df` y 34,19 GiB libres estimados por Btrfs.
- Cuotas/qgroups Btrfs: no habilitadas; `btrfs qgroup show -reF /` respondió `quotas not enabled`. No se activaron.
- Configuración previa observada: `NUMBER_CLEANUP=yes`, `NUMBER_LIMIT=50`, `NUMBER_LIMIT_IMPORTANT=15`, `NUMBER_MIN_AGE=1800`, `TIMELINE_CREATE=no`, `TIMELINE_CLEANUP=yes`, `EMPTY_PRE_POST_CLEANUP=yes`.
- Adri ejecutó `sudo snapper -c root set-config "NUMBER_LIMIT=2" "NUMBER_LIMIT_IMPORTANT=1"` y verificó después con `sudo snapper -c root get-config`: ambos valores quedaron persistidos. También se confirmó `NUMBER_CLEANUP=yes` y `NUMBER_MIN_AGE=1800` (30 minutos).
- Temporizador automático: `snapper-cleanup.timer` aparece **enabled** y **active**; `systemctl list-timers --all | grep -i snapper` mostró su próxima ejecución y el servicio `snapper-cleanup.service`. El temporizador estaba funcionando con periodicidad horaria en la captura compartida.
- Significado de los límites según la documentación de Snapper: `NUMBER_LIMIT=2` conserva los dos snapshots normales más jóvenes y `NUMBER_LIMIT_IMPORTANT=1` conserva el snapshot importante más joven; ambas clases se cuentan de forma independiente. `NUMBER_MIN_AGE=1800` impide eliminar automáticamente snapshots con menos de 30 minutos, aunque se exceda el límite. Por eso el límite configurado no equivale a borrar inmediatamente todo lo que supere el recuento.
- `TIMELINE_CREATE=no`: no se crean snapshots horarios de timeline, aunque `TIMELINE_CLEANUP=yes` permanezca configurado. La limpieza numérica de snapshots pre/post sí está habilitada y el temporizador está activo.
- Referencia de configuración: [snapper-configs(5)](https://snapper.io/manpages/snapper-configs.html).

**Regla de protección:** no ejecutar limpiezas adicionales de Snapper, `btrfs balance`, cambios de perfiles RAID, eliminación de dispositivos Btrfs ni operaciones de particionado sin diagnóstico actual y autorización explícita. Conservar #6 mientras Adri lo considere su referencia de instalación inicial.
## 3. Historial de reducción de Windows y ampliación de CachyOS

- En una medición anterior, C: aparecía con 332,57 GiB y 224,64 GiB libres.
- El límite de reducción que mostraba Windows llegó a ser de solo 18,07 GiB; tras limpiar puntos/VSS, la consulta máxima mejoró a unos 72 GiB.
- En el esquema final comunicado después de esa operación, p3/Windows quedó en unos 260,3 GiB y el espacio recuperado se aprovechó para p7, que se añadió al Btrfs de CachyOS.
- El objetivo previo de dejar Windows en torno a 120–160 GiB no consta como completado. El último tamaño registrado para p3 sigue siendo 260,3 GiB.

No asumir que el espacio actual coincide con esa distribución: confirmar siempre con `lsblk`, `parted -l`/KDE Partition Manager y `btrfs filesystem usage /`.

## 4. Arranque, Limine y apariencia

- Bootloader utilizado: **Limine 12.9.6** (versión registrada).
- Secure Boot: desactivado en la configuración conocida.
- Se personalizó el menú con el tema **Senbonzakura**.
- Fondo creado: `/boot/senbonzakura.png`, resolución 1920 × 1080.
- Objetivo del menú: mantener visibles únicamente las entradas de CachyOS/Linux y Windows 11.
- Tras el dual boot se observó en una ocasión que Windows mostraba la hora desplazada una hora respecto a CachyOS; fue un problema de sincronización/interpretación del reloj entre sistemas. No hay constancia aquí de una corrección permanente.

No regenerar la configuración de Limine ni cambiar EFI/entradas de arranque sin copiar y revisar primero la configuración real y disponer de un plan de recuperación.

## 5. Espacio utilizado y datos que deben conservarse

Las mediciones de almacenamiento proceden de sesiones diferentes y no deben mezclarse como si fueran una única lectura actual.

### Auditorías previas de CachyOS

Se comunicaron, en distintos momentos:

- Uso de `/`: alrededor de 143 GiB usados y 68 GiB libres en una medición; en otra sesión se habló de unos 160 GiB usados de un volumen de unos 212 GiB.
- `/home`: una salida mostró alrededor de 91 GiB; otra auditoría anterior reflejó aproximadamente 146 GiB. Hay que volver a medir antes de usar esas cifras.
- `~/.local`: alrededor de 82 GiB en una auditoría, principalmente Steam.
- `~/.cache`: alrededor de 4,6 GiB.
- `~/.var`: alrededor de 2,7 GiB.
- `~/.config`: alrededor de 2 GiB.
- Caché de paquetes de pacman: alrededor de 6,4 GiB.

Son valores históricos. No borrar directorios completos ni asumir que siguen teniendo ese tamaño.

### Juegos, Minecraft y Prism

Datos identificados que deben protegerse:

| Elemento | Tamaño / estado histórico |
|---|---|
| Monster Hunter Rise (Steam) | Aproximadamente 35 GiB |
| Sonic Frontiers (Steam) | Aproximadamente 39 GiB |
| Prism Launcher | Instalado/uso activo; datos de aplicación alrededor de 2,5 GiB en una auditoría |
| Modpack Claws of Berk | Uso activo |
| Mundo/servidor Isle of Berk | Datos importantes y voluminosos; no borrar ni mover sin copia y confirmación |

No desinstalar juegos, limpiar instancias de Prism ni eliminar mundos, servidores, mods o partidas guardadas como método de liberar espacio sin revisar antes las rutas y hacer backup.

### VirtualBox: VM Dracky

La VM Ubuntu `dracky` ocupa una parte importante del almacenamiento del host y debe tratarse como datos importantes:

- Versión de VirtualBox registrada: 7.2.22r175245.
- Directorio de la VM: alrededor de 46 GiB en una medición.
- Disco base VDI: tamaño asignado aproximado 43.096 MB; capacidad virtual 89.088 MB.
- Disco diferencial de la instantánea: alrededor de 550 MB en la inspección registrada.
- Archivo de estado `.sav`: alrededor de 3,21 GB en esa inspección.
- Snapshot más reciente citado en esa sesión: `control pc`.
- Dentro de Ubuntu, el sistema de archivos se informó como ext4, 84 GiB totales, 33 GiB usados y 47 GiB libres (aprox. 41 %).
- Se eliminó una imagen Docker dangling de 6,51 GB (`8b432fe0a65b`) al comprobar que ningún contenedor la utilizaba; después se informó que los contenedores y volúmenes restantes seguían activos y debían conservarse.
- No borrar archivos `.vdi`, `.sav`, snapshots o directorios de VirtualBox manualmente. Usar `VBoxManage` y comprobar la cadena de discos antes de modificar snapshots.

### Plan de migración a un NVMe de 2 TB

Objetivo futuro: **sustituir** el NVMe actual de 512 GB por uno de 2 TB y trasladar Windows 11, CachyOS, EFI, Recovery, Limine y el sistema Btrfs completo. No se trata de añadir un segundo disco.

Estado: **planificado, no ejecutado**.

Antes de hacerlo:
1. Copia de seguridad externa comprobada de Windows, CachyOS, mundos/servidores Minecraft y VM Dracky.
2. Obtener mapa actual de particiones, UUID, subvolúmenes y dispositivos Btrfs.
3. Elegir un método de clonación/migración que preserve las particiones Windows y la estructura multi-dispositivo Btrfs.
4. Verificar arranque de ambos sistemas y Limine antes de ampliar particiones.
5. Solo después, planificar expansión de Windows y CachyOS en el NVMe de 2 TB.

No realizar la migración ni redimensionar particiones hasta tener un inventario nuevo y un backup recuperable.

## 6. Paquetes, aplicaciones y personalización de CachyOS

### Herramientas instaladas según las sesiones

- `fastfetch`
- `btop`
- `fzf`
- `eza`
- `bat`
- `scrcpy` — versión observada: 5.0.1-1.1
- `android-tools` — versión observada: 37.0.0.p1-1.1

Se instalaron `scrcpy` y `android-tools` mediante pacman con la intención de controlar el LG K5 desde CachyOS. Los snapshots pre/post #91 y #92 quedaron asociados a ese cambio.

### Software retirado o pendiente

- **Noctalia 5.5.0-1.1:** desinstalado.
- **Clavis:** desinstalado; la decisión registrada fue no volver a instalarlo salvo petición expresa de Adri.
- `yazi` y `cava`: interés expresado, pero no consta que estén instalados.
- Fondos de vídeo oscuros tipo Spirit Tree: idea estética; no registrar como implementada.
- Brave: se añadió al diseño del control remoto del PC, pero su instalación local no se ha verificado en esta documentación.

## 7. Red, SSH y Tailscale

Últimos datos de red registrados (2026-11-27; volver a comprobar antes de usarlos):

| Nodo | Nombre registrado | IP Tailscale |
|---|---|---|
| CachyOS | `cachyos-x8664-1` | `100.99.177.2` |
| VM Dracky | `dracky-1` | `100.66.109.25` |
| Nodo antiguo | `cachyos-x8664` | `100.81.53.63` — aparecía offline; eliminación solo pendiente |

- `sshd` figuraba habilitado.
- Clave SSH del host registrada en `~/.ssh/id_ed25519` y su correspondiente `.pub`; comentario de clave: `adri@cachy`. **Nunca copiar la clave privada al repo.**
- Acceso al host: `ssh adriano@100.99.177.2`.
- Acceso a la VM desde Cachy: `ssh adri@100.66.109.25`, condicionado a que la clave pública esté en `authorized_keys` de la VM.
- Se comunicó un aviso de MagicDNS/resolved/NetworkManager; en esa sesión se acordó usar las IP Tailscale 100.x para las conexiones.
- No consta aquí que el nodo antiguo haya sido borrado del panel Tailscale.

## 8. Control remoto del host desde Dracky

La documentación funcional detallada está en [CONTROL_PC.md](CONTROL_PC.md). Resumen del diseño:

- Hermes corre dentro de la VM Ubuntu `dracky`.
- La VM llama a `~/bin/pc`.
- El wrapper conecta por SSH/Tailscale al host CachyOS y ejecuta `/home/adriano/bin/draky-host`.
- `draky-host` funciona como allowlist; no es una shell remota libre.
- Para aplicaciones GUI se conserva `systemd-run --user`, que permite lanzar ventanas dentro de la sesión KDE/Wayland.
- La apertura de Konsole desde Hermes fue verificada en la sesión del 2026-12-03; se documentó una instantánea VirtualBox posterior.

### Ampliación preparada el 2026-12-03

Se proporcionó una revisión de `~/bin/draky-host` para añadir:

- Brave.
- Steam.
- Dolphin con una ruta relativa a HOME.
- Comandos `ls` y `tree` con rutas restringidas a HOME.
- Lanzamiento de los juegos Steam por alias o AppID:
  - Monster Hunter Rise: 1446780
  - Sonic Frontiers: 1237320
  - Among Us: 945360
  - Geometry Dash: 322170
  - Devil May Cry 5: 601150

La revisión valida rutas con `realpath` para impedir escapes de HOME mediante rutas absolutas, `..` o enlaces simbólicos y mantiene scripts autorizados bajo `~/DrakyHost/allowed/`.

**Límite de verificación:** después de proporcionar el bloque de sustitución no se ha guardado en el repositorio una nueva lectura completa del script instalado ni resultados de prueba de todos los comandos. Por tanto, las ampliaciones no deben marcarse como verificadas funcionalmente hasta probarlas en CachyOS. La documentación no sustituye al script que reside en el host.

## 9. Conexión del LG K5 por USB

Objetivo: usar un LG K5 X220DS antiguo como dispositivo auxiliar y controlarlo desde CachyOS mediante scrcpy/ADB cuando sea posible.

Datos del teléfono comunicados:
- Android 5.1.1.
- WebView 95.0.4638.74.
- Almacenamiento libre aproximado: 681 MB.
- Sin microSD.
- La batería retenía carga.
- El teléfono cargaba al conectarlo al PC.

Pruebas hechas desde CachyOS:
1. Instalados `scrcpy` y `android-tools` con pacman.
2. ADB arrancó, pero `adb devices -l` no mostró dispositivos.
3. `lsusb` no mostró el LG conectado; solo periféricos/hubs habituales.
4. Se eligió en el teléfono “Dispositivos de medios (MTP)”.
5. Tras reconectar, `lsusb` siguió sin enumerar el teléfono y ADB siguió vacío.
6. Durante `sudo journalctl -kf` no se observaron eventos de conexión USB del LG; sí aparecieron mensajes UFW multicast del router y un aviso AMDGPU no relacionado.

Conclusión de la última sesión: el problema parecía anterior a ADB, porque el kernel no detectaba un dispositivo USB. Que el teléfono cargue no demuestra que el cable transfiera datos. No hay constancia de haber probado otro cable de datos o el teléfono en otro PC.

No se ha cambiado UFW ni instalado software adicional para intentar solucionar esto. Próximas comprobaciones físicas, no destructivas:
- Probar otro puerto USB directo de la placa base, sin hub.
- Probar el mismo cable con otro dispositivo microUSB que transfiera datos o probar el LG en otro ordenador.
- Cuando el USB aparezca en `lsusb`, activar Depuración USB en Android y aceptar la autorización RSA de ADB.
- No rootear, desbloquear bootloader ni restablecer el teléfono para resolver un problema de enumeración física.

## 10. Reglas operativas para cualquier cambio en CachyOS

1. **No tocar Windows, particiones, EFI, Limine, Btrfs o Snapper sin revisar primero el estado actual y pedir autorización.**
2. No borrar juegos, mundos Minecraft, servidores, datos de Prism, VM Dracky, VDI/SAV ni snapshots por intuición.
3. Antes de una operación de disco, recopilar como mínimo `lsblk -f`, `findmnt`, `btrfs filesystem usage /`, lista de subvolúmenes y `snapper list`.
4. Diferenciar mediciones históricas de mediciones actuales; el espacio libre cambia.
5. Crear y verificar backup antes de cambios de particiones, bootloader o almacenamiento virtual.
6. Documentar cambios reales en este archivo y actualizar `STATUS.md` + `LOG.md` según `SCRIPT_IA.md`.
7. Mantener fuera del repositorio contraseñas, tokens, claves privadas y archivos de configuración con secretos.

## 11. Datos que requieren nueva comprobación

- Esquema actual de particiones, UUID completos, subvolúmenes, perfiles y espacio libre Btrfs.
- Estado actual de Snapper y tamaño exclusivo real de snapshots.
- Versión actual de Limine, entradas de arranque, Secure Boot y sincronización de reloj Windows.
- Estado actual de Tailscale, MagicDNS, SSH y nodo antiguo.
- Paquetes instalados actualmente (incluidos Brave, Steam, `scrcpy`, `android-tools`).
- Contenido exacto y sintaxis del `~/bin/draky-host` tras la última sustitución.
- Pruebas de Brave/Steam/AppIDs/Dolphin/tree y rechazos de rutas externas.
- Enumeración USB del LG K5 y transferencia de datos con un cable confirmado.

---

**Firma de esta consolidación:** inventario recopilado y redactado por **ChatGPT (OpenAI)** con autorización explícita de Adriano, **2026-12-03**. Se han documentado observaciones históricas y límites de verificación; no se han ejecutado cambios en el equipo físico durante esta actualización.
