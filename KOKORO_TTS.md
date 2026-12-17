> **Actualización 15/12/2026:** esta nota supersede las líneas históricas posteriores que todavía indiquen que el default del script sigue en `em_santa`; el último registro confirma el cambio a `em_alex`.

# Kokoro TTS — voz de Dracky

**Última revisión:** 2026-12-17  
**Estado:** Kokoro/API y generación WAV tras FFmpeg comprobados. La muestra `dracky-20261214-175810-smaugish.wav` se generó con `em_alex`, se transfirió a CachyOS y Adri la reprodujo con `ffplay`; confirmó que le gusta y que esa es la voz elegida. Se mantiene el filtro `asetrate=24000*0.78,aresample=24000,atempo=0.92` y la referencia `dracky-smaugish-078.wav`. **Hito t87 completado en la capa VM:** motor instalado, endpoint disponible y voz personalizada generada y validada auditivamente. El último registro del 15/12 confirma que el valor por defecto de `~/bin/dracky-tts.sh` ya se alineó con `em_alex` y que se generó una nueva muestra WAV (`20261215-151545`). La integración de TTS en Hermes/chat, API central, Lovable y móvil continúa pendiente. Auditoría de espacio: 72 archivos de voz ocupan 37 MB; `em_alex.pt` 512 KB; directorio de modelos 335 MB; imagen Docker Kokoro 4,87 GB. No compensa retirar las otras voces por ahorrar ~36,5 MB. **Limpieza local completada en CachyOS:** borrados con `rm -f` los dos WAV antiguos con `em_santa`; se verificó que solo permanecen la prueba `dracky-20261214-175810-smaugish.wav` y la referencia `dracky-smaugish-078.wav`. `rm` no garantiza borrado forense en Btrfs/SSD ni elimina posibles copias en snapshots.  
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
- El registro operativo del 2026-12-15 confirma que el valor por defecto de `~/bin/dracky-tts.sh` se alineó con `em_alex`; las ejecuciones anteriores con `em_santa` se conservan solo como cronología histórica.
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
- `DRACKY_VOICE`: por defecto `em_alex`, según la actualización operativa registrada el 2026-12-15.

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
10. Después, Adri ejecutó `DRACKY_VOICE=em_alex dracky-tts.sh ...`. El script confirmó `em_alex` y creó en la VM `/home/adri/dracky-lab/tts/dracky-20261214-175810-smaugish.wav` (294 KiB; 24 kHz, mono, PCM s16le; 6,26 s). La generación con la voz elegida quedó validada; la transferencia y escucha de esta muestra en CachyOS se completó en el paso 11.
11. Adri transfirió a CachyOS esa muestra exacta y la reprodujo con `ffplay -nodisp -autoexit`. Confirmó que le gusta el resultado y que aprueba esta voz como voz definitiva de Dracky. La muestra `dracky-20261214-175810-smaugish.wav` y la referencia `dracky-smaugish-078.wav` se conservaron; solo se eliminaron las dos pruebas antiguas con `em_santa`.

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

La muestra definitiva ya se ha transferido y reproducido en CachyOS. Adri ha confirmado que le gusta y aprueba el sonido de `em_alex` con el procesamiento 0.78/0.92. No volver a comparar voces ni pedir otra escucha de la referencia ya aprobada.

**Estado del script:** el registro operativo del 2026-12-15 confirma que el valor por defecto de `~/bin/dracky-tts.sh` se alineó con `em_alex` y se generó una nueva muestra. Esta documentación no modifica el script ni la VM.

**Siguiente paso operativo:** completar la integración de voz en Open WebUI después de hacer persistente la red Docker y revisar las configuraciones originales. La prueba del 2026-12-17 solo verificó que Open WebUI puede consultar el catálogo de voces Kokoro; aún no se ha probado generación/reproducción desde la interfaz ni el postprocesado Smaugish en esa ruta.

Después, la siguiente etapa de producto será diseñar y probar el cableado de texto-respuesta → TTS → audio reproducible y, siguiendo `DRACKY_WEB_MOBILE_INTEGRATION.md`, integrar Kokoro a través de una API central autenticada. No conectar Lovable ni el móvil directamente al puerto 8880 ni exponer ese servicio públicamente.

**Tracker original de Adri (TXT, 2026-12-14):** la tarea “Kokoro TTS instalado (voz personalizada de dragón)” ya aparece marcada como completada. Este original no asigna IDs a las tareas; no trasladar automáticamente a él el ID `t87`, que pertenece al snapshot JSX/HTML archivado en este repositorio. La validación auditiva confirma ese hito en la VM, pero no significa que la respuesta por voz esté integrada en el chat; esa parte sigue pendiente.

## 10. No hacer todavía

- No dar por completada la integración con Open WebUI: la conectividad y el catálogo de voces ya están probados, pero falta configurar el Audio Engine y validar síntesis y reproducción reales. Hermes, la API central, Lovable y el HUD siguen pendientes.
- No instalar Chatterbox.
- No cargar Whisper large-v3, SDXL, CogVideoX ni TripoSR en esta VM sin revisar recursos y ubicación de ejecución.
- No modificar `~/.hermes/config.yaml`, toolsets, permisos ni el repositorio privado `dracky` (Lovable) sin autorización explícita.
- No marcar como completada la respuesta automática por voz: aún no existe el cableado texto-respuesta → TTS → audio reproducible.


## 11. Conectividad desde Open WebUI — 2026-12-17

Prueba realizada por Adri desde el backend del contenedor `open-webui`:

- `GET http://kokoro-tts:8888/v1/audio/voices`: `Connection refused`; puerto incorrecto.
- `GET http://kokoro-tts:8880/v1/audio/voices`: **HTTP 200**.
- La respuesta JSON de `/v1/audio/voices` contiene `em_alex`: **disponible = True**.
- Se usó `docker exec -i open-webui python3 - <<'PY'` para pasar el script por stdin de forma correcta.
- El contenedor `kokoro-tts` está conectado a las redes `bridge` y `dracky-voice`; la prueba confirma resolución DNS por nombre y acceso HTTP desde Open WebUI.
- Kokoro no tiene etiquetas Compose en el `docker inspect` del 2026-12-17; no se encontró un Compose propio en la búsqueda de archivos bajo `/home/adri` (maxdepth 7). No crear/recrear un contenedor hasta reconstruir la configuración original.
- La auditoría encontró que Kokoro no tiene mounts. El `docker diff` previo mostró cambios en su capa escribible, incluidos cambios bajo `/app`; revisar y preservar esa capa antes de recreación.

**Límite de la prueba:** la enumeración de voces desde Open WebUI no equivale a generar y reproducir audio desde Open WebUI. Sigue pendiente probar `/v1/audio/speech` desde el flujo integrado y confirmar si requiere adaptador para aplicar exactamente `asetrate=24000*0.78,aresample=24000,atempo=0.92`.
