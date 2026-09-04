import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Atleta } from '../component/models/Atleta';

@Injectable({
  providedIn: 'root'
})
export class AtletaServiceService {

  private http = inject(HttpClient);

  private readonly urlApi = 'http://127.0.0.1:8000/pessoa/';

  // LISTAR TODOS OS ATLETAS
  listarAtletas(): Observable<Atleta[]> {
    return this.http.get<Atleta[]>(this.urlApi);
  }

  // BUSCAR UM ATLETA PELO ID
  listarAtleta(id: number): Observable<Atleta> {
    return this.http.get<Atleta>(`${this.urlApi}${id}/`);
  }

  // CADASTRAR ATLETA
  salvarAtleta(atleta: Atleta): Observable<Atleta> {
    return this.http.post<Atleta>(this.urlApi, atleta);
  }

  // ATUALIZAR ATLETA
  atualizarAtleta(atleta: Atleta): Observable<Atleta> {
    return this.http.put<Atleta>(
      `${this.urlApi}${atleta.id}/`,
      atleta
    );
  }

  // EXCLUIR ATLETA
  excluirAtleta(id: number): Observable<any> {
    return this.http.delete(
      `${this.urlApi}${id}/`
    );
  }
}