"use strict";
/* Input, hotspots, dialogue, inventory, and the three screenshot states. */
const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");
const lineEl = document.getElementById("line");
const tooltipEl = document.getElementById("tooltip");
const winEl = document.getElementById("win");
const slotKey = document.getElementById("slot-key");
const slotLamp = document.getElementById("slot-lamp");

function setLine(text) {
  state.line = text;
  lineEl.textContent = text;
}
function fillSlot(slot, name) {
  slot.classList.add("filled");
  slot.querySelector(".slot-name").textContent = name;
}
function blip(freq) {
  try {
    const ac = new (window.AudioContext || window.webkitAudioContext)();
    const o = ac.createOscillator();
    const g = ac.createGain();
    o.frequency.value = freq || 620;
    g.gain.value = 0.04;
    o.connect(g); g.connect(ac.destination);
    o.start(); o.stop(ac.currentTime + 0.07);
  } catch (e) { /* sound is garnish; silence is fine */ }
}
function useHotspot(id) {
  if (id === "key") {
    if (state.hasKey) setLine("The hook hangs empty \u2014 the key is in my pack.");
    else { state.hasKey = true; fillSlot(slotKey, "Brass key"); setLine(LINES.key); }
  } else if (id === "lamp") {
    if (state.hasLamp) setLine("A ring of dust where the lamp stood.");
    else { state.hasLamp = true; fillSlot(slotLamp, "Oil lamp"); setLine(LINES.lamp); }
  } else if (id === "chest") {
    if (state.chestOpen) setLine("The logbook page is safe in my pack. One night left, and then the sea.");
    else if (!state.hasLamp) setLine(LINES.chestDark);
    else if (!state.hasKey) setLine(LINES.chestLocked);
    else { state.chestOpen = true; state.won = true; winEl.hidden = false; setLine(LINES.win); }
  }
  blip(id === "chest" && state.won ? 880 : 620);
}
function hotspotAt(mx, my) {
  for (const h of HOTSPOTS) {
    if (mx >= h.x && mx <= h.x + h.w && my >= h.y && my <= h.y + h.h) return h;
  }
  return null;
}
function toGame(e) {
  const r = canvas.getBoundingClientRect();
  return { x: (e.clientX - r.left) * (1280 / r.width), y: (e.clientY - r.top) * (800 / r.height) };
}
canvas.addEventListener("mousemove", (e) => {
  const p = toGame(e);
  const h = hotspotAt(p.x, p.y);
  state.hover = h ? h.id : null;
  canvas.style.cursor = h ? "pointer" : "default";
  if (h) {
    tooltipEl.hidden = false;
    tooltipEl.textContent = h.label;
    tooltipEl.style.left = (p.x + 16) + "px";
    tooltipEl.style.top = (p.y + 14) + "px";
  } else tooltipEl.hidden = true;
});
canvas.addEventListener("click", (e) => {
  const h = hotspotAt(toGame(e).x, toGame(e).y);
  if (h) useHotspot(h.id);
});
document.addEventListener("keydown", (e) => {
  const map = { Digit1: "key", Digit2: "lamp", Digit3: "chest" };
  if (map[e.code]) useHotspot(map[e.code]);
});
function applyShot() {
  const shot = new URLSearchParams(location.search).get("shot");
  if (shot === "cover") {
    state.hasKey = true; state.hasLamp = true;
    fillSlot(slotKey, "Brass key"); fillSlot(slotLamp, "Oil lamp");
    setLine(LINES.cover);
  } else if (shot === "win") {
    state.hasKey = true; state.hasLamp = true; state.chestOpen = true; state.won = true;
    fillSlot(slotKey, "Brass key"); fillSlot(slotLamp, "Oil lamp");
    winEl.hidden = false;
    setLine(LINES.win);
  }
}
function frame(t) {
  drawScene(ctx, t);
  requestAnimationFrame(frame);
}
applyShot();
requestAnimationFrame(frame);
