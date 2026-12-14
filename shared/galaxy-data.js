export const MAP_SIZE = Object.freeze({ width: 1200, height: 800 });

export const OWNERSHIP = Object.freeze({
  OWN: { label: "Player-controlled", className: "own" },
  FRI: { label: "Friendly", className: "friendly" },
  NEU: { label: "Neutral", className: "neutral" },
  ENY: { label: "Hostile", className: "hostile" },
  UNK: { label: "Unexplored", className: "unknown" },
});

export const systems = Object.freeze([
  { id: "sol-01", name: "SOL-01", x: 90, y: 112, owner: "OWN", type: "INDUSTRIAL", discovered: true, home: false, resources: "Energy, Alloys" },
  { id: "vega-02", name: "VEGA-02", x: 258, y: 82, owner: "FRI", type: "RESEARCH", discovered: true, home: false, resources: "Data" },
  { id: "nexus-04", name: "NEXUS-04", x: 428, y: 126, owner: "NEU", type: "FRONTIER", discovered: true, home: false },
  { id: "orion-11", name: "ORION-11", x: 598, y: 88, owner: "ENY", type: "MILITARY", discovered: true, home: false },
  { id: "kappa-03", name: "KAPPA-03", x: 772, y: 128, owner: "UNK", type: "UNKNOWN", discovered: false, home: false },
  { id: "draco-08", name: "DRACO-08", x: 958, y: 92, owner: "NEU", type: "RESOURCE", discovered: true, home: false },
  { id: "lyra-05", name: "LYRA-05", x: 1105, y: 142, owner: "UNK", type: "UNKNOWN", discovered: false, home: false },

  { id: "cygnus-12", name: "CYGNUS-12", x: 82, y: 240, owner: "NEU", type: "RESOURCE", discovered: true, home: false },
  { id: "vega-09", name: "VEGA-09", x: 248, y: 232, owner: "OWN", type: "INDUSTRIAL", discovered: true, home: true, resources: "Energy, Alloys" },
  { id: "nexus-07", name: "NEXUS-07", x: 423, y: 250, owner: "FRI", type: "FRONTIER", discovered: true, home: false },
  { id: "orion-03", name: "ORION-03", x: 590, y: 221, owner: "UNK", type: "UNKNOWN", discovered: false, home: false },
  { id: "kepler-14", name: "KEPLER-14", x: 770, y: 245, owner: "ENY", type: "MILITARY", discovered: true, home: false },
  { id: "draco-02", name: "DRACO-02", x: 950, y: 226, owner: "NEU", type: "RESEARCH", discovered: true, home: false, resources: "Data" },
  { id: "lyra-10", name: "LYRA-10", x: 1110, y: 252, owner: "UNK", type: "UNKNOWN", discovered: false, home: false },

  { id: "sol-06", name: "SOL-06", x: 96, y: 365, owner: "UNK", type: "UNKNOWN", discovered: false, home: false },
  { id: "vulcan-01", name: "VULCAN-01", x: 262, y: 372, owner: "NEU", type: "RESOURCE", discovered: true, home: false, resources: "Alloys" },
  { id: "nexus-12", name: "NEXUS-12", x: 430, y: 356, owner: "OWN", type: "RESEARCH", discovered: true, home: false, resources: "Data" },
  { id: "orion-07", name: "ORION-07", x: 602, y: 381, owner: "NEU", type: "FRONTIER", discovered: true, home: false },
  { id: "kepler-03", name: "KEPLER-03", x: 778, y: 359, owner: "UNK", type: "UNKNOWN", discovered: false, home: false },
  { id: "draco-11", name: "DRACO-11", x: 954, y: 382, owner: "ENY", type: "MILITARY", discovered: true, home: false },
  { id: "lyra-02", name: "LYRA-02", x: 1104, y: 365, owner: "NEU", type: "INDUSTRIAL", discovered: true, home: false, resources: "Energy" },

  { id: "cygnus-04", name: "CYGNUS-04", x: 88, y: 492, owner: "FRI", type: "RESEARCH", discovered: true, home: false, resources: "Data" },
  { id: "vega-14", name: "VEGA-14", x: 256, y: 505, owner: "NEU", type: "FRONTIER", discovered: true, home: false },
  { id: "nexus-01", name: "NEXUS-01", x: 430, y: 482, owner: "UNK", type: "UNKNOWN", discovered: false, home: false },
  { id: "orion-15", name: "ORION-15", x: 604, y: 511, owner: "OWN", type: "INDUSTRIAL", discovered: true, home: false, resources: "Energy, Alloys" },
  { id: "kepler-09", name: "KEPLER-09", x: 776, y: 487, owner: "NEU", type: "RESOURCE", discovered: true, home: false, resources: "Relics" },
  { id: "draco-05", name: "DRACO-05", x: 954, y: 514, owner: "UNK", type: "UNKNOWN", discovered: false, home: false },
  { id: "lyra-07", name: "LYRA-07", x: 1108, y: 490, owner: "ENY", type: "MILITARY", discovered: true, home: false },

  { id: "sol-12", name: "SOL-12", x: 92, y: 625, owner: "NEU", type: "FRONTIER", discovered: true, home: false },
  { id: "vega-04", name: "VEGA-04", x: 260, y: 638, owner: "UNK", type: "UNKNOWN", discovered: false, home: false },
  { id: "nexus-09", name: "NEXUS-09", x: 432, y: 612, owner: "FRI", type: "INDUSTRIAL", discovered: true, home: false, resources: "Energy, Alloys" },
  { id: "sagittarius-02", name: "SAGITTARIUS-02", x: 600, y: 646, owner: "NEU", type: "RESOURCE", discovered: true, home: false, resources: "Relics" },
  { id: "kepler-12", name: "KEPLER-12", x: 778, y: 618, owner: "OWN", type: "MILITARY", discovered: true, home: false },
  { id: "draco-14", name: "DRACO-14", x: 952, y: 647, owner: "UNK", type: "UNKNOWN", discovered: false, home: false },
  { id: "lyra-13", name: "LYRA-13", x: 1105, y: 625, owner: "NEU", type: "RESEARCH", discovered: true, home: false, resources: "Data" },
]);

export const routes = Object.freeze([
  ["sol-01", "vega-02"], ["vega-02", "nexus-04"], ["nexus-04", "orion-11"], ["orion-11", "kappa-03"], ["kappa-03", "draco-08"], ["draco-08", "lyra-05"],
  ["cygnus-12", "vega-09"], ["vega-09", "nexus-07"], ["nexus-07", "orion-03"], ["orion-03", "kepler-14"], ["kepler-14", "draco-02"], ["draco-02", "lyra-10"],
  ["sol-06", "vulcan-01"], ["vulcan-01", "nexus-12"], ["nexus-12", "orion-07"], ["orion-07", "kepler-03"], ["kepler-03", "draco-11"], ["draco-11", "lyra-02"],
  ["cygnus-04", "vega-14"], ["vega-14", "nexus-01"], ["nexus-01", "orion-15"], ["orion-15", "kepler-09"], ["kepler-09", "draco-05"], ["draco-05", "lyra-07"],
  ["sol-12", "vega-04"], ["vega-04", "nexus-09"], ["nexus-09", "sagittarius-02"], ["sagittarius-02", "kepler-12"], ["kepler-12", "draco-14"], ["draco-14", "lyra-13"],

  ["sol-01", "cygnus-12"], ["vega-02", "vega-09"], ["nexus-04", "nexus-07"], ["orion-11", "orion-03"], ["kappa-03", "kepler-14"], ["draco-08", "draco-02"], ["lyra-05", "lyra-10"],
  ["cygnus-12", "sol-06"], ["vega-09", "vulcan-01"], ["nexus-07", "nexus-12"], ["orion-03", "orion-07"], ["kepler-14", "kepler-03"], ["draco-02", "draco-11"], ["lyra-10", "lyra-02"],
  ["sol-06", "cygnus-04"], ["vulcan-01", "vega-14"], ["nexus-12", "nexus-01"], ["orion-07", "orion-15"], ["kepler-03", "kepler-09"], ["draco-11", "draco-05"], ["lyra-02", "lyra-07"],
  ["cygnus-04", "sol-12"], ["vega-14", "vega-04"], ["nexus-01", "nexus-09"], ["orion-15", "sagittarius-02"], ["kepler-09", "kepler-12"], ["draco-05", "draco-14"], ["lyra-07", "lyra-13"],
]);

export const mapRows = Object.freeze([
  ["sol-01", "vega-02", "nexus-04", "orion-11", "kappa-03", "draco-08", "lyra-05"],
  ["cygnus-12", "vega-09", "nexus-07", "orion-03", "kepler-14", "draco-02", "lyra-10"],
  ["sol-06", "vulcan-01", "nexus-12", "orion-07", "kepler-03", "draco-11", "lyra-02"],
  ["cygnus-04", "vega-14", "nexus-01", "orion-15", "kepler-09", "draco-05", "lyra-07"],
  ["sol-12", "vega-04", "nexus-09", "sagittarius-02", "kepler-12", "draco-14", "lyra-13"],
]);

export function getSystemById(id) {
  return systems.find((system) => system.id === id) ?? null;
}

export function getConnectedSystemIds(systemId) {
  return routes.flatMap(([from, to]) => {
    if (from === systemId) return [to];
    if (to === systemId) return [from];
    return [];
  });
}

export function getVisibleSystemDetails(system) {
  if (!system) return null;
  return {
    name: system.name,
    owner: OWNERSHIP[system.owner].label,
    ownerCode: system.owner,
    type: system.discovered ? system.type : "UNKNOWN",
    discovered: system.discovered,
    resources: system.discovered ? (system.resources ?? "No confirmed deposits") : null,
    home: system.home,
  };
}
