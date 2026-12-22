import { Component, input } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-caja-demo',
  styleUrl: './caja-demo.css',
  templateUrl: './caja-demo.html',
})
export class CajaDemo {
  box_title = input('Prueba a hacerlo tú mismo')
}
