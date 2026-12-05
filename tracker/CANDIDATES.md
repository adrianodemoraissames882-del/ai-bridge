# Candidatos para investigar — Dracky

**Revisión inicial:** 5 de diciembre de 2026  
**Alcance:** Tracker v14 completo + nueve herramientas del vídeo de @pietrodrame.ai.  
**Estado:** investigación; ningún candidato se considera instalado, aprobado ni integrado.

> **Importante:** una licencia open source permite usar el código bajo sus condiciones, pero no elimina costes de VPS, almacenamiento, dominios, cómputo, APIs de terceros, cuentas de WhatsApp/Meta ni licencias independientes de pesos/modelos. Antes de integrar algo en un producto comercial hay que comprobar ambas capas: aplicación y modelo/datos.

## Cómo se hizo la revisión

Se consultó el Tracker v14 (183 tareas, 12 fases numeradas y 16 bloques), se buscaron repositorios por área en GitHub y se contrastaron licencias, actividad, requisitos y funcionalidades en README y documentación oficial.

No se pudo lanzar una delegación real a Hermes ni a otro subagente desde las herramientas conectadas a esta sesión. Por tanto, no se atribuye esta revisión a un agente externo: la búsqueda de GitHub y las comprobaciones web se hicieron directamente. La lista se puede entregar después a los especialistas de Documentación, Programación e Investigación para una segunda revisión independiente.

## Candidatos relacionados con las fases del Tracker

### Fases 1 y 5 — Interfaz, agentes y herramientas

**[LibreChat](https://github.com/LibreChat-AI/LibreChat) — MIT**

Alternativa de interfaz a Open WebUI. Es autoalojable, admite Ollama y endpoints compatibles, y ofrece agentes, MCP, skills, RAG, subagentes y ejecución de código. Puede estudiarse como interfaz alternativa o entorno de experimentación; no sustituye automáticamente a Hermes, que sigue siendo el runtime/agente principal de Dracky.

Documentación: [README y funciones](https://github.com/LibreChat-AI/LibreChat).

**[OpenHands](https://github.com/OpenHands/OpenHands) — MIT**

Agente orientado a desarrollo de software, programación y tareas de ingeniería. Es un posible especialista para el equipo multiagente, no un sustituto general de Dracky. Antes de conectarlo habría que aislar permisos, workspace y credenciales.

Documentación: [OpenHands](https://github.com/OpenHands/OpenHands).

**[AppFlowy](https://github.com/AppFlowy-IO/AppFlowy) — AGPL-3.0**

Wiki y espacio de trabajo para notas, documentos y tareas, con funciones de IA local mediante Ollama. Podría servir si necesitamos una interfaz visual para el laboratorio, pero hoy duplicaría parte del trabajo que ya hacen Markdown y Git. Mantener el repositorio como fuente canónica y no introducir AppFlowy salvo que resuelva una necesidad real de colaboración/edición visual.

Documentación: [AppFlowy](https://github.com/AppFlowy-IO/AppFlowy).

### Fase 3 — Memoria persistente y RAG

**[Mem0](https://github.com/mem0ai/mem0) — Apache-2.0**

Candidato especialmente relevante porque existe una integración documentada con Hermes Agent. Su modalidad open source puede autoalojarse y configurarse con Ollama para el LLM y embeddings, además de Qdrant local. La configuración por defecto puede usar proveedores externos; hay que seleccionar expresamente los componentes locales para evitar llamadas o cargos inesperados.

Documentación: [Mem0 OSS](https://github.com/mem0ai/mem0/tree/main/docs/open-source), [integración con Hermes](https://github.com/mem0ai/mem0/blob/main/docs/integrations/hermes.mdx).

**[Cognee](https://github.com/topoteretes/cognee) — Apache-2.0**

Capa de memoria basada en documentos, entidades y grafos de conocimiento. Su flujo local básico permite ingestión y recuperación sin clave de LLM; las mejoras que requieren modelos pueden configurarse con Ollama. Hay que medir la calidad de extracción y el consumo, y diferenciar el código abierto de los servicios/productos comerciales que ofrece el proyecto.

Documentación: [Cognee](https://github.com/topoteretes/cognee).

**[Qdrant](https://github.com/qdrant/qdrant) — Apache-2.0**

Base de datos vectorial autoalojable. Puede sustituir a ChromaDB si las pruebas demuestran mejor recuperación, filtros o escalabilidad. También puede actuar como almacén vectorial de Mem0. No instalar dos motores vectoriales sin una necesidad medida.

Documentación: [Qdrant](https://github.com/qdrant/qdrant).

### Fase 2 — SEO y auditoría web

**[SiteOne Crawler](https://github.com/janreges/siteone-crawler) — MIT**

Auditoría de rastreo de páginas, SEO, seguridad, accesibilidad y rendimiento. Funciona como binario local y ofrece CLI/GUI, informe HTML, espejo offline y salida Markdown. Es más adecuado que el proyecto llamado OpenSEO del vídeo para una auditoría técnica de draky.app. El rastreo básico no necesita comprar una API SERP.

Documentación: [funciones oficiales](https://crawler.siteone.io/introduction/key-features/).

**[SerpBear](https://github.com/towfiqi/serpbear) — MIT**

Seguimiento de posiciones de palabras clave y avisos de cambios en Google. Complementa a SiteOne, no lo reemplaza: SerpBear necesita resultados SERP obtenidos mediante proveedor de scraping, proxy o API. Esa fuente puede tener límites, bloquearse o cobrar por uso.

Documentación: [SerpBear](https://github.com/towfiqi/serpbear).

### Fase 4 — Monitorización y automatización

**[Beszel](https://github.com/henrygd/beszel) — MIT**

Monitorización ligera de servidores y contenedores, con historial y alertas. Incluye CPU, RAM, almacenamiento, Docker/Podman, métricas de GPU y datos SMART. Puede complementar Prometheus/Grafana o cubrir el panel básico de una instalación pequeña; no tiene el mismo alcance de observabilidad y consultas avanzadas.

Documentación: [Beszel](https://github.com/henrygd/beszel).

**[Activepieces](https://github.com/activepieces/activepieces) — MIT en el núcleo**

Alternativa a n8n para automatizaciones y flujos. El núcleo Community es MIT, pero las funciones Enterprise/Cloud se publican bajo licencia comercial y requieren licencia en instalaciones self-hosted. Comparar primero los conectores que Dracky realmente necesita.

Documentación: [licencia oficial](https://www.activepieces.com/docs/about/license).

### Fase 6 — Voz, visión, imágenes y generación

**[Handy](https://github.com/cjpais/Handy) — MIT**

Dictado de voz completamente local: un atajo captura la voz, transcribe con Whisper/Parakeet y pega el texto en la aplicación activa. Es principalmente una utilidad del PC anfitrión, no un servicio backend de Dracky. Linux está soportado, pero la documentación señala soporte Wayland limitado e incidencias con el overlay en KDE Plasma; en CachyOS habría que probarlo sin tocar la configuración global.

Documentación: [Handy README](https://github.com/cjpais/Handy).

**[faster-whisper](https://github.com/SYSTRAN/faster-whisper) — MIT**

Implementación de Whisper con CTranslate2. El proyecto reporta hasta cuatro veces más velocidad que la implementación original usando menos memoria, y ofrece cuantización int8. Candidato para comparar con el runtime de la tarea t88; no reemplaza el modelo Whisper ni elimina la necesidad de probar idioma, precisión y VRAM.

Documentación: [benchmark y requisitos](https://github.com/SYSTRAN/faster-whisper).

**[Chatterbox](https://github.com/resemble-ai/chatterbox) — MIT; modelos publicados también con licencia MIT**

Candidato destacado para el TTS de Dracky: el modelo multilingüe cubre español y portugués, y existen ajustes específicos para español de España (es-ES) y portugués de Portugal (pt-PT). La ficha del modelo es-ES indica licencia MIT. Probar pronunciación, naturalidad, latencia, memoria GPU y consentimiento para cualquier clonación de voz antes de elegirlo como voz de Dracky.

Referencias: [repositorio](https://github.com/resemble-ai/chatterbox), [modelo es-ES](https://huggingface.co/ResembleAI/Chatterbox-Multilingual-es-es), [idiomas y modelos regionales](https://huggingface.co/ResembleAI/chatterbox).

**[MeloTTS](https://github.com/myshell-ai/MeloTTS) — MIT**

TTS multilingüe que incluye español y puede ejecutarse en tiempo real usando CPU, según el propio proyecto. Es interesante como opción ligera para la VM o equipos modestos. El último push de código principal que se observó en esta revisión fue de diciembre de 2024; antes de adoptarlo hay que evaluar mantenimiento, dependencias y calidad frente a Chatterbox/Kokoro.

Documentación: [MeloTTS](https://github.com/myshell-ai/MeloTTS).

**[OBS Studio](https://github.com/obsproject/obs-studio) — GPL-2.0**

Alternativa local y open source para grabar demostraciones, tutoriales y pruebas de Dracky en el PC. Puede cubrir la grabación de pantalla de Cap, pero no ofrece por sí solo el servicio de alojamiento/enlace compartible de vídeos. Para demostraciones locales es una opción conocida y multiplataforma.

Documentación: [OBS Studio](https://github.com/obsproject/obs-studio).

**[VoiceStudio](https://github.com/debpalash/VoiceStudio) — AGPL-3.0 para la aplicación**

Integra generación y clonación de voz, dictado, transcripción, doblaje y API local. La aplicación puede usarse comercialmente bajo AGPL cumpliendo sus condiciones; si se modifica y se ofrece por red, hay obligación de ofrecer el código fuente correspondiente. Lo más importante: los modelos tienen licencias independientes y el modelo OmniVoice predeterminado está marcado como no comercial. No utilizar ese modelo en una versión comercial de Dracky sin permiso/licencia compatible.

Referencias: [README](https://github.com/debpalash/VoiceStudio), [aviso de licencia](https://github.com/debpalash/VoiceStudio/blob/main/LICENSE-NOTICE.md), [inventario de licencias de modelos](https://github.com/debpalash/VoiceStudio/blob/main/backend/config/model_licenses.json).

**[Wan 2.2](https://github.com/Wan-Video/Wan2.2) — Apache-2.0 para los modelos publicados**

Candidato como alternativa de generación de vídeo frente a CogVideoX. Tiene un modelo TI2V-5B que admite texto/imagen a vídeo a 720p, además de modelos 14B. Es una opción de investigación, no una instalación propuesta en el PC actual: la generación local puede exigir mucha VRAM y almacenamiento. No asumir que una RTX 3050 de 8 GB lo ejecuta de forma razonable.

Documentación: [Wan 2.2 README](https://github.com/Wan-Video/Wan2.2).

**[TRELLIS.2](https://github.com/microsoft/TRELLIS.2) — MIT**

Generación de activos 3D desde imágenes, con texturas y materiales. Es candidato frente a TripoSR, pero el README exige al menos 24 GB de memoria de GPU NVIDIA y lo valida en A100/H100. No es compatible con el hardware actual como objetivo local; se podría reconsiderar con GPU remota o futura actualización.

Documentación: [requisitos de TRELLIS.2](https://github.com/microsoft/TRELLIS.2).

### Fases 6 y 9 — Seguridad

**[CrowdSec](https://github.com/crowdsecurity/crowdsec) — MIT**

Motor IDS/IPS, detección de bots y bloqueo de comportamientos sospechosos a partir de logs. Puede complementar Fail2ban y reglas de firewall. No reemplaza un servicio anti-DDoS de red ni detiene por sí solo ataques volumétricos que saturen el enlace.

Documentación: [CrowdSec](https://github.com/crowdsecurity/crowdsec).

**[ClamAV](https://github.com/Cisco-Talos/clamav) — GPL-2.0**

Motor antivirus local para analizar archivos y detectar malware conocido. Puede complementar las comprobaciones de VirusTotal en análisis locales. No es una suite EDR/antivirus de endpoint completa y no sustituye la inteligencia de reputación de servicios externos.

Documentación: [ClamAV](https://github.com/Cisco-Talos/clamav), [alcance y licencia](https://docs.clamav.net/Introduction.html).

### Fase 8 — Servidores Minecraft y crossplay

**[Pterodactyl Panel](https://github.com/pterodactyl/panel) — MIT**

Panel gratuito y autoalojable para gestionar servidores de Minecraft y otros juegos en contenedores aislados. Puede reducir el trabajo de construir desde cero panel, consola, estados y gestión de instancias. Revisar API, permisos, backups, eggs y separación de usuarios antes de integrarlo en Lovable.

Documentación: [Pterodactyl](https://github.com/pterodactyl/panel).

**[Pelican Panel](https://github.com/pelican/panel) — AGPL-3.0**

Alternativa moderna del ecosistema Pterodactyl, con servidores aislados en Docker y soporte para Minecraft y otros juegos. Comparar madurez, migración, compatibilidad Wings/eggs y obligaciones AGPL. No instalar Pterodactyl y Pelican a la vez para el mismo trabajo.

Documentación: [Pelican](https://github.com/pelican/panel).

### Fases 9 y 10 — Despliegue, atención al usuario y producto

**[Coolify](https://github.com/coollabsio/coolify) — Apache-2.0**

Alternativa directa a Dokploy para autoalojar aplicaciones, bases de datos y servicios. El proyecto declara que el self-hosted es gratuito, open source y que no bloquea funciones tras un plan de pago; Coolify Cloud sí es un servicio gestionado de pago. Comparar backups, proxy, despliegues, rollback, soporte y consumo antes de migrar lo que se despliegue en Dokploy.

Documentación: [Coolify README](https://github.com/coollabsio/coolify), [self-hosted vs cloud](https://coolify.io/docs/core/selfhosted-cloud-comparison).

**[Chatwoot](https://github.com/chatwoot/chatwoot) — MIT para el núcleo; Enterprise con licencia separada**

Bandeja de atención al cliente omnicanal para una futura beta de Dracky. Es útil para consultas de usuarios, soporte y seguimiento. No sustituye una conexión personal de WhatsApp a Hermes; los canales empresariales requieren sus respectivas cuentas, configuraciones y políticas de los proveedores.

Documentación: [Chatwoot](https://github.com/chatwoot/chatwoot), [licencia del repositorio](https://github.com/chatwoot/chatwoot/blob/develop/LICENSE).

**[Authentik](https://github.com/goauthentik/authentik) — MIT para el núcleo; componentes Enterprise aparte**

Candidato directo para la tarea t140 junto con Authelia. Ofrece proveedor de identidad y SSO. Revisar qué funciones necesarias pertenecen al núcleo y cuáles se encuentran en la parte Enterprise.

Documentación: [Authentik](https://github.com/goauthentik/authentik), [licencia](https://github.com/goauthentik/authentik/blob/main/LICENSE).

**[Umami](https://github.com/umami-software/umami) — MIT**

Analítica web respetuosa con la privacidad y autoalojable. Puede medir visitas, adquisición y conversiones de draky.app sin depender de un SaaS de analítica. Requiere base de datos y mantenimiento propios.

Documentación: [Umami](https://github.com/umami-software/umami).

## Alternativas del vídeo que no conviene adoptar sin más

- **Open Higgsfield:** el repositorio localizado no corresponde a una versión oficial, totalmente local y gratuita de Higgsfield. Un wrapper que llama a proveedores externos no elimina el coste de esos proveedores. Para generación local de vídeo tiene más sentido estudiar Wan 2.2, teniendo en cuenta sus requisitos de GPU.
- **VoiceStudio:** la aplicación es AGPL-3.0, pero los pesos de modelos tienen licencias independientes. El OmniVoice predeterminado está marcado como no comercial. Para TTS español/portugués, comparar primero Chatterbox es-ES/pt-PT y MeloTTS.
- **OpenSEO:** el repo encontrado con ese nombre no aporta una equivalencia completa de Semrush. SiteOne hace auditoría técnica y SerpBear seguimiento de keywords, pero las posiciones SERP pueden necesitar APIs/proxies externos de pago.
- **AppFlowy:** alternativa real a Notion, pero su licencia es AGPL-3.0 y duplicaría parte de la documentación que hoy mantenemos en Markdown/Git. Solo merece la pena si necesitamos una wiki visual.
- **Handy:** sí cubre dictado local, pero hay que probar la compatibilidad con KDE Plasma/Wayland antes de depender de él.
- **OpenProject:** alternativa de gestión de proyectos, pero añadiría otra plataforma de gestión cuando ya tenemos Tracker v14, GitHub y documentación versionada.
- **Cal.diy:** MIT y autoalojable, pero su propio README recomienda uso personal/no productivo y dirige a Cal.com para una solución comercial/empresarial. No elegirlo como agenda pública de un producto comercial.
- **Cap:** antes de incorporarlo hay que verificar con precisión plataforma y licencia del código. Para grabar demostraciones en Linux existe OBS Studio como opción open source consolidada.

## Orden de evaluación recomendado

1. **Prueba pequeña y sin migraciones:** Chatterbox (es-ES y pt-PT), Handy y faster-whisper. Medir calidad, latencia y uso de recursos en entorno separado.
2. **Memoria de Hermes:** comparar Mem0 con la arquitectura actual/Honcho en una copia de pruebas. Nunca migrar ni borrar memorias vivas sin backup y comprobación de recuperación.
3. **Panel de servidor:** evaluar Beszel como complemento ligero de monitorización.
4. **Web y automatización:** SiteOne + SerpBear para SEO, y Activepieces solo si n8n no cubre las necesidades sin usar funciones Enterprise.
5. **Infraestructura/producto futuro:** Coolify vs Dokploy, Pterodactyl/Pelican y Chatwoot/Authentik cuando toque desplegar esos componentes.

## Reglas antes de aceptar un candidato

- Mantener la herramienta actual hasta que la alternativa supere una prueba concreta.
- No marcar una tarea del Tracker como completada por haber añadido un candidato.
- Leer licencia del código, modelos, pesos, voces, datasets y dependencias por separado.
- Confirmar si el uso local es realmente sin API, cuenta o servicio externo.
- Medir CPU, RAM, VRAM, espacio en disco, tiempo de arranque y mantenimiento.
- Probar integración con Hermes, Ollama, Open WebUI y los MCP existentes en una copia aislada.
- Preparar backup y procedimiento de vuelta atrás antes de sustituir un servicio.
- No guardar secretos, API keys ni datos personales de pruebas en este repositorio.

