import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { Pedido } from '../models/pedido';
import { Respuesta } from '../models/respuesta';

const baseUrl = `${environment.baseUrl}/Pedido`;

@Injectable({
  providedIn: 'root',
})
export class PedidoService {
  private http = inject(HttpClient);

  listar(): Observable<Respuesta<Pedido[]>> {
    return this.http.get<Respuesta<Pedido[]>>(`${baseUrl}/Listar`);
  }

  obtener(obj: Pedido): Observable<Respuesta<Pedido[]>> {
    return this.http.post<Respuesta<Pedido[]>>(`${baseUrl}/Obtener`, obj);
  }

  buscar(obj: Pedido): Observable<Respuesta<Pedido>> {
    return this.http.post<Respuesta<Pedido>>(`${baseUrl}/Buscar`, obj);
  }

  insertar(obj: Pedido): Observable<Respuesta<number>> {
    return this.http.post<Respuesta<number>>(`${baseUrl}/Insertar`, obj);
  }

  modificar(obj: Pedido): Observable<Respuesta<number>> {
    return this.http.put<Respuesta<number>>(`${baseUrl}/Modificar`, obj);
  }

  eliminar(obj: Pedido): Observable<Respuesta<boolean>> {
    return this.http.delete<Respuesta<boolean>>(`${baseUrl}/Eliminar`, { body: obj });
  }
}
