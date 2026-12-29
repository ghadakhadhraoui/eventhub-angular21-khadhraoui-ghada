# EventHub – Event Catalog

**Author:** Khadhraoui Ghada  
**Project:** eventhub-ghada  
**Course:** Angular 21 individual mini-project

EventHub is a client-side catalog for student association events. Students can browse upcoming activities, filter them by category, view event details, and manage favorites. The objective is to demonstrate standalone components, modern Angular Signals, template binding, component communication and routing without a backend.

## Technologies

| Technology | Version verified locally |
|---|---|
| Angular core | 21.2.26 |
| Angular CLI / build | 21.2.29 |
| TypeScript | 5.9.3 |
| Node.js | 26.13.0 |
| npm | 11.20.0 |

HTML, CSS and TypeScript are used throughout. All six event illustrations are original local PNG files; no external image service is required.

## Installation and startup

Open a normal terminal in the project directory. Use the locked dependency versions:

```bash
npm ci
npm start
```

Open http://localhost:4200/events. If the port is already in use, run `npm start -- --port 4300` and open http://localhost:4300/events.

```bash
npm test
npm run check
npm run build
```

The first command runs automated data and business-logic tests using Node's native test runner. The second runs Angular's strict compiler and template checks. The third creates an optimized production build.

## Structure

```text
src/app/
  components/
    header/
    event-card/
  pages/
    event-list/
    event-details/
    about/
    not-found/
  data/
    events.ts
    event-logic.ts
    favorites.service.ts
  models/
    event.ts
  app.component.*
  app.config.ts
  app.routes.ts
public/assets/       Local event illustrations
tests/               Automated logic and dataset tests
docs/                Manual verification and application screenshots
```

- **App:** root shell containing Header and the router outlet.
- **Header:** displays the EventHub brand and navigation, with an active-link highlight.
- **EventList:** manages Signals for events, category and favorites; computes the visible cards and counter.
- **EventCard:** receives its event and favorite status through signal inputs, displays an event and emits its ID when the favorites button is clicked.
- **EventDetails:** receives the route parameter and displays the matching event or an error message.
- **About:** describes the project and its author; loaded lazily.
- **NotFound:** custom 404 page for unmatched routes.

## Features and Angular concepts

- Six typed events across five categories, including three free events.
- `signal()`, `computed()`, signal reads, `set()` and `update()`.
- Interpolation, property binding, event binding, `input()`, and `output()`.
- `@for` with tracking, `@empty`, `@if` and `@else`.
- DatePipe and CurrencyPipe.
- Category filtering and a favorites-only toggle for inspecting saved events and the empty state.
- Favorites persist while navigating within the application; refreshing resets them.
- Responsive cards, navigation, visible focus indicators, and local PNG imagery.
- `provideRouter()`, routing input binding, active navigation and lazy loading with `loadComponent()`.

## Routes

| Route | Behavior |
|---|---|
| / | Redirects to /events |
| /events | Event catalog |
| /events/:id | Event details (including invalid/nonexistent ID handling) |
| /about | Lazily loaded About page |
| ** | Custom 404 page |

## Validation

- Dependencies installed locally from the offline cache (407 packages).
- Angular strict TypeScript and template compiler: **passed**.
- Native Node automated tests: **8 passed, 0 failed**.
- Development server: confirmed running at http://localhost:4300/events. Production build: **passed** (266.76 kB initial bundle; separate About chunk 1.63 kB).
- Live browser verification passed: six event cards, root redirect, Workshop filter (two cards), Sport filter (one card), favorites counter and filtering, empty state, detail navigation, invalid/nonexistent IDs, About, custom 404, and mobile layout without horizontal overflow. The first About navigation also triggered deferred script requests (HTTP 200), verified in Chrome DevTools. The initial browser log inspection returned no errors; a later Chrome session showed one asynchronous message-channel error with no observed Angular stack.
- Three Git commits and the source push to the public [GitHub repository](https://github.com/ghadakhadhraoui/eventhub-angular21-khadhraoui-ghada) were confirmed, including the main implementation commit named `mini project`.

See [verification checklist](docs/VERIFICATION.md) for all 15 requirements and manual cases.
## Screenshots

Real captures of the running application at port 4300:

### Event catalog

![Event catalog with six events and category filters](docs/catalog.png)

### Event details

![TypeScript Workshop event details](docs/details.png)

### Favorites

![Favorites-only view](docs/favorites.png)

### Mobile layout

<img src="docs/mobile.png" width="390" alt="Responsive EventHub catalog on a mobile viewport">
