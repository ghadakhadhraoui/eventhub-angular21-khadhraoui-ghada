# EventHub — assignment verification

Author: Khadhraoui Ghada

Implemented against all 15 questions of the professor's Angular 21 EventHub assignment. "Implemented" means the code exists and the strict compiler passed; it does not imply a live browser test.

| # | Requirement | Status |
|---|---|---|
| 1 | Named standalone project and ng serve | Project created; live server confirmed on port 4300 |
| 2 | Header, title, navigation and readable styling | Implemented; live preview confirmed |
| 3 | EventList, EventCard, EventDetails and NotFound, roles in README | Implemented |
| 4 | Strongly typed events and favorites Signals | Implemented; data tests passed |
| 5 | @for track event.id and @empty | Implemented; empty state verified in browser |
| 6 | input() and card data, image, date and currency pipes | Implemented; local PNG files tested |
| 7 | output() and favorite counter, add/remove and state | Implemented; logic and live browser tests passed |
| 8 | Signal-based category filter | Implemented; logic and live browser tests passed |
| 9 | Required routes and redirect | Implemented |
| 10 | Router outlet, links and active navigation | Implemented |
| 11 | Parameterized details and nonexistent ID handling | Implemented; ID lookup and browser tests passed |
| 12 | Lazy About component via loadComponent() | Passed: About opens, production emits a separate 1.63 kB chunk, and first navigation triggers deferred script requests (HTTP 200) |
| 13 | Consistent desktop/mobile styling | Desktop and mobile verified; mobile has no horizontal overflow |
| 14 | Manual browser cases | Core browser cases and deferred network loading verified; console caveat below |
| 15 | README with requested documentation and 2–4 screenshots | README complete with four genuine application screenshots |

## Automated validation

Node native test runner: 8 passed, 0 failed (dataset and images; all; category; empty; favorites; combined filter; valid ID; invalid/nonexistent ID). Angular strict compiler (`ngc -p tsconfig.app.json --noEmit`): passed. Production build: passed in 6.714 seconds. The production bundle is 266.76 kB with separate About lazy chunk, 1.63 kB.

## Live browser verification (port 4300)

| Case | Result |
|---|---|
| Initial /events | Passed: root redirects to /events and six cards render |
| Workshop | Passed: two cards |
| Sport | Passed: one Sport event |
| Favorites only, no favorites | Passed: No events available |
| Add / remove favorite | Passed: button state and counter increment / decrement |
| Favorites only after adding event | Passed: only saved card |
| View details | Passed: correct data and return link; favorite survived navigation |
| /events/999 and /events/abc | Passed: Event not found |
| Header links | Passed: active catalog shown on screenshot; About navigation works |
| /unknown | Passed: 404 and return link |
| /about | Passed: author and project information |
| First /about navigation | Passed: Chrome DevTools Network showed deferred script requests with HTTP 200 on the first About navigation; build also emits a separate lazy chunk |
| Desktop and mobile | Passed: mobile viewport 390 x 844, document width equals scroll width (375 px with scrollbar) |
| Browser console | Initial browser log inspection returned no errors. A later native Chrome session showed one asynchronous message-channel error without an observed Angular stack; its source was not confirmed. |

## Screenshots

Four genuine captures are saved in this directory and linked from the README: catalog.png, favorites.png, details.png and mobile.png.

## Git submission

- Git initialized with main branch.
- Generated .gitignore retained; node_modules excluded.
- package.json and package-lock.json present; source and image assets present.
- Three meaningful commits were recorded in the author's terminal and verified remotely: 53e89ee (configuration), 2a40cd8 (mini project), 92321ae (tests/documentation). They were recorded after implementation because .git was protected during development.
- The public repository https://github.com/ghadakhadhraoui/eventhub-angular21-khadhraoui-ghada contains the pushed source code on main. Remote commit SHAs and route source were verified.
- The source push is complete. This final documentation revision adds the browser verification and four application screenshots.
