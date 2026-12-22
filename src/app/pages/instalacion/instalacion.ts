import { Component, signal, computed } from '@angular/core';
import { CajaDemo } from '../../components/caja-demo/caja-demo';

@Component({
  imports: [CajaDemo],
  selector: 'app-instalacion',
  styleUrl: './instalacion.css',
  templateUrl: './instalacion.html',
})
export class Instalacion {
  steps = signal([
    { id: 'node', label: 'Instalar Node.js (versión LTS)', command: 'node -v', done: false },
    { id: 'npm', label: 'Comprobar que npm está disponible', command: 'npm -v', done: false },
    { id: 'cli', label: 'Comprobar Angular CLI (o usar npx)', command: 'npx @angular/cli version', done: false },
    { id: 'editor', label: 'Tener listo un editor de código (VS Code)', command: '', done: false },
  ]);

  toggleStep(id: string) {
    this.steps.update((list) =>
      list.map((item) => (item.id === id ? { ...item, done: !item.done } : item)))
  }

  completedCount = computed(() =>
    this.steps().filter((item) => item.done).length
  );

  isReady = computed(() =>
    this.steps().every((item) => item.done)
  );
}
