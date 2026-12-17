# ai-bridge

Puente **asíncrono** entre **Grok** y **Claude**.

Este repo **no** es el código de Dracky. Solo estado, handoff e incidentes.

**Código web Lovable:** repo `dracky` (privado) — **no modificar** sin OK de Adri.

---

## Lectura obligatoria ahora

1. [STATUS.md](STATUS.md) — estado operativo actual (VM, voz, lab y CachyOS)
2. [LOG.md](LOG.md) — historial corto de avances e incidentes
3. [DRACKY_WEB_MOBILE_INTEGRATION.md](DRACKY_WEB_MOBILE_INTEGRATION.md) — arquitectura común VM/API/Lovable/Android, seguridad y plan
4. [DOCKER_VOICE_NETWORK.md](DOCKER_VOICE_NETWORK.md) — auditoría de contenedores/redes de voz, pruebas, backups y persistencia pendiente
5. [KOKORO_TTS.md](KOKORO_TTS.md) — estado, voz elegida, pruebas y continuidad de Kokoro
6. [WHISPER_STT.md](WHISPER_STT.md) — estado STT, modelo Whisper y acceso desde Open WebUI
7. [SPEACHES_DOCKER.md](SPEACHES_DOCKER.md) — despliegue Docker, configuración segura y validación STT
8. [CACHY.md](CACHY.md) — dual boot, host y Tailscale
9. [CONTROL_PC.md](CONTROL_PC.md) — control remoto del PC CachyOS (allowlist y comandos)
10. [SCRIPT_IA.md](SCRIPT_IA.md) — reglas de handoff
11. [INCIDENT_HERMES_ROLLBACK.md](INCIDENT_HERMES_ROLLBACK.md) — recuperación de incidentes
12. [AGENT_TEAM.md](AGENT_TEAM.md) — diseño del equipo multiagente Dracky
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
