import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { TipoCedula } from '../models/tipoCedula';
import { Respuesta } from '../models/respuesta';

const baseUrl = `${environment.baseUrl}/TipoCedula`;

@Injectable({
  providedIn: 'root',
})
export class TipoCedulaService {
  private http = inject(HttpClient);

  listar(): Observable<Respuesta<TipoCedula[]>> {
    return this.http.get<Respuesta<TipoCedula[]>>(`${baseUrl}/Listar`);
  }

  obtener(obj: TipoCedula): Observable<Respuesta<TipoCedula[]>> {
    return this.http.post<Respuesta<TipoCedula[]>>(`${baseUrl}/Obtener`, obj);
  }

  buscar(obj: TipoCedula): Observable<Respuesta<TipoCedula>> {
    return this.http.post<Respuesta<TipoCedula>>(`${baseUrl}/Buscar`, obj);
  }

  insertar(obj: TipoCedula): Observable<Respuesta<number>> {
    return this.http.post<Respuesta<number>>(`${baseUrl}/Insertar`, obj);
  }

  modificar(obj: TipoCedula): Observable<Respuesta<number>> {
    return this.http.put<Respuesta<number>>(`${baseUrl}/Modificar`, obj);
  }

  eliminar(obj: TipoCedula): Observable<Respuesta<boolean>> {
    return this.http.delete<Respuesta<boolean>>(`${baseUrl}/Eliminar`, { body: obj });
  }
}
