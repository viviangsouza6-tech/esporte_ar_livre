import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CorridaComponent } from './corrida.component';
import { CorridaService } from '../../service/corrida.service';


describe('CorridaComponent', () => {

  let component: CorridaComponent;

  let fixture: ComponentFixture<CorridaComponent>;


  // MOCK DO SERVIÇO
  const corridaServiceMock = {

    // Retorna um ARRAY
    listarCorrida: () => {

      return [
        {
          idpessoacorrida: 1,
          descricao: 'Corrida de Aracaju',
          data: '2026-09-10',
          distancia: 5
        },

        {
          idpessoacorrida: 2,
          descricao: 'Corrida SENAI',
          data: '2026-10-15',
          distancia: 10
        }
      ];

    }

  };


  beforeEach(async () => {

    await TestBed.configureTestingModule({

      imports: [
        CorridaComponent
      ],

      providers: [

        {
          provide: CorridaService,
          useValue: corridaServiceMock
        }

      ]

    })
    .compileComponents();


    fixture = TestBed.createComponent(CorridaComponent);

    component = fixture.componentInstance;

    fixture.detectChanges();

  });


  // TESTE DE CRIAÇÃO
  it('deve criar o componente', () => {

    expect(component).toBeTruthy();

  });


  // TESTE DE LISTAGEM
  it('deve listar as corridas', () => {

    const corridas = corridaServiceMock.listarCorrida();

    expect(corridas.length).toBe(2);

    expect(corridas[0].descricao)
      .toBe('Corrida de Aracaju');

    expect(corridas[1].descricao)
      .toBe('Corrida SENAI');

  });

});