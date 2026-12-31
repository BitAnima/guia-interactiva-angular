import { Component, signal } from '@angular/core';
import { CajaDemo } from '../../components/caja-demo/caja-demo';

@Component({
  imports: [CajaDemo],
  selector: 'app-primeros-pasos',
  styleUrl: './primeros-pasos.css',
  templateUrl: './primeros-pasos.html',
})

export class PrimerosPasos {
  appTsCode = `import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  title = 'mundo'; // Propiedad que luego mostraremos en el HTML
}`;

  appHtmlCode = `<h1>Hola, {{ title }}</h1>
<p>Mi primera aplicación Angular está en marcha.</p>`;

  courseCode = '{{ course }}';
  parts = [
    {
      id: 'decorator',
      label: '@Component',
      file: 'src/app/app.ts',
      code: '@Component({ ... })',
      explanation:
        'Es un decorador de Angular. Le dice al framework que la clase de debajo es un componente y le indica dónde están su HTML y su CSS.',
    },
    {
      id: 'selector',
      label: 'selector',
      file: 'src/app/app.ts',
      code: "selector: 'app-root',",
      explanation:
        'Define la etiqueta HTML propia de este componente. Si abres src/index.html verás <app-root></app-root>: ahí es donde Angular inserta la vista.',
    },
    {
      id: 'template',
      label: 'templateUrl y styleUrl',
      file: 'src/app/app.ts',
      code: "templateUrl: './app.html',\nstyleUrl: './app.css',",
      explanation:
        'Enlazan el archivo de lógica (.ts) con su estructura (.html) y sus estilos (.css). Así cada parte va en su fichero sin tener que vincularlos a mano.',
    },
    {
      id: 'class',
      label: 'export class App',
      file: 'src/app/app.ts',
      code: "export class App {\n  title = 'mundo';\n}",
      explanation:
        'Es una clase normal de TypeScript donde se guardan los datos y funciones del componente. Las propiedades que declares aquí se pueden leer desde el HTML.',
    },
    {
      id: 'interpolation',
      label: '{{ title }}',
      file: 'src/app/app.html',
      code: '<h1>Hola, {{ title }}</h1>',
      explanation:
        'Se llama interpolación. Al poner una propiedad entre dobles llaves, Angular busca su valor en el archivo .ts y lo escribe en pantalla.',
    },
  ];

  selectedPart = signal(this.parts[0]);
}