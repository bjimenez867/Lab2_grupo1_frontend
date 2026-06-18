export interface Cliente {
  clienteId: number;
  nombre: string;
  email?: string;
  telefono?: string;
  activo: boolean;
  tipoCedula: number;
  creadoPor?: string;
  actualizadoPor?: string;
}
