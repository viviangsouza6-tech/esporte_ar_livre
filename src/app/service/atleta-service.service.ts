
    import { Injectable,inject } from '@angular/core';
import { Atleta } from '../component/models/Atleta';
import { HttpClient } from '@angular/common/http'
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AtletaServiceService {

  private http = inject(HttpClient)
  private readonly urlApi = 'http://127.0.0.1:8000/pessoa/'

  listarAtletas(): Observable<Atleta[]> {
    return this.http.get<Atleta[]>(this.urlApi)
  }

  listarAtleta(idAtleta: number): Observable<Atleta> {
    return this.http.get<Atleta>(
      `${this.urlApi}${idAtleta}`
    )
  }

  salvarAtleta(atleta: Atleta): Observable<Atleta> {
    return this.http.post<Atleta>(
      this.urlApi,
      atleta
    )
  }

  atualizarAtleta(atleta: Atleta): Observable<Atleta> {
    return this.http.put<Atleta>(
      `${this.urlApi}${atleta.id}`,
      atleta
    )
  }

  excluirAtleta(idAtleta: number): Observable<{ Mensagem: string }> {
    return this.http.delete<{ Mensagem: string }>(
      `${this.urlApi}${idAtleta}`
    )
  }

   //CALCULA A IDADE DO ATLETA
   calcularIdade(data_nascimento: string): number {
    const nascimento = new Date(data_nascimento + "T00:00:00")

    //PEGA A DATA ATUAL
    const hoje = new Date()

     //CALCULA A IDADE INICIAL
    //PEGA O ANO ATUAL E DIMINUI O ANO DE NASCIMENTO

    let idade = hoje.getFullYear() - nascimento.getFullYear()
    
    //VERIFICA SE A PESSOA FEZ ANIVERSÁRIO ESSE ANO
    if (
      //VERIFICA SE O MÊS ATUAL É ANTES DO MÊS DO NASCIMETO
      hoje.getMonth() < nascimento.getMonth() ||

      //SE FOR O MESMO MÊS, VERIFICA O DIA
      (
        hoje.getMonth() === nascimento.getMonth() &&
        hoje.getDate() < nascimento.getDate()
      )
    ) {

      //SE AINDA NÃO FEZ ANIVERSÁRIO, DIMINUI 1 ANO
      idade--
    }

    //DEVOLVE A IDADE QUE FOI CALCULADA
    return idade
  }
}





/*DECLARANDO ARRAY atletas
  private atletas: Atleta[] = []

      //DECLARANDO DAS FUNÇÕES DE MANIPULAÇÃO DO ARRAY
      //ADICIONANDO ELEMENTO 
      adicionarAtleta(atleta: Atleta){
        //ARRRRRRRRRMENGUE PARA GERAR ID 
        atleta.id = this.atletas.length +1
        this.atletas.push(atleta)
      }

      //LISTAR ELEMENTOS 
      listarAtletas(){
        console.table(this.atletas)

        return this.atletas
      }

     //REMOVER ELEMENTO 
  removerElemento(idAtleta: number){
    this.atletas = this.atletas.filter(elem=>elem.id !== idAtleta)
  }

  //REMOVER ELEMENTO2
  removerElemento2(atleta: Atleta){
    let posArray = this.atletas.findIndex(elem=>elem.id !== atleta.id)
    this.atletas.splice(1, posArray)
  }

  //ALTERANDO ELEMENTO DO ARRAY 
  alterarElemento(atleta: Atleta){
    let posArray = this.atletas.findIndex(elem=>elem.id !== atleta.id)
    this.atletas[posArray] = atleta
  } */


  