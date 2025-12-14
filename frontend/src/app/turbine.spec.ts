import { TestBed } from '@angular/core/testing';

import { Turbine } from './turbine';

describe('Turbine', () => {
  let service: Turbine;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Turbine);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
