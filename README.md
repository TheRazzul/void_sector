# VOID SECTOR

VOID SECTOR is a browser-based, platform-independent, persistent asynchronous multiplayer space strategy game. The intended experience is a handful of meaningful decisions in a short daily visit, with the world continuing while players are offline.

## Project status

The first implementation milestone is a deterministic, interactive galaxy-map prototype using static data. Its interface is presented as a terminal window with an ASCII network map, system index, and command prompt. Map selection, inspection, route highlighting, pan/zoom, keyboard controls, and the `HELP`, `INSPECT`, `SELECT`, `CLEAR`, `ZOOM`, and `RESET` commands are implemented. Gameplay, backend, and persistence are not yet implemented; unavailable game metrics and sections are explicitly marked. Refer to [TODO.md](./TODO.md) for the ordered backlog and remaining decisions.

## Project structure

```text
void_sector/
├── README.md
├── TODO.md
├── .gitignore
├── package.json
├── docs/       # Game design and technical documentation
├── client/     # Browser-based game interface
├── server/     # Authoritative game API and asynchronous processing
├── shared/     # Domain types, schemas, and contracts shared by client/server
└── test/       # Automated tests
```

## Preferred technical direction

The current preference is a browser client with a **Node.js** server and **PostgreSQL** persistence. This is a direction, not a locked implementation: choose specific frameworks, libraries, hosting, and deployment tooling after inspecting project requirements and recording the decision.

- Keep the client portable across desktop and mobile browsers.
- Keep game rules and persistent state authoritative on the server.
- Use HTTP APIs for ordinary gameplay; use WebSockets for notifications or live updates where useful, not as a requirement for the world to progress.
- Persist orders and scheduled work so player actions continue safely across browser disconnections and server restarts.
- Put stable domain contracts in `shared/` where both client and server need them; avoid duplicating game rules in the browser.
- Do not add a framework, dependency set, or database integration before the map prototype and architecture needs justify it.

## Development

Requires Node.js 20 or newer. No third-party packages are needed for the map prototype.

```sh
npm run dev
npm test
```

Open the local URL printed by the development server (by default `http://127.0.0.1:4173`). The server only serves the local browser prototype and shared data; it is not the multiplayer game backend.

## Design and planning

- [TODO.md](./TODO.md) — task backlog, acceptance criteria, implementation order, and unresolved decisions.
- `docs/` — intended location for the game-design document and future architecture notes. Add the source design document here when it is available in the repository.
