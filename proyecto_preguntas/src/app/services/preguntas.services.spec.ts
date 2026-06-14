import { TestBed } from '@angular/core/testing';

import { PreguntasServices } from './preguntas.services';

describe('PreguntasServices', () => {
  let service: PreguntasServices;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PreguntasServices);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
