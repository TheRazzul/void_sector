import {
  OWNERSHIP,
  getConnectedSystemIds,
  getSystemById,
  getVisibleSystemDetails,
  mapRows,
  routes,
  systems,
} from "../shared/galaxy-data.js";

const terminal = document.querySelector("#terminal-screen");
const map = document.querySelector("#galaxy-map");
const mapViewport = document.querySelector("#map-viewport");
const systemList = document.querySelector("#system-list");
const inspection = document.querySelector("#inspection-content");
const commandForm = document.querySelector("#command-form");
const commandInput = document.querySelector("#command-input");
const commandHelp = document.querySelector("#command-help");
const zoomOutput = document.querySelector("#zoom-level");
const minScale = 0.72;
const maxScale = 2.4;
const view = { scale: 1 };
const systemCodes = new Map(
  systems.map((system, index) => [system.id, index < 26
    ? String.fromCharCode(65 + index)
    : String(index - 25)]),
);
const codeSystems = new Map(systems.map((system) => [systemCodes.get(system.id), system]));
const routeIds = new Set(routes.map(([from, to]) => routeKey(from, to)));
let selectedSystemId = null;
let drag = null;
let suppressMapClick = false;

function routeKey(from, to) {
  return [from, to].sort().join(":");
}

function createTextElement(tagName, className, text) {
  const element = document.createElement(tagName);
  element.className = className;
  element.textContent = text;
  return element;
}

function createRoute(text, from, to, orientation) {
  const route = createTextElement("span", `route route-${orientation}`, text);
  if (from && to) {
    route.dataset.from = from;
    route.dataset.to = to;
  }
  return route;
}

function createSystemButton(system) {
  const owner = OWNERSHIP[system.owner];
  const code = systemCodes.get(system.id);
  const label = system.discovered ? system.type : "UNEXPLORED";
  const button = createTextElement(
    "button",
    `system-node ${owner.className}`,
    `[${code}]`,
  );
  button.type = "button";
  button.dataset.systemId = system.id;
  button.dataset.code = code;
  button.setAttribute("aria-pressed", "false");
  button.setAttribute(
    "aria-label",
    `${code}, ${system.name}, ${owner.label}, ${label}${system.home ? ", home system" : ""}`,
  );
  button.title = `${code} / ${system.name} / ${owner.label}`;
  return button;
}

function renderAsciiMap() {
  const stars = createTextElement("span", "map-stars", "       .       *           .       o");
  map.append(stars, document.createTextNode("\n\n"));

  mapRows.forEach((rowIds, rowIndex) => {
    const rowSystems = rowIds.map(getSystemById);
    rowSystems.forEach((system, columnIndex) => {
      if (system) map.append(createSystemButton(system));
      else map.append(document.createTextNode("   "));

      const next = rowSystems[columnIndex + 1];
      if (next) {
        const connected = routeIds.has(routeKey(system.id, next.id));
        map.append(createRoute(connected ? "--" : "  ", connected ? system.id : null, connected ? next.id : null, "horizontal"));
      }
    });
    map.append(document.createTextNode("\n"));

    const nextRow = mapRows[rowIndex + 1];
    if (nextRow) {
      rowSystems.forEach((system, columnIndex) => {
        const below = getSystemById(nextRow[columnIndex]);
        const connected = system && below && routeIds.has(routeKey(system.id, below.id));
        map.append(document.createTextNode(" "));
        map.append(createRoute(connected ? "|" : " ", connected ? system.id : null, connected ? below.id : null, "vertical"));
        map.append(document.createTextNode(" "));
        if (columnIndex < rowSystems.length - 1) map.append(document.createTextNode("  "));
      });
      map.append(document.createTextNode("\n"));
    }
  });
}

function renderSystemDirectory() {
  for (const system of systems) {
    const owner = OWNERSHIP[system.owner];
    const code = systemCodes.get(system.id);
    const classification = system.discovered ? system.type : "UNKNOWN";
    const suffix = system.home ? " HOME SYSTEM" : "";
    const row = createSystemButton(system);
    row.classList.add("directory-entry");
    row.textContent = `${code} ${system.name} [${system.owner}] ${classification}${suffix}`;
    row.setAttribute(
      "aria-label",
      `Inspect ${code}, ${system.name}, ${owner.label}, ${classification}${system.home ? ", home system" : ""}`,
    );
    systemList.append(row);
  }
}

function renderLegend() {
  const legend = document.querySelector("#legend");
  for (const [code, ownership] of Object.entries(OWNERSHIP)) {
    const item = document.createElement("li");
    const label = createTextElement("span", "legend-code", `[${code}]`);
    const meaning = document.createTextNode(` ${ownership.label}`);
    item.append(label, meaning);
    legend.append(item);
  }
}

function renderEmptyInspection() {
  const empty = document.createElement("div");
  empty.className = "inspection-empty";
  empty.append(
    createTextElement("p", "inspection-line", "SYSTEM: --"),
    createTextElement("p", "inspection-line", "OWNER: --"),
    createTextElement("p", "inspection-line", "CLASS: --"),
    createTextElement("p", "inspection-line", "STATUS: AWAITING SELECTION"),
    createTextElement("p", "inspection-note", "Select a map symbol or system-index entry."),
  );
  inspection.replaceChildren(empty);
}

function addInspectionLine(parent, label, value, valueClass = "") {
  const line = document.createElement("p");
  line.className = "inspection-line";
  const key = createTextElement("span", "inspection-key", `${label}:`);
  const detail = createTextElement("span", `inspection-value ${valueClass}`.trim(), value);
  line.append(key, document.createTextNode(" "), detail);
  parent.append(line);
}

function renderSystemInspection(system) {
  const details = getVisibleSystemDetails(system);
  const code = systemCodes.get(system.id);
  const wrapper = document.createElement("div");
  wrapper.className = "system-details";
  wrapper.append(createTextElement("p", "inspection-line", `SYSTEM: [${code}] ${details.name}`));
  addInspectionLine(wrapper, "OWNER", `[${details.ownerCode}] ${details.owner}`, OWNERSHIP[system.owner].className);
  addInspectionLine(wrapper, "CLASS", details.type);
  addInspectionLine(wrapper, "STATUS", details.discovered ? "DISCOVERED" : "UNEXPLORED");
  if (details.home) addInspectionLine(wrapper, "DESIGNATION", "HOME SYSTEM");
  if (details.resources !== null) addInspectionLine(wrapper, "RESOURCES", details.resources);

  wrapper.append(createTextElement("p", "inspection-label", "CONNECTIONS:"));
  const connections = document.createElement("div");
  connections.className = "connection-list";
  for (const connectedId of getConnectedSystemIds(system.id)) {
    const connected = getSystemById(connectedId);
    const button = createSystemButton(connected);
    button.classList.add("connection-entry");
    button.textContent = `[${systemCodes.get(connected.id)}] ${connected.name}`;
    button.setAttribute("aria-label", `Inspect connected system ${connected.name}`);
    connections.append(button);
  }
  wrapper.append(connections);
  wrapper.append(createTextElement(
    "p",
    "inspection-note",
    details.discovered
      ? "INTEL: Displayed data reflects available sector records."
      : "INTEL: Classification and resource details withheld; no verified data.",
  ));
  inspection.replaceChildren(wrapper);
}

function updateSelection() {
  const selected = getSystemById(selectedSystemId);
  const connectedIds = new Set(selected ? getConnectedSystemIds(selected.id) : []);
  for (const node of terminal.querySelectorAll(".system-node")) {
    const isSelected = node.dataset.systemId === selectedSystemId;
    node.classList.toggle("is-selected", isSelected);
    node.classList.toggle("is-connected", connectedIds.has(node.dataset.systemId));
    node.setAttribute("aria-pressed", String(isSelected));
  }
  for (const route of map.querySelectorAll(".route")) {
    const isConnected = selected
      && (route.dataset.from === selected.id || route.dataset.to === selected.id);
    route.classList.toggle("is-connected", Boolean(isConnected));
  }
  if (selected) renderSystemInspection(selected);
  else renderEmptyInspection();
}

function selectSystem(id) {
  selectedSystemId = getSystemById(id) ? id : null;
  updateSelection();
}

function updateZoomDisplay() {
  const percentage = Math.round(view.scale * 100);
  zoomOutput.value = `${percentage}%`;
  zoomOutput.textContent = `${percentage}%`;
  map.style.removeProperty("font-size");
  const baseFontSize = Number.parseFloat(getComputedStyle(map).fontSize);
  map.style.fontSize = `${baseFontSize * view.scale}px`;
}

function zoomAt(nextScale, point = {
  x: mapViewport.clientWidth / 2,
  y: mapViewport.clientHeight / 2,
}) {
  const scale = Math.min(maxScale, Math.max(minScale, nextScale));
  const ratio = scale / view.scale;
  view.scale = scale;
  updateZoomDisplay();
  mapViewport.scrollLeft = (mapViewport.scrollLeft + point.x) * ratio - point.x;
  mapViewport.scrollTop = (mapViewport.scrollTop + point.y) * ratio - point.y;
}

function resetMap() {
  view.scale = 1;
  updateZoomDisplay();
  mapViewport.scrollTo({ left: 0, top: 0 });
}

function focusSystem(id) {
  for (const node of map.querySelectorAll(".system-node")) {
    if (node.dataset.systemId === id) {
      node.focus();
      return;
    }
  }
}

renderAsciiMap();
renderSystemDirectory();
renderLegend();
renderEmptyInspection();
updateZoomDisplay();

terminal.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-system-id]");
  if (!button) return;
  selectSystem(button.dataset.systemId);
  if (button.classList.contains("connection-entry")) focusSystem(button.dataset.systemId);
});

terminal.addEventListener("keydown", (event) => {
  const node = event.target.closest(".system-node");
  if (!node) return;
  if (event.key === "Enter" || event.key === " ") {
    event.preventDefault();
    selectSystem(node.dataset.systemId);
    return;
  }
  const direction = {
    ArrowUp: { x: 0, y: -1 },
    ArrowRight: { x: 1, y: 0 },
    ArrowDown: { x: 0, y: 1 },
    ArrowLeft: { x: -1, y: 0 },
  }[event.key];
  if (!direction) return;

  const current = getSystemById(node.dataset.systemId);
  const neighbor = getConnectedSystemIds(current.id)
    .map(getSystemById)
    .map((system) => ({ system, dx: system.x - current.x, dy: system.y - current.y }))
    .filter(({ dx, dy }) => dx * direction.x + dy * direction.y > 0)
    .sort((a, b) => {
      const score = ({ dx, dy }) => (
        Math.abs(dx * direction.y - dy * direction.x)
        + (dx * direction.x + dy * direction.y) * 0.1
      );
      return score(a) - score(b);
    })[0];
  if (neighbor) {
    event.preventDefault();
    focusSystem(neighbor.system.id);
  }
});

inspection.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-system-id]");
  if (button) focusSystem(button.dataset.systemId);
});

document.querySelector("#clear-selection").addEventListener("click", () => selectSystem(null));
document.querySelector("#zoom-in").addEventListener("click", () => zoomAt(view.scale * 1.2));
document.querySelector("#zoom-out").addEventListener("click", () => zoomAt(view.scale / 1.2));
document.querySelector("#reset-map").addEventListener("click", resetMap);

commandForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const command = commandInput.value.trim();
  const [verb, ...args] = command.split(/\s+/);
  const argument = args.join(" ").replace(/^\[|\]$/g, "").toLowerCase();

  if (!verb) {
    commandHelp.textContent = "ERROR: EMPTY COMMAND. TYPE HELP";
    commandInput.value = "";
    return;
  }
  const action = verb.toLowerCase();
  if (action === "help") {
    commandHelp.textContent = "HELP | INSPECT <CODE OR SYSTEM> | CLEAR | ZOOM IN/OUT | RESET";
  } else if (action === "inspect" || action === "select") {
    const system = codeSystems.get(argument.toUpperCase())
      ?? systems.find(({ id, name }) => id.toLowerCase() === argument || name.toLowerCase() === argument);
    if (system) {
      selectSystem(system.id);
      commandHelp.textContent = `OK: SYSTEM [${systemCodes.get(system.id)}] ${system.name} SELECTED`;
    } else {
      commandHelp.textContent = `ERROR: SYSTEM "${args.join(" ")}" NOT FOUND`;
    }
  } else if (action === "clear") {
    selectSystem(null);
    commandHelp.textContent = "OK: SELECTION CLEARED";
  } else if (action === "reset" || (action === "zoom" && argument === "reset")) {
    resetMap();
    commandHelp.textContent = "OK: MAP VIEW RESET";
  } else if (action === "zoom" && argument === "in") {
    zoomAt(view.scale * 1.2);
    commandHelp.textContent = `OK: MAP SCALE ${zoomOutput.value}`;
  } else if (action === "zoom" && argument === "out") {
    zoomAt(view.scale / 1.2);
    commandHelp.textContent = `OK: MAP SCALE ${zoomOutput.value}`;
  } else if (action === "fleet" || action === "fleets") {
    commandHelp.textContent = "UNAVAILABLE: FLEET COMMANDS ARE NOT IMPLEMENTED";
  } else {
    commandHelp.textContent = "ERROR: UNKNOWN COMMAND. TYPE HELP";
  }
  commandInput.value = "";
});

mapViewport.addEventListener("wheel", (event) => {
  event.preventDefault();
  const bounds = mapViewport.getBoundingClientRect();
  zoomAt(view.scale * (event.deltaY < 0 ? 1.12 : 1 / 1.12), {
    x: event.clientX - bounds.left,
    y: event.clientY - bounds.top,
  });
}, { passive: false });

mapViewport.addEventListener("pointerdown", (event) => {
  if (event.pointerType === "touch" || event.button !== 0 || event.target.closest("button")) return;
  suppressMapClick = false;
  drag = {
    x: event.clientX,
    y: event.clientY,
    scrollLeft: mapViewport.scrollLeft,
    scrollTop: mapViewport.scrollTop,
  };
  mapViewport.setPointerCapture(event.pointerId);
});

mapViewport.addEventListener("pointermove", (event) => {
  if (!drag) return;
  const dx = event.clientX - drag.x;
  const dy = event.clientY - drag.y;
  if (Math.hypot(dx, dy) > 3) suppressMapClick = true;
  mapViewport.scrollLeft = drag.scrollLeft - dx;
  mapViewport.scrollTop = drag.scrollTop - dy;
});

mapViewport.addEventListener("pointerup", () => {
  drag = null;
});

mapViewport.addEventListener("pointercancel", () => {
  drag = null;
  suppressMapClick = false;
});

mapViewport.addEventListener("click", (event) => {
  if (suppressMapClick) {
    suppressMapClick = false;
    return;
  }
  if (!event.target.closest("button")) selectSystem(null);
});

document.addEventListener("keydown", (event) => {
  if (event.altKey || event.ctrlKey || event.metaKey) return;
  const target = event.target;
  if (target instanceof HTMLElement
    && (target.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName))) {
    return;
  }
  if (event.key === "+" || event.key === "=") zoomAt(view.scale * 1.2);
  else if (event.key === "-") zoomAt(view.scale / 1.2);
  else if (event.key === "0") resetMap();
  else if (event.key === "Escape") selectSystem(null);
});
