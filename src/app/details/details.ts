import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { finalize } from 'rxjs';

import { Person } from '../person';
import { PersonApi } from '../person-api';

@Component({
  selector: 'app-details',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './details.html',
  styleUrl: './details.css'
})
export class DetailsComponent implements OnInit {
  person: Person | null = null;
  notFound = false;
  loading = true;

  constructor(private route: ActivatedRoute, private api: PersonApi) {}

  ngOnInit(): void {
    const idParam = this.route.snapshot.paramMap.get('id');
    const id = Number(idParam);

    if (!idParam || Number.isNaN(id)) {
      this.notFound = true;
      this.loading = false;
      return;
    }

    this.api
      .getById(id)
      .pipe(finalize(() => (this.loading = false)))
      .subscribe({
        next: (p) => {
          this.person = p;
          this.notFound = false;
        },
        error: (err) => {
          console.error('DETAILS: błąd pobierania', err);
          this.person = null;
          this.notFound = true;
        }
      });
  }
}
