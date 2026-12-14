# Kokoro TTS — voz de Dracky

**Última revisión:** 2026-12-14  
**Estado:** motor instalado y API probada; Adri ya eligió la voz definitiva (`em_alex` + filtro 0.78/0.92). Queda validar el script después de instalar FFmpeg y diseñar la integración de voz.  
**Ámbito:** VM Ubuntu Dracky (usuario adri). Este documento registra pruebas reales; no implica integración automática con Hermes u Open WebUI.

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
6. No consta una segunda ejecución de `dracky-tts.sh` después de instalar FFmpeg.
7. El intento de SCP desde Fish falló porque el comodín remoto se expandió localmente. El `ffplay` posterior reprodujo la muestra antigua `~/dracky-smaugish-078.wav` que ya existía en CachyOS; no demuestra que se haya transferido una muestra nueva de la VM.

## 5. RAM observada anteriormente

En una prueba anterior se registró:

- RAM total: 7,3 GiB.
- RAM usada: 3,3 GiB.
- RAM disponible: 3,9 GiB.
- Swap: 1,0 GiB usado de 4,0 GiB.

Es una medición histórica, no el estado actual. Evitar cargar modelos grandes de Ollama durante una generación TTS hasta volver a medir el consumo.

## 6. Seguridad de red — revisar antes de integrar clientes

Docker publicó el puerto en `0.0.0.0` y `::`, es decir, en todas las interfaces del host. La orden de despliegue no añadió autenticación de aplicación. Antes de conectar clientes remotos o integrar el servicio en la web:

- comprobar firewall, reglas Tailscale y cualquier Funnel/Serve activo;
- no publicar el puerto 8880 a Internet;
- limitar el acceso al propio host o a la tailnet mediante una regla deliberada;
- no añadir un proxy público sin autenticación y controles de acceso.

No se han cambiado reglas de red en esta actualización documental.

## 7. Siguiente paso exacto

En la **VM Ubuntu**, volver a ejecutar primero la voz que corresponde a la muestra preferida:

~~~bash
command -v ffmpeg
command -v dracky-tts.sh
DRACKY_VOICE=em_alex dracky-tts.sh "Adri, el laboratorio responde. Esta es una nueva prueba de la voz de Dracky."
ls -lh ~/dracky-lab/tts/
~~~

Comprobar que aparece un archivo `*-smaugish.wav` nuevo y revisar el tamaño. Después, desde **CachyOS**, copiar el archivo usando comillas para que Fish no expanda el comodín localmente:

~~~bash
scp "adri@100.66.109.25:~/dracky-lab/tts/dracky-*-smaugish.wav" ~/
~~~

Reproducir el nombre exacto del archivo recién descargado, no el WAV de referencia anterior. Tras validar `em_alex`, se puede generar y escuchar una muestra con `DRACKY_VOICE=em_santa` para comparar.

## 8. No hacer todavía

- No integrar Kokoro con Hermes, Open WebUI, el chat web o el HUD.
- No instalar Chatterbox.
- No cargar Whisper large-v3, SDXL, CogVideoX ni TripoSR en esta VM sin revisar recursos y ubicación de ejecución.
- No modificar `~/.hermes/config.yaml`, toolsets, permisos ni el repositorio privado `dracky` (Lovable) sin autorización explícita.
- No marcar como completada la respuesta automática por voz: aún no existe el cableado texto-respuesta → TTS → audio reproducible.
