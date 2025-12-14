import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Person } from '../person';
import { PersonStorageService } from '../person-storage';

@Component({
  selector: 'app-add-person',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './add-person.html',
  styleUrl: './add-person.css',
})
export class AddPersonComponent {
  person: Person = {
    address: {}
  };

  constructor(
    private personService: PersonStorageService,
    private router: Router
  ) {}

  save(): void {
    this.personService.add(this.person);
    this.router.navigateByUrl('');
  }
}
