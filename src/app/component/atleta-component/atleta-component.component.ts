import {
  Component,
  ChangeDetectorRef,
  OnInit
} from '@angular/core';

import { FormsModule } from '@angular/forms';

import { ActivatedRoute } from '@angular/router';

import { Atleta } from '../models/Atleta';

import {
  AtletaServiceService
} from '../../service/atleta-service.service';


@Component({
  selector: 'app-atleta-component',

  standalone: true,

  imports: [
    FormsModule
  ],

  templateUrl:
    './atleta-component.component.html',

  styleUrl:
    './atleta-component.component.css'
})


export class AtletaComponentComponent
  implements OnInit {


  nome: string = '';

  cpf: string = '';

  sexo: string = '';

  cep: string = '';

  rua_logradouro: string = '';

  bairro: string = '';

  cidade: string = '';

  uf: string = '';

  peso: number = 0;

  altura: number = 0;

  data_nascimento: string = '';


  idAtleta: number = 0;

  editar: boolean = false;


  constructor(

    private atletaService:
      AtletaServiceService,

    private route:
      ActivatedRoute,

    private cdr:
      ChangeDetectorRef

  ) {}


  // ==========================================
  // INICIALIZAÇÃO
  // ==========================================

  ngOnInit(): void {

    this.idAtleta =
      Number(
        this.route.snapshot.paramMap.get('id')
      );


    if (this.idAtleta > 0) {

      this.editar = true;

      this.carregaDados(
        this.idAtleta
      );

    }

  }


  // ==========================================
  // LIMPAR FORMULÁRIO
  // ==========================================

  limparDados(): void {

    this.nome = '';

    this.cpf = '';

    this.sexo = '';

    this.cep = '';

    this.rua_logradouro = '';

    this.bairro = '';

    this.cidade = '';

    this.uf = '';

    this.peso = 0;

    this.altura = 0;

    this.data_nascimento = '';

  }


  // ==========================================
  // CARREGAR ATLETA PARA ALTERAÇÃO
  // ==========================================

  carregaDados(
    idAtleta: number
  ): void {

    this.atletaService
      .listarAtleta(idAtleta)
      .subscribe({

        next: (dadosAtleta) => {

          console.log(
            'ATLETA CARREGADO:',
            dadosAtleta
          );


          this.nome =
            dadosAtleta.nome;

          this.cpf =
            dadosAtleta.cpf;

          this.sexo =
            dadosAtleta.sexo;

          this.cep =
            dadosAtleta.cep;

          this.rua_logradouro =
            dadosAtleta.rua_logradouro;

          this.bairro =
            dadosAtleta.bairro;

          this.cidade =
            dadosAtleta.cidade;

          this.uf =
            dadosAtleta.uf;

          this.peso =
            dadosAtleta.peso;

          this.altura =
            dadosAtleta.altura;

          this.data_nascimento =
            dadosAtleta.data_nascimento;


          this.cdr.detectChanges();

        },


        error: (erro) => {

          console.error(
            'ERRO AO CARREGAR ATLETA:',
            erro
          );

        }

      });

  }


  // ==========================================
  // CADASTRAR / ALTERAR
  // ==========================================

  enviarDadosAtleta(): void {


    const atleta =
      new Atleta();


    atleta.nome =
      this.nome;

    atleta.cpf =
      this.cpf;

    atleta.data_nascimento =
      this.data_nascimento;

    atleta.peso =
      Number(this.peso);

    atleta.altura =
      Number(this.altura);

    atleta.sexo =
      this.sexo;

    atleta.cep =
      this.cep;

    atleta.rua_logradouro =
      this.rua_logradouro;

    atleta.bairro =
      this.bairro;

    atleta.cidade =
      this.cidade;

    atleta.uf =
      this.uf;


    console.log(
      'ATLETA QUE SERÁ ENVIADO:',
      atleta
    );


    // ========================================
    // ALTERAR
    // ========================================

    if (this.editar) {


      atleta.idpessoa =
        this.idAtleta;


      this.atletaService
        .alterarAtleta(atleta)
        .subscribe({

          next: (resposta) => {

            console.log(
              'ATLETA ALTERADO:',
              resposta
            );


            alert(
              'Atleta alterado com sucesso!'
            );

          },


          error: (erro) => {

            console.error(
              'ERRO AO ALTERAR ATLETA:',
              erro
            );

            console.error(
              'STATUS:',
              erro.status
            );

            console.error(
              'MENSAGEM:',
              erro.message
            );

            console.error(
              'ERRO DA API:',
              erro.error
            );


            alert(
              'Erro ao alterar atleta.\n\n' +
              'Status: ' +
              erro.status
            );

          }

        });


      return;

    }


    // ========================================
    // CADASTRAR
    // ========================================

    this.atletaService
      .salvarAtleta(atleta)
      .subscribe({

        next: (resposta) => {

          console.log(
            'ATLETA CADASTRADO:',
            resposta
          );


          alert(
            'Atleta cadastrado com sucesso!'
          );


          this.limparDados();

        },


        error: (erro) => {

          console.error('ERRO AO CADASTRAR ATLETA:', erro);
        
          console.error('STATUS:', erro.status);
        
          console.error('ERRO DA API:', erro.error);
        
          console.error('DETAIL:', erro.error?.detail);
        
          alert(
            'Erro ao cadastrar atleta.\n\n' +
            'Status: ' + erro.status +
            '\n\n' +
            'Detalhes: ' +
            JSON.stringify(erro.error?.detail)
          );
        
        }

      });

  }

}