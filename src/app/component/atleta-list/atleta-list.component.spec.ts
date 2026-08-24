import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AtletaComponentComponent } from '../atleta-component/atleta-component.component';

import { AtletaServiceService } from '../../service/atleta-service.service';

describe('AtletaListComponent', () => {
  let component: AtletaComponentComponent;
  let fixture: ComponentFixture<AtletaComponentComponent>;

  let service: AtletaServiceService

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AtletaComponentComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(AtletaComponentComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();

    service = TestBed.inject(AtletaServiceService)
  });


  it('deve calcular a idade corretamente', ()=> {
    const resultado = service.calcularIdade('1976-05-05');

    expect(resultado).toBe(50)
  })
});;