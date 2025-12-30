import { Injectable } from '@angular/core';
import { Person } from './person';

@Injectable({
  providedIn: 'root',
})
export class PersonStorageService {
  private readonly key = 'people';

  getAll(): Person[] {
    const raw = localStorage.getItem(this.key);
    if (!raw) return [];

    try {
      return JSON.parse(raw) as Person[];
    } catch {
      return [];
    }
  }

  getByIndex(index: number): Person | null {
    const people = this.getAll();
    if (index < 0 || index >= people.length) return null;
    return people[index];
  }

  add(person: Person): void {
    const people = this.getAll();
    people.push(person);
    localStorage.setItem(this.key, JSON.stringify(people));
  }

  deleteByIndex(index: number): void {
    const people = this.getAll();
    if (index < 0 || index >= people.length) return;

    people.splice(index, 1);
    localStorage.setItem(this.key, JSON.stringify(people));
  }
}
