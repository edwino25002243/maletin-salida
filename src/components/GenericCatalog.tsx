import type { ReactNode } from 'react';

interface GenericCatalogProps<T> {
  items: T[];
  getKey: (item: T) => string;
  renderLabel: (item: T) => ReactNode;
  onSelect: (item: T) => void;
  emptyMessage?: string;
}

export function GenericCatalog<T>({
  items,
  getKey,
  renderLabel,
  onSelect,
  emptyMessage = 'No se encontraron coincidencias.',
}: GenericCatalogProps<T>) {
  if (items.length === 0) {
    return <p className="empty-state">{emptyMessage}</p>;
  }

  return (
    <ul className="catalog-list">
      {items.map((item) => (
        <li key={getKey(item)} className="catalog-item">
          <div className="catalog-item-info">{renderLabel(item)}</div>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => onSelect(item)}
          >
            Agregar
          </button>
        </li>
      ))}
    </ul>
  );
}