import { TestBed } from '@angular/core/testing';

import { SoccerApiService } from './soccer-api.service';

describe('SoccerApiService', () => {
  let service: SoccerApiService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SoccerApiService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
