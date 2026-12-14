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

**Candidato elegido para la primera prueba: CachyOS + RTX 3050.**

La VM no tiene GPU visible y dispone de 4 vCPU. La ejecución de large-v3 por CPU dentro de la VM podría aumentar la presión de memoria y competir con los servicios existentes. Se mantiene la VM como entorno de servicios/orquestación; el host realiza la inferencia GPU durante la etapa de laboratorio.

Arquitectura posterior, todavía no implementada:

`audio → endpoint STT privado en CachyOS → faster-whisper/large-v3 → texto → VM/Hermes`

El endpoint deberá limitarse a la red privada/Tailscale, con autenticación o control de acceso adecuado. No exponer Whisper ni otros servicios internos directamente a Internet.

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

El README de faster-whisper publica para large-v2 una referencia de 2.926 MB VRAM con INT8 en una RTX 3070 Ti de 8 GB. Es solo una referencia del modelo/GPUs y no garantiza el consumo de large-v3 en la RTX 3050. Empezar con `int8_float16`, sin batching, comprobar VRAM y ajustar tras medir.

## 6. Próximos pasos

1. Crear un venv aislado, por ejemplo `~/.local/share/dracky-whisper/.venv`.
2. Preferir Python 3.13 para el venv inicial; comprobar si está disponible. Si se usa Python 3.14, aislarlo y validar la transcripción básica. Instalar dentro del venv `faster-whisper==1.2.1`, `av<19` (o `av==18.0.0`), `nvidia-cublas-cu12` y `nvidia-cudnn-cu12==9.*`.
3. Configurar `LD_LIBRARY_PATH` desde las rutas instaladas dentro del venv.
4. Verificar importación de CTranslate2 y detección de CUDA.
5. Con la VM apagada ordenadamente o memoria liberada de forma controlada, descargar `large-v3` y ejecutar una transcripción de audio en español con `compute_type="int8_float16"`.
6. Registrar latencia, VRAM/RAM máxima y calidad. Solo entonces diseñar el servicio STT privado para Hermes/VM.

## 7. No hacer todavía

- No instalar CUDA Toolkit completo ni cuDNN del sistema sin una razón demostrada.
- No instalar Whisper en la VM ni cargar large-v3 por CPU sin una prueba de recursos.
- No modificar Python global ni instalar paquetes con sudo/pip global.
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
