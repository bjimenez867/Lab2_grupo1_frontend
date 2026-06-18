import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { Categoria } from '../models/categoria';
import { Respuesta } from '../models/respuesta';

const baseUrl = `${environment.baseUrl}/Categoria`;

@Injectable({
  providedIn: 'root',
})
export class CategoriaService {
  private http = inject(HttpClient);

  listar(): Observable<Respuesta<Categoria[]>> {
    return this.http.get<Respuesta<Categoria[]>>(`${baseUrl}/Listar`);
  }

  obtener(obj: Categoria): Observable<Respuesta<Categoria[]>> {
    return this.http.post<Respuesta<Categoria[]>>(`${baseUrl}/Obtener`, obj);
  }

  buscar(obj: Categoria): Observable<Respuesta<Categoria>> {
    return this.http.post<Respuesta<Categoria>>(`${baseUrl}/Buscar`, obj);
  }

  insertar(obj: Categoria): Observable<Respuesta<number>> {
    return this.http.post<Respuesta<number>>(`${baseUrl}/Insertar`, obj);
  }

  modificar(obj: Categoria): Observable<Respuesta<number>> {
    return this.http.put<Respuesta<number>>(`${baseUrl}/Modificar`, obj);
  }

  eliminar(obj: Categoria): Observable<Respuesta<boolean>> {
    return this.http.delete<Respuesta<boolean>>(`${baseUrl}/Eliminar`, { body: obj });
  }
}
