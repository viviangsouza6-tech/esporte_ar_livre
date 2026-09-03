import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting, HttpTestingController } from '@angular/common/http/testing';
import { Atleta } from '../models/Atleta';
import { AtletaServiceService } from '../../service/atleta-service.service';

describe('AtletaServiceService', () => {
  let service: AtletaServiceService;
  let httpMock: HttpTestingController;

  // Alinhado com a URL real disparada pelo seu serviço
const baseUrl = 'https://6a7f6d923183f5fd884b1a61.mockapi.io/esportearlivre/atleta';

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
    // Garante que não há requisições pendentes sem resposta
    httpMock.verify();
  });

  // CALCULAR
  it('deve calcular a idade corretamente', () => {
    const resultado = service.calcularIdade('1976-05-05');
    expect(resultado).toBe(50);
  });

  // GET
  it('Deve retornar pessoas', () => {
    const atletasMock: Atleta[] = [
      {
        nome: "João",
        cpf: 12345678910,
        sexo: "M",
        cep: 49123123,
        ruaLogradouro: "rua_logradouro 1",
        bairro: "Centro",
        cidade: "Aracaju",
        uf: "Se",
        data_nascimento: "2000-02-25",
        id: 1,
      },
      {
        nome: "Maria",
        cpf: 11122233302,
        sexo: "F",
        cep: 49123123,
        ruaLogradouro: "rua_logradouro 2",
        bairro: "Centro",
        cidade: "Aracaju",
        uf: "Se",
        data_nascimento: "2010-02-20",
        id: 2,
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

  // POST
  it('deve adicionar uma pessoa', () => {
    const atleta: Atleta = {
      nome: "Maria Flor",
      cpf: 12345678910,
      sexo: "M",
      cep: 49129123,
      bairro: "Centro",
      cidade: "Aracaju",
      uf: "Se",
      data_nascimento: "2000-02-25",
      id: 3,
      rua_logradouro: "Rua Sei lá da quantas"
    };

    service.salvarAtleta(atleta).subscribe(res => {
      expect(res).toEqual(atleta);
    });

    const request = httpMock.expectOne(baseUrl);
    expect(request.request.method).toBe('POST');
    expect(request.request.body).toEqual(atleta);
    request.flush(atleta);
  });

  // PUT / EDITAR
it('deve editar um atleta', () => {
  const atleta: Atleta = {
    nome: "João Souza",
    cpf: '2345678910',
    sexo: "M",
    cep: '49129123',
    bairro: "Centro",
    cidade: "Aracaju",
    uf: "Se",
    data_nascimento: "2000-02-25",
    id: 1,
    rua_logradouro: "Rua Sei lá da quantas"
  };

  service.atualizarAtleta(atleta).subscribe(atletas => {
    expect(atletas).toEqual(atleta);
  });

  // URL exata disparada pelo service (com o ID /1 no final)
  const request = httpMock.expectOne(`https://6a84898853754283b0b898a3.mockapi.io/api/v1/atleta/${atleta.id}`);

  expect(request.request.method).toBe('POST');
  expect(request.request.body).toEqual(atleta);

  request.flush(atleta);
});

  // DELETE
  it('deve excluir um atleta', () => {
    const idParaExcluir = 1;

    service.excluirAtleta(idParaExcluir).subscribe();

    // Adicionado /1 ao final da URL por se tratar de exclusão com ID
    const request = httpMock.expectOne(`${baseUrl}/${idParaExcluir}`);
    expect(request.request.method).toBe('DELETE');
    request.flush(null);
  });
});