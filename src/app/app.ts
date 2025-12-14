import { Component } from '@angular/core';
import { RandomComponent } from './random/random';
import { ListComponent } from './list/list';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RandomComponent, ListComponent],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  info: string = 'Witaj w mojej pierwszej aplikacji Angular (LAB11)!';
}