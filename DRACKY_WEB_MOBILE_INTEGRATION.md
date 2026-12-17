# Arquitectura de integración Dracky — VM, Open WebUI, Lovable y Android

> **Estado:** propuesta de arquitectura acordada conceptualmente con Adri el 2026-12-14. Es documentación y dirección de diseño; **no significa que la integración esté implementada**.
> **Alcance de este documento:** registrar íntegramente la conversación sobre cómo hacer que las funciones desarrolladas en la VM estén disponibles desde la web de Lovable y la futura app móvil.
> **Regla de repositorios:** este documento vive en `ai-bridge`. El repositorio privado `dracky` (código Lovable) no se ha inspeccionado, modificado ni desplegado en esta actualización.

---

## 1. Objetivo de producto

Adri quiere que Dracky tenga una infraestructura central, alojada inicialmente en la VM Ubuntu, y que tanto la web existente de Lovable como la futura aplicación móvil consuman las mismas capacidades.

La intención **no** es mantener una Dracky distinta dentro de Open WebUI, otra dentro de Lovable y otra dentro del móvil. La intención es:

- Construir/configurar una capacidad una vez en la infraestructura central.
- Integrarla mediante una interfaz/API estable.
- Hacerla disponible desde la web y la app móvil.
- Evitar duplicar motores, modelos, agentes, memoria o lógica de herramientas.
- Mantener Open WebUI como parte del entorno actual de trabajo/laboratorio y como conexión existente de la web mientras se hace una transición controlada, si procede.

**Principio rector:** una sola infraestructura y un conjunto común de capacidades para varias interfaces.

## 2. Situación actual conocida (según Adri y la conversación)

- Existe una web de Dracky construida con Lovable.
- La web de Lovable está conectada actualmente a Open WebUI.
- Kokoro está instalado/ejecutándose en la VM, pero no está conectado a la web de Lovable.
- Los agentes creados están conectados a Hermes/Open WebUI, pero no están integrados en la web como capacidades invocables desde ella.
- La intención de Adri es que Kokoro, los agentes y las nuevas funciones que se vayan añadiendo a Dracky en la VM puedan utilizarse desde la web y desde la futura app móvil.
- El tracker v14 contiene la planificación de funciones de Dracky y trabajo dentro de la VM/Open WebUI. El tracker debe reflejar también la etapa de integración hacia las interfaces, pero el tracker no es el producto final ni debe copiarse entero a la web pública.

**Límite de verificación:** no se ha inspeccionado en esta actualización el repositorio privado `dracky` ni la configuración viva de Lovable. Por tanto, no se afirma qué endpoint, autenticación, backend, proveedor de base de datos o mecanismo exacto usa actualmente la web. Tampoco se afirma que exista ya una API central de Dracky.

## 3. Arquitectura objetivo propuesta

```text
                  Adri / usuarios
                         |
             +-----------+-----------+
             |                       |
             v                       v
      Web Dracky (Lovable)     App móvil Dracky
             |                 (PWA primero;
             |                  nativa después)
             +-----------+-----------+
                         |
                         v
              API central de Dracky
       autenticación · autorización · sesiones
       conversaciones · streaming · enrutamiento
       herramientas · archivos · límites · auditoría
                         |
                         v
               VM Ubuntu / backend
                         |
       +-----------------+-------------------+
       |                 |                   |
       v                 v                   v
  Open WebUI           Hermes             Ollama/modelos
  chat actual          orquestador        inferencia
       |                 |
       |                 +------ MCP / herramientas
       |
       +---- adaptador de chat (temporal si conviene)

       Otros servicios de la VM:
       Kokoro TTS · Whisper/STT · memoria/RAG
       automatizaciones · servicios futuros
```

La API central es una **propuesta**, no una pieza que ya esté instalada. Su cometido es dar a Lovable y al móvil una interfaz estable y segura, y enrutar internamente cada solicitud al servicio adecuado.

### Responsabilidad de cada capa

**A. VM Ubuntu / infraestructura**

- Aloja y ejecuta los motores, modelos, agentes, herramientas y servicios que Dracky utiliza.
- Es el lugar donde se implementan y prueban inicialmente las capacidades que dependan del laboratorio actual.
- Mantiene las conexiones internas entre Hermes, Open WebUI, Ollama, MCP, Kokoro y los demás servicios que se incorporen.
- Los servicios internos no deben convertirse automáticamente en endpoints públicos.

**B. API central de Dracky (por diseñar/implementar)**

- Punto de entrada común para web y móvil.
- Autenticación y autorización por usuario/acción.
- Gestión o coordinación de sesiones y conversaciones.
- Enrutamiento a Open WebUI, Hermes, Kokoro, memoria, MCP y futuros servicios.
- Respuestas en streaming cuando corresponda.
- Manejo de archivos, límites de uso, errores, disponibilidad y auditoría.
- Adaptadores internos para desacoplar la interfaz de los detalles de cada servicio.
- Contratos versionados para que cambiar un motor interno no obligue a rehacer Lovable y Android.

**C. Web Lovable**

- Sigue siendo la interfaz web de Dracky y la web actual ya conectada a Open WebUI.
- Debe consumir la API central para acceder a las capacidades adicionales.
- No debería implementar por su cuenta una segunda copia de Kokoro, Hermes o de la lógica de los agentes.
- La conexión actual a Open WebUI debe conservarse durante la transición hasta verificar una alternativa funcional; no se debe romper por anticipado.

**D. App móvil**

- Primera opción recomendada: hacer que la web sea responsive e instalable como PWA, reutilizando la misma interfaz y API.
- Si más adelante se necesitan capacidades nativas que PWA no cubra adecuadamente, valorar empaquetar la aplicación con Capacitor u otra solución nativa.
- El móvil debe consumir la misma API central y los mismos servicios/cuentas; no debe tener un backend Dracky independiente.
- No empezar una app móvil separada que duplique las funciones antes de estabilizar la API común.

**E. Open WebUI**

- Es la conexión que usa actualmente la web de Lovable.
- Puede continuar como interfaz de laboratorio, administración y pruebas.
- Puede mantenerse como proveedor/adaptador inicial del chat si resulta conveniente.
- La API central debe aislar a Lovable y Android de las API internas de Open WebUI, para que Dracky no dependa permanentemente de su estructura interna.
- No retirar ni sustituir Open WebUI hasta que el flujo alternativo esté implementado, probado y aprobado.

**F. Tracker v14**

- Sigue siendo la hoja de ruta de desarrollo y seguimiento interno.
- No se debe volcar el tracker completo en la interfaz pública de Dracky.
- Las tareas deben distinguir el desarrollo de una función en la VM, su exposición mediante API y su disponibilidad real en web/móvil.
- Puede estudiarse en el futuro un panel administrativo privado con información seleccionada del tracker, pero no forma parte de esta implementación ni está aprobado.

## 4. Ejemplo completo: Kokoro TTS

### Situación
Kokoro ya está instalado en Docker en la VM y dispone de un servicio FastAPI publicado en el puerto 8880. A fecha de la documentación previa, se indicó que el servicio escucha en todas las interfaces (`0.0.0.0` y `::`); hay que revisar firewall y exposición real antes de cualquier acceso remoto. El puerto no debe abrirse públicamente como solución rápida.

### Flujo objetivo desde Lovable o Android

1. El usuario solicita que Dracky pronuncie una respuesta.
2. La interfaz envía la solicitud a la API central de Dracky.
3. La API autentica al usuario y comprueba que tiene permiso para usar voz.
4. La API invoca Kokoro en la red interna de la VM mediante un adaptador.
5. Kokoro genera el audio con la voz configurada.
6. La API devuelve el audio (o una referencia temporal/segura al audio) a la interfaz.
7. Lovable o Android reproduce el audio.

Así se reutiliza el mismo motor Kokoro. No se instala una segunda instancia en Lovable ni en el teléfono.

### Voz elegida por Adri (no reabrir la comparación)

- Voz definitiva elegida: `em_alex`.
- Procesado de referencia: `asetrate=24000*0.78,aresample=24000,atempo=0.92`.
- Archivo de referencia: `dracky-smaugish-078.wav`.
- La selección ya está cerrada: Adri transfirió y escuchó en CachyOS la muestra `dracky-20261214-175810-smaugish.wav` generada con `em_alex` y confirmó que le gusta. Se conserva `em_alex` con el procesamiento `asetrate=24000*0.78,aresample=24000,atempo=0.92` y la referencia `dracky-smaugish-078.wav`.
- El hito de instalación/generación y validación auditiva de Kokoro en la VM corresponde a `t87` y puede marcarse completado en esa capa. El valor por defecto de `~/bin/dracky-tts.sh` sigue siendo `em_santa`; queda pendiente revisar y alinear el script con `em_alex`.
- Esto **no** significa que el chat, Lovable o Android reproduzcan respuestas por voz: el cableado de respuesta → TTS → audio y la API de producto siguen pendientes.
- El script `~/bin/dracky-tts.sh` y el detalle operativo están en `KOKORO_TTS.md`.

## 5. Ejemplo completo: Hermes y los agentes

### Situación
Los agentes creados están conectados a Hermes/Open WebUI, pero aún no están disponibles como capacidades integradas en la web de Lovable.

### Flujo objetivo

1. La interfaz solicita ejecutar un agente/tarea mediante la API central.
2. La API valida identidad, permisos, límites y parámetros.
3. Un adaptador de Hermes entrega la tarea al orquestador/agente correspondiente.
4. Hermes coordina las herramientas MCP y, cuando corresponda, los especialistas autorizados.
5. La API devuelve progreso, resultado y errores de forma controlada a Lovable o Android.

La interfaz no debe conectarse directamente a cada herramienta MCP ni recibir credenciales internas de Hermes. La API debe mediar las operaciones y aplicar permisos.

El equipo oficial de cuatro componentes (orquestador + Documentación + Programación + Investigación) sigue sujeto a las reglas ya documentadas en `AGENT_TEAM.md`; esta arquitectura de producto no amplía por sí sola los permisos de los agentes.

## 6. Regla de desarrollo para cada función nueva del tracker

Toda función nueva que se quiera ofrecer desde Dracky debe recorrer tres etapas distintas:

| Etapa | Nombre | Criterio |
|---|---|---|
| 1 | Infraestructura / VM | Motor o capacidad instalado/configurado y probado dentro del entorno correspondiente. |
| 2 | Integración / API | Adaptador y contrato de API seguros, documentados y probados; permisos y errores definidos. |
| 3 | Interfaz / producto | Función accesible y probada desde Lovable y, cuando corresponda, desde la app móvil. |

**Regla de finalización:** una tarea no se debe presentar como completamente disponible para el usuario final por estar instalada o funcionar solo dentro de la VM/Open WebUI. El estado debe indicar claramente en qué etapa está: VM, API o interfaz. La finalización de la experiencia de producto requiere prueba desde la interfaz correspondiente.

Si una función solo tiene sentido en una interfaz concreta, se documentará esa excepción y su motivo.

### Aplicación a capacidades actuales y futuras

- Kokoro: VM → API de voz → reproducción desde Lovable/Android.
- Hermes/agentes: VM → API de ejecución de agentes → interfaz de chat/acciones.
- MCP: herramientas internas → autorización/enrutamiento desde API → acciones visibles permitidas.
- Memoria/RAG: almacenamiento y recuperación en backend → API de contexto → uso coherente desde ambas interfaces.
- Whisper/STT y modo voz: entrada de audio → transcripción → agente/modelo → Kokoro → reproducción.
- Visión, generación de imágenes/vídeo, análisis de archivos, automatizaciones y futuras funciones: mismo patrón de servicio interno + adaptador/API + experiencia de interfaz.
- Funciones Minecraft (análisis de mods, guías, catálogos y materiales): lógica en backend/VM cuando proceda, API para invocarla y UI para adjuntar archivos/mostrar resultados; respetar límites de seguridad ya documentados, incluido no ejecutar mods subidos.

## 7. Seguridad y red

- No exponer directamente a Internet los puertos de Kokoro, Ollama, Hermes, Open WebUI, MCP u otros servicios internos.
- No insertar API keys, tokens de Hermes, credenciales de servicios ni secretos en el frontend de Lovable o en la app Android.
- La API central debe ser el punto de acceso controlado, con TLS, autenticación, autorización, validación de entradas, límites de uso y registro seguro.
- Restringir CORS a los orígenes autorizados de la web y de los clientes que realmente lo necesiten.
- Revisar firewall, reglas de Docker, Tailscale, Funnel/Serve y rutas de red antes de permitir acceso desde fuera de la VM.
- Auditar especialmente el puerto 8880 de Kokoro: la publicación en todas las interfaces no demuestra por sí sola que sea accesible desde Internet, pero sí obliga a verificar las reglas de red y firewall.
- No compartir secretos ni volcarlos en `ai-bridge`.
- El acceso de agentes a herramientas y archivos debe seguir el principio de mínimo privilegio y las aprobaciones existentes.

## 8. Persistencia, usuarios y estado compartido

La web y el móvil deben compartir identidad y datos de producto: sesiones, conversaciones, preferencias, historial y archivos, cuando esas funciones estén habilitadas.

Supabase, Lovable Cloud u otra solución se deben decidir **después de auditar la configuración real del proyecto Lovable**. No asumir que Supabase está conectado ni migrar datos sin verificar el estado actual. Si se usa un proveedor gestionado, se definirá qué datos guarda ese proveedor y qué datos permanecen en la VM.

El estado del tracker no debe confundirse con el historial de conversaciones de Dracky ni con una base de datos de producto.

## 9. Plan de trabajo propuesto (orden seguro)

1. **Auditoría de solo lectura de Lovable:** con autorización de Adri, inspeccionar el repo privado `dracky`, identificar frontend, autenticación, proveedor de backend, conexión Open WebUI, variables (sin revelar secretos), rutas, streaming, persistencia y despliegue. No editar ni desplegar.
2. **Inventario real de la VM:** documentar endpoints internos, contenedores, redes, puertos, autenticación disponible, Hermes, Open WebUI, Kokoro, modelos, MCP y dependencias. No cambiar configuración ni red durante la auditoría.
3. **Mapa función → servicio → API → interfaz:** identificar qué existe, qué está conectado y qué falta para cada capacidad.
4. **Diseño de contratos de API:** definir endpoints/esquemas, streaming, audio, adjuntos, ejecución de agentes, errores, permisos, sesiones y versionado.
5. **Diseño de seguridad/red:** decidir acceso privado/seguro a la VM, gateway, TLS, firewall, Tailscale y exposición mínima.
6. **Prueba vertical de Kokoro:** demostrar el recorrido Lovable → API central → Kokoro VM → audio → reproducción, sin duplicar motor.
7. **Prueba vertical de Hermes:** invocar un agente desde la web a través de la API y mostrar su resultado, con permisos y límites.
8. **Extender patrón al resto de capacidades:** MCP, memoria/RAG, STT, archivos, visión, automatizaciones y funciones futuras.
9. **PWA y móvil:** adaptar la web a móvil e instalar como PWA; estudiar empaquetado nativo solo si se justifica.
10. **Retirar dependencias temporales solo con evidencia:** cualquier cambio en el uso de Open WebUI se hará después de pruebas, aprobación y plan de reversión.

## 10. Decisiones y límites de autorización

### Dirección acordada conceptualmente
- Una infraestructura común en la VM para web y móvil.
- Las funciones construidas en la VM deben poder llegar a Lovable mediante una capa de integración, no quedarse aisladas en Open WebUI/Hermes.
- Reutilizar Kokoro ya instalado, en vez de duplicarlo.
- Exponer los agentes de Hermes a través de una capa controlada.
- Aplicar el mismo patrón a futuras capacidades del tracker.
- PWA primero como camino inicial de móvil; nativa después si hace falta.
- Mantener el tracker como herramienta interna de planificación.

### No autorizado por esta conversación
- No se ha autorizado modificar ni desplegar el repo privado `dracky`.
- No se ha autorizado cambiar Hermes, Open WebUI, MCP, Docker, firewall, Tailscale, puertos o configuración de la VM.
- No se ha autorizado implementar todavía la API central ni migrar la conexión actual de Lovable.
- La petición actual sí autoriza actualizar documentación y estado en `ai-bridge`.

### Aprobación pendiente
La auditoría del repo privado `dracky` debe realizarse en modo solo lectura y requiere la autorización explícita solicitada previamente. La implementación posterior necesitará su propia aprobación y alcance.

## 11. Lista de comprobación de aceptación

Una capacidad se considerará integrada de extremo a extremo cuando:

- [ ] El servicio interno está operativo y su estado está verificado.
- [ ] Existe adaptador/API documentado y versionado.
- [ ] La API autentica y autoriza al usuario.
- [ ] Los secretos permanecen en backend, nunca en el frontend.
- [ ] El tráfico a servicios internos no requiere exponer sus puertos directamente.
- [ ] Errores, timeout, indisponibilidad y límites están tratados.
- [ ] La prueba desde Lovable funciona de extremo a extremo.
- [ ] La prueba desde móvil/PWA funciona cuando esa capacidad debe estar disponible allí.
- [ ] La interfaz muestra estados de carga, error y resultado.
- [ ] La documentación y STATUS/LOG reflejan lo que realmente se ha probado.

---

## 12. Próximo paso inmediato

Obtener de Adri la autorización de **solo lectura** para revisar el repositorio privado `dracky` y preparar el mapa de integración basado en el código real. Hasta entonces, no inferir ni modificar su implementación.


## 10. Actualización operativa — 2026-12-15: Hub y audio local

### Hub privado

- `/hub/` responde HTTP 200 tanto por `127.0.0.1` como por la IP Tailscale `100.66.109.25`; Nginx sirve la ruta.
- Fuente: `/home/adri/dracky-hub/`; copia servida: `/var/www/dracky-hub/`.
- El Hub actual todavía presenta tracker/estadísticas. La nueva dirección aprobada por Adri es retirarlos de la interfaz y convertir el Hub en centro de control privado. El tracker permanece en `ai-bridge`; no se borra ni se incrusta completo en el Hub.
- El rediseño debe revisarse antes de ejecutar el instalador o sustituir la copia servida. No modificar Nginx ni el repo Lovable en esa etapa.

### Conectividad de voz observada

- `open-webui` está en la red Docker `bridge` y publica el puerto de host 3000.
- `kokoro-tts` también está en `bridge`, con servicio en 8880.
- `dracky-speaches` está healthy y publica `127.0.0.1:8787->8000`, pero pertenece a `speaches_default`, no a la red `bridge`.
- No se ha cambiado ninguna red, puerto o variable de entorno. El mapeo host loopback de Speaches no equivale a una dirección alcanzable desde otro contenedor.

### Integración Open WebUI prevista

La documentación de Open WebUI admite servidores self-hosted compatibles con el formato OpenAI:

- STT: `/v1/audio/transcriptions`, configurado como proveedor OpenAI-compatible con el modelo que el servidor espera.
- TTS: `/v1/audio/speech`, configurado como motor OpenAI-compatible, con voz y modelo válidos.
- Las URL base deben apuntar a direcciones alcanzables **desde el backend de Open WebUI**. En una red Docker compartida se usa el nombre DNS del contenedor y su puerto interno; no `localhost` dentro del contenedor de Open WebUI.

Speaches declara compatibilidad OpenAI para STT y Kokoro FastAPI para TTS. Antes de configurar, comprobar versión/build actual de Open WebUI, modelo/formatos esperados y autenticación real del endpoint Speaches. No revelar API keys.

La voz de referencia aprobada sigue siendo `em_alex` con postprocesado `asetrate=24000*0.78,aresample=24000,atempo=0.92`. La conexión directa de Open WebUI al endpoint TTS no aplica automáticamente ese filtro. Si la prueba directa no conserva el timbre/ritmo aprobado, implementar un adaptador privado que aplique el postprocesado; no dar por hecho que un parámetro de velocidad equivale al filtro.

**Distinción importante:** dictado STT y lectura TTS son capacidades estándar de audio. Una conversación manos libres/realtime puede requerir un endpoint WebSocket Realtime compatible adicional; no marcar el modo full-duplex como completo solo por haber conectado STT y TTS estándar.

### Seguridad y orden siguiente

El inventario muestra servicios escuchando en todas las interfaces (entre ellos Open WebUI, Kokoro, n8n, Grafana, cAdvisor, SearXNG, Ollama, Prometheus y Node Exporter). Esto no prueba por sí solo que sean accesibles desde Internet; verificar firewall, interfaces de VM y rutas Tailscale antes de cualquier modificación. No exponer motores individuales ni cambiar reglas en esta fase.

Siguiente paso seguro: inspección de solo lectura de miembros de `bridge` y `speaches_default`, prueba DNS/HTTP desde el contenedor Open WebUI, revisión de nombres de variables de audio sin valores secretos y consulta de la configuración actual del Audio Engine. Solo entonces proponer un cambio de red mínimo y reversible.


## 11. Decisiones de Fase 6 — 2026-12-15

La Fase 6 mantiene las catorce tareas originales (t87–t100). Se actualizan las herramientas y el orden, sin convertir la fase en una lista de instalaciones independientes.

- **t87/t88 — VM completada:** Kokoro TTS con `em_alex` y filtro oficial 0.78/0.92; Speaches con faster-whisper large-v3 CPU INT8 y transcripción real española. No equivale a integración en el producto.
- **t89 — primera prioridad:** Open WebUI Standard Voice Mode como laboratorio inicial, usando Speaches para STT y Kokoro para TTS. No activar Realtime ni introducir Gemini como requisito en esta primera integración. Gemini queda opcional, no dependencia. Mark-LVIII no se incorpora como dependencia: la licencia CC BY-NC 4.0 no encaja en el objetivo de producto comercial.
- **API central:** después de validar el flujo en Open WebUI, diseñar una única API/adaptadores para que Lovable y la futura PWA consuman las mismas capacidades; la API sigue pendiente, no se afirma implementada.
- **t90:** evaluar Qwen3-VL:2b mediante Ollama; comprobar primero versión (>=0.12.7 según la propuesta técnica) y memoria/CPU/disco antes de descargar.
- **t91–t93:** ComfyUI con modelo adecuado a recursos (sin imponer SDXL), vídeo aplazado (no instalar CogVideoX/Wan en VM actual), y 3D experimental con Shap-E texto→3D y TripoSR imagen→3D.
- **t94/t98:** ClamAV + YARA-X, monitor de archivos acotado y coordinación de Hermes. Detectar, registrar, notificar y cuarentena controlada; no permitir borrado ni acciones privilegiadas automáticas.
- **t95:** HIBP NotifyMe y Pwned Passwords para protección personal/parcial; no asumir gratis la API de búsqueda por correo.
- **t96:** PhishTank + URLhaus/ThreatFox y proveedor de reputación IP según licencia/cuota. Revisar privacidad de datos antes de enviar URLs a URLScan.
- **t97:** reutilizar el bot Telegram ya creado; queda pendiente conectarlo y validar una notificación real. No crear otro bot.
- **t99/t100:** HUD construido en frontend con Three.js + React/CSS/SVG propios, enlazado a estados compartidos de voz: idle, listening, transcribing, processing, speaking y error.

Secuencia: t89 → API central de voz → t90 → t94+t97+t98 → t95+t96 → t99+t100 → t91–t93. Las tareas t87/t88 solo se cuentan como completadas en capa VM; la finalización de API y producto exige prueba desde las interfaces.


## 13. Evidencia operativa de voz y red Docker — 2026-12-17

Esta actualización añade resultados medidos en la VM Ubuntu, sin inspeccionar ni modificar el repositorio privado `dracky` (Lovable).

### Conectividad probada desde el backend de Open WebUI

| Destino | Operación | Resultado |
|---|---|---|
| Speaches | `GET http://dracky-speaches:8000/v1/models` con Bearer | HTTP 200 |
| Kokoro | `GET http://kokoro-tts:8880/v1/audio/voices` | HTTP 200; `em_alex` disponible |

La clave de Speaches se obtuvo internamente desde `docker inspect` y no se mostró. Kokoro escucha en el puerto interno 8880; el intento previo al 8888 devolvió Connection refused por puerto incorrecto.

### Topología observada

- `open-webui`: `bridge` + `dracky-voice`; publicación host 3000 → contenedor 8080; volumen nombrado `open-webui` en `/app/backend/data`; sin etiquetas Compose en la inspección.
- `kokoro-tts`: `bridge` + `dracky-voice`; publicación host 8880 → contenedor 8880; sin mounts y sin etiquetas Compose. Su capa escribible contiene cambios observados previamente; preservar antes de recrear.
- `dracky-speaches`: `speaches_default` + `dracky-voice`; publicación host solo loopback `127.0.0.1:8787 → 8000`; caché HF con bind mount; proyecto Compose `speaches` en `/home/adri/dracky-lab/speaches/compose.yaml`.
- `dracky-voice` es una red bridge de usuario conectada manualmente en runtime. La conectividad está probada, pero todavía no está declarada persistentemente en los manifiestos de los tres servicios.
- La red predeterminada `bridge` también aloja `searxng`, `grafana`, `n8n` y `cadvisor`; no debe sustituirse ni modificarse como parte de esta integración.

### Estado y límites

- Confirmado: DNS/HTTP entre los contenedores, autenticación Speaches, endpoint de voces Kokoro y disponibilidad de `em_alex`.
- No confirmado: selección/configuración del Audio Engine de Open WebUI, STT desde micrófono dentro de Open WebUI, TTS de respuesta, reproducción real y aplicación del filtro Smaugish 0.78/0.92 en la ruta integrada.
- No se recrearon contenedores, no se editaron Compose y no se cambiaron puertos, redes, variables o volúmenes.
- Backups pre-migración documentados localmente: volumen de Open WebUI con SHA-256 registrado y directorio confidencial de `inspect.json`/ `.env`. No se suben a GitHub.
- La conexión actual es una fase de laboratorio para validar t89; no cambia el principio de arquitectura: web y móvil deberán consumir una API central autenticada, no puertos internos de Kokoro/Speaches directamente.

Detalle operativo, topología, backups y próximos pasos: [DOCKER_VOICE_NETWORK.md](DOCKER_VOICE_NETWORK.md).
