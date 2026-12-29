# EventHub — oral validation guide

Author: Khadhraoui Ghada

## Explain the application in one minute

EventHub is a standalone Angular 21 project for discovering student events. There is no backend: the events are a typed TypeScript array. The EventList component stores the events and selected category in Signals. It sends each event to an EventCard through input(), and receives favorite clicks through output(). A computed Signal filters the cards, and another counts the favorites. Routing displays the catalog, event details, About and a custom 404 page.

## Architecture and key concepts

- **Standalone components:** each component declares its own imports, template and CSS. No NgModule is needed.
- **Signals:** reactive values created with signal(). Read a signal using parentheses, e.g. selectedCategory().
- **computed():** derives a read-only value from other Signals. When dependencies change, Angular recalculates the value when it is needed.
- **set():** replaces a signal's value, e.g. selectedCategory.set('Sport').
- **update():** derives the next signal value from the old value, e.g. favorites.update(ids => toggleFavorite(ids, id)).
- **Binding:** interpolation displays values with double braces; property binding sets attributes/properties with square brackets; event binding responds to events with parentheses.
- **input():** lets EventCard receive a typed event and favorite status from EventList.
- **output():** lets EventCard emit the event ID to EventList when the button is pressed.
- **Parent/child communication:** the parent supplies data; the child emits a notification; the parent changes the state.
- **@for:** repeats cards, using track event.id for stable identity. **@empty:** displays a message if no cards match.
- **@if / @else:** conditionally displays the price, favorite state or missing-event message.
- **Pipes:** date formats ISO dates and currency formats prices in TND.
- **Routing:** provideRouter registers routes, router-outlet displays the current route, routerLink navigates, routerLinkActive highlights the active menu.
- **Parameterized routes:** /events/:id provides the ID to the details component's signal input through withComponentInputBinding().
- **Lazy loading:** loadComponent() loads the About component only on navigation, rather than importing it eagerly.

## How favorites work

1. The user clicks the button in EventCard.
2. EventCard emits the event ID using favoriteToggled.emit(event().id).
3. EventList receives the ID and updates the favorites Signal.
4. The toggle helper removes the ID if present or adds it if absent, preventing duplicates.
5. Angular recalculates the favoriteCount and updates the card state.
6. The shared service keeps favorites when navigating between pages; a refresh resets the client-side memory.

## How the category filter works

1. A click calls selectCategory(category).
2. selectedCategory.set(category) updates a Signal.
3. filteredEvents reads the events, category, favorites and favoritesOnly Signals.
4. computed() returns only matching events. All means no category restriction.
5. @for renders the new result; @empty appears if the result is empty.

## 15 possible questions

| Question | Short answer |
|---|---|
| 1. What is EventHub? | A client-side student event catalog. |
| 2. Where is the event data? | In a typed array in data/events.ts. |
| 3. What is a standalone component? | A component that imports its own dependencies without NgModule. |
| 4. Why use Signals? | They let Angular react to state changes. |
| 5. How do you read a Signal? | Call it with parentheses. |
| 6. What is the difference between set and update? | set replaces the value; update calculates a new value from the old one. |
| 7. What is computed used for? | Derived values such as event filters and favorite counts. |
| 8. What is interpolation? | Displaying an expression in HTML. |
| 9. What is property binding? | Binding an element property, such as src, to an expression. |
| 10. What is event binding? | Responding to a DOM or component event. |
| 11. How does the child communicate with the parent? | It emits an output; the parent handles it. |
| 12. Why track event.id? | To uniquely identify each item and reuse DOM elements. |
| 13. What is @empty? | A fallback rendered when @for has no items. |
| 14. How are detail parameters received? | input() and withComponentInputBinding connect the route ID to the component. |
| 15. What is lazy loading? | Loading a component on demand using a dynamic import. |

## Demonstration order

Open the catalog; click Workshop; add and remove a favorite; turn on Favorites with none saved to show the empty state; reset; open details; try /events/999; visit About and inspect the first network request; visit an unknown URL. Show the component files and Signals if the professor asks.

