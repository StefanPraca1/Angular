import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';

import { Person } from '../person';
import { PersonApi } from '../person-api';

@Component({
  selector: 'app-add-person',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './add-person.html',
  styleUrl: './add-person.css'
})
export class AddPersonComponent {
  model: Person = {
    firstName: '',
    familyName: '',
    age: undefined,
    address: {
      city: '',
      street: '',
      postCode: ''
    }
  };

  constructor(private api: PersonApi, private router: Router) {}

  save(): void {
    this.api.add(this.model).subscribe({
      next: () => this.router.navigateByUrl('/'),
      error: (err) => console.error('ADD: błąd zapisu', err)
    });
  }
}
