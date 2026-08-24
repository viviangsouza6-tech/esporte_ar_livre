import { Injectable } from '@angular/core';
import { Atleta } from '../component/models/Atleta';
import { HttpClient } from '@angular/common/http'
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})

export class AtletaServiceService {

    constructor(private http: HttpClient) { }

    listarAtletas(): Observable<Atleta[]> {
        const urlApi = `https://6a7f6d923183f5fd884b1a61.mockapi.io/esportearlivre/atleta`
        return this.http.get<Atleta[]>(urlApi)
    }

    listarAtleta(idAtleta: number): Observable<Atleta> {
        const urlApi = `https://6a7f6d923183f5fd884b1a61.mockapi.io/esportearlivre/atleta/${idAtleta}`
        return this.http.get<Atleta>(urlApi)
    }

    salvarAtleta(atleta: Atleta): Observable<Atleta> {
        const urlApi = `https://6a7f6d923183f5fd884b1a61.mockapi.io/esportearlivre/atleta`
        return this.http.post<Atleta>(urlApi, atleta)
    }

    excluirAtleta(idAtleta: number): Observable<Atleta> {
        const urlApi = `https://6a7f6d923183f5fd884b1a61.mockapi.io/esportearlivre/atleta/${idAtleta}`
        return this.http.delete<Atleta>(urlApi)
    }

    alterarAtleta(atleta: Atleta): Observable<Atleta> {
        const urlApi = `https://6a84898853754283b0b898a3.mockapi.io/api/v1/atleta/${atleta.id}`

        return this.http.post<Atleta>(urlApi, atleta)
    }

     //CALCULA A IDADE DO ATLETA
  calcularIdade(datanascimento: string): number {
    const nascimento = new Date(datanascimento + "T00:00:00")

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


  