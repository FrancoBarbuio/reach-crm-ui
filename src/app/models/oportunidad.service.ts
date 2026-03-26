import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Oportunidad, OportunidadRegistro } from './oportunidad.model'; 

@Injectable({
  providedIn: 'root'
})
export class OportunidadService {

  private apiUrl = 'http://localhost:8080/api/oportunidades';

  constructor(private http: HttpClient) { }

  obtenerOportunidades(): Observable<Oportunidad[]> {
    return this.http.get<Oportunidad[]>(this.apiUrl);
  }

  registrarOportunidad(nuevaOportunidad: OportunidadRegistro): Observable<Oportunidad> {
    return this.http.post<Oportunidad>(this.apiUrl, nuevaOportunidad);
  }

  actualizarEtapa(id: number, nuevaEtapa: string): Observable<Oportunidad> {
    return this.http.put<Oportunidad>(`${this.apiUrl}/${id}/etapa?etapa=${nuevaEtapa}`, {});
  }

  

}