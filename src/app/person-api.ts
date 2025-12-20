import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Person } from './person';

@Injectable({ providedIn: 'root' })
export class PersonApi {
  // UWAGA: używamy proxy -> /api idzie na http://localhost:8080
  private readonly baseUrl = '/api/people';

  constructor(private http: HttpClient) {}

  getAll(): Observable<Person[]> {
    return this.http.get<Person[]>(this.baseUrl);
  }

  getById(id: number): Observable<Person> {
    return this.http.get<Person>(`${this.baseUrl}/${id}`);
  }

  add(person: Person): Observable<Person> {
    return this.http.post<Person>(this.baseUrl, person);
  }

  deleteById(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`);
  }
}

