# Kokoro TTS — voz de Dracky

**Última revisión:** 2026-12-14  
**Estado:** motor/API y generación WAV tras FFmpeg comprobados. La ejecución más reciente con `DRACKY_VOICE=em_alex` generó `dracky-20261214-175810-smaugish.wav` (294 KiB, 24 kHz mono PCM s16le, 6,26 s). Auditoría de espacio: los 72 archivos de voz ocupan 37 MB en total; `em_alex.pt` ocupa 512 KB; el directorio de modelos, 335 MB; la imagen Docker de Kokoro aparece con 4,87 GB en `docker system df -v`. No compensa retirar las otras voces por el ahorro estimado de solo ~36,5 MB. **Limpieza local completada en CachyOS:** eliminados directamente con `rm -f` los dos WAV antiguos de prueba con `em_santa`; se verificó con `ls` que solo quedan la prueba reciente `dracky-20261214-175810-smaugish.wav` y la referencia `dracky-smaugish-078.wav`. Esta operación elimina las entradas de archivo del directorio, pero no garantiza borrado forense de bloques en Btrfs/SSD ni elimina posibles copias en snapshots. Falta escuchar la muestra nueva, alinear el default del script (aún `em_santa`) e integrar TTS en el chat.  
**Ámbito:** VM Ubuntu Dracky (usuario adri) y pruebas WAV locales en CachyOS. Este documento registra pruebas reales; no implica integración automática con Hermes u Open WebUI.

## 1. Estado confirmado

- Contenedor Docker: `kokoro-tts`.
- Imagen: `ghcr.io/remsky/kokoro-fastapi-cpu:latest`.
- Puerto publicado: `8880/tcp -> 0.0.0.0:8880` y `[::]:8880`.
- Los logs mostraron el modelo `kokoro_v1` calentado en CPU, 72 voice packs cargados y Uvicorn escuchando en el puerto 8880.
- Los avisos NNPACK de hardware no compatible aparecieron durante el arranque, pero el calentamiento terminó correctamente.
- `GET /v1/audio/voices` devolvió una lista JSON de voces que incluía `ef_dora`, `em_alex` y `em_santa`.
- Se generó `~/dracky-lab/tts/prueba-raw.mp3` con `em_santa`; tamaño registrado: 38.060 bytes.
- El script `~/bin/dracky-tts.sh` se creó y se añadió `~/bin` al PATH mediante `.bashrc`.

## 2. Voz definitiva elegida

Adri confirma que ya escuchó y eligió `dracky-smaugish-078.wav`, conservado en CachyOS, porque suena más grave e imponente. La muestra procede de `em_alex` y se procesó con:

~~~bash
asetrate=24000*0.78,aresample=24000,atempo=0.92
~~~

- Voz oficial elegida: **`em_alex`**.
- Procesado elegido: **0.78 / 0.92**.
- Muestra de referencia: `dracky-smaugish-078.wav`.
- No volver a comparar `em_alex` con `em_santa`, ni pedir a Adri que vuelva a escuchar la muestra.
- El script todavía tiene `em_santa` como valor por defecto; debe alinearse con la elección de Adri antes de usarlo como generador habitual.
- El archivo de referencia es una muestra, no un audio que se amplía con cada respuesta. Cada respuesta futura deberá sintetizar un audio nuevo con Kokoro.

## 3. Script actual

Ruta: `~/bin/dracky-tts.sh`  
Salida: `~/dracky-lab/tts/`

Uso:

~~~bash
dracky-tts.sh "Texto que debe decir Dracky"
~~~

Variables admitidas por el script:

- `KOKORO_URL`: por defecto `http://127.0.0.1:8880`.
- `DRACKY_VOICE`: actualmente por defecto `em_santa`; pendiente cambiarlo a `em_alex`, que es la voz elegida por Adri.

El script solicita un MP3 a `/v1/audio/speech`. Si encuentra FFmpeg, aplica el filtro y genera un archivo `*-smaugish.wav`; si no lo encuentra, conserva únicamente el MP3 `*-raw.mp3`.

## 4. Cronología de la prueba del 14 de diciembre

1. `docker port kokoro-tts` confirmó el puerto 8880 publicado en todas las interfaces IPv4 e IPv6.
2. La consulta de voces devolvió una lista válida.
3. La prueba manual con `em_santa` creó `prueba-raw.mp3` (38.060 bytes).
4. Se creó el script y se ejecutó una vez. La salida fue `dracky-20261214-140330-raw.mp3`; el mensaje indicó que FFmpeg no estaba instalado. **Esta ejecución no produjo el WAV procesado.**
5. FFmpeg se instaló después mediante APT. La instalación terminó correctamente; APT informó de 130 paquetes instalados, unos 77,5 MB de descarga total y unos 225 MB de espacio requerido.
6. Después de instalar FFmpeg, el script se ejecutó correctamente dos veces el 2026-12-14, con el valor por defecto actual `em_santa`. Generó `dracky-20261214-174924-smaugish.wav` (236.480 bytes; FFmpeg informó 24 kHz, mono, PCM s16le y duración 4,92 s) y `dracky-20261214-174956-smaugish.wav` (aprox. 233.472 bytes en CachyOS; 24 kHz, mono, PCM s16le y duración 4,85 s).
7. El SCP **sí funcionó** desde Fish al entrecomillar el comodín remoto: se descargaron ambos `*-smaugish.wav` a `~/` en CachyOS.
8. La reproducción con `ffplay -nodisp -autoexit ~/dracky-*-smaugish.wav` falló porque el comodín expandió dos archivos y `ffplay` recibió dos nombres de entrada. El mensaje de error no indica que los WAV estén dañados; hay que pasar un único nombre de archivo por ejecución.
9. Estas dos ejecuciones validan que FFmpeg crea WAV y que SCP los transfiere, pero **no validan la voz oficial elegida**: el script imprimió `Generando con voz: em_santa`. La elección definitiva de Adri continúa siendo `em_alex` con filtro 0.78/0.92; no volver a comparar las voces.
10. Después, Adri ejecutó `DRACKY_VOICE=em_alex dracky-tts.sh ...`. El script confirmó `em_alex` y creó en la VM `/home/adri/dracky-lab/tts/dracky-20261214-175810-smaugish.wav` (294 KiB; 24 kHz, mono, PCM s16le; 6,26 s). La generación con la voz elegida quedó validada; falta transferir y escuchar esta muestra concreta en CachyOS.

## 5. Limpieza de pruebas WAV en CachyOS — 2026-12-14

Adri pidió eliminar por comando los WAV antiguos y evitar la papelera. Antes de borrar, `ls -lh ~/dracky-*.wav` confirmó estos cuatro archivos:

- `dracky-20261214-174924-smaugish.wav` — 236 KiB, prueba antigua con `em_santa`.
- `dracky-20261214-174956-smaugish.wav` — 233 KiB, prueba antigua con `em_santa`.
- `dracky-20261214-175810-smaugish.wav` — 301 KiB, prueba reciente con `em_alex`.
- `dracky-smaugish-078.wav` — 318 KiB, muestra de referencia oficial.

Comando ejecutado correctamente en Fish:

~~~fish
rm -f -- "$HOME/dracky-20261214-174924-smaugish.wav" "$HOME/dracky-20261214-174956-smaugish.wav"
~~~

Verificación posterior con `ls -lh "$HOME"/dracky-*.wav`: solo aparecieron los dos archivos que debían conservarse:

- `/home/adriano/dracky-20261214-175810-smaugish.wav`
- `/home/adriano/dracky-smaugish-078.wav`

**Alcance del borrado:** `rm -f` quitó los dos archivos del directorio sin usar la papelera. No equivale a un borrado seguro/forense: en Btrfs y SSD no garantiza sobrescritura de bloques, y snapshots o copias independientes podrían conservar datos. No se inspeccionaron ni modificaron snapshots, papelera, backups ni el sistema de archivos. No ejecutar `shred`, balance, limpieza de snapshots ni otras operaciones de almacenamiento sin revisar primero el diseño Btrfs/Snapper y obtener aprobación.

## 6. Auditoría de espacio — 2026-12-14

Mediciones ejecutadas dentro del contenedor `kokoro-tts` y con `docker system df -v`:

| Elemento | Medición |
|----------|----------|
| `/app/api/src/voices/v1_0` | 37 MB |
| Archivos de voz encontrados (nivel superior) | 72 |
| `em_alex.pt` | 512 KB |
| `/app/api/src/models` | 335 MB |
| Imagen `ghcr.io/remsky/kokoro-fastapi-cpu:latest` | 4,87 GB según Docker |
| Imagen Open WebUI | 6,38 GB según Docker |
| Volumen Docker `open-webui` | 1,119 GB |

Conclusión: para generar audio, Dracky solo necesita solicitar la voz `em_alex`; las demás voces no son necesarias para el uso funcional elegido. Sin embargo, todas las voces juntas ocupan únicamente 37 MB, por lo que eliminar las otras 71 recuperaría aproximadamente 36,5 MB (menos del 1 % del tamaño que Docker muestra para la imagen de Kokoro).

**Decisión operativa:** conservar las voces incluidas por ahora. No borrar manualmente archivos dentro del contenedor ni reconstruir una imagen personalizada para un ahorro tan pequeño. Cualquier optimización futura debe hacerse mediante una imagen reproducible, no con borrados efímeros dentro de un contenedor en ejecución. No se modificó ni limpió Docker durante esta auditoría.

## 7. RAM observada anteriormente

En una prueba anterior se registró:

- RAM total: 7,3 GiB.
- RAM usada: 3,3 GiB.
- RAM disponible: 3,9 GiB.
- Swap: 1,0 GiB usado de 4,0 GiB.

Es una medición histórica, no el estado actual. Evitar cargar modelos grandes de Ollama durante una generación TTS hasta volver a medir el consumo.

## 8. Seguridad de red — revisar antes de integrar clientes

Docker publicó el puerto en `0.0.0.0` y `::`, es decir, en todas las interfaces del host. La orden de despliegue no añadió autenticación de aplicación. Antes de conectar clientes remotos o integrar el servicio en la web:

- comprobar firewall, reglas Tailscale y cualquier Funnel/Serve activo;
- no publicar el puerto 8880 a Internet;
- limitar el acceso al propio host o a la tailnet mediante una regla deliberada;
- no añadir un proxy público sin autenticación y controles de acceso.

No se han cambiado reglas de red en esta actualización documental.

## 9. Siguiente paso exacto

El pipeline posterior a FFmpeg ya se ejecutó y los WAV se transfirieron. También se generó correctamente un WAV con la voz oficial `em_alex`. El siguiente paso es transferir y escuchar **ese archivo concreto** desde CachyOS. Después, alinear el valor por defecto del script (ahora sigue siendo `em_santa`) con la elección oficial, previa revisión del script.

En **CachyOS**, ejecutar:

~~~bash
scp 'adri@100.66.109.25:~/dracky-lab/tts/dracky-20261214-175810-smaugish.wav' ~/
ffplay -nodisp -autoexit ~/dracky-20261214-175810-smaugish.wav
~~~

No pasar un comodín que incluya varios WAV a `ffplay`; reproducir un único nombre exacto por ejecución.

En **CachyOS**, copiar con el comodín remoto entrecomillado:

~~~bash
scp 'adri@100.66.109.25:~/dracky-lab/tts/dracky-*-smaugish.wav' ~/
~~~

Para reproducir, pasar **un único archivo** a `ffplay`, por ejemplo:

~~~bash
ffplay -nodisp -autoexit ~/NOMBRE-EXACTO-smaugish.wav
~~~

No hace falta volver a comparar voces: `em_alex` + filtro 0.78/0.92 ya es la elección de Adri. La generación de prueba con `em_alex` ya está confirmada; queda escuchar el archivo `dracky-20261214-175810-smaugish.wav`.

## 10. No hacer todavía

- No integrar Kokoro con Hermes, Open WebUI, el chat web o el HUD todavía.
- No instalar Chatterbox.
- No cargar Whisper large-v3, SDXL, CogVideoX ni TripoSR en esta VM sin revisar recursos y ubicación de ejecución.
- No modificar `~/.hermes/config.yaml`, toolsets, permisos ni el repositorio privado `dracky` (Lovable) sin autorización explícita.
- No marcar como completada la respuesta automática por voz: aún no existe el cableado texto-respuesta → TTS → audio reproducible.
