import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';

import { AtletaComponentComponent } from '../atleta-component/atleta-component.component';

import { Atleta } from '../models/Atleta';

import { AtletaServiceService } from '../../service/atleta-service.service';

import { provideHttpClientTesting, HttpTestingController } from '@angular/common/http/testing';

import { AtletaListComponent } from './atleta-list.component';

describe(' AtletaServiceService', () => {
  let service:  AtletaServiceService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        AtletaServiceService,
      provideHttpClient(),
      provideHttpClientTesting
      ]
    })

    service = TestBed.inject( AtletaServiceService);

    httpMock = TestBed.inject(HttpTestingController)
  });


  it('deve calcular a idade corretamente', ()=> {
    const resultado = service.calcularIdade('1976-05-05');

    expect(resultado).toBe(50)
  })
  it('Deve retornar pessoas', () => {

    const atletasMock: Atleta []= [
        {
          "nome": "João",
          "cpf": 12345678910,
          "sexo": "M",
          "cep": 49123123,
          "ruaLogradouro": "rua_logradouro 1",
          "bairro": "Centro",
          "cidade": "Aracaju",
          "uf": "Se",
          "dataNascimento": "2000-02-25",
          "id": 1,
        },
        {
          "nome": "Maria",
        "cpf": 11122233302,
        "sexo": "F",
        "cep": 49123123,
        "ruaLogradouro": "rua_logradouro 2",
        "bairro": "Centro",
        "cidade": "Aracaju",
        "uf": "Se",
        "dataNascimento": "2010-02-20",
        "id": 2,
        }
]
service.listarAtletas().subscribe(atleta=>{
  expect(atletasMock.length).toBe(2)
  expect(atletasMock[0].nome).toBe('João')
  expect(atletasMock[1].nome).toBe('Maria')
})
//const request = httpMock.expectOne('http://localhost:4200/cadastroatleta'
const request = httpMock.expectOne('https://6a835ba6cb486d243403a4b5.mockapi.io/api/v1/apiv1​​​​')
  


expect(request.request.method).toBe('GET')

request.flush(atletasMock)
})

  // DELETE
  it('deve excluir um atleta', () => {

    service.excluirAtleta(1).subscribe();


    const request = httpMock.expectOne(
      'https://6a7f6d923183f5fd884b1a61.mockapi.io/esportearlivre/atleta/1'
    );


    expect(request.request.method).toBe('DELETE');


    request.flush(null);

  });



});