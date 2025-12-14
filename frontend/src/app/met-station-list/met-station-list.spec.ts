import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MetStationList } from './met-station-list';

describe('MetStationList', () => {
  let component: MetStationList;
  let fixture: ComponentFixture<MetStationList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MetStationList]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MetStationList);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
