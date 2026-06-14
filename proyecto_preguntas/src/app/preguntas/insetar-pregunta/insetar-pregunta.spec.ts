import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InsetarPregunta } from './insetar-pregunta';

describe('InsetarPregunta', () => {
  let component: InsetarPregunta;
  let fixture: ComponentFixture<InsetarPregunta>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InsetarPregunta],
    }).compileComponents();

    fixture = TestBed.createComponent(InsetarPregunta);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
