import type { MaterialItem, DigitalResourceItem } from '../types/kit';

export const INITIAL_MATERIALS: MaterialItem[] = [
  // Datos base exigidos por la especificación
  { id: 'm-01', name: 'Linterna', quantity: 2 },
  { id: 'm-02', name: 'Cinta métrica', quantity: 1 },
  { id: 'm-03', name: 'Botiquín', quantity: 1 },
  // Datos adicionales
  { id: 'm-04', name: 'Brújula de campo', quantity: 1 },
  { id: 'm-05', name: 'Libreta impermeable', quantity: 3 },
];

export const INITIAL_DIGITAL_RESOURCES: DigitalResourceItem[] = [
  // Datos base exigidos por la especificación
  { code: 'r-01', title: 'Guía de seguridad', format: 'pdf' },
  { code: 'r-02', title: 'Mapa de ruta', format: 'link' },
  // Datos adicionales
  { code: 'r-03', title: 'Protocolo de emergencia', format: 'pdf' },
  { code: 'r-04', title: 'Directorio de contactos', format: 'link' },
];