import { Routes } from '@angular/router';
import { Justificacion } from './pages/justificacion/justificacion';
import { Instalacion } from './pages/instalacion/instalacion';
import { PrimerosPasos } from './pages/primeros-pasos/primeros-pasos';
import { Utilizacion } from './pages/utilizacion/utilizacion';
import { Funcionamiento } from './pages/funcionamiento/funcionamiento';
import { Conclusiones } from './pages/conclusiones/conclusiones';

export const routes: Routes = [
    { path: '', redirectTo: 'justificacion', pathMatch: 'full' },
    { path: 'justificacion', component: Justificacion, title: '1. Justificación | Guía Angular' },
    { path: 'instalacion', component: Instalacion, title: '2. Instalación | Guía Angular' },
    { path: 'primeros-pasos', component: PrimerosPasos, title: '3. Primeros pasos | Guía Angular' },
    { path: 'utilizacion', component: Utilizacion, title: '4. Utilización | Guía Angular' },
    { path: 'funcionamiento', component: Funcionamiento, title: '5. Funcionamiento | Guía Angular' },
    { path: 'conclusiones', component: Conclusiones, title: '6. Conclusiones | Guía Angular' },
    { path: '**', redirectTo: 'justificacion' },
];
