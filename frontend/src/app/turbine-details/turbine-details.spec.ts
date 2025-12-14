import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TurbineDetails } from './turbine-details';

describe('TurbineDetails', () => {
  let component: TurbineDetails;
  let fixture: ComponentFixture<TurbineDetails>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TurbineDetails]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TurbineDetails);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
