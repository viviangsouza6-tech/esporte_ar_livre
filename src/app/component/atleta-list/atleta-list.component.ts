import { Component, OnInit, signal } from '@angular/core';
import { Atleta } from '../models/Atleta';
import { AtletaServiceService } from '../../service/atleta-service.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-atleta-list-component',
  standalone: true,
  imports: [],
  templateUrl: './atleta-list.component.html',
  styleUrl: './atleta-list.component.css'
})
export class AtletaListComponent implements OnInit {

  listaAtletas = signal<Atleta[]>([]);

  constructor(
    private listaService: AtletaServiceService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.listar();
  }

  listar(): void {

    this.listaService.listarAtletas().subscribe({

      next: (dadosAtletas) => {

        console.log('ATLETAS RECEBIDOS:', dadosAtletas);

        this.listaAtletas.set(
          [...dadosAtletas].sort((a, b) =>
            a.nome.localeCompare(b.nome)
          )
        );

      },

      error: (msgErro) => {
        console.log('ERRO AO LISTAR ATLETAS:', msgErro);
      }

    });
  }

  excluir(id: number): void {

    if (confirm('Deseja Excluir o Atleta?')) {

      this.listaService.excluirAtleta(id).subscribe({

        next: (resposta) => {

          console.log('Excluído com Sucesso!!!', resposta);

          this.listar();

        },

        error: (msgErro) => {
          console.log('ERRO AO EXCLUIR ATLETA:', msgErro);
        }

      });
    }
  }

  carregaDadosAtletaForm(atleta: Atleta): void {

    this.router.navigate([
      '/cadastroAtleta',
      atleta.id
    ]);

  }
}