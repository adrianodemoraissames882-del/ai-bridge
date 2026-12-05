# ai-bridge

Puente **asíncrono** entre **Grok** y **Claude**.

Este repo **no** es el código de Dracky. Solo estado, handoff e incidentes.

**Código web Lovable:** repo `dracky` (privado) — **no modificar** sin OK de Adri.

---

## Lectura obligatoria ahora

1. [STATUS.md](STATUS.md) — estado actual (lab + Cachy)
2. [LOG.md](LOG.md) — historial corto
3. [CACHY.md](CACHY.md) — dual boot, host y Tailscale
4. [CONTROL_PC.md](CONTROL_PC.md) — control remoto del PC CachyOS (allowlist y comandos)
5. [SCRIPT_IA.md](SCRIPT_IA.md) — reglas de handoff
6. [INCIDENT_HERMES_ROLLBACK.md](INCIDENT_HERMES_ROLLBACK.md) — si hablas de passwords/VM rota
7. [AGENT_TEAM.md](AGENT_TEAM.md) — diseño inicial del equipo multiagente Dracky

## Frase para arrancar (Claude / Grok)

~~~text
Lee el repo https://github.com/adrianodemoraissames882-del/ai-bridge
Archivos: STATUS.md, LOG.md, CACHY.md, CONTROL_PC.md, SCRIPT_IA.md
Continúa desde Pendiente en STATUS. No toques el repo dracky (Lovable).
~~~

## Tracker

- [`tracker/index.html`](tracker/index.html) — aplicación interactiva para gestionar tareas y progreso local.
- [`tracker/DrakyTracker-v14.jsx`](tracker/DrakyTracker-v14.jsx) — fuente original archivada.
- [`tracker/DrakyTracker-v14-candidates.jsx`](tracker/DrakyTracker-v14-candidates.jsx) — copia separada con candidatos al final de la interfaz.
- [`tracker/CANDIDATES.md`](tracker/CANDIDATES.md) — investigación detallada por fase, alternativas a las apps del vídeo, licencias y requisitos.
- Ninguna copia contiene el estado vivo guardado en `window.storage`; no se ha desplegado en Lovable.

## Estructura

| Archivo | Uso |
|---------|-----|
| STATUS.md | Estado operativo |
| AGENT_TEAM.md | Roles, flujo y seguridad del equipo multiagente |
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
