import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormularioCustomer } from './formulario-customer';

describe('FormularioCustomer', () => {
  let component: FormularioCustomer;
  let fixture: ComponentFixture<FormularioCustomer>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormularioCustomer]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FormularioCustomer);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
