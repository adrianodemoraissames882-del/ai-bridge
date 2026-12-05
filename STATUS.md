# STATUS — Dracky / lab / CachyOS

> **Regla doble agente:** STATUS + LOG en cada avance.
> **NO** tocar repo `dracky` (Lovable) sin OK explícito de Adri.

## Última mano

- **Quién:** Grok (xAI)
- **Cuándo:** 2026-12-05
- **Qué:** Adri aprobó (1) el equipo multiagente de 4 como arquitectura oficial en modo solo lectura, sin tocar `config.yaml`/toolsets; (2) plan t87 con Kokoro como candidato principal (sin instalar aún) y Chatterbox como fase 2 de voz. Actualizados `AGENT_TEAM.md`, `STATUS.md` y `LOG.md`.

## Decisiones de Adri — 2026-12-05

| Decisión | Estado |
|----------|--------|
| Equipo de 4 (Orquestador + Documentación + Programación + Investigación) | ✅ Oficial; operación inicial **solo lectura** |
| Cambios `config.yaml` / toolsets / concurrencia | ❌ No autorizados |
| Skills/perfiles nuevos | ❌ Solo con OK adicional |
| t87 — TTS | ✅ Plan: **Kokoro** primero; **Chatterbox** fase 2 |
| Instalación TTS | ❌ Pendiente de orden explícita + instantánea VB |

## MCP

| Servidor | Root / transport | Tools | Estado |
|----------|------------------|-------|--------|
| **lab-fs** | `npx @modelcontextprotocol/server-filesystem` → `/home/adri/dracky-lab` | 10 herramientas de lectura | ✅ enabled |
| **recovery_fs** | servidor local preexistente | 4 seleccionadas | ✅ enabled |

Escritura MCP deshabilitada. Sin segundo MCP de búsqueda por ahora.

## Lab `~/dracky-lab`

Poblado y validado por Hermes (lectura). `memory/MEMORY.md` del lab no es la memoria viva de Hermes (`~/.hermes/memories/`).

## Control PC

| Capa | Estado |
|------|--------|
| SSH Tailscale + `draky-host` + GUI Wayland | ✅ base verificada |
| Skill `control-pc` en VM | ✅ |
| Ampliación Brave/Steam/AppID | 🟡 documentada; pruebas individuales pendientes |

## Fase 5 — Agente e Investigación

| # | Tarea | Estado |
|---|------|--------|
| 1 | Investigador autónomo | ✅ |
| 2 | MCP servers | ✅ lab-fs + recovery_fs |
| 3 | Subagentes (hasta 3) | ✅ capacidad validada; `t86` en tracker vivo pendiente de marcar por Adri |
| 4 | Control PC | ✅ base |
| 5 | Open WebUI Tools | ⬜ opcional |
| — | Arquitectura multiagente | ✅ **oficial** (solo lectura) — ver `AGENT_TEAM.md` |

## Fase 6 — Voz (t87)

| Ítem | Estado |
|------|--------|
| Comparativa Kokoro / Chatterbox / MeloTTS | ✅ documentada en sesión 2026-12-05 |
| Candidato principal | **Kokoro-82M** (Apache-2.0, CPU-friendly) |
| Fase 2 | Chatterbox (clonación / es-ES·pt-PT; upstream posiblemente retirado) |
| Instalación | ⬜ no iniciada |

## Tracker

- App local: `tracker/index.html` (progreso en `localStorage`, no sincroniza con Lovable).
- No se ha marcado `t86` en Lovable desde este repo.

## Pendiente — orden recomendado

1. Cuando Adri lo pida: plan de comandos de prueba Kokoro (instantánea VB primero) — **sin instalar hasta OK**.
2. Opcional: skills cortas de rol multiagente **solo lectura** (requiere OK explícito).
3. Sincronizar `t86` en tracker vivo (Adri).
4. Ampliación control-pc (Brave/Steam/AppID) cuando se quiera probar.
5. MCP búsqueda de contenido solo si el lab crece y con root confinado.

## Mensaje para la siguiente IA

Arquitectura multiagente **oficial** en modo solo lectura. No tocar `config.yaml`. t87: Kokoro planificado, **no instalado**. No instalar TTS ni crear skills sin OK de Adri. No tocar repo privado `dracky`.
