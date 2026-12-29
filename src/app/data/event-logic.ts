import type { Event } from '../models/event';

export function filterEvents(events: Event[], category: string, favoriteIds: number[], favoritesOnly: boolean): Event[] {
  return events.filter(event =>
    (category === 'All' || event.category === category) &&
    (!favoritesOnly || favoriteIds.includes(event.id))
  );
}

export function toggleFavorite(ids: number[], id: number): number[] {
  return ids.includes(id) ? ids.filter(savedId => savedId !== id) : [...ids, id];
}

export function findEvent(events: Event[], id: string | undefined): Event | undefined {
  if (!id || !/^\d+$/.test(id)) return undefined;
  return events.find(event => event.id === Number(id));
}

