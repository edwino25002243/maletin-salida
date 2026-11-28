# Maletín de salida — React Avanzado (Tarea #3)

Aplicación web desarrollada en React 19 y TypeScript para preparar el maletín de una visita de campo. Permite buscar elementos en dos catálogos con estructuras de datos distintas (materiales físicos y recursos digitales), incorporarlos sin duplicados, retirarlos, validar la revisión y reiniciar la preparación sin servidor, llamadas HTTP ni almacenamiento externo.

## Requisitos previos

- Node.js (v18 o superior)
- npm

## Instalación y ejecución

```bash
npm install
npm run dev
```

Para validar la compilación de TypeScript y el empaquetado de producción:

```bash
npm run build
```

## Estructura y ubicación de componentes

- `src/types/kit.ts`: Contratos de datos (`MaterialItem`, `DigitalResourceItem`, unión discriminada `KitItem`, `KitState` y `KitAction`).
- `src/data/initialData.ts`: Catálogos iniciales (incluye los 5 datos base obligatorios y 4 elementos adicionales).
- `src/reducers/kitReducer.ts`: Función reducer pura con las transiciones `add`, `remove`, `markReviewed` y `reset`.
- `src/components/SearchBox.tsx`: Campo de búsqueda controlado con referencia tipada (`SearchBoxHandle`).
- `src/components/GenericCatalog.tsx`: Lista genérica `GenericCatalog<T>` reutilizada sin `any`.
- `src/components/CompositionPanel.tsx`: Panel compuesto con `header`, `children` y `footer` opcional.
- `src/components/KitSummary.tsx`: Resumen del maletín, contador, estado de revisión y controles.
- `src/App.tsx`: Integración del flujo principal.

## Datos iniciales

- **Materiales físicos:** Linterna (`m-01`, 2), Cinta métrica (`m-02`, 1), Botiquín (`m-03`, 1), Brújula de campo (`m-04`, 1), Libreta impermeable (`m-05`, 3).
- **Recursos digitales:** Guía de seguridad (`r-01`, `pdf`), Mapa de ruta (`r-02`, `link`), Protocolo de emergencia (`r-03`, `pdf`), Directorio de contactos (`r-04`, `link`).

## Flujo principal

1. Al abrir la aplicación, el maletín inicia vacío con el estado **Pendiente de revisión** y el buscador vacío mostrando todos los elementos.
2. La persona usuaria puede filtrar ambos catálogos en tiempo real, enfocar el campo desde el botón externo **Enfocar buscador** o restablecer los resultados con **Limpiar búsqueda**.
3. Al pulsar **Agregar** en cualquier material físico o recurso digital, el elemento se incorpora al maletín conservando el orden y evitando duplicados.
4. En el resumen se pueden retirar elementos individuales, validar la preparación con **Marcar como revisado** (bloqueado si el maletín está vacío) o restablecer todo con **Reiniciar maletín**.

## Decisiones técnicas

1. **¿Qué responsabilidad tiene `useState`?**
   Administra el estado temporal de la interfaz: el texto actual del buscador (`searchQuery`) y el nombre del último elemento seleccionado (`lastSelected`), que admite `null`.
2. **¿Qué transiciones concentra `useReducer`?**
   Concentra las reglas de negocio del maletín mediante acciones discriminadas: `add` (evita duplicados y conserva el orden), `remove` (elimina por clave sin fallar si no existe y regresa a pendiente si queda vacío), `markReviewed` (cambia a revisado solo si hay elementos o muestra el mensaje de bloqueo) y `reset` (vacía la lista y restablece el estado a pendiente).
3. **¿Qué operación expone la referencia?**
   `SearchBox` utiliza `useImperativeHandle` para exponer únicamente el método `focus()` a través de la interfaz `SearchBoxHandle`, permitiendo que el botón externo «Enfocar buscador» enfoque el campo sin exponer el nodo `<input>` del DOM.
4. **¿Cómo se conserva `T` en las dos instancias genéricas?**
   `GenericCatalog<T>` parametriza sus props (`items: T[]`, `getKey: (item: T) => string`, `renderLabel: (item: T) => ReactNode`, `onSelect: (item: T) => void`). Al instanciarse con `MaterialItem` y `DigitalResourceItem`, TypeScript preserva el tipo exacto en cada callback y presentación sin recurrir a `any`.
5. **¿Qué contenido cambia mediante composición?**
   `CompositionPanel` mantiene una misma estructura visual y cambia su contenido mediante `header`, `children` y `footer`: el panel de materiales muestra una nota informativa en el pie, mientras que el panel digital muestra el control interactivo «Limpiar búsqueda».

## Resultados de pruebas (P1–P8)

| ID | Condición inicial | Acción exacta | Resultado observado | Estado |
| :--- | :--- | :--- | :--- | :--- |
| **P1** | Aplicación recién abierta | Escribir «linterna» | Solo aparece «Linterna» en materiales; el buscador conserva el texto y el catálogo digital no muestra coincidencias. | Aprobado |
| **P2** | Búsqueda «mapa» | Pulsar «Limpiar búsqueda» | El campo queda vacío y reaparecen todos los elementos de ambos catálogos. | Aprobado |
| **P3** | Cursor fuera del buscador | Pulsar «Enfocar buscador» | El campo de búsqueda recibe el foco inmediatamente. | Aprobado |
| **P4** | Maletín vacío | Pulsar «Marcar como revisado» | Se conserva «Pendiente de revisión» y aparece «Agregue al menos un elemento antes de revisar.». | Aprobado |
| **P5** | Maletín vacío | Agregar «Linterna» dos veces | «Linterna» aparece una sola vez y el total muestra 1. | Aprobado |
| **P6** | Maletín con «Linterna» y «Mapa de ruta» | Retirar «Linterna» | Solo permanece «Mapa de ruta» y el total muestra 1. | Aprobado |
| **P7** | Maletín con un elemento | Pulsar «Reiniciar maletín» | La lista queda vacía («Maletín vacío») y el estado vuelve a «Pendiente de revisión». | Aprobado |
| **P8** | Catálogos visibles | Seleccionar un material y luego un recurso digital | Ambos se incorporan conservando su origen, texto y formato propios. | Aprobado |

## Evidencia de compilación

Ejecución verificada de `npm run build` sin errores de TypeScript ni de empaquetado.

## Evidencia visual

### Vista inicial (Casos P1, P2 y P8)
![Vista inicial del maletín de salida](./docs/vista-inicial.png)

### Búsqueda con foco externo (Casos P1 y P3)
![Búsqueda filtrada con foco en el campo](./docs/busqueda-foco.png)

### Maletín revisado (Casos P5, P6 y P8)
![Maletín con elementos y estado revisado](./docs/maletin-revisado.png)