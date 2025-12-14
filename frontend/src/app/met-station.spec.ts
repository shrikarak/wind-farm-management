import { TestBed } from '@angular/core/testing';

import { MetStation } from './met-station';

describe('MetStation', () => {
  let service: MetStation;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(MetStation);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
