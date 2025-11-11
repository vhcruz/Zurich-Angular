import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Createpoliza } from './createpoliza';

describe('Createpoliza', () => {
  let component: Createpoliza;
  let fixture: ComponentFixture<Createpoliza>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Createpoliza]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Createpoliza);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
