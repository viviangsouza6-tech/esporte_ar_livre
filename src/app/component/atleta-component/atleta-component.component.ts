import { Component, ChangeDetectorRef, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';

import { Atleta } from '../models/Atleta';
import { AtletaServiceService } from '../../service/atleta-service.service';

@Component({
  selector: 'app-atleta-component',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './atleta-component.component.html',
  styleUrl: './atleta-component.component.css'
})
export class AtletaComponentComponent implements OnInit {

  nome = '';
  cpf = '';
  sexo = '';
  cep = '';
  rua_logradouro = '';
  bairro = '';
  cidade = '';
  uf = '';
  peso = 0.0;
  altura = 0.0;
  data_nascimento = '';

  idAtleta = 0;
  editar = false;

  constructor(
    private atletaService: AtletaServiceService,
    private route: ActivatedRoute,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {
    this.idAtleta = Number(this.route.snapshot.paramMap.get('id'));

    if (this.idAtleta > 0) {
      this.editar = true;
      this.carregaDados(this.idAtleta);
    }
  }

  limparDados() {
    this.nome = '';
    this.cpf = '';
    this.sexo = '';
    this.cep = '';
    this.rua_logradouro = '';
    this.bairro = '';
    this.cidade = '';
    this.uf = '';
    this.peso = 0.0;
    this.altura = 0.0;
    this.data_nascimento = '';
  }

  carregaDados(idAtleta: number) {
    this.atletaService.listarAtleta(idAtleta).subscribe({
      next: (dadosAtleta) => {

        this.nome = dadosAtleta.nome;
        this.cpf = dadosAtleta.cpf;
        this.sexo = dadosAtleta.sexo;
        this.cep = dadosAtleta.cep;
        this.rua_logradouro = dadosAtleta.rua_logradouro;
        this.bairro = dadosAtleta.bairro;
        this.cidade = dadosAtleta.cidade;
        this.uf = dadosAtleta.uf;
        this.peso = dadosAtleta.peso;
        this.altura = dadosAtleta.altura;
        this.data_nascimento = dadosAtleta.data_nascimento;

        this.cdr.detectChanges();
      },

      error: (msgErro) => {
        console.log('ERRO AO LISTAR ATLETA', msgErro);
      }
    });
  }

  enviarDadosAtleta() {

    const atleta = new Atleta();

    atleta.nome = this.nome;
    atleta.cpf = String(this.cpf);
    atleta.sexo = this.sexo;
    atleta.cep = String(this.cep);
    atleta.rua_logradouro = this.rua_logradouro;
    atleta.bairro = this.bairro;
    atleta.cidade = this.cidade;
    atleta.uf = this.uf;
    atleta.peso = this.peso;
    atleta.altura = this.altura;

    // Mantém a data digitada
    atleta.data_nascimento = this.data_nascimento;

    if (this.editar) {

      atleta.id = this.idAtleta;

      this.atletaService.atualizarAtleta(atleta).subscribe({
        next: (resposta) => {
          console.log('ATLETA ATUALIZADO:', resposta);
          this.limparDados();
        },

        error: (msgErro) => {
          console.log('ERRO AO ATUALIZAR ATLETA:', msgErro);
        }
      });

    } else {

      this.atletaService.salvarAtleta(atleta).subscribe({
        next: (resposta) => {
          console.log('ATLETA SALVO:', resposta);
          this.limparDados();
        },

        error: (msgErro) => {
          console.log('ERRO AO SALVAR ATLETA:', msgErro);
        }
      });
    }
  }
}