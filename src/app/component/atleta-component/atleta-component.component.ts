import { Component, ChangeDetectorRef } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';

import { AtletaListComponent } from '../atleta-list/atleta-list.component';
import { Atleta } from '../models/Atleta';
import { AtletaServiceService } from '../../service/atleta-service.service';

@Component({
  selector: 'app-atleta-component',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './atleta-component.component.html',
  styleUrl: './atleta-component.component.css'
})

export class AtletaComponentComponent {
  //DECLARANDO ATRIBUTOS
  nome = ''
  cpf = ''
  sexo = ''
  cep = ''
  rua_logradouro = ''
  bairro = ''
  cidade = ''
  uf = ''
  peso = 0.0
  altura = 0.0
  data_nascimento = ''

  idAtleta = 0
  editar = false

  //DECLARÇÃO DO CONSTRUTOR

  constructor(
    private atletaService: AtletaServiceService,
    private http: ActivatedRoute,
    private cdr: ChangeDetectorRef
  ) { }

  //DECLARAÇÃO DAS FUNÇÕES
  exibirDados() {
    console.log(this.nome, this.cpf, this.sexo, this.cep, this.rua_logradouro, this.bairro, this.cidade, this.uf)

    this.limparDados()
  }

  ngOnInit() {
    this.idAtleta = Number(this.http.snapshot.paramMap.get('id'))
    if (this.idAtleta > 0) {
      this.editar = true
      this.carregaDados(this.idAtleta)
    }
  }

  limparDados() {
    this.nome = ''
    this.cpf = ''
    this.sexo = ''
    this.cep = ''
    this.rua_logradouro = ''
    this.bairro = ''
    this.cidade = ''
    this.uf = ''
    this.peso = 0.0
    this.altura = 0.0
    this.data_nascimento = ''

  }

  carregaDados(idAtleta: number) {
    this.atletaService.listarAtleta(idAtleta)
      .subscribe({
        next: (dadosAtleta) => {
          this.nome = dadosAtleta.nome
          this.cpf = dadosAtleta.cpf
          this.sexo = dadosAtleta.sexo
          this.cep = dadosAtleta.cep
          this.rua_logradouro = dadosAtleta.rua_logradouro
          this.bairro = dadosAtleta.bairro
          this.cidade = dadosAtleta.cidade
          this.uf = dadosAtleta.uf
          this.peso = dadosAtleta.peso
          this.altura = dadosAtleta.altura
          this.data_nascimento = dadosAtleta.data_nascimento

          // EXECUTA A DETECÇÂO DE ALTERAR MANUALMENTE
          this.cdr.detectChanges()
        },
        error: (msgErro) => {
          console.log('ERRO AO LISTAR ATLETA', msgErro)
        }
      })
  }

  enviarDadosAtleta() {
    const atleta = new Atleta()
    atleta.nome = this.nome
    atleta.cpf = String(this.cpf)
    atleta.sexo = this.sexo
    atleta.cep = String(this.cep)
    atleta.rua_logradouro = this.rua_logradouro
    atleta.bairro = this.bairro
    atleta.cidade = this.cidade
    atleta.uf = this.uf
    atleta.peso = this.peso
    atleta.altura = this.altura
    atleta.data_nascimento = this.data_nascimento

    atleta.data_nascimento = this.data_nascimento !== '' ? this.data_nascimento : '2000-01-01'


    if (this.editar) {
      atleta.id = this.idAtleta

      this.atletaService.atualizarAtleta(atleta)
        .subscribe({
          next: (resposta) => {
            console.log(resposta)
          },
          error: (msgErro) => {
            console.log(msgErro)
          }
        })

    } else {
      this.atletaService.salvarAtleta(atleta)
        .subscribe({
          next: (resposta) => {
            console.log(resposta)
          },
          error: (msgErro) => {
            console.log(msgErro)
          }
        })
    }


    this.limparDados()

  }
}
