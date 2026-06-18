export interface Producto {
  productoId: string;
  nombre: string;
  precio: number;
  stock: number;
  categoriaId: number;
  activo: boolean;
  creadoPor?: string;
  actualizadoPor?: string;
}
