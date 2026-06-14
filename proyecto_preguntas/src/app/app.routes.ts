import { Routes } from '@angular/router';
import { Preguntas } from './preguntas/preguntas';
import { Respuestas } from './respuestas/respuestas';

export const routes: Routes = [
    /*{
        path:'',
        component: Preguntas,
        pathMatch: "full"
    },*/
    {
        path:'',
        component: Respuestas,
        pathMatch: "full"
    }
];
