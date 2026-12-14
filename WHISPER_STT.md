# Whisper STT — reconocimiento de voz de Dracky

**Fecha del diagnóstico:** 2026-12-14  
**Estado:** diagnóstico de solo lectura completado; instalación e integración pendientes.  
**Tarea original:** “Whisper large-v3 instalado (reconocimiento de voz)” — todavía NO marcar como completada.

## 1. Objetivo

Añadir reconocimiento de voz para que Dracky pueda recibir audio, transcribirlo y pasar el texto a Hermes/chat. Esta etapa trata primero del motor STT local. No implica todavía modo de conversación por voz ni integración con Lovable/app móvil.

## 2. Diagnóstico de hardware

### CachyOS (host físico)

- GPU: NVIDIA GeForce RTX 3050 OEM, 8 GB.
- Driver: NVIDIA 620.73.04; `nvidia-smi` muestra CUDA UMD 13.5.
- Python: 3.14.10.
- `nvcc`: no disponible.
- Consulta de paquetes: solo paquetes del controlador/utilidades NVIDIA; no aparece instalado el paquete CUDA Toolkit ni cuDNN.
- `ldconfig -p | grep -E 'lib(cublas|cudnn)\\.so'`: no devolvió bibliotecas.
- RAM: 14 GiB total; 2,2 GiB disponibles durante la captura.
- `VirtualBoxVM`: aproximadamente 8,6 GiB RSS.
- `/home`: 212 GiB de tamaño, 162 GiB usados, 49 GiB disponibles.

### VM Ubuntu Dracky

- RAM asignada: 9,0 GiB; 5,1 GiB disponibles dentro del invitado durante la captura.
- CPU: 4 vCPU.
- GPU: no visible (`nvidia-smi` no disponible).
- Disco raíz: 84 GiB, 38 GiB usados, 42 GiB disponibles.
- Contenedores activos: Kokoro, Open WebUI, n8n, Grafana, Prometheus, cAdvisor, node-exporter, SearXNG y Honcho (API, database, Redis, deriver).
- No se detuvieron ni modificaron contenedores.

## 3. Decisión de ejecución

**Decisión definitiva de Adri (2026-12-14): todo Dracky debe ejecutarse dentro de la VM Ubuntu.** No instalar Whisper ni otros motores en CachyOS como dependencia de Dracky. La RTX 3050 del host queda fuera de esta arquitectura; la VM no tiene GPU visible y Whisper funcionará inicialmente por CPU.

Arquitectura objetivo:

`audio → servicio STT dentro de VM Ubuntu → faster-whisper/large-v3 (CPU, INT8) → texto → Hermes/Open WebUI`

La VM dispone de 4 vCPU, 9 GiB RAM asignados (aprox. 5,1 GiB disponibles en la captura) y 42 GiB libres en disco. El consumo real de large-v3 debe medirse con los contenedores existentes activos; no prometer rendimiento en tiempo real. Si la presión de RAM/CPU resulta excesiva, pausar y evaluar alternativas más pequeñas o ajustes de recursos con aprobación de Adri. CachyOS no será un nodo de inferencia ni requisito para que Dracky funcione.

## 4. Dependencias verificadas en la documentación

La documentación actual de faster-whisper indica:

- Python 3.9 o superior.
- Para GPU: cuBLAS para CUDA 12 y cuDNN 9 para CUDA 12.
- Como alternativa en Linux, permite instalar las bibliotecas desde paquetes Python: `nvidia-cublas-cu12` y `nvidia-cudnn-cu12==9.*`; `LD_LIBRARY_PATH` debe configurarse antes de lanzar Python.
- La API de uso admite `WhisperModel("large-v3", device="cuda", compute_type="int8_float16")`.

CTranslate2 añadió soporte para Python 3.14 en la versión 4.6.1; PyPI publica wheels cp314 para Linux x86-64 en la versión consultada 4.9.3. Usar un entorno virtual dedicado y no cambiar ni sobrescribir el Python del sistema CachyOS. **Precaución de compatibilidad:** la versión estable publicada en PyPI sigue siendo faster-whisper 1.2.1 (31-10-2025) y no es compatible con PyAV 19: una instalación limpia puede fallar en `av.open(..., metadata_errors=...)`. Para instalar 1.2.1 hay que fijar `av<19` (por ejemplo, `av==18.0.0`) en el mismo venv. El arreglo está en la rama principal, pero a 14-12-2026 todavía no aparece en un nuevo release de PyPI. Además, existe un reporte de un `TypeError` bajo Python 3.14 en `SpeechTimestampsMap`; el mantenedor no logró reproducirlo y lo pasó a Discussion, por lo que no se considera un fallo confirmado, pero se recomienda preferir Python 3.13 si está disponible para la primera prueba y no usar el Python 3.14 global sin una prueba funcional.

No instalar el paquete Arch `cuda` completo sin necesidad: en la ficha consultada ocupa unos 6,0 GiB una vez instalado. El runtime descrito por faster-whisper puede obtenerse por los paquetes Python anteriores. El driver NVIDIA instalado es más nuevo que CUDA 12, pero la compatibilidad real se validará ejecutando CTranslate2 contra CUDA.

## 5. Límites de memoria

La captura mostraba solo 2,2 GiB disponibles en el host, porque VirtualBoxVM consumía unos 8,6 GiB RSS. Antes de cargar large-v3, cerrar Ubuntu mediante apagado normal o reducir de forma ordenada la carga del host; no matar VirtualBox ni detener los contenedores a la fuerza.

En la VM no hay GPU visible, así que las referencias de VRAM/CUDA no aplican. Empezar con CPU + INT8, sin batching, y medir RAM pico y duración de transcripción. La cifra de 5,1 GiB disponibles es una captura puntual, no una garantía de memoria libre durante la inferencia.

## 6. Próximos pasos

1. Comprobar versión de Ubuntu, Python, arquitectura, memoria disponible, espacio y límites de los contenedores; no cambiar asignaciones de VM todavía.
2. Crear un venv aislado dentro de `~/dracky-lab` (no modificar Python del sistema).
3. Instalar `faster-whisper==1.2.1` y fijar `av<19` (por ejemplo `av==18.0.0`) por la incompatibilidad documentada con PyAV 19. No instalar paquetes CUDA/cuDNN: el primer despliegue es CPU-only.
4. Descargar `large-v3` en almacenamiento persistente de Dracky y ejecutar una transcripción de audio en español con `device="cpu"`, `compute_type="int8"` y sin batching.
5. Medir duración, RAM pico, CPU y calidad mientras se mantienen los servicios actuales; si hay presión excesiva, detener la prueba limpiamente y evaluar modelo menor/ajustes con Adri.
6. Solo tras validar la transcripción, diseñar el servicio STT dentro de la VM para Hermes/Open WebUI. No exponerlo fuera de la red privada.

## 7. No hacer todavía

- No instalar CUDA Toolkit/cuDNN ni configurar inferencia en CachyOS: Adri ha decidido que todos los motores de Dracky vivan en la VM.
- No instalar Whisper en global ni modificar el Python del sistema Ubuntu; usar venv.
- No aumentar RAM/CPU de VirtualBox ni detener contenedores sin revisar el impacto y obtener aprobación.
- No tocar Kokoro, su contenedor, script, red o configuración de Hermes.
- No exponer puertos STT a Internet.
- No marcar la tarea de Whisper en el tracker original hasta haber instalado el modelo y probado una transcripción real.
- No modificar el repositorio privado `dracky` de Lovable sin autorización explícita.

## Referencias

- faster-whisper PyPI 1.2.1: https://pypi.org/project/faster-whisper/1.2.1/
- PyAV 19 incompatibilidad en la versión publicada: https://github.com/SYSTRAN/faster-whisper/discussions/1739
- Reporte Python 3.14 (no reproducido por el mantenedor): https://github.com/SYSTRAN/faster-whisper/issues/1474
- faster-whisper: https://github.com/SYSTRAN/faster-whisper
- CTranslate2 changelog: https://github.com/OpenNMT/CTranslate2/blob/master/CHANGELOG.md
- CTranslate2 wheels: https://pypi.org/project/ctranslate2/
