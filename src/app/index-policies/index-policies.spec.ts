import { ComponentFixture, TestBed } from '@angular/core/testing';

import { IndexPolicies } from './index-policies';

describe('IndexPolicies', () => {
  let component: IndexPolicies;
  let fixture: ComponentFixture<IndexPolicies>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IndexPolicies]
    })
    .compileComponents();

    fixture = TestBed.createComponent(IndexPolicies);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
