import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MetStationDetails } from './met-station-details';

describe('MetStationDetails', () => {
  let component: MetStationDetails;
  let fixture: ComponentFixture<MetStationDetails>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MetStationDetails]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MetStationDetails);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
