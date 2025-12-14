import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RandomService } from '../random';

@Component({
  selector: 'app-random',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './random.html',
  styleUrl: './random.css',
})
export class RandomComponent {

  // maksymalna wartość podawana z zewnątrz
  @Input() max: number = 10;

  // aktualnie wylosowana liczba
  currentValue: number | null = null;

  // komunikat tekstowy
  message: string = '';

  // kolor komunikatu (zielony / czerwony)
  messageColor: string = '';

  constructor(private randomService: RandomService) {}

  generate(): void {
    this.currentValue = this.randomService.getRandomFrom1ToMax(this.max);
    const threshold = 0.5 * this.max;

    if (this.currentValue <= threshold) {
      this.message =
        'Liczba ' + this.currentValue +
        ' jest mniejsza lub równa 0.5 * max (' + threshold + ').';
      this.messageColor = 'green';
    } else {
      this.message =
        'Liczba ' + this.currentValue +
        ' jest większa niż 0.5 * max (' + threshold + ').';
      this.messageColor = 'red';
    }
  }
}
