import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { DetallePedido } from '../models/detallesPedido';
import { Respuesta } from '../models/respuesta';

const baseUrl = `${environment.baseUrl}/DetallePedido`;

@Injectable({
  providedIn: 'root',
})
export class DetallesPedidoService {
  private http = inject(HttpClient);

  listar(): Observable<Respuesta<DetallePedido[]>> {
    return this.http.get<Respuesta<DetallePedido[]>>(`${baseUrl}/Listar`);
  }

  obtener(obj: DetallePedido): Observable<Respuesta<DetallePedido[]>> {
    return this.http.post<Respuesta<DetallePedido[]>>(`${baseUrl}/Obtener`, obj);
  }

  buscar(obj: DetallePedido): Observable<Respuesta<DetallePedido>> {
    return this.http.post<Respuesta<DetallePedido>>(`${baseUrl}/Buscar`, obj);
  }

  insertar(obj: DetallePedido): Observable<Respuesta<number>> {
    return this.http.post<Respuesta<number>>(`${baseUrl}/Insertar`, obj);
  }

  modificar(obj: DetallePedido): Observable<Respuesta<number>> {
    return this.http.put<Respuesta<number>>(`${baseUrl}/Modificar`, obj);
  }

  eliminar(obj: DetallePedido): Observable<Respuesta<boolean>> {
    return this.http.delete<Respuesta<boolean>>(`${baseUrl}/Eliminar`, { body: obj });
  }
}
