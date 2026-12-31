import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-funcionamiento',
  styleUrl: './funcionamiento.css',
  templateUrl: './funcionamiento.html',
})
export class Funcionamiento {
  startupFlow = `src/index.html  (<app-root></app-root>)
       |
       v
src/main.ts  (bootstrapApplication(App, appConfig))
       |
       v
src/app/app.ts + app.html  (<router-outlet />)
       |
       v
Componente de la ruta activa  (ej. Utilizacion)`;

  indexHtmlCode = `<body>
  <app-root></app-root>
</body>`;

  mainTsCode = `import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';

bootstrapApplication(App, appConfig)
  .catch((err) => console.error(err));`;

  appRoutesCode = `export const routes: Routes = [
  { path: '', redirectTo: 'justificacion', pathMatch: 'full' },
  { path: 'justificacion', component: Justificacion, title: '1. Justificación | Guía Angular' },
  { path: 'instalacion', component: Instalacion, title: '2. Instalación | Guía Angular' },
  { path: 'primeros-pasos', component: PrimerosPasos, title: '3. Primeros pasos | Guía Angular' },
  { path: 'utilizacion', component: Utilizacion, title: '4. Utilización | Guía Angular' },
  { path: 'funcionamiento', component: Funcionamiento, title: '5. Funcionamiento | Guía Angular' },
  { path: 'conclusiones', component: Conclusiones, title: '6. Conclusiones | Guía Angular' },
  { path: '**', redirectTo: 'justificacion' },
];`;

  cajaDemoTsCode = `import { Component, input } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-caja-demo',
  styleUrl: './caja-demo.css',
  templateUrl: './caja-demo.html',
})
export class CajaDemo {
  boxTitle = input('Prueba a hacerlo tú mismo')
}`;

  cajaDemoUsageCode = `// En el archivo .ts del capítulo (por ejemplo, utilizacion.ts)
import { CajaDemo } from '../../components/caja-demo/caja-demo';

@Component({
  imports: [CajaDemo, FormsModule],
  ...
})

// En el archivo .html del mismo capítulo
<app-caja-demo boxTitle="Aplicación de ejemplo: lista de tareas">
  ...contenido interactivo...
</app-caja-demo>`;
}
