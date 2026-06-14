import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditarPregunta } from './editar-pregunta';

describe('EditarPregunta', () => {
  let component: EditarPregunta;
  let fixture: ComponentFixture<EditarPregunta>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EditarPregunta],
    }).compileComponents();

    fixture = TestBed.createComponent(EditarPregunta);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
