import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditarCustomer } from './editar-customer';

describe('EditarCustomer', () => {
  let component: EditarCustomer;
  let fixture: ComponentFixture<EditarCustomer>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EditarCustomer]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EditarCustomer);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
