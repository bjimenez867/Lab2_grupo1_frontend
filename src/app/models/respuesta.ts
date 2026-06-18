// Envoltura genérica de respuesta que devuelve el backend (Respuesta<T>).
export interface Respuesta<T> {
  blnError: boolean;
  strMensajeRespuesta: string;
  valorRetorno: T;
}
