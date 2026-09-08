import {
  Component,
  OnInit,
  signal
} from '@angular/core';

import { CommonModule } from '@angular/common';

import { Router } from '@angular/router';

import { Atleta } from '../models/Atleta';

import {
  AtletaServiceService
} from '../../service/atleta-service.service';


@Component({
  selector: 'app-atleta-list',

  standalone: true,

  imports: [
    CommonModule
  ],

  templateUrl:
    './atleta-list.component.html',

  styleUrl:
    './atleta-list.component.css'
})


export class AtletaListComponent
  implements OnInit {


  listaAtletas =
    signal<Atleta[]>([]);


  constructor(

    private atletaService:
      AtletaServiceService,

    private router:
      Router

  ) {}


  // ==========================================
  // INICIALIZAÇÃO
  // ==========================================

  ngOnInit(): void {

    this.listar();

  }


  // ==========================================
  // LISTAR
  // ==========================================

  listar(): void {

    this.atletaService
      .listarAtletas()
      .subscribe({

        next: (dados) => {

          console.log(
            'ATLETAS RECEBIDOS:',
            dados
          );


          dados.sort(
            (a, b) =>
              a.nome.localeCompare(b.nome)
          );


          this.listaAtletas.set(
            dados
          );

        },


        error: (erro) => {

          console.error(
            'ERRO AO LISTAR ATLETAS:',
            erro
          );

        }

      });

  }


  // ==========================================
  // IDADE
  // ==========================================

  calcularIdade(
    dataNascimento: string
  ): number {

    return this.atletaService
      .calcularIdade(
        dataNascimento
      );

  }


  // ==========================================
  // EDITAR
  // ==========================================

  editarAtleta(
    id: number
  ): void {

    this.router.navigate([
      '/atleta',
      id
    ]);

  }


  // ==========================================
  // EXCLUIR
  // ==========================================

  excluirAtleta(
    id: number
  ): void {


    const confirmar =
      confirm(
        'Deseja realmente excluir este atleta?'
      );


    if (!confirmar) {

      return;

    }


    this.atletaService
      .excluirAtleta(id)
      .subscribe({

        next: () => {

          alert(
            'Atleta excluído com sucesso!'
          );


          this.listar();

        },


        error: (erro) => {

          console.error(
            'ERRO AO EXCLUIR ATLETA:',
            erro
          );


          alert(
            'Erro ao excluir atleta.'
          );

        }

      });

  }

}