# Equipo multiagente Dracky — diseño inicial

> Estado: borrador v0.1. No es una autorización para cambiar código, configuración, permisos ni despliegues.
> Objetivo inmediato: validar tres subagentes en paralelo y usar esa misma prueba para diseñar las tres especialidades.

## 1. Arquitectura objetivo

```text
                         Adri
                          |
                          v
                 Dracky — Orquestador
                 (agente principal)
                          |
            clasifica, divide y delega
                          |
          +---------------+---------------+
          |               |               |
          v               v               v
      Documentación   Programación    Investigación
       especialista    especialista    especialista
          |               |               |
          +---------------+---------------+
                          |
                   informes y evidencia
                          |
                          v
                 Dracky — Orquestador
              contrasta, sintetiza y revisa
                          |
                          v
                Adri aprueba acciones
                          |
                          v
                 ejecución autorizada
                          |
                          v
                verificación + STATUS/LOG
```

El orquestador conserva la responsabilidad final. Los especialistas asesoran y ejecutan únicamente el alcance que Adri haya autorizado.

## 2. Responsabilidades

### Dracky — Orquestador

- Entender la petición de Adri y decidir si necesita delegación.
- Dividir el trabajo en tareas independientes; evitar delegar una tarea que se resuelve con una sola consulta.
- Entregar a cada subagente un objetivo, contexto, rutas absolutas, herramientas permitidas, límites y formato de salida.
- Recibir, comparar y sintetizar los resultados; detectar contradicciones, vacíos y duplicidades.
- No presentar como verificado algo que solo afirma un subagente: comprobar evidencia, archivos, pruebas y resultados.
- Pedir aprobación de Adri antes de modificar repositorios, configuración, permisos, secretos, datos o servicios.
- Registrar los cambios reales en `STATUS.md` y `LOG.md`.

### Especialista de documentación

- Leer la documentación canónica antes de proponer cambios.
- Detectar duplicidades, contradicciones, información desactualizada y decisiones sin registrar.
- Proponer estructura, resúmenes, handoffs y cambios pequeños.
- No editar documentos canónicos ni marcar tareas como completadas sin autorización y evidencia.
- Entregar rutas, secciones y pruebas que sustentan cada recomendación.

### Especialista de programación

- Revisar arquitectura, requisitos, código, errores y pruebas del proyecto al que Adri haya concedido acceso.
- Proponer un plan de implementación, riesgos, dependencias y pruebas de aceptación antes de tocar código.
- Trabajar sobre un alcance de archivos definido; evitar que dos agentes editen el mismo archivo en paralelo.
- No desplegar, modificar secretos, cambiar infraestructura ni tocar el repo privado `dracky` (Lovable) sin autorización explícita.
- Si no tiene acceso al código fuente, debe decirlo y entregar solo un diseño basado en la documentación disponible. No debe fingir que ha revisado código.

### Especialista de investigación

- Formular preguntas verificables y buscar evidencia en fuentes primarias/oficiales cuando tenga herramientas de web habilitadas.
- Registrar URL, fecha de publicación y fecha del hecho cuando sean distintas.
- Separar hechos, inferencias, recomendaciones e incógnitas.
- Comparar alternativas por seguridad, coste, compatibilidad, mantenimiento y complejidad.
- Si no dispone de búsqueda web, debe indicarlo y preparar una lista de verificaciones pendientes; no inventar fuentes ni actualidad.
- No instalar software ni modificar archivos.

## 3. Contrato estándar de cada delegación

Cada tarea debe proporcionar explícitamente:
1. **Goal:** resultado concreto y comprobable.
2. **Context:** contexto mínimo suficiente; los subagentes no conocen el historial del chat.
3. **Inputs:** rutas absolutas, repositorios y fuentes permitidas.
4. **Allowed tools:** herramientas necesarias para esa tarea.
5. **Restrictions:** acciones prohibidas, alcance y permisos.
6. **Acceptance checks:** cómo se demostrará que la tarea está terminada.
7. **Output:** resumen, evidencia, incertidumbres, riesgos y siguiente paso recomendado.

Formato de respuesta esperado:
- Resultado (completado / parcial / bloqueado).
- Hallazgos principales.
- Evidencia (rutas, líneas, enlaces, pruebas).
- Herramientas utilizadas.
- Incertidumbres y riesgos.
- Archivos modificados: ninguno, salvo autorización expresa.
- Siguiente paso.

Para tareas pequeñas, mantener informes breves (aprox. 150–250 palabras); ampliar solo si la complejidad lo justifica.

## 4. Flujo de trabajo

1. **Intake:** Dracky clasifica la petición y aclara el resultado esperado.
2. **Plan:** decide si trabajar solo o delegar. Para paralelizar, las tareas deben ser independientes.
3. **Dispatch:** hasta 3 especialistas en una misma llamada `delegate_task(tasks=[...])`, cada uno con goal/context explícitos.
4. **Execution:** cada especialista trabaja dentro de su alcance y devuelve evidencia.
5. **Synthesis:** Dracky contrasta informes, resuelve discrepancias y verifica lo importante.
6. **Approval gate:** Adri aprueba cambios externos o de escritura antes de aplicarlos.
7. **Apply:** un único responsable aplica un cambio por archivo o conjunto claramente separado; no permitir ediciones simultáneas sobre el mismo archivo.
8. **Verify:** pruebas posteriores y comprobación del estado real.
9. **Handoff:** actualizar `STATUS.md` y `LOG.md` en el mismo turno.

## 5. Seguridad y límites de Hermes

- Los subagentes reciben contexto nuevo: no heredan el historial de conversación del principal. El contexto y objetivo de cada delegación deben incluir toda la información necesaria.
- Los subagentes heredan las herramientas habilitadas del agente principal. No existe una selección de toolsets independiente por tarea en `delegate_task`; por tanto, las instrucciones de rol no equivalen a aislamiento técnico de permisos.
- Mientras el flujo sea de diseño y lectura, mantener los MCP de laboratorio en solo lectura y no habilitar herramientas de escritura.
- Para un futuro agente de programación con escritura, definir antes un entorno limitado (repo/branch/worktree/sandbox), revisión de cambios y aprobación de Adri. No confiar solo en el prompt para impedir accesos.
- Mantener delegación plana por defecto; no habilitar delegación anidada ni aumentar concurrencia sin una necesidad y prueba explícitas.
- No compartir secretos ni colocarlos en prompts, repositorios o logs.
- Los subagentes no interactúan directamente con Adri: cualquier pregunta o decisión pendiente vuelve al orquestador.

## 6. Herramientas y límites actuales

- `lab-fs`: habilitado y validado para lectura/listado en `/home/adri/dracky-lab`; escritura deshabilitada.
- `search_files` de `lab-fs`: búsqueda de nombres/rutas mediante glob; no busca contenido dentro de archivos.
- `recovery_fs`: servidor preexistente; no se ha cambiado.
- El laboratorio no contiene el código privado de Lovable; la especialidad de programación no puede afirmar haber revisado esa implementación.
- No modificar `~/.hermes/config.yaml`, toolsets, límites de concurrencia, perfiles o repositorios como parte del test.

## 7. Primera prueba combinada (pendiente)

Lanzar exactamente tres tareas independientes en una misma llamada de delegación:

1. **Documentación:** revisar `SOUL.md`, `README.md` y `modes/README.md`; proponer qué documentos son canónicos, cómo se actualizan y qué controles evitan contradicciones.
2. **Programación:** revisar `docs/PROJECT.md` y `modes/README.md`; proponer el flujo de trabajo de un especialista de programación, con límites de acceso, revisión, tests y autorización. Dejar claro que no ha inspeccionado el código Lovable.
3. **Investigación:** revisar `docs/PROJECT.md` y `notes/2026-12-04.md`; identificar decisiones/afirmaciones que requieren investigación externa y proponer un protocolo de fuentes. Usar web solo si la herramienta de búsqueda está disponible y es de solo lectura; de lo contrario, declarar la limitación.

Las tres tareas deben:
- Ser de solo lectura y no modificar ningún archivo.
- No usar terminal, ejecución de código, instalaciones ni cambios de configuración.
- Entregar un informe breve con evidencias, herramientas y riesgos.
- No delegar a otros agentes.

La prueba se considera superada solo si los tres hijos terminan correctamente y la auditoría de sus transcripciones demuestra solapamiento temporal real. Registrar tiempos, llamadas, errores y herramientas efectivamente utilizadas. Esta prueba demuestra tres agentes simultáneos; no demuestra todavía que todos los roles estén listos para trabajo autónomo con escritura.

## 8. Criterio para adoptar el diseño

Tras recibir los tres informes, Dracky presenta una propuesta consolidada a Adri. No se crea ninguna skill, perfil, cron, regla automática ni permiso persistente hasta que Adri lo apruebe.
