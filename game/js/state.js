"use strict";
/* The Lantern Keeper's Last Night — game state, hotspots, and every line. */
const HOTSPOTS = [
  { id: "key", label: "Brass key", x: 228, y: 230, w: 64, h: 92 },
  { id: "lamp", label: "Oil lamp", x: 798, y: 330, w: 96, h: 84 },
  { id: "chest", label: "Sea-chest", x: 958, y: 478, w: 224, h: 132 },
];
const LINES = {
  start: "One more night, one last logbook \u2014 and the chest still keeps its secret.",
  key: "A brass key, cold as the sea air. It must fit something in this room.",
  lamp: "The lamp wakes. Now I can see what the dark was hiding.",
  chestDark: "Too dark to see the lock. I need light first.",
  chestLocked: "A brass lock, stubborn as the tide. It wants its key.",
  cover: "Two lights in my pack, one secret left in the chest.",
  win: "The last logbook page: \u2018The light never belonged to the tower. It belonged to whoever kept it.\u2019 \u2014 Night complete.",
};
const state = { hasKey: false, hasLamp: false, chestOpen: false, won: false,
  line: LINES.start, hover: null };
