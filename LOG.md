2026-12-14 | ChatGPT (OpenAI) | Adri aprueba Speaches como API STT Docker dentro de Ubuntu VM (faster-whisper/large-v3 CPU INT8), Kokoro permanece independiente. En VM: Python 3.14.4 venv de prueba con faster-whisper 1.2.1 + av 18.1.1 + CTranslate2 4.9.3 + ONNX Runtime 1.32.0; imports/INT8 OK; large-v3 descargado (2,9 GB), aún sin inferencia. Verificada documentación oficial de Speaches: imagen CPU, variables WHISPER__, TTL, API key y rutas de modelo/transcripción. Creado SPEACHES_DOCKER.md y actualizado WHISPER_STT.md/STATUS/README. No se desplegó contenedor ni se cambiaron servicios/redes existentes.
2026-12-14 | ChatGPT (OpenAI) | Adri aclara decisión arquitectónica: todos los motores Dracky deben vivir en la VM Ubuntu, no en CachyOS. Se revoca el plan previo de Whisper GPU en host; decisión actual: faster-whisper/large-v3 CPU INT8 dentro de VM, con medición de recursos antes de integrar. No se modificaron VM, Docker, recursos ni contenedores. Actualizados WHISPER_STT.md y STATUS.
2026-12-14 | ChatGPT (OpenAI) | Afinada estrategia Whisper tras verificar PyPI/GitHub: release estable faster-whisper 1.2.1 sigue siendo el publicado; requiere fijar av<19 porque PyAV 19 quitó metadata_errors. Un reporte Python 3.14 no fue reproducido por el mantenedor, pero se prefiere Python 3.13 para la primera prueba si está disponible. Corregidos WHISPER_STT.md y STATUS; no se instalaron paquetes ni se modificó CachyOS/VM.
2026-12-14 | ChatGPT (OpenAI) | Fase 6/Whisper: diagnóstico de solo lectura en CachyOS y VM. Host RTX 3050 8 GB con driver NVIDIA 620.73.04; no nvcc/cuBLAS/cuDNN detectados; Python 3.14.10; RAM disponible 2,2 GiB y VirtualBoxVM ~8,6 GiB RSS. VM: 4 vCPU, 5,1 GiB disponibles, sin GPU visible; contenedores siguen activos. Decisión provisional: faster-whisper large-v3 en CachyOS con CUDA 12/cuDNN 9 dentro de venv, usando RTX 3050 y conexión privada futura; no instalar CUDA Toolkit completo ni tocar VM. Pendiente instalación y prueba de transcripción española. Añadido WHISPER_STT.md y actualizado STATUS.
2026-12-14 | ChatGPT (OpenAI) | Reconciliado el tracker original en texto compartido por Adri: 191 tareas consolidadas (105 marcadas, 86 pendientes); incluye las ocho tareas de construcción Minecraft que en los snapshots JSX/HTML del repo permanecen en el delta. Para la instancia de Claude que usa este original, seguir las marcas ✓ del TXT y no trasladar IDs de otros snapshots. Las tareas marcadas previamente se conservan como completadas, aunque parezcan antiguas; Kokoro TTS ya constaba marcado y la nueva escucha de em_alex confirma ese hito. Actualizados STATUS y KOKORO_TTS para distinguir ambas versiones.
2026-12-14 | ChatGPT (OpenAI) | Adri transfirió y escuchó la muestra Kokoro `dracky-20261214-175810-smaugish.wav` (`em_alex` + filtro 0.78/0.92) en CachyOS y confirmó que le gusta. t87 completada en la capa VM; script sigue con default `em_santa`, pendiente revisar/alinear. Actualizados KOKORO_TTS, DRACKY_WEB_MOBILE_INTEGRATION y STATUS.
2026-12-14 | ChatGPT (OpenAI) | Revisión integral de ai-bridge y tracker: se corrige el recuento documental a 183 tareas únicas en JSX/HTML (no 162); t184–t191 siguen fuera de los snapshots. Documentadas las tareas con evidencia para actualizar en Claude: t15b, t18, t19, t36, t84–t87; progreso vivo no accesible desde GitHub.
2026-12-14 | ChatGPT (OpenAI) | Adri eliminó con rm -f en CachyOS los dos WAV antiguos con em_santa; verificación confirmó que permanecen la prueba nueva em_alex y la referencia oficial. Sin cambios en snapshots/Btrfs/Snapper; se documenta que rm no garantiza borrado forense.
# LOG — ai-bridge

```
2026-12-14 | ChatGPT (OpenAI) | Auditoría de almacenamiento Kokoro: 72 voces ocupan 37 MB, `em_alex.pt` 512 KB, modelos 335 MB e imagen Docker 4,87 GB; se decide conservar todas las voces porque retirar 71 recuperaría solo ~36,5 MB.
2026-12-14 | ChatGPT (OpenAI) | Generación Kokoro con la voz oficial `em_alex` validada: `dracky-20261214-175810-smaugish.wav` (294 KiB, 24 kHz mono PCM s16le, 6,26 s). Pendiente transferir/escuchar esa muestra y alinear default del script, aún `em_santa`.
2026-12-14 | ChatGPT (OpenAI) | Validado el pipeline Kokoro tras instalar FFmpeg: dos WAV generados con `em_santa` y transferidos por SCP; `ffplay` falló solo porque el comodín pasó dos entradas. La voz oficial sigue siendo `em_alex`; falta validar el script con esa voz y alinear su default.
2026-12-14 | ChatGPT (OpenAI) | Documentada arquitectura común VM→API→Lovable/PWA Android; Kokoro y Hermes/agentes reutilizables desde interfaces; plan, seguridad, etapas y autorización read-only pendientes para repo privado.
2026-12-14 | ChatGPT (OpenAI) | Auditoría tracker: los tres snapshots contienen 162 tareas (t1–t162), no 183; t184–t191 siguen solo en el delta y el contador de index.html está desactualizado.
2026-12-14 | ChatGPT (OpenAI) | Adri confirma voz definitiva `em_alex` + filtro 0.78/0.92; corregido STATUS/KOKORO: comparación cerrada, validación del script y flujo de voz siguen pendientes.
```
2026-12-14 | ChatGPT (OpenAI) | Documentado Kokoro TTS en KOKORO_TTS.md: contenedor/API probados, script dracky-tts.sh creado, FFmpeg instalado después y WAV procesado aún pendiente; corregido STATUS por discrepancia t184–t191 (delta/docs sí, snapshots JSX/HTML no).
2026-12-09 | Grok (xAI; auth Adri) | Fase 8 ampliada: t184–t191 (análisis de mods desde chat + guías construcción capa a capa + catálogo con bloques de mods). FEATURE_MINECRAFT_BUILDS.md y delta creados. La verificación del 2026-12-14 encontró que los IDs aún no están integrados en tracker/DrakyTracker-v14.jsx ni tracker/index.html.
2026-12-05 | Grok (xAI; auth Adri) | Equipo multiagente de 4 aprobado como arquitectura oficial en modo solo lectura; t87 Kokoro como candidato principal (plan, sin instalar); Chatterbox fase 2 de voz.
2026-12-05 | ChatGPT (OpenAI) | Creada tracker/index.html: app independiente con 183 tareas, guardado automático local, notas, filtros y backup JSON; candidatos al final. Sincronización con Lovable no realizada.
2026-12-05 | ChatGPT (OpenAI) | Aclarada la cronología de subagentes en STATUS: la prueba posterior de 3 especialistas prevalece sobre la prueba inicial de 2.
2026-12-05 | ChatGPT (OpenAI) | Archivada copia candidata del Tracker v14 con bloque final; investigación de alternativas open source para sus fases y nueve apps del vídeo; sin modificar la app viva ni el progreso.
2026-12-05 | ChatGPT (OpenAI) | Reconciliado STATUS: tres subagentes simultáneos ya validados; pendiente solo sincronizar t86 en el tracker vivo y aprobar implementación.
2026-12-05 | ChatGPT (OpenAI) | Recuperado y archivado Tracker v14 en tracker/DrakyTracker-v14.jsx; sin alterar datos vivos ni repo privado dracky.
2026-12-04h | ChatGPT (OpenAI) | Tres especialistas Hermes completaron una delegación paralela; auditados resultados y propuesta de arquitectura; cambios de implementación pendientes de aprobación.
2026-12-04g | ChatGPT (OpenAI) | Creado AGENT_TEAM.md: borrador de orquestador + especialistas Documentación/Programación/Investigación; prueba combinada de 3 pendiente.
2026-12-04f | ChatGPT (OpenAI) | Primera prueba real de 2 subagentes Hermes paralelos superada; transcripts auditados, cero escrituras/terminal; queda pendiente probar 3.
2026-12-04e | ChatGPT (OpenAI) | Revisada documentación oficial Hermes Delegation; preparado test read-only con 2 subagentes sin cambiar max_concurrent_children.
2026-12-04d | ChatGPT (OpenAI) | Evaluados MCP de búsqueda de contenido; no se instala por falta de confinamiento root verificado o requisito Node 24.
2026-12-04c | ChatGPT (OpenAI) | Hermes valida lab-fs: PROJECT/RUNICO, árbol, listado y 11 Markdown; documentada limitación de search_files (glob, no grep).
2026-12-04b | ChatGPT (OpenAI) | Reconciliado STATUS/MCP con el estado compartido de ~/dracky-lab; documentado alcance del tracker v14 (183 tareas, sin duplicarlo).
2026-12-04a | Grok | MCP lab-fs: 10 tools lectura, test hermes chat OK (list+read README).
2026-12-03d | ChatGPT (OpenAI; auth Adri) | CACHY.md + Clavis refs.
2026-12-03c | ChatGPT (OpenAI; auth Adri) | Inventario CachyOS consolidado.
2026-12-03b | ChatGPT (OpenAI; auth Adri) | Ampliación draky-host documentada.
2026-12-03a | Grok | Control PC GUI Wayland + instantánea VBox.
2026-12-02b | Grok | Fix DISPLAY/Wayland konsole.
2026-12-02a | Grok | Skill control-pc verificado.
2026-12-01a | Grok | Wrapper ~/bin/pc OK.
2026-11-30  | Grok | Allowlist draky-host draft.
```
