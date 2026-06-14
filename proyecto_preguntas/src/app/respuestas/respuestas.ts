import { Component, inject, OnInit } from '@angular/core';
import { RespuestasServices } from '../services/respuestas.services';
import { IRespuesta } from '../interfaces/irespuesta';

@Component({
  selector: 'app-respuestas',
  imports: [],
  templateUrl: './respuestas.html',
  styleUrl: './respuestas.css',
})
export class Respuestas  implements OnInit{
  lista:IRespuesta[] = []
  private readonly respuestaServicio = inject(RespuestasServices)

  ngOnInit(): void {
    this.respuestaServicio.todos().subscribe(
      {
        next: (respuestas)=>{
          this.lista = respuestas
          console.log(this.lista)
        },
        error:(er)=>{
          console.log("No se pudo cargar las respuestas", er)
        }
      }
    )
  }
}
