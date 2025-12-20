import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { catchError, finalize, of, tap, Observable } from 'rxjs';

import { Person } from '../person';
import { PersonApi } from '../person-api';

@Component({
  selector: 'app-list',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './list.html',
  styleUrl: './list.css'
})
export class ListComponent {
  loading = true;
  errorMsg = '';

  // deklaracja (bez przypisania!)
  people$!: Observable<Person[]>;

  constructor(private api: PersonApi) {
    // dopiero tu api jest dostępne
    this.people$ = this.api.getAll().pipe(
      tap((data) => {
        console.log('LIST people$ data:', data);
        this.errorMsg = '';
      }),
      catchError((err) => {
        console.error('LIST people$ error:', err);
        this.errorMsg = 'Błąd pobierania danych z backendu.';
        return of([] as Person[]);
      }),
      finalize(() => {
        this.loading = false;
        console.log('LIST finalize -> loading=false');
      })
    );
  }

  deletePerson(id?: number): void {
    if (id == null) return;

    this.api.deleteById(id).subscribe({
      next: () => window.location.reload(),
      error: (err) => console.error('LIST: błąd usuwania', err)
    });
  }

  trackById(_: number, p: Person): number {
    return p.id ?? -1;
  }
}
