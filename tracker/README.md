# Tracker Dracky

## Aplicación interactiva

- **[Abrir el código de la aplicación](index.html)** — interfaz web independiente, sin dependencias externas.
- 183 tareas en 16 bloques / 12 fases numeradas.
- Progreso general y por fase, búsqueda, filtros de pendientes/completadas, notas, y expansión/contracción de fases.
- Al marcar o desmarcar una tarea se actualiza el progreso y se guarda automáticamente en `localStorage`.
- Exportación e importación de copias JSON para respaldar o trasladar el progreso.
- Los 26 candidatos aparecen al final, separados del contador de tareas y del porcentaje de avance.

### Cómo abrirla en CachyOS / Linux

Desde la carpeta `tracker`:

```bash
python -m http.server 8000
```

Después abre en el navegador:

```text
http://localhost:8000
```

Mantén esa misma dirección/origen para que el navegador encuentre el mismo progreso guardado. También se puede abrir `index.html` directamente, pero usar el servidor local proporciona un origen estable.

### Dónde se guarda el progreso

Se almacena en el perfil local del navegador mediante la clave:

```text
draky-tracker-v14-progress-v1
```

El progreso y las notas quedan en ese navegador y en ese origen. No se sincronizan con GitHub, Hermes, la instancia anterior de Lovable ni con `window.storage`. Usa **Exportar** para guardar una copia JSON y **Importar** para restaurarla.

**Primera apertura:** se inicializan las 16 casillas definidas en `COMPLETED_DEFAULT` en la fuente original. Esto es únicamente el estado inicial/fallback del código, no una copia del progreso real de la instancia anterior de Lovable.

## Versiones y documentación

- [DrakyTracker-v14.jsx](DrakyTracker-v14.jsx) — fuente original archivada, preservada sin modificaciones.
- [DrakyTracker-v14-candidates.jsx](DrakyTracker-v14-candidates.jsx) — copia React de investigación con candidatos al final.
- [CANDIDATES.md](CANDIDATES.md) — análisis ampliado de alternativas, licencias, requisitos y prioridades de prueba.
- [index.html](index.html) — aplicación interactiva recomendada para usar el tracker.

## Integridad del Tracker v14

La aplicación interactiva se generó desde los datos de la fuente original: 183 tareas, 12 fases numeradas, 16 bloques. La lista de candidatos se carga desde la copia de investigación. La sección de candidatos es independiente de `PHASES`: no aumenta el total, no altera porcentajes ni marca nada como completado.

No se han modificado los archivos originales. Este directorio es una copia documental y funcional; no reemplaza ni sincroniza la aplicación viva de Lovable. Cualquier cambio en el proyecto privado `dracky` requiere localizar primero su fuente real y contar con autorización explícita.
