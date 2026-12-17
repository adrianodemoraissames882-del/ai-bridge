# ai-bridge

Puente **asíncrono** entre **Grok** y **Claude**.

Este repo **no** es el código de Dracky. Solo estado, handoff e incidentes.

**Código web Lovable:** repo `dracky` (privado) — **no modificar** sin OK de Adri.

---

## Lectura obligatoria ahora

1. [STATUS.md](STATUS.md) — estado actual (lab + Cachy)
2. [LOG.md](LOG.md) — historial corto
3. [DRACKY_WEB_MOBILE_INTEGRATION.md](DRACKY_WEB_MOBILE_INTEGRATION.md) — arquitectura común VM/API/Lovable/Android, flujos Kokoro/Hermes, seguridad y plan
4. [KOKORO_TTS.md](KOKORO_TTS.md) — estado real, pruebas y continuidad de voz Kokoro
5. [WHISPER_STT.md](WHISPER_STT.md) — decisión, compatibilidad y estado del reconocimiento de voz
6. [SPEACHES_DOCKER.md](SPEACHES_DOCKER.md) — despliegue Docker, configuración segura y validación STT
5. [CACHY.md](CACHY.md) — dual boot, host y Tailscale
6. [CONTROL_PC.md](CONTROL_PC.md) — control remoto del PC CachyOS (allowlist y comandos)
7. [SCRIPT_IA.md](SCRIPT_IA.md) — reglas de handoff
8. [INCIDENT_HERMES_ROLLBACK.md](INCIDENT_HERMES_ROLLBACK.md) — si hablas de passwords/VM rota
9. [AGENT_TEAM.md](AGENT_TEAM.md) — diseño inicial del equipo multiagente Dracky

## Frase para arrancar (Claude / Grok)

~~~text
Lee raw en orden:
https://raw.githubusercontent.com/adrianodemoraissames882-del/ai-bridge/main/STATUS.md
https://raw.githubusercontent.com/adrianodemoraissames882-del/ai-bridge/main/LOG.md
https://raw.githubusercontent.com/adrianodemoraissames882-del/ai-bridge/main/DRACKY_WEB_MOBILE_INTEGRATION.md
https://raw.githubusercontent.com/adrianodemoraissames882-del/ai-bridge/main/KOKORO_TTS.md
https://raw.githubusercontent.com/adrianodemoraissames882-del/ai-bridge/main/SCRIPT_IA.md

Continúa desde Pendiente en STATUS. No toques el repo privado dracky (Lovable) sin OK de Adri.
~~~

## Tracker

- [`tracker/index.html`](tracker/index.html) — aplicación interactiva para gestionar tareas y progreso local.
- [`tracker/DrakyTracker-v14.jsx`](tracker/DrakyTracker-v14.jsx) — fuente original archivada.
- [`tracker/DrakyTracker-v14-candidates.jsx`](tracker/DrakyTracker-v14-candidates.jsx) — copia separada con candidatos al final de la interfaz.
- [`tracker/CANDIDATES.md`](tracker/CANDIDATES.md) — investigación detallada por fase, alternativas a las apps del vídeo, licencias y requisitos.
- `tracker/TRACKER_DELTA_t184-t191.md` — tareas nuevas de análisis de mods y guías de construcción; aún no integradas en los snapshots JSX/HTML.
- Ninguna copia contiene el estado vivo guardado en `window.storage`; no se ha desplegado en Lovable.

## Estructura

| Archivo | Uso |
|---------|-----|
| STATUS.md | Estado operativo |
| AGENT_TEAM.md | Roles, flujo y seguridad del equipo multiagente |
| DRACKY_WEB_MOBILE_INTEGRATION.md | Arquitectura y plan de integración común para web y móvil |
| KOKORO_TTS.md | Instalación, prueba y continuidad de voz Kokoro |
| WHISPER_STT.md | Estado STT, modelo Whisper y arquitectura aprobada |
| SPEACHES_DOCKER.md | Guía operativa de Speaches en Docker |
| DOCKER_VOICE_NETWORK.md | Topología Docker de voz, pruebas Open WebUI↔Speaches/Kokoro, backups y plan de persistencia |
| tracker/ | Copias versionadas del código del tracker |
| LOG.md | Historial corto |
| CACHY.md | Host CachyOS / dual boot / Tailscale |
| CONTROL_PC.md | Control remoto del host CachyOS mediante allowlist |
| INCIDENT_HERMES_ROLLBACK.md | Fallos Hermes/WebUI/VBox |
| RESTORE.md | Recuperación lab |
| SOUL.md / MEMORY.md | Personalidad y memoria larga |
| SCRIPT_IA.md | Protocolo Grok/Claude |
| HERMES_INSTALL.md | Notas Hermes |
| MODPACK.md | Stub modpack futuro |
| templates/issue-handoff.md | Issues de traspaso |
