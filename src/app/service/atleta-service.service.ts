import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { Atleta } from '../component/models/Atleta';

@Injectable({
  providedIn: 'root'
})
export class AtletaServiceService {

  private readonly API_URL =
    'http://127.0.0.1:8000/pessoa/';


  constructor(
    private http: HttpClient
  ) {}


  // ==========================================
  // LISTAR ATLETAS
  // ==========================================

  listarAtletas(): Observable<Atleta[]> {

    return this.http.get<Atleta[]>(
      this.API_URL
    );

  }


  // ==========================================
  // BUSCAR UM ATLETA
  // ==========================================

  listarAtleta(id: number): Observable<Atleta> {

    return this.http.get<Atleta>(
      `${this.API_URL}${id}/`
    );

  }


  // ==========================================
  // CADASTRAR ATLETA
  // ==========================================

  salvarAtleta(
    atleta: Atleta
  ): Observable<Atleta> {

    /*
     * NÃO enviamos idpessoa no cadastro.
     *
     * O banco/backend é quem cria o ID.
     */

    const dadosCadastro = {

      nome: atleta.nome,

      cpf: atleta.cpf,

      data_nascimento:
        atleta.data_nascimento,

      peso: atleta.peso,

      altura: atleta.altura,

      sexo: atleta.sexo,

      cep: atleta.cep,

      rua_logradouro:
        atleta.rua_logradouro,

      bairro: atleta.bairro,

      cidade: atleta.cidade,

      uf: atleta.uf

    };


    console.log(
      'DADOS ENVIADOS PARA O BACKEND:',
      dadosCadastro
    );


    return this.http.post<Atleta>(
      this.API_URL,
      dadosCadastro
    );

  }


  // ==========================================
  // ALTERAR ATLETA
  // ==========================================

  alterarAtleta(
    atleta: Atleta
  ): Observable<Atleta> {

    return this.http.put<Atleta>(
      `${this.API_URL}${atleta.idpessoa}/`,
      atleta
    );

  }


  // ==========================================
  // EXCLUIR ATLETA
  // ==========================================

  excluirAtleta(
    id: number
  ): Observable<void> {

    return this.http.delete<void>(
      `${this.API_URL}${id}/`
    );

  }


  // ==========================================
  // CALCULAR IDADE
  // ==========================================

  calcularIdade(
    dataNascimento: string
  ): number {

    if (!dataNascimento) {
      return 0;
    }


    const hoje = new Date();

    const nascimento =
      new Date(dataNascimento);


    let idade =
      hoje.getFullYear() -
      nascimento.getFullYear();


    const mes =
      hoje.getMonth() -
      nascimento.getMonth();


    if (
      mes < 0 ||
      (
        mes === 0 &&
        hoje.getDate() <
        nascimento.getDate()
      )
    ) {

      idade--;

    }


    return idade;

  }

}