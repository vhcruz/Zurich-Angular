import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormularioPoliza } from './formulario-poliza';

describe('FormularioPoliza', () => {
  let component: FormularioPoliza;
  let fixture: ComponentFixture<FormularioPoliza>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormularioPoliza]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FormularioPoliza);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
