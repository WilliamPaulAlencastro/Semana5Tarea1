import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
//import { Preguntas } from './preguntas/preguntas';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('proyecto_preguntas');
}
