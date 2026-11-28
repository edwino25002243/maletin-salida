import type { KitAction, KitState } from '../types/kit';

export const EMPTY_REVIEW_ERROR =
  'Agregue al menos un elemento antes de revisar.';

export const initialKitState: KitState = {
  items: [],
  status: 'pending',
  feedbackMessage: null,
};

export function kitReducer(state: KitState, action: KitAction): KitState {
  switch (action.type) {
    case 'add': {
      // Regla: cada elemento se agrega como máximo una vez
      const alreadyExists = state.items.some(
        (item) => item.key === action.payload.key
      );

      if (alreadyExists) {
        return {
          ...state,
          feedbackMessage: null,
        };
      }

      // Conservamos el orden de incorporación creando un nuevo arreglo (inmutabilidad)
      return {
        items: [...state.items, action.payload],
        status: 'pending',
        feedbackMessage: null,
      };
    }

    case 'remove': {
      // Regla: retirar una clave inexistente no produce error
      const nextItems = state.items.filter(
        (item) => item.key !== action.payload.key
      );

      return {
        items: nextItems,
        // Si el maletín queda vacío, el estado regresa a pendiente
        status: nextItems.length === 0 ? 'pending' : state.status,
        feedbackMessage: null,
      };
    }

    case 'markReviewed': {
      // Regla: solo se puede revisar si existe al menos un elemento
      if (state.items.length === 0) {
        return {
          ...state,
          status: 'pending',
          feedbackMessage: EMPTY_REVIEW_ERROR,
        };
      }

      return {
        ...state,
        status: 'reviewed',
        feedbackMessage: null,
      };
    }

    case 'reset': {
      // Devuelve todo al estado inicial limpio
      return {
        items: [],
        status: 'pending',
        feedbackMessage: null,
      };
    }

    default: {
      // Garantiza en tiempo de compilación que cubrimos todas las acciones
      const exhaustiveCheck: never = action;
      return exhaustiveCheck;
    }
  }
}