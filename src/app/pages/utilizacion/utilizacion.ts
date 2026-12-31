import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CajaDemo } from '../../components/caja-demo/caja-demo';

@Component({
  imports: [CajaDemo, FormsModule],
  selector: 'app-utilizacion',
  styleUrl: './utilizacion.css',
  templateUrl: './utilizacion.html',
})
export class Utilizacion {
  tareasTsCode = `import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [FormsModule],
  selector: 'app-tareas',
  templateUrl: './tareas.html',
  styleUrl: './tareas.css',
})
export class Tareas {
  newTaskText = '';
  nextId = 4;

  tasks = signal([
    { id: 1, text: 'Repasar los comandos básicos de Angular CLI', done: true },
    { id: 2, text: 'Crear el componente de lista de tareas', done: false },
    { id: 3, text: 'Comprobar los cambios en http://localhost:4200/', done: false },
  ]);

  addTask() {
    const text = this.newTaskText.trim();
    if (!text) return;

    this.tasks.update((list) => [
      ...list,
      { id: this.nextId, text, done: false },
    ]);
    this.nextId++;
    this.newTaskText = '';
  }

  toggleTask(id: number) {
    this.tasks.update((list) =>
      list.map((task) =>
        task.id === id ? { ...task, done: !task.done } : task
      )
    );
  }

  removeTask(id: number) {
    this.tasks.update((list) => list.filter((task) => task.id !== id));
  }
}`;

  tareasHtmlCode = `<div class="input-group mb-3">
  <input
    type="text"
    class="form-control"
    placeholder="Escribe una tarea nueva..."
    [(ngModel)]="newTaskText"
    (keyup.enter)="addTask()">
  <button type="button" class="btn btn-dark" (click)="addTask()">
    Añadir
  </button>
</div>

@for (task of tasks(); track task.id) {
  <div class="d-flex align-items-center justify-content-between border rounded px-3 py-2 mb-2 bg-white">
    <div class="form-check mb-0">
      <input
        class="form-check-input"
        type="checkbox"
        [id]="'task-' + task.id"
        [checked]="task.done"
        (change)="toggleTask(task.id)">
      <label
        class="form-check-label"
        [attr.for]="'task-' + task.id"
        [class.text-decoration-line-through]="task.done"
        [class.text-secondary]="task.done">
        {{ task.text }}
      </label>
    </div>
    <button
      type="button"
      class="btn btn-outline-danger btn-sm"
      (click)="removeTask(task.id)">
      Eliminar
    </button>
  </div>
} @empty {
  <div class="alert alert-light border py-2 small mb-0">
    No hay tareas en la lista. Escribe una arriba y pulsa «Añadir» o Enter.
  </div>
}`;

  appUsageTsCode = `import { Component } from '@angular/core';
import { Tareas } from './tareas/tareas';

@Component({
  imports: [Tareas],
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {}`;

  appUsageHtmlCode = `<main class="container py-4">
  <h1>Mi lista de tareas</h1>
  <app-tareas />
</main>`;

  newTaskText = '';
  nextId = 4;

  tasks = signal([
    { id: 1, text: 'Repasar los comandos básicos de Angular CLI', done: true },
    { id: 2, text: 'Crear el componente de lista de tareas', done: false },
    { id: 3, text: 'Comprobar los cambios en http://localhost:4200/', done: false },
  ]);

  addTask() {
    const text = this.newTaskText.trim();
    if (!text) return;

    this.tasks.update((list) => [
      ...list,
      { id: this.nextId, text, done: false },
    ]);
    this.nextId++;
    this.newTaskText = '';
  }

  toggleTask(id: number) {
    this.tasks.update((list) =>
      list.map((task) =>
        task.id === id ? { ...task, done: !task.done } : task
      )
    );
  }

  removeTask(id: number) {
    this.tasks.update((list) => list.filter((task) => task.id !== id));
  }
}
