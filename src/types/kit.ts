// 1. Contrato para Materiales Físicos (nombres exactos exigidos)
export interface MaterialItem {
  id: string;
  name: string;
  quantity: number;
}

// 2. Contrato para Recursos Digitales (nombres exactos exigidos)
export type DigitalFormat = 'pdf' | 'link';

export interface DigitalResourceItem {
  code: string;
  title: string;
  format: DigitalFormat;
}

// 3. Unión discriminada para lo que se guarda dentro del maletín.
// 'key' nos sirve como identificador único (ej. "material:m-01" o "digital:r-01")
// 'kind' es el discriminante que le dice a TypeScript qué origen tiene.
export type KitItem =
  | {
      kind: 'material';
      key: string;
      label: string;
      source: MaterialItem;
    }
  | {
      kind: 'digital';
      key: string;
      label: string;
      source: DigitalResourceItem;
    };

// 4. Estado de revisión del maletín
export type ReviewStatus = 'pending' | 'reviewed';

// 5. Estado completo administrado por useReducer
export interface KitState {
  items: KitItem[];
  status: ReviewStatus;
  feedbackMessage: string | null; // Permite valor nulo cuando no hay alertas
}

// 6. Acciones discriminadas para useReducer (cada una lleva solo lo que necesita)
export type KitAction =
  | { type: 'add'; payload: KitItem }
  | { type: 'remove'; payload: { key: string } }
  | { type: 'markReviewed' }
  | { type: 'reset' };