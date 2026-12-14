# TODO — VOID SECTOR

Browser-based, platform-independent, persistent asynchronous multiplayer space strategy game.

## Instructions for Coding Agents

This file is the implementation backlog. The game-design document is the source for intended gameplay; this TODO turns it into ordered, testable work.

### Task format

Each task belongs to `Bugs`, `Features`, or `Improvements` and records:

- **Status**: `TODO`, `IN PROGRESS`, `DONE`, or `BLOCKED`
- **Priority**: `critical`, `high`, `medium`, or `low`
- **Details**: The problem or intended outcome, including what is and is not implemented.
- **Steps**: Concrete implementation and verification guidance.
- **Files**: Relevant existing or expected files. If the repository structure changes, update these paths rather than creating duplicate architecture.

When starting work, set the task to `IN PROGRESS`. When finished, set it to `DONE` and add a one-line **Summary**. Do not remove completed tasks; they are the project history. If a task is blocked by a design decision, record the question and stop short of silently inventing a rule.

### Agent working rules

1. Inspect the repository, its runtime, framework, dependencies, tests, and deployment setup before changing code. At this document's creation, the project folder contains `gamedesign.rtf` and `todo.rtf`, but no application source or established stack.
2. Keep the application runnable at every milestone. Reuse existing infrastructure; choose browser-compatible, cross-platform solutions and avoid unnecessary dependencies.
3. Implement the **interactive galaxy-map prototype first**. Do not begin economy, combat, research, or multiplayer backend implementation until the map milestone is usable and its acceptance criteria pass.
4. Do not treat illustrative data, UI mockups, or client-only calculations as working game features. Server-authoritative rules and persistence are required for live multiplayer gameplay.
5. Make small changes, add focused tests for new behavior, run relevant checks, and update this TODO and directly related documentation.
6. Preserve the terminal-inspired visual identity without making essential interactions command-line-only. Mouse, keyboard, and touch users must be able to complete essential actions.
7. Report assumptions, limitations, and unresolved decisions in the completion summary. Never silently skip an acceptance criterion.

### Core design constraints

- Persistent, asynchronous multiplayer in a shared sector; players do not need to be online simultaneously.
- Target roughly 10–15 active minutes per day, achievable in a short daily visit, without punishment for missed days.
- Initial sector: approximately 30–40 connected star systems and 10–15 players.
- Exploration, expansion, colony development, strategic competition, conquest, and optional cooperation are the core loop.
- The browser client is platform-independent; support desktop and mobile browsers, responsive layouts, and accessible interactions.
- Use a dark, monospaced, compact spacecraft-command-terminal visual language. The map remains interactive; text commands are optional.
- Colonisation requires colonisation ships. Production and movement continue automatically. Command capacity limits major decisions but must not become pay-to-win.
- Avoid premature complexity: no elaborate espionage, tactical per-ship combat, large technology trees, complex diplomacy, or highly detailed population simulation in the initial playable release.

## First implementation milestone

**Critical: deliver a useful, interactive galaxy map before building the rest of the game.** Start with a deterministic static dataset and a browser UI; a backend is not required for this prototype. The map should already communicate ownership and exploration clearly and work on touch and desktop.

### Acceptance checklist

- [x] A stable, structured dataset renders approximately 30–40 connected systems; the UI does not hardcode individual nodes.
- [x] Ownership and discovery states are visually distinct; the home system and selected system are identifiable.
- [x] Selecting a system opens an inspection view with only the information the player is allowed to know and highlights its connections.
- [x] Panning, zooming, reset-to-default, deselection, and essential selection/inspection work with mouse, touch, and keyboard.
- [x] Terminal-inspired status, legend, and map layout remain readable at mobile and desktop sizes.
- [x] The same map data produces the same layout on reload; no random map is regenerated on each page load.
- [x] Map data integrity is covered by automated tests; selection, inspection, pan/zoom, keyboard use, and responsive layout were checked in a browser.

## Bugs

**No implementation bugs are confirmed yet.** The source folder currently has design documents only, so the items below are concrete failure modes to check for and prevent as corresponding systems are built—not claims that existing code is defective.

### B-001: Client-trusted game state can be forged
- **Status**: `TODO`
- **Priority**: `critical`
- **Details**: The design requires the server to own all important outcomes. If the client determines resource production, command points, movement, combat, colonisation, or ownership, a modified browser can submit fabricated results.
- **Steps**:
  1. Keep the map prototype static, but define a clear boundary between display data and authoritative gameplay state.
  2. When gameplay APIs are introduced, accept player orders rather than client-computed outcomes.
  3. Validate ownership, visibility, costs, targets, timing, and command capacity on the server before state changes.
  4. Add tests proving invalid or replayed requests do not change authoritative state.
- **Files**: Game API/server modules and tests (not yet established)

### B-002: Offline actions are lost or execute more than once
- **Status**: `TODO`
- **Priority**: `high`
- **Details**: In-memory timers alone cannot safely support persistent asynchronous play. A restart, retry, or concurrent scheduler worker could drop or duplicate movement, construction, research, combat, or reports.
- **Steps**:
  1. Persist orders/events and their execution state before enabling asynchronous gameplay.
  2. Process due work transactionally or with an equivalent claim/idempotency mechanism.
  3. Recover due work after restart and prevent duplicate effects and duplicate reports.
  4. Test restart during movement/construction and concurrent processing of the same due order.
- **Files**: Persistence, scheduler, order/event modules, and tests (not yet established)

### B-003: Simultaneous orders overspend resources or command points
- **Status**: `TODO`
- **Priority**: `high`
- **Details**: Independent requests can observe the same balance and both spend it unless reservation and deduction are concurrency-safe.
- **Steps**:
  1. Make resource and command-point validation plus deduction atomic.
  2. Enforce non-negative balances and reject duplicate submissions safely.
  3. Add a concurrent-request regression test at the persistence/service layer.
- **Files**: Order API, economy/command services, persistence, and tests (not yet established)

### B-004: Hidden system or fleet information leaks to the wrong player
- **Status**: `TODO`
- **Priority**: `high`
- **Details**: Unknown, detected, and identified intelligence levels are part of the design. Filtering only in the UI would expose secret state through API responses or reports.
- **Steps**:
  1. Define visibility rules per player and information level.
  2. Filter responses and event/report payloads on the server.
  3. Test that unknown systems and unauthorized fleet details are absent from responses, not merely hidden visually.
- **Files**: Visibility/intelligence services, API, report/event modules, and tests (not yet established)

### B-005: Map reveals undiscovered system details
- **Status**: `TODO`
- **Priority**: `medium`
- **Details**: The map prototype must make unknown systems inspectable without exposing their hidden classification, resources, or contents. Placeholder UI values can accidentally imply knowledge.
- **Steps**:
  1. Represent known/unknown information explicitly in the map data and inspection model.
  2. Render unknown details as unavailable rather than showing underlying values.
  3. Add a test that inspection of an unexplored system does not render hidden properties.
- **Files**: Galaxy data/model, map and inspection UI, and tests (not yet established)

### B-006: Elapsed world time or daily refresh behaves inconsistently
- **Status**: `TODO`
- **Priority**: `medium`
- **Details**: Production, travel, and daily command-point replenishment must use a consistent authoritative clock. Local browser time or repeated catch-up processing can create unfair balances or skipped/duplicated events.
- **Steps**:
  1. Define server-side timestamps and a single documented daily reset boundary before implementing live progression.
  2. Make elapsed-time calculations deterministic and safe across restarts/time zones.
  3. Test delayed scheduler runs, daylight-saving changes, and repeated processing at the reset boundary.
- **Files**: Time/scheduler/economy modules and tests (not yet established)

## Features

### F-001: Build the deterministic interactive galaxy map prototype
- **Status**: `DONE`
- **Priority**: `critical`
- **Details**: First implementation priority. Create the initial 30–40-system galaxy from structured, stable data and render it as a connected, selectable map. Use SVG or another suitable browser-native vector approach if consistent with the chosen stack. This milestone validates the map and its interaction model, not the economy or multiplayer backend.
- **Steps**:
  1. Inspect the repository and record its current app entry point, framework, styling, and test/build commands; do not introduce a new stack without need.
  2. Define typed/validated system and route data independently of UI rendering. Include stable IDs, names, coordinates, ownership, classification, discovery state, and connected-system IDs; include resource potential only where known.
  3. Add a small, deterministic sector dataset of approximately 30–40 systems, with a connected route graph, several ownership states, and varied classifications. Keep the initial layout authored/stable rather than randomized at page load.
  4. Render routes and selectable systems from that data; use consistent `OWN`, `FRI`, `NEU`, `ENY`, and `UNK` indicators or an equally clear legend.
  5. Highlight the player's home system, current selection, and connections of the selected system.
  6. Keep labels legible at the supported zoom range and prevent the map from becoming cluttered.
  7. Add focused tests for dataset integrity (unique IDs, valid connections, connected graph as intended) and map state/render interactions.
  8. Verify the map in a browser at phone and desktop sizes; record any interaction/layout defects below.
- **Files**: `client/index.html`, `client/app.js`, `client/style.css`, `shared/galaxy-data.js`, `test/galaxy-data.test.js`, `server/dev-server.js`
- **Summary**: Added a deterministic 35-system connected galaxy dataset and an interactive ASCII network map, with ownership, discovery, home-system, and route indicators.

### F-002: Add map navigation and contextual system inspection
- **Status**: `DONE`
- **Priority**: `critical`
- **Details**: Let players inspect the galaxy instead of presenting a static illustration. Basic game actions must use normal controls, not require typing commands.
- **Steps**:
  1. Support selecting and deselecting a system and expose the selection state accessibly.
  2. Add pan, zoom, and reset-to-default controls; avoid trapping the page or making other content unreachable.
  3. Support pointer/mouse and touchscreen gestures, with usable explicit controls for users who cannot perform gestures.
  4. Support keyboard navigation and a visible focus state for map systems and controls.
  5. Show name, ownership, classification, discovery status, known connections, known resource potential, and state-appropriate available actions.
  6. Ensure unknown systems do not reveal hidden details (see B-005).
  7. Test selection, deselection, connected-route highlighting, and inspection at narrow and wide viewport sizes.
- **Files**: `client/index.html`, `client/app.js`, `client/style.css`, `shared/galaxy-data.js`, `test/galaxy-data.test.js`
- **Summary**: Added mouse/touch pan and zoom, reset and deselection controls, keyboard system selection, connected-system navigation, and inspection that withholds undiscovered details.

### F-003: Establish the terminal-inspired, responsive command interface
- **Status**: `DONE`
- **Priority**: `high`
- **Details**: Build the browser-based visual shell around the galaxy map. The map is the primary content; the ASCII/terminal reference is a visual direction, not a requirement for a literal command-line game.
- **Steps**:
  1. Establish monospaced typography, dark charcoal/navy background, compact information blocks, thin separators, and restrained status colours.
  2. Show application/version, command-node identifier, operational status, faction, sector, and campaign cycle/day when those values exist; do not hardcode fictional live values into production state.
  3. Include a clear ownership/discovery legend and responsive map/inspection layout.
  4. Add the primary navigation shell for Galaxy, Fleets, Empire, Research, Diplomacy, and Reports; screens not yet implemented must be clearly unavailable, not fake-functional.
  5. Display an optional command prompt/help reference and useful keyboard shortcuts, while keeping all essential actions available through the GUI.
  6. Verify contrast, keyboard focus, readable labels, reduced-motion behavior if animation is used, and mobile/desktop layouts.
- **Files**: `client/index.html`, `client/app.js`, `client/style.css`, `shared/galaxy-data.js`, `test/galaxy-data.test.js`
- **Summary**: Replaced the generic dashboard styling with a framed terminal screen, ASCII map/index, status readouts, working map-command prompt, and clearly unavailable game sections.

### F-004: Add a persistent game backend and player/sector state
- **Status**: `TODO`
- **Priority**: `high`
- **Details**: After the map prototype is accepted, establish persistent server-authoritative game state. The design proposes a browser client, Node.js server, PostgreSQL, HTTP gameplay API, and WebSockets for notifications; inspect the repo and confirm operational constraints before adopting this proposal.
- **Steps**:
  1. Document the chosen architecture, local development setup, deployment target, and data ownership boundaries.
  2. Model players, factions, campaigns/sectors, systems, ownership, and durable state with migrations or the repository's equivalent.
  3. Add authenticated player identity and authorization before allowing players to mutate shared state; do not assume an auth provider or public matchmaking design without confirming it.
  4. Keep server-side rules authoritative and return only player-visible data.
  5. Add persistence and API tests, including browser reload and server restart.
- **Files**: Server/API, persistence/schema/migrations, client data access, tests, and setup docs (not yet established)

### F-005: Implement durable orders, command points, and asynchronous scheduling
- **Status**: `TODO`
- **Priority**: `high`
- **Details**: Players commit to strategic actions that resolve while offline. Orders need durable status and results; daily command capacity is proposed at 6 CP initially, progressing to a maximum of 10 CP.
- **Steps**:
  1. Define a persistent order model: ID, owner, type, target, validated parameters, created/due time or condition, status, and result.
  2. Implement order submission, permission/cost validation, status display, cancellation where appropriate, and result recording.
  3. Implement durable due-order processing with recovery, retries where safe, idempotency, and protection from concurrent workers.
  4. Implement configurable CP costs, atomic spending, daily replenishment, a 6–10 progression path, and no unlimited carry-over of unused daily CP.
  5. Keep routine production, travel, and ongoing research from consuming recurring CP.
  6. Show available/capacity CP, pending orders, and clear order outcomes in the UI.
  7. Test offline progression, restart recovery, duplicate submission, concurrent spending, and reset-boundary behavior.
- **Files**: Order, scheduler, command-capacity, persistence, UI, and tests (not yet established)

### F-006: Implement structured game events and actionable reports
- **Status**: `TODO`
- **Priority**: `high`
- **Details**: Reports are the primary way to understand asynchronous outcomes. Generate them from durable, recipient-specific structured events, not directly from UI components.
- **Steps**:
  1. Define event and report schemas with stable IDs, type/category, timestamp, recipient, location/object references, severity, and structured details.
  2. Separate event creation from report formatting; ensure event processing cannot create duplicate reports.
  3. Implement report history, chronological listing, category filters, unread/read state, severity, full details, and navigation to relevant map objects.
  4. Include estimates and confidence only where the intelligence model supports them; distinguish confirmed facts from estimates.
  5. Start with reports for discoveries, fleet arrival, colonisation, construction, research, threats, combat, conquest, diplomacy, and sector events as those systems ship.
  6. Keep routine updates concise and avoid overwhelming urgent reports.
  7. Test persistence, recipient visibility, unread counts, and navigation to referenced objects.
- **Files**: Event/report modules, API, reports UI, and tests (not yet established)

### F-007: Implement exploration and colonisation
- **Status**: `TODO`
- **Priority**: `high`
- **Details**: Deliver the first complete expansion loop: discover and survey a system, invest in a colonisation ship, dispatch it, and establish an outpost only if the target is eligible.
- **Steps**:
  1. Implement unknown/discovered/surveyed information states and scout/exploration orders with travel time.
  2. Reveal system information progressively; validate access and visibility server-side.
  3. Define colonisation ship costs, build time, target eligibility, and required fleet presence.
  4. Persist colonisation travel and completion; update ownership only after successful arrival and validation.
  5. Create exploration and colonisation reports with useful next actions.
  6. Test invalid targets, competing colonisation attempts, restarts during transit, and successful ownership persistence.
- **Files**: Exploration/colonisation rules, orders, data model, UI, reports, and tests (not yet established)

### F-008: Implement resources, colonies, infrastructure, and production
- **Status**: `TODO`
- **Priority**: `high`
- **Details**: Implement a small, legible economy. Proposed resources are Energy, Alloys, Data, and rare Relics; initial buildings are Fusion Reactor, Mining Complex, Research Facility, and Shipyard. Production is automatic.
- **Steps**:
  1. Define resource balances, storage limits, production rates, starting values, and server-side transaction rules.
  2. Add colony infrastructure slots and meaningful specialization (industrial, research, military, or outpost) without requiring every system to maximize every role.
  3. Define building costs, duration, prerequisites, and actual production/effects in shared configuration rather than scattered constants.
  4. Implement durable construction orders and automatic production; prevent overspending and duplicate completion.
  5. Display resources, colony status, buildings, and production clearly.
  6. Simulate multiple days and test growth, bottlenecks, storage limits, and restart/recovery behavior before tuning values.
- **Files**: Economy/colony/building rules, persistence, orders, UI, and tests (not yet established)

### F-009: Implement fleets, ship classes, and persistent movement
- **Status**: `TODO`
- **Priority**: `high`
- **Details**: Players issue orders to fleets, not individual ships. Initial classes are Scout, Frigate, and Cruiser, with distinct roles. Movement follows connected hyperspace routes and continues while players are offline.
- **Steps**:
  1. Define ship stats, fleet ownership/composition/location/status, and route validation.
  2. Implement build/assembly as supported by Shipyard rules and move, explore, scout, escort, reinforce, attack, blockade, and transport orders in appropriately staged scope.
  3. Calculate travel duration from route/distance and applicable technology; keep time rules configurable.
  4. Persist movement progress and resolve arrival once; expose active fleets and pending orders.
  5. Add conditional orders only after basic orders work, beginning with documented retreat/defense conditions.
  6. Test invalid routes, unauthorized fleets, concurrent orders, restart mid-travel, and arrival reporting.
- **Files**: Fleet/ship/order/scheduler modules, map/UI, reports, and tests (not yet established)

### F-010: Implement combat, defenses, occupation, and conquest
- **Status**: `TODO`
- **Priority**: `medium`
- **Details**: Direct attack and territorial conquest are core design requirements, but the combat formula and several balance parameters are unresolved. Combat is automatic and consequential; total fleet destruction should not be the default, and conquest requires occupation rather than instant transfer.
- **Steps**:
  1. Resolve the combat and occupation questions in the Design Decisions Register through a documented proposal and playtesting plan before locking numbers.
  2. Define reproducible combat inputs/results, including fleet composition, ship quantities, technology, defenses, intelligence, stance, and reinforcements where implemented.
  3. Implement damage, retreat, destruction, orbital-defense resolution, and complete combat history/reporting.
  4. Require valid occupation forces and a defined duration/continuity rule before transferring system ownership.
  5. Provide automatic defense and recovery options so offline players are not eliminated by a single missed visit.
  6. Test deterministic/reproducible outcomes, simultaneous arrivals, interruption/counterattack, restart during occupation, and recovery after losing territory.
- **Files**: Combat/defense/occupation rules, orders, persistence, reports, UI, and tests (not yet established)

### F-011: Implement technology and command-capacity progression
- **Status**: `TODO`
- **Priority**: `medium`
- **Details**: Add Military, Industrial, and Exploration branches. Research must take time and completed technologies must have real, testable effects without making other specializations obsolete.
- **Steps**:
  1. Define a small initial set of technologies and effects; defer a large tech tree.
  2. Implement research costs, duration, persistent progress, and completion events/reports.
  3. Apply effects in authoritative shared rules (for example sensors, movement, production, construction, fleet capacity, and CP maximum).
  4. Show active research and completed effects in the UI.
  5. Test progression, effect application, restart recovery, and specialization balance.
- **Files**: Research/technology modules, persistence, UI, reports, and tests (not yet established)

### F-012: Implement intelligence and information visibility
- **Status**: `TODO`
- **Priority**: `medium`
- **Details**: Use the simple three-level model—Unknown, Detected, Identified—before considering advanced espionage. Information is a strategic resource and must be recipient-specific.
- **Steps**:
  1. Define what each level reveals for systems and fleets and how sensors/scouting change it.
  2. Apply visibility rules consistently to map, inspection, API responses, events, and reports.
  3. Support estimated enemy strength/confidence only when justified by the level of intelligence.
  4. Test that hidden facts cannot be retrieved by another player.
  5. Defer decoys, deception, electronic warfare, and counterintelligence.
- **Files**: Intelligence/visibility rules, API, map/inspection/reports UI, and tests (not yet established)

### F-013: Implement diplomacy and shared sector events
- **Status**: `TODO`
- **Priority**: `low`
- **Details**: Add asynchronous player interaction without making alliances mandatory. Initial diplomatic scope is trade, alliances, and non-aggression agreements; shared anomalies/objectives may create optional cooperation.
- **Steps**:
  1. Define player/faction identity and authorization based on the selected account/matchmaking model.
  2. Implement proposals, acceptance/expiry, current treaty status, and reports.
  3. Add a small set of persisted sector events with participant visibility and clear lifecycle.
  4. Test concurrent acceptance/expiry, unauthorized actions, and players remaining viable without an alliance.
  5. Defer complex alliance governance and joint military operations.
- **Files**: Diplomacy/event modules, persistence, UI, reports, and tests (not yet established)

### F-014: Implement campaigns, victory conditions, and seasonal reset
- **Status**: `TODO`
- **Priority**: `low`
- **Details**: The proposed campaign lasts approximately four weeks, resets strategic progress, and may preserve historical achievements, titles, discoveries, or cosmetics. Victory conditions and player assignment are not finalized.
- **Steps**:
  1. Decide and document campaign lifecycle, player assignment, victory conditions, and retained history before implementation.
  2. Implement campaign state, start/end, results, and strategic reset without deleting preserved achievements.
  3. Add campaign history/leaderboards only after their data and privacy requirements are clear.
  4. Test reset boundaries, archived results, and isolation between campaigns.
- **Files**: Campaign/matchmaking modules, persistence, UI, and tests (not yet established)

## Improvements

### I-001: Define a repository baseline and developer runbook
- **Status**: `TODO`
- **Priority**: `high`
- **Details**: There is not yet a codebase to inspect: only the two RTF design documents are present. Before implementation, establish the smallest maintainable browser application structure and document how to run, test, and build it.
- **Steps**:
  1. Confirm supported browsers/platforms and whether the first deliverable is a static map prototype or must include a backend.
  2. Choose a framework/build/test setup only after evaluating project constraints; keep the map prototype portable and simple.
  3. Add setup/run/test/build instructions and a minimal smoke test.
  4. Record architecture and hosting/database choices when actually made; do not present proposals as established decisions.
- **Files**: Project manifests, app entry point, tests, and README (not yet established)

### I-002: Establish cross-browser accessibility and responsive quality gates
- **Status**: `TODO`
- **Priority**: `high`
- **Details**: The game is browser-based and platform-independent. Terminal styling must not compromise readability or prevent use on touchscreens, keyboards, assistive technology, or narrow viewports.
- **Steps**:
  1. Define supported browser families and a practical mobile/desktop viewport test matrix with the project owner.
  2. Use semantic controls, keyboard focus, accessible names, non-colour-only status indicators, and sufficient contrast.
  3. Verify map navigation and essential actions without hover, precision gestures, or text commands.
  4. Check layouts at representative narrow phone, tablet, and desktop sizes and record reproducible defects.
- **Files**: UI components/styles and browser tests/docs (not yet established)

### I-003: Add automated game-rule, persistence, and balance simulations
- **Status**: `TODO`
- **Priority**: `medium`
- **Details**: As real rules arrive, guard against economic runaway, unbounded advantage from time online, and regressions in asynchronous processing. Preserve the target of a few short visits per day.
- **Steps**:
  1. Add focused functional tests with each implemented feature; avoid waiting until the full game exists.
  2. Add multi-day simulations for resource growth, expansion, CP progression, combat, occupation, and recovery as those systems become testable.
  3. Exercise restarts, retries, concurrent requests, and offline periods.
  4. Track whether meaningful decisions fit into one short daily visit; tune values from results rather than arbitrary constants.
- **Files**: Test/simulation suites and balance configuration (not yet established)

### I-004: Improve reports, onboarding, and operational feedback
- **Status**: `TODO`
- **Priority**: `medium`
- **Details**: Make a short daily session sufficient by surfacing useful changes and next actions without requiring constant monitoring. Onboarding and notifications should assist rather than pressure players.
- **Steps**:
  1. Add a brief first-session guide for map, exploration, orders, and reports as those features exist.
  2. Make loading, empty, success, failure, and reconnect/error states explicit.
  3. Prioritize urgent threats over routine production reports and provide direct links to relevant objects.
  4. Keep browser notifications optional and non-intrusive; request permission only in context.
  5. Test that a returning player can understand important changes without inspecting every screen.
- **Files**: Onboarding, reports, notification, and shared UI modules (not yet established)

## Suggested implementation order

Do not treat this list as permission to skip acceptance criteria or unresolved decisions.

1. **F-001 / F-002 — Galaxy map and inspection (critical):** deterministic dataset, interactive connected map, selection, zoom/pan, touch/keyboard support, and honest unknown-system presentation.
2. **F-003 — Responsive terminal interface:** map-first shell, accessible controls, status/legend, and navigation placeholders that do not pretend unfinished features work.
3. **I-001 / I-002 — Project and quality foundation:** runbook, supported browser matrix, automated checks, and accessibility verification.
4. **F-004 / F-005 / F-006 — Persistence, authoritative orders, command capacity, scheduler, and reports:** establish these before persistent multiplayer gameplay.
5. **F-007 / F-008 — Exploration, colonisation, colonies, and economy:** deliver the first persistent expansion loop.
6. **F-009 / F-010 — Fleets, movement, combat, and conquest:** resolve combat/occupation decisions before balancing.
7. **F-011 / F-012 — Research and intelligence:** implement actual effects and visibility enforcement, not just screens.
8. **F-013 / F-014 — Diplomacy, shared events, and campaigns:** defer until the core strategic loop is stable.
9. **I-003 / I-004 — Balance, onboarding, reports, and operational polish:** continue throughout implementation and validate against the daily time target.

## Design Decisions Register — Clarify before locking behavior

These are open questions in the source documents, not blockers to building the static map prototype. Use the recommended defaults only where marked proposed; record owner-approved decisions here before implementing dependent rules.

| Topic | Current documents say | Clarification needed |
|---|---|---|
| First milestone order | `todo.rtf` explicitly prioritizes a static interactive map prototype before backend/economy. The design document's roadmap begins with galaxy **and economy**. | Resolved for this backlog by the user's instruction: **galaxy map first**. Keep economy and backend out of the first map milestone. |
| Target daily playtime | `todo.rtf`: approximately 10–15 active minutes/day. Game design: 2–3 visits of 3–5 minutes, about 10–15 minutes/day, with one visit sufficient. | Consistent in total time; preserve one-visit viability and do not require multiple daily check-ins. |
| Browser/platform support | Browser-based, desktop and mobile are required; exact browser versions are unspecified. | Agree a supported browser matrix before release; keep implementation platform-independent. |
| Initial galaxy map ownership | Example maps show own, friendly, neutral, hostile, and unexplored states; final initial distribution is unspecified. | Choose a balanced, deterministic prototype dataset; confirm production starting positions and ownership rules before multiplayer. |
| Backend and hosting | A Node.js server, PostgreSQL, HTTP API, WebSockets for updates, and persistent scheduler are proposed, not confirmed implementation choices. | Inspect repo and operational constraints before adopting them; decide identity/authentication and hosting before live multiplayer. |
| Player assignment | Approximately 10–15 players per match/sector; matchmaking and faction assignment are not specified. | Define how players join a campaign and how empty/imbalanced matches are handled. |
| Command costs and queues | Starting CP 6, proposed maximum 10, daily refresh, no indefinite carry-over; sample action costs are illustrative. | Confirm exact costs, queue limits, and whether queued work reserves resources/CP. |
| Fleet travel | Typical hyperspace jump proposed at 2–6 hours depending on distance and technology. | Define distance/time formula and any minimum/maximum before tuning. |
| Combat, retreat, and defenses | Factors are listed, but formulas, retreat triggers, defense strength, and loss/recovery rules are open. | Define reproducible rules and test cases before implementation; avoid arbitrary balance values. |
| Occupation and home system | Occupation is required; duration and continuity are open. Home-system protection and full-loss recovery are also open. | Decide duration, interruption/counterattack behavior, home-system rules, and comeback path. |
| Campaigns and victory | Approximately four weeks is proposed; objectives may include territorial, scientific, economic, exploration, and collective goals. | Select initial victory criteria, matchmaking, reset timing, and what history persists. |
| Notifications | Reports are required; which events warrant immediate notification is open. | Start with in-app reports; make browser notifications optional and define urgency thresholds. |

## Definition of Done

A feature is not complete because a screen or button exists. It is done when:

- Gameplay rules are implemented and validated at the authoritative layer where applicable.
- State and asynchronous work persist across reloads/restarts where required.
- Success, invalid input, failure, and recovery states are handled visibly.
- Player-specific visibility and permissions are enforced server-side for multiplayer features.
- Relevant tests pass, including the feature's important edge cases.
- Browser usability and accessibility requirements are met for affected screens.
- Directly related documentation and this TODO are updated.
- No known critical regression remains; remaining limitations and open decisions are reported.
