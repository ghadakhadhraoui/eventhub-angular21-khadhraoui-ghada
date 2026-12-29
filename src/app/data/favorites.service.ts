import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class FavoritesService {
  // Shared state survives navigation between pages.
  readonly favorites = signal<number[]>([]);
}

