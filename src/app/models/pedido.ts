export interface Pedido {
  pedidoId: number;
  clienteId: number;
  fechaPedido: string;
  moneda: string;
  total?: number;
  creadoPor?: string;
  actualizadoPor?: string;
}
