import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MenuComponentComponent } from './menu-component.component';
import { provideRouter } from '@angular/router';

describe('MenuComponentComponent', () => {
  let component: MenuComponentComponent;
  let fixture: ComponentFixture<MenuComponentComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MenuComponentComponent],
      providers: [
        provideRouter([])
      ]
    }).compileComponents();
    
    fixture = TestBed.createComponent(MenuComponentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});