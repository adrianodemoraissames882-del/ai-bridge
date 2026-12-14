# Kokoro TTS — voz de Dracky

**Última revisión:** 2026-12-14  
**Estado:** motor/API y generación WAV tras instalar FFmpeg comprobados con las dos voces en pruebas separadas. La ejecución más reciente usó explícitamente `DRACKY_VOICE=em_alex` y generó `dracky-20261214-175810-smaugish.wav` (294 KiB, 24 kHz mono PCM s16le, 6,26 s). La selección oficial `em_alex` + filtro 0.78/0.92 queda validada a nivel de generación; falta transferir/reproducir esta nueva muestra y alinear el valor por defecto del script (sigue siendo `em_santa`). La integración con el chat sigue pendiente.  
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
6. Después de instalar FFmpeg, el script se ejecutó correctamente dos veces el 2026-12-14, con el valor por defecto actual `em_santa`. Generó `dracky-20261214-174924-smaugish.wav` (236.480 bytes; FFmpeg informó 24 kHz, mono, PCM s16le y duración 4,92 s) y `dracky-20261214-174956-smaugish.wav` (aprox. 233.472 bytes en CachyOS; 24 kHz, mono, PCM s16le y duración 4,85 s).
7. El SCP **sí funcionó** desde Fish al entrecomillar el comodín remoto: se descargaron ambos `*-smaugish.wav` a `~/` en CachyOS.
8. La reproducción con `ffplay -nodisp -autoexit ~/dracky-*-smaugish.wav` falló porque el comodín expandió dos archivos y `ffplay` recibió dos nombres de entrada. El mensaje de error no indica que los WAV estén dañados; hay que pasar un único nombre de archivo por ejecución.
9. Estas dos ejecuciones validan que FFmpeg crea WAV y que SCP los transfiere, pero **no validan la voz oficial elegida**: el script imprimió `Generando con voz: em_santa`. La elección definitiva de Adri continúa siendo `em_alex` con filtro 0.78/0.92; no volver a comparar las voces.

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

## 8. No hacer todavía

- No integrar Kokoro con Hermes, Open WebUI, el chat web o el HUD todavía.
- No instalar Chatterbox.
- No cargar Whisper large-v3, SDXL, CogVideoX ni TripoSR en esta VM sin revisar recursos y ubicación de ejecución.
- No modificar `~/.hermes/config.yaml`, toolsets, permisos ni el repositorio privado `dracky` (Lovable) sin autorización explícita.
- No marcar como completada la respuesta automática por voz: aún no existe el cableado texto-respuesta → TTS → audio reproducible.
