# DRACKY — AUDITORÍA FINAL, MIGRACIÓN CONTROLADA Y SINCRONIZACIÓN DOCUMENTAL

> **Fecha de mandato:** 18/12/2026  
> **Alcance:** solo lectura / preparación documental  
> **Repo:** `ai-bridge` (no tocar repo privado `dracky` / Lovable)  
> **Relacionado:** `DOCKER_VOICE_NETWORK.md`, `SPEACHES_DOCKER.md`, `KOKORO_TTS.md`, `WHISPER_STT.md`, `STATUS.md`, `LOG.md`

## Objetivo

Continuar el proyecto Dracky desde el estado real alcanzado el 18/12/2026. Auditar toda la configuración existente, preparar la migración de Open WebUI, Kokoro y Speaches a Docker Compose, sincronizar la documentación de las repositorios y diseñar un procedimiento verificable de rollback.

No improvisar configuraciones ni reconstruir archivos a partir de suposiciones.

## Reglas obligatorias

- No ejecutar `docker compose up`, `down`, `restart`, `rm` ni recreaciones durante la auditoría.
- No modificar contenedores, redes, volúmenes, imágenes, servicios ni datos.
- No modificar el código de Lovable ni el Hub.
- No eliminar ni recrear `bridge`, `dracky-voice` o `speaches_default`.
- No exponer claves API, contraseñas, tokens ni contenido sensible de `.env`.
- No modificar archivos de configuración hasta presentar las diferencias y recibir autorización.
- No marcar tareas como completadas sin evidencia.
- No sobrescribir copias de seguridad existentes.
- No descargar imágenes ni cambiar etiquetas `latest` por versiones nuevas.
- Mantener la compatibilidad con los servicios ajenos que comparten Docker.

## Estado confirmado

Los tres servicios están actualmente en ejecución:

- `open-webui`: healthy.
- `kokoro-tts`: Up.
- `dracky-speaches`: healthy.

También funcionan otros servicios: n8n, Grafana, Prometheus, cAdvisor, node-exporter, SearXNG y los servicios honcho-local. **No forman parte de esta migración.**

### Open WebUI

- Contenedor: `open-webui`.
- Imagen: `ghcr.io/open-webui/open-webui:main`.
- Puerto: host 3000 → contenedor 8080.
- Volumen Docker: `open-webui`, montado en `/app/backend/data`.
- Redes: `bridge` y `dracky-voice`.
- Usuario: `0:0`.
- La URL de Ollama en el contenedor original era incorrecta.
- El borrador ya contiene la URL literal correcta: `http://host.docker.internal:11434`.
- La corrección solo se ha realizado en el borrador, no en el contenedor activo.

### Kokoro

- Contenedor: `kokoro-tts`.
- Imagen: `ghcr.io/remsky/kokoro-fastapi-cpu:latest`.
- Puerto: 8880.
- Usuario: `appuser`.
- Redes: `bridge` y `dracky-voice`.
- Voz comprobada: `em_alex`.
- API comprobada anteriormente con HTTP 200.

### Speaches

- Contenedor: `dracky-speaches`.
- Imagen: `ghcr.io/speaches-ai/speaches:latest-cpu`.
- Puerto publicado solo en localhost: `127.0.0.1:8787` → 8000.
- Compose original: `/home/adri/dracky-lab/speaches/compose.yaml`.
- Proyecto Compose: `speaches`.
- Red original: `speaches_default`.
- Caché persistente: `/home/adri/dracky-lab/speaches/hf-hub-cache`.
- Autenticación por API_KEY.
- API autenticada comprobada anteriormente con HTTP 200.
- Healthcheck comprobado.
- Debe conservar su red original y añadirse a `dracky-voice`.

### Redes

- `bridge`: compartida con otros servicios. **No tocar.**
- `dracky-voice`: red compartida de los tres servicios de voz. **Conservar.**
- `speaches_default`: red original de Compose de Speaches. **Conservar.**

## Fase 11 completada: borradores

Directorio:

`/home/adri/.local/share/dracky-voice-compose-draft-20261217/`

Archivos:

- `compose-open-webui.yaml`
- `open-webui.env`
- `compose-kokoro.yaml`
- `kokoro-tts.env`
- `compose-speaches-override.yaml`

También hay copias de seguridad de `open-webui.env` con permisos privados.

Validaciones realizadas:

- `docker compose config --quiet` correcto en los tres proyectos.
- URL literal de Ollama validada independientemente.
- Única diferencia de entorno intencionada en Open WebUI: `OLLAMA_BASE_URL`.
- Variables de Kokoro equivalentes.
- Variables de Speaches equivalentes, incluidas las heredadas de la imagen.
- `extra_hosts` equivalente tras normalización.
- Healthcheck de Speaches equivalente tras normalizar el escape de `$`.
- Directorio privado 700 y archivos comprobados con permisos 600.
- Los tres contenedores seguían en ejecución tras las comprobaciones.

**IMPORTANTE:** la comparación anterior no demuestra todavía la equivalencia completa de todos los parámetros de ejecución. **No declarar los borradores aptos para migración** hasta comparar Entrypoint, Cmd, WorkingDir, User, imagen, puertos, mounts, volúmenes, redes, reinicio, shm, logs, límites, seguridad y healthchecks.

## Trabajo solicitado

### 1. Auditoría de solo lectura

- Inspeccionar los archivos reales, Compose original, contenedores, imágenes, redes y volúmenes.
- Comparar la configuración renderizada de Compose con `docker inspect`, normalizando las diferencias de representación sin ocultar diferencias funcionales.
- No mostrar secretos.
- Entregar una tabla de diferencias por servicio.

### 2. Plan de backups

Diseñar backups verificables de:

- Volumen `open-webui`.
- Configuración y metadatos de los tres contenedores.
- Compose original y archivos `.env`.
- Caché de modelos de Speaches.
- Redes, imágenes y configuración relevante.

No borrar ni sobrescribir backups.
Indicar cómo comprobar integridad y restauración.

### 3. Plan de migración

- Diseñar una migración individual para cada servicio, preservando todos los parámetros confirmados.
- Indicar comandos propuestos, efectos, dependencias, riesgos y rollback. **No ejecutarlos todavía.**
- No incluir servicios ajenos a la migración.

### 4. Documentación

- Localizar primero las repositorios y documentos existentes. Revisar su estructura antes de editar.
- Actualizar, **cuando se autorice**:
  - `STATUS.md`
  - `LOG.md`
  - `DRACKY_WEB_MOBILE_INTEGRATION.md`
  - Documentación operativa de `dracky-lab`
  - `tracker/README.md` y `tracker/index.html`, solo donde corresponda
- Registrar hechos comprobados, fechas, resultados, decisiones, incidencias y pendientes.
- No duplicar documentos ni inventar tareas. Mantener el tracker coherente con el estado real.
- No incluir secretos, archivos `.env`, tokens ni copias de datos.

### 5. Informe final

Entregar:

- Estado real de cada servicio.
- Diferencias encontradas.
- Backups disponibles y faltantes.
- Documentos que deben actualizarse.
- Plan de migración por servicio.
- Rollback por servicio.
- Riesgos y bloqueos.
- Lista de comprobaciones pendientes.

## Límite de autorización

Esta ejecución es de **auditoría y preparación documental**. No autoriza recrear contenedores, cambiar redes, mover volúmenes, reiniciar servicios ni modificar el código de Lovable.

Si una modificación documental requiere escritura, presenta primero la lista exacta de archivos y cambios propuestos. Espera autorización antes de escribir.

---

## Índice de trabajo (para la siguiente IA)

| Paso | Acción | Estado |
|------|--------|--------|
| 0 | Este mandato archivado en `ai-bridge` | ✅ 2026-12-18 |
| 1 | Auditoría solo lectura (inspect vs compose draft) | ⬜ |
| 2 | Tabla de diferencias por servicio (sin secretos) | ⬜ |
| 3 | Plan de backups verificables | ⬜ |
| 4 | Plan de migración + rollback por servicio | ⬜ |
| 5 | Propuesta de diffs documentales (STATUS/LOG/…) | ⬜ espera OK Adri |
| 6 | Ejecución de migración | ⛔ no autorizada aún |
