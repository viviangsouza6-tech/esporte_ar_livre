import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import {
  provideHttpClientTesting,
  HttpTestingController
} from '@angular/common/http/testing';

import { Atleta } from '../models/Atleta';
import { AtletaServiceService } from '../../service/atleta-service.service';

describe('AtletaServiceService', () => {

  let service: AtletaServiceService;
  let httpMock: HttpTestingController;

  const baseUrl = 'http://127.0.0.1:8000/pessoa/';

  beforeEach(() => {

    TestBed.configureTestingModule({
      providers: [
        AtletaServiceService,
        provideHttpClient(),
        provideHttpClientTesting()
      ]
    });

    service = TestBed.inject(AtletaServiceService);
    httpMock = TestBed.inject(HttpTestingController);

  });

  afterEach(() => {
    httpMock.verify();
  });


  // TESTE CALCULAR IDADE
  it('deve calcular a idade corretamente', () => {

    const resultado = service.calcularIdade('1976-05-05');

    expect(resultado).toBe(50);

  });


  // TESTE GET
  it('deve retornar pessoas', () => {

    const atletasMock: Atleta[] = [

      {
        nome: 'João',
        cpf: '12345678910',
        sexo: 'M',
        cep: '49123123',
        rua_logradouro: 'Rua 1',
        bairro: 'Centro',
        cidade: 'Aracaju',
        uf: 'SE',
        data_nascimento: '2000-02-25',
        idpesssoa: 1,
        peso: 70,
        altura: 1.75
      },

      {
        nome: 'Maria',
        cpf: '11122233302',
        sexo: 'F',
        cep: '49123123',
        rua_logradouro: 'Rua 2',
        bairro: 'Centro',
        cidade: 'Aracaju',
        uf: 'SE',
        data_nascimento: '2010-02-20',
        idpesssoa: 2,
        peso: 60,
        altura: 1.65
      }

    ];


    service.listarAtletas().subscribe(atletas => {

      expect(atletas.length).toBe(2);
      expect(atletas[0].nome).toBe('João');
      expect(atletas[1].nome).toBe('Maria');

    });


    const request = httpMock.expectOne(baseUrl);

    expect(request.request.method).toBe('GET');

    request.flush(atletasMock);

  });


  // TESTE POST
  it('deve adicionar uma pessoa', () => {

    const atleta: Atleta = {

      nome: 'Maria Flor',
      cpf: '12345678910',
      sexo: 'M',
      cep: '49129123',
      bairro: 'Centro',
      cidade: 'Aracaju',
      uf: 'SE',
      data_nascimento: '2000-02-25',
      idpesssoa: 3,
      rua_logradouro: 'Rua Sei la',
      peso: 65,
      altura: 1.68

    };


    service.salvarAtleta(atleta).subscribe(res => {

      expect(res).toEqual(atleta);

    });


    const request = httpMock.expectOne(baseUrl);

    expect(request.request.method).toBe('POST');

    expect(request.request.body).toEqual(atleta);

    request.flush(atleta);

  });


  // TESTE EDITAR
  it('deve editar um atleta', () => {

    const atleta: Atleta = {

      nome: 'João Souza',
      cpf: '2345678910',
      sexo: 'M',
      cep: '49129123',
      bairro: 'Centro',
      cidade: 'Aracaju',
      uf: 'SE',
      data_nascimento: '2000-02-25',
      idpesssoa: 1,
      rua_logradouro: 'Rua Sei la',
      peso: 70,
      altura: 1.75

    };


    service.atualizarAtleta(atleta).subscribe(res => {

      expect(res).toEqual(atleta);

    });


    const request = httpMock.expectOne(
      `${baseUrl}${atleta.idpesssoa}`
    );


    expect(request.request.method).toBe('POST');

    expect(request.request.body).toEqual(atleta);

    request.flush(atleta);

  });


  // TESTE DELETE
  it('deve excluir um atleta', () => {

    const idpessoaParaExcluir = 1;


    service.excluirAtleta(idpessoaParaExcluir).subscribe();


    const request = httpMock.expectOne(
      `${baseUrl}/${idpessoaParaExcluir}`
    );


    expect(request.request.method).toBe('DELETE');

    request.flush(null);

  });

});