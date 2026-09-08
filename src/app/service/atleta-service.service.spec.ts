import { TestBed } from '@angular/core/testing';

import {
  HttpTestingController,
  provideHttpClientTesting
} from '@angular/common/http/testing';

import {
  provideHttpClient
} from '@angular/common/http';

import {
  AtletaServiceService
} from './atleta-service.service';

import {
  Atleta
} from '../component/models/Atleta';


describe('AtletaServiceService', () => {

  let service: AtletaServiceService;

  let httpMock: HttpTestingController;


  const API_URL =
    'http://127.0.0.1:8000/pessoa/';


  beforeEach(() => {

    TestBed.configureTestingModule({

      providers: [

        AtletaServiceService,

        provideHttpClient(),

        provideHttpClientTesting()

      ]

    });


    service =
      TestBed.inject(
        AtletaServiceService
      );


    httpMock =
      TestBed.inject(
        HttpTestingController
      );

  });


  afterEach(() => {

    httpMock.verify();

  });


  it(
    'deve criar o serviço',
    () => {

      expect(service)
        .toBeTruthy();

    }
  );


  it(
    'deve listar os atletas',
    () => {

      const atletas:
        Atleta[] = [];


      service
        .listarAtletas()
        .subscribe(
          (resposta) => {

            expect(resposta)
              .toEqual(atletas);

          }
        );


      const requisicao =
        httpMock.expectOne(
          API_URL
        );


      expect(
        requisicao.request.method
      )
        .toBe('GET');


      requisicao.flush(
        atletas
      );

    }
  );


  it(
    'deve salvar um atleta',
    () => {

      const atleta =
        new Atleta();


      atleta.nome =
        'João da Silva';

      atleta.cpf =
        '12345678900';

      atleta.sexo =
        'M';

      atleta.cep =
        '49000000';

      atleta.rua_logradouro =
        'Rua A';

      atleta.bairro =
        'Centro';

      atleta.cidade =
        'Aracaju';

      atleta.uf =
        'SE';

      atleta.peso =
        70;

      atleta.altura =
        1.75;

      atleta.data_nascimento =
        '2000-01-01';


      service
        .salvarAtleta(atleta)
        .subscribe(
          (resposta) => {

            expect(resposta)
              .toEqual(atleta);

          }
        );


      const requisicao =
        httpMock.expectOne(
          API_URL
        );


      expect(
        requisicao.request.method
      )
        .toBe('POST');


      expect(
        requisicao.request.body
      )
        .toEqual(atleta);


      requisicao.flush(
        atleta
      );

    }
  );


  it(
    'deve calcular a idade',
    () => {

      const idade =
        service.calcularIdade(
          '2000-01-01'
        );


      expect(idade)
        .toBeGreaterThanOrEqual(25);

    }
  );

});