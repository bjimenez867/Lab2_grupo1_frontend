import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { Producto } from '../models/productos';
import { Respuesta } from '../models/respuesta';

const baseUrl = `${environment.baseUrl}/Producto`;

@Injectable({
  providedIn: 'root',
})
export class ProductoService {
  private http = inject(HttpClient);

  listar(): Observable<Respuesta<Producto[]>> {
    return this.http.get<Respuesta<Producto[]>>(`${baseUrl}/Listar`);
  }

  obtener(obj: Producto): Observable<Respuesta<Producto[]>> {
    return this.http.post<Respuesta<Producto[]>>(`${baseUrl}/Obtener`, obj);
  }

  buscar(obj: Producto): Observable<Respuesta<Producto>> {
    return this.http.post<Respuesta<Producto>>(`${baseUrl}/Buscar`, obj);
  }

  insertar(obj: Producto): Observable<Respuesta<number>> {
    return this.http.post<Respuesta<number>>(`${baseUrl}/Insertar`, obj);
  }

  modificar(obj: Producto): Observable<Respuesta<number>> {
    return this.http.put<Respuesta<number>>(`${baseUrl}/Modificar`, obj);
  }

  eliminar(obj: Producto): Observable<Respuesta<boolean>> {
    return this.http.delete<Respuesta<boolean>>(`${baseUrl}/Eliminar`, { body: obj });
  }
}
