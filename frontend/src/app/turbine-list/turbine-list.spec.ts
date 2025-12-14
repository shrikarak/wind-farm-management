import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TurbineList } from './turbine-list';

describe('TurbineList', () => {
  let component: TurbineList;
  let fixture: ComponentFixture<TurbineList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TurbineList]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TurbineList);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
