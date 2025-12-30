import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Person } from '../person';
import { PersonStorageService } from '../person-storage';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';


@Component({
  selector: 'app-details',
  standalone: true,
  imports: [RouterLink, MatCardModule, MatButtonModule],
  templateUrl: './details.html',
  styleUrl: './details.css',
})
export class DetailsComponent implements OnInit {
  person: Person | null = null;
  id: number | null = null;

  constructor(
    private route: ActivatedRoute,
    private personService: PersonStorageService
  ) {}

  ngOnInit(): void {
    this.route.paramMap.subscribe((params) => {
      const rawId = params.get('id');
      const index = rawId ? Number(rawId) : NaN;

      if (!Number.isFinite(index)) {
        this.person = null;
        this.id = null;
        return;
      }

      this.id = index;
      this.person = this.personService.getByIndex(index);
    });
  }
}
