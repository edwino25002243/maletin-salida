import { useReducer, useRef, useState } from 'react';
import { CompositionPanel } from './components/CompositionPanel';
import { GenericCatalog } from './components/GenericCatalog';
import { KitSummary } from './components/KitSummary';
import { SearchBox, type SearchBoxHandle } from './components/SearchBox';
import {
  INITIAL_DIGITAL_RESOURCES,
  INITIAL_MATERIALS,
} from './data/initialData';
import { initialKitState, kitReducer } from './reducers/kitReducer';
import type { DigitalResourceItem, MaterialItem } from './types/kit';
import './App.css';

export function App() {
  // Estado local temporal de la interfaz
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [lastSelected, setLastSelected] = useState<string | null>(null);

  // Estado complejo y transiciones del maletín
  const [kitState, dispatch] = useReducer(kitReducer, initialKitState);

  // Referencia tipada al handle de SearchBox (sin exponer el <input> del DOM)
  const searchBoxRef = useRef<SearchBoxHandle>(null);

  // Filtrado insensible a mayúsculas para ambos catálogos
  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredMaterials = INITIAL_MATERIALS.filter((material) =>
    material.name.toLowerCase().includes(normalizedQuery)
  );

  const filteredDigitalResources = INITIAL_DIGITAL_RESOURCES.filter(
    (resource) => resource.title.toLowerCase().includes(normalizedQuery)
  );

  // Callbacks tipados que conservan el objeto exacto de cada catálogo
  const handleSelectMaterial = (material: MaterialItem) => {
    setLastSelected(material.name);
    dispatch({
      type: 'add',
      payload: {
        kind: 'material',
        key: `material:${material.id}`,
        label: material.name,
        source: material,
      },
    });
  };

  const handleSelectDigitalResource = (resource: DigitalResourceItem) => {
    setLastSelected(resource.title);
    dispatch({
      type: 'add',
      payload: {
        kind: 'digital',
        key: `digital:${resource.code}`,
        label: resource.title,
        source: resource,
      },
    });
  };

  const handleFocusSearch = () => {
    searchBoxRef.current?.focus();
  };

  const handleClearSearch = () => {
    setSearchQuery('');
  };

  const handleResetKit = () => {
    setLastSelected(null);
    dispatch({ type: 'reset' });
  };

  return (
    <div className="app-shell">
      <header className="app-header">
        <div>
          <p className="app-eyebrow">Preparación de visita de campo</p>
          <h1 className="app-title">Maletín de salida</h1>
        </div>
        {lastSelected ? (
          <p className="last-selected">
            Última selección: <strong>{lastSelected}</strong>
          </p>
        ) : null}
      </header>

      <section className="toolbar" aria-label="Búsqueda de elementos">
        <SearchBox
          ref={searchBoxRef}
          value={searchQuery}
          onChange={setSearchQuery}
        />
        <div className="toolbar-actions">
          <button
            type="button"
            className="btn btn-outline"
            onClick={handleFocusSearch}
          >
            Enfocar buscador
          </button>
          <button
            type="button"
            className="btn btn-ghost"
            onClick={handleClearSearch}
          >
            Limpiar búsqueda
          </button>
        </div>
      </section>

      <main className="main-grid">
        <div className="catalogs-column">
          {/* Instancia 1 de CompositionPanel + GenericCatalog<MaterialItem> */}
          <CompositionPanel
            header={
              <div className="panel-title-group">
                <h2>Materiales físicos</h2>
                <span className="panel-count">
                  {filteredMaterials.length} disponibles
                </span>
              </div>
            }
            footer={
              <p className="panel-note">
                Equipo tangible asignado para la salida. Cada elemento se
                incorpora una sola vez al maletín.
              </p>
            }
          >
            <GenericCatalog<MaterialItem>
              items={filteredMaterials}
              getKey={(material) => material.id}
              renderLabel={(material) => (
                <>
                  <span className="item-name">{material.name}</span>
                  <span className="item-meta">
                    Cantidad disponible: {material.quantity}
                  </span>
                </>
              )}
              onSelect={handleSelectMaterial}
              emptyMessage="No hay materiales físicos que coincidan con la búsqueda."
            />
          </CompositionPanel>

          {/* Instancia 2 de CompositionPanel + GenericCatalog<DigitalResourceItem> */}
          <CompositionPanel
            header={
              <div className="panel-title-group">
                <h2>Recursos digitales</h2>
                <span className="panel-count">
                  {filteredDigitalResources.length} disponibles
                </span>
              </div>
            }
            footer={
              <div className="panel-footer-action">
                <span className="panel-note">
                  Documentos y enlaces de consulta rápida.
                </span>
                <button
                  type="button"
                  className="btn btn-ghost"
                  onClick={handleClearSearch}
                >
                  Limpiar búsqueda
                </button>
              </div>
            }
          >
            <GenericCatalog<DigitalResourceItem>
              items={filteredDigitalResources}
              getKey={(resource) => resource.code}
              renderLabel={(resource) => (
                <>
                  <span className="item-name">{resource.title}</span>
                  <span className="item-meta">
                    Formato: {resource.format.toUpperCase()}
                  </span>
                </>
              )}
              onSelect={handleSelectDigitalResource}
              emptyMessage="No hay recursos digitales que coincidan con la búsqueda."
            />
          </CompositionPanel>
        </div>

        <aside className="sidebar-column">
          <section className="panel">
            <header className="panel-header">
              <h2>Resumen del maletín</h2>
            </header>
            <div className="panel-body">
              <KitSummary
                items={kitState.items}
                status={kitState.status}
                feedbackMessage={kitState.feedbackMessage}
                onRemove={(key) =>
                  dispatch({ type: 'remove', payload: { key } })
                }
                onMarkReviewed={() => dispatch({ type: 'markReviewed' })}
                onReset={handleResetKit}
              />
            </div>
          </section>

          <section className="panel instructions-panel">
            <header className="panel-header">
              <h2>Instrucciones</h2>
            </header>
            <div className="panel-body">
              <ol className="instructions-list">
                <li>
                  Utilice el buscador para filtrar materiales físicos y recursos
                  digitales en tiempo real.
                </li>
                <li>
                  Pulse <strong>Agregar</strong> en los elementos necesarios; el
                  maletín evita duplicados automáticamente.
                </li>
                <li>
                  Verifique el resumen y pulse{' '}
                  <strong>Marcar como revisado</strong> cuando haya incorporado
                  al menos un elemento.
                </li>
                <li>
                  Use <strong>Reiniciar maletín</strong> para limpiar la lista y
                  volver a estado pendiente.
                </li>
              </ol>
            </div>
          </section>
        </aside>
      </main>
    </div>
  );
}

export default App;