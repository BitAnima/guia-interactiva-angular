import { Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CajaDemo } from '../../components/caja-demo/caja-demo';

@Component({
  imports: [CajaDemo, FormsModule],
  selector: 'app-primeros-pasos',
  styleUrl: './primeros-pasos.css',
  templateUrl: './primeros-pasos.html',
})
export class PrimerosPasos {
  greetingName = signal('mundo');
  greetingsCount = signal(0);
  showUppercase = signal(false);
  showEditor = signal(false);

  displayName = computed(() => {
    const cleanName = this.greetingName().trim() || 'mundo';
    return this.showUppercase() ? cleanName.toUpperCase() : cleanName;
  });

  isInitialState = computed(
    () =>
      this.greetingName() === 'mundo' &&
      this.greetingsCount() === 0 &&
      !this.showUppercase()
  );

  sendGreeting() {
    this.greetingsCount.update((count) => count + 1);
  }

  resetDemo() {
    this.greetingName.set('mundo');
    this.greetingsCount.set(0);
    this.showUppercase.set(false);
  }
}