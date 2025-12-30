import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-not-found',
  standalone: true,
  imports: [RouterLink],
  template: `
    <h2>404 - Nie znaleziono</h2>
    <a routerLink="/">Wróć do listy</a>
  `,
})
export class NotFoundComponent {}
