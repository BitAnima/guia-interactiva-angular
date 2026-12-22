import { Component, signal } from '@angular/core';
import { CajaDemo } from '../../components/caja-demo/caja-demo';

@Component({
  imports: [CajaDemo],
  selector: 'app-justificacion',
  styleUrl: './justificacion.css',
  templateUrl: './justificacion.html',
})
export class Justificacion {
  pillars = [
    { title: 'Arquitectura por componentes', detail: 'La interfaz se divide en piezas independientes y reutilizables.' },
    { title: 'TypeScript nativo', detail: 'Añade tipado estático sobre JavaScript para detectar errores antes de ejecutar.' },
    { title: 'Framework completo', detail: 'Incluye enrutado, formularios e inyección de dependencias de serie.' },
  ];

  spaMode = signal(true);
  reloads = signal(0);
  simulatedRoute = signal('/justificacion');

  simulateChange(newRoute: string) {
    this.simulatedRoute.set(newRoute);
    if (!this.spaMode()){
      this.reloads.update((n) => n + 1);
    }
  }
}


