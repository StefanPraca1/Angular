import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Person } from '../person';
import { PersonStorageService } from '../person-storage';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';


@Component({
  selector: 'app-list',
  standalone: true,
  imports: [RouterLink, MatCardModule, MatButtonModule],
  templateUrl: './list.html',
  styleUrl: './list.css',
})
export class ListComponent implements OnInit {
  people: Person[] = [];

  constructor(private personService: PersonStorageService) {}

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    this.people = this.personService.getAll();
  }

  delete(index: number): void {
    this.personService.deleteByIndex(index);
    this.load();
  }
}
