import { useImperativeHandle, useRef, type Ref } from 'react';

// Contrato del "control remoto" que exponemos hacia afuera
export interface SearchBoxHandle {
  focus: () => void;
}

interface SearchBoxProps {
  value: string;
  onChange: (nextValue: string) => void;
  ref?: Ref<SearchBoxHandle>;
}

export function SearchBox({ value, onChange, ref }: SearchBoxProps) {
  // Referencia interna privada al elemento <input> del DOM
  const inputRef = useRef<HTMLInputElement>(null);

  // Exponemos únicamente la operación focus() al componente padre
  useImperativeHandle(
    ref,
    () => ({
      focus: () => {
        inputRef.current?.focus();
      },
    }),
    []
  );

  return (
    <div className="search-field">
      <label htmlFor="catalog-search" className="search-label">
        Buscar elemento
      </label>
      <input
        id="catalog-search"
        ref={inputRef}
        type="text"
        className="search-input"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Ej. linterna, mapa, botiquín..."
      />
    </div>
  );
}