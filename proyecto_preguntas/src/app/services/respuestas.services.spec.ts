import { TestBed } from '@angular/core/testing';

import { RespuestasServices } from './respuestas.services';

describe('RespuestasServices', () => {
  let service: RespuestasServices;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(RespuestasServices);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
