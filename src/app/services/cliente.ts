import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { Cliente } from '../models/cliente';
import { Respuesta } from '../models/respuesta';

const baseUrl = `${environment.baseUrl}/Cliente`;

@Injectable({
  providedIn: 'root',
})
export class ClienteService {
  private http = inject(HttpClient);

  listar(): Observable<Respuesta<Cliente[]>> {
    return this.http.get<Respuesta<Cliente[]>>(`${baseUrl}/Listar`);
  }

  obtener(obj: Cliente): Observable<Respuesta<Cliente[]>> {
    return this.http.post<Respuesta<Cliente[]>>(`${baseUrl}/Obtener`, obj);
  }

  buscar(obj: Cliente): Observable<Respuesta<Cliente>> {
    return this.http.post<Respuesta<Cliente>>(`${baseUrl}/Buscar`, obj);
  }

  insertar(obj: Cliente): Observable<Respuesta<number>> {
    return this.http.post<Respuesta<number>>(`${baseUrl}/Insertar`, obj);
  }

  modificar(obj: Cliente): Observable<Respuesta<number>> {
    return this.http.put<Respuesta<number>>(`${baseUrl}/Modificar`, obj);
  }

  eliminar(obj: Cliente): Observable<Respuesta<boolean>> {
    return this.http.delete<Respuesta<boolean>>(`${baseUrl}/Eliminar`, { body: obj });
  }
}
