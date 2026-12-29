import { Component, computed, inject, signal } from '@angular/core';
import { EventCardComponent } from '../../components/event-card/event-card.component';
import { EVENTS } from '../../data/events';
import { FavoritesService } from '../../data/favorites.service';
import { Event } from '../../models/event';
import { filterEvents, toggleFavorite } from '../../data/event-logic';

@Component({
  selector: 'app-event-list',
  standalone: true,
  imports: [EventCardComponent],
  templateUrl: './event-list.component.html',
  styleUrl: './event-list.component.css'
})
export class EventListComponent {
  readonly events = signal<Event[]>(EVENTS);
  readonly favorites = inject(FavoritesService).favorites;
  readonly selectedCategory = signal('All');
  readonly favoritesOnly = signal(false);

  readonly categories = computed(() => ['All', ...new Set(this.events().map(event => event.category))]);
  readonly favoriteCount = computed(() => this.favorites().length);
  readonly filteredEvents = computed(() => filterEvents(this.events(), this.selectedCategory(), this.favorites(), this.favoritesOnly()));

  selectCategory(category: string): void { this.selectedCategory.set(category); }
  toggleFavorite(id: number): void {
    this.favorites.update(ids => toggleFavorite(ids, id));
  }
  toggleFavoritesOnly(): void { this.favoritesOnly.update(value => !value); }
  resetFilters(): void {
    this.selectedCategory.set('All');
    this.favoritesOnly.set(false);
  }
}


