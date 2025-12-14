import { TestBed } from '@angular/core/testing';

import { PersonStorage } from './person-storage';

describe('PersonStorage', () => {
  let service: PersonStorage;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PersonStorage);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
