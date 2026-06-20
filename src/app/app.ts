import { Component, signal } from '@angular/core';
import { ButtonsPanel } from './buttons_panel';

@Component({
  selector: 'app-root',
  imports: [ButtonsPanel],
  templateUrl: './app.html',
  styleUrl: './app.css',
  standalone: true
})
export class App {
  protected readonly title = signal('Calculadora');
}
