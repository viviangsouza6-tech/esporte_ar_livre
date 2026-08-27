import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Atleta } from '../component/models/Atleta';

@Injectable({
  providedIn: 'root'
})
export class AtletaServiceService {

  // Defina a URL base centralizada
  private readonly API_URL = 'https://6a84898853754283b0b898a3.mockapi.io/api/v1/atleta';

  constructor(private http: HttpClient) { }

  calcularIdade(dataNascimento: string): number {
    const hoje = new Date();
    const nascimento = new Date(dataNascimento);
    let idade = hoje.getFullYear() - nascimento.getFullYear();
    const m = hoje.getMonth() - nascimento.getMonth();

    if (m < 0 || (m === 0 && hoje.getDate() < nascimento.getDate())) {
      idade--;
    }
    return idade;
  }

  listarAtletas(): Observable<Atleta[]> {
    return this.http.get<Atleta[]>(this.API_URL);
  }

  salvarAtleta(atleta: Atleta): Observable<Atleta> {
    return this.http.post<Atleta>(this.API_URL, atleta);
  }

  alterarAtleta(atleta: Atleta): Observable<Atleta> {
    // Garanta que está passando o ID na URL para o método PUT
    return this.http.put<Atleta>(`${this.API_URL}/${atleta.id}`, atleta);
  }

  excluirAtleta(id: number): Observable<void> {
    // Garanta que está passando o ID na URL para o método DELETE
    return this.http.delete<void>(`${this.API_URL}/${id}`);
  }
}