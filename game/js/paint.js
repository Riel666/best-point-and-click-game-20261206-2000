"use strict";
/* Painting: every pixel of the cottage is drawn here in code. No image files. */

const CLOAK = "#2a5a4e";
const WOOD = "#6b4527";

function rr(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function star(ctx, x, y, r, alpha) {
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.fillStyle = "#ffd76a";
  ctx.beginPath();
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI) / 4 - Math.PI / 2;
    const rad = i % 2 === 0 ? r : r * 0.28;
    const px = x + Math.cos(a) * rad;
    const py = y + Math.sin(a) * rad;
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function drawWall(ctx) {
  ctx.fillStyle = WOOD;
  ctx.fillRect(0, 0, 1280, 470);
  for (let y = 0; y < 470; y += 58) {
    ctx.fillStyle = "rgba(0,0,0,0.12)";
    ctx.fillRect(0, y, 1280, 3);
    ctx.fillStyle = "rgba(255,220,170,0.05)";
    ctx.fillRect(0, y + 3, 1280, 2);
  }
  ctx.strokeStyle = "rgba(0,0,0,0.10)";
  ctx.lineWidth = 1;
  for (let i = 0; i < 34; i++) {
    const y = 20 + ((i * 137) % 440);
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.bezierCurveTo(400, y + 6, 800, y - 6, 1280, y + 3);
    ctx.stroke();
  }
  ctx.fillStyle = "#4a2f1c";
  ctx.fillRect(0, 470, 1280, 330);
  for (let x = 0; x < 1280; x += 160) {
    ctx.fillStyle = "rgba(0,0,0,0.15)";
    ctx.fillRect(x, 470, 3, 330);
  }
  ctx.fillStyle = "rgba(255,220,170,0.06)";
  ctx.fillRect(0, 470, 1280, 3);
}

function drawWindow(ctx, t) {
  ctx.save();
  ctx.beginPath();
  ctx.arc(390, 190, 115, 0, Math.PI * 2);
  ctx.clip();
  const sky = ctx.createLinearGradient(0, 75, 0, 305);
  sky.addColorStop(0, "#101d38");
  sky.addColorStop(0.6, "#274b73");
  sky.addColorStop(1, "#3f6d94");
  ctx.fillStyle = sky;
  ctx.fillRect(275, 75, 230, 230);
  ctx.fillStyle = "#dfe8ff";
  const stars = [[300, 110], [340, 95], [420, 105], [455, 135], [310, 160], [445, 180], [370, 130]];
  for (const s of stars) { ctx.fillRect(s[0], s[1], 3, 3); }
  ctx.fillStyle = "#f4ead0";
  ctx.beginPath(); ctx.arc(435, 145, 30, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "rgba(0,0,0,0.08)";
  ctx.beginPath(); ctx.arc(426, 138, 7, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(447, 155, 5, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#16324a";
  ctx.fillRect(275, 240, 230, 65);
  ctx.strokeStyle = "rgba(220,235,255,0.35)";
  ctx.lineWidth = 2;
  for (let i = 0; i < 3; i++) {
    const y = 258 + i * 16;
    ctx.beginPath();
    for (let x = 275; x <= 505; x += 10) {
      const yy = y + Math.sin((x + t * 0.05) * 0.05 + i) * 3;
      if (x === 275) ctx.moveTo(x, yy); else ctx.lineTo(x, yy);
    }
    ctx.stroke();
  }
  ctx.restore();
  ctx.strokeStyle = "#3d2716";
  ctx.lineWidth = 13;
  ctx.beginPath(); ctx.arc(390, 190, 115, 0, Math.PI * 2); ctx.stroke();
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.moveTo(390, 75); ctx.lineTo(390, 305);
  ctx.moveTo(275, 190); ctx.lineTo(505, 190);
  ctx.stroke();
}

function drawFireplace(ctx, t) {
  ctx.fillStyle = "#7a756c";
  rr(ctx, 1030, 290, 210, 180, 12); ctx.fill();
  ctx.fillStyle = "#5d5952";
  for (let y = 300; y < 460; y += 32) { ctx.fillRect(1030, y, 210, 3); }
  ctx.fillStyle = "#1a0f08";
  rr(ctx, 1075, 350, 120, 120, 10); ctx.fill();
  const flick = Math.sin(t * 0.006) * 5 + Math.sin(t * 0.013) * 3;
  const fg = ctx.createRadialGradient(1135, 445, 8, 1135, 445, 80);
  fg.addColorStop(0, "rgba(255,190,80,0.85)");
  fg.addColorStop(0.5, "rgba(230,110,30,0.45)");
  fg.addColorStop(1, "rgba(230,110,30,0)");
  ctx.fillStyle = fg;
  ctx.fillRect(1045, 365, 180, 105);
  ctx.fillStyle = "#ff9a2e";
  ctx.beginPath(); ctx.ellipse(1135, 452, 24 + flick * 0.3, 34 + flick, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#ffd76a";
  ctx.beginPath(); ctx.ellipse(1135, 458, 12, 21 + flick * 0.6, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#4a2c14";
  ctx.fillRect(1095, 458, 80, 9);
  ctx.fillStyle = "#3d2716";
  ctx.fillRect(1020, 278, 230, 14);
  ctx.fillStyle = "#e8ddc0";
  ctx.fillRect(1085, 252, 10, 26);
  ctx.fillStyle = "#ffb84d";
  ctx.beginPath(); ctx.ellipse(1090, 246, 4, 7 + Math.sin(t * 0.01) * 2, 0, 0, Math.PI * 2); ctx.fill();
}

function drawDesk(ctx) {
  ctx.fillStyle = "#5a3a20";
  rr(ctx, 690, 400, 270, 20, 6); ctx.fill();
  ctx.fillStyle = "#4a2f1a";
  ctx.fillRect(700, 420, 14, 50);
  ctx.fillRect(936, 420, 14, 50);
  ctx.fillStyle = "#efe6cc";
  ctx.save(); ctx.translate(730, 382); ctx.rotate(-0.06); ctx.fillRect(0, 0, 70, 22); ctx.restore();
  ctx.save(); ctx.translate(800, 388); ctx.rotate(0.08); ctx.fillRect(0, 0, 60, 20); ctx.restore();
  ctx.strokeStyle = "rgba(60,50,30,0.5)";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(736, 390); ctx.lineTo(792, 388);
  ctx.moveTo(738, 398); ctx.lineTo(786, 396);
  ctx.stroke();
  ctx.fillStyle = "#20242e";
  ctx.fillRect(872, 380, 16, 20);
  if (!state.hasLamp) drawLamp(ctx, 845, 365, 1);
}

function drawLamp(ctx, x, y, s) {
  ctx.fillStyle = "#c9a227";
  ctx.beginPath(); ctx.ellipse(x, y + 18, 22 * s, 7 * s, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillRect(x - 4 * s, y - 8 * s, 8 * s, 26 * s);
  ctx.beginPath();
  ctx.moveTo(x - 12 * s, y - 6 * s); ctx.lineTo(x + 12 * s, y - 6 * s);
  ctx.lineTo(x + 7 * s, y - 20 * s); ctx.lineTo(x - 7 * s, y - 20 * s);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = "#ffcf5e";
  ctx.beginPath(); ctx.ellipse(x, y - 26 * s, 4 * s, 8 * s, 0, 0, Math.PI * 2); ctx.fill();
}

function drawDoorAndKey(ctx) {
  ctx.fillStyle = "#3d2716";
  rr(ctx, 40, 140, 170, 330, 8); ctx.fill();
  ctx.fillStyle = "#54371f";
  ctx.fillRect(52, 152, 146, 306);
  ctx.strokeStyle = "rgba(0,0,0,0.25)";
  ctx.lineWidth = 3;
  ctx.strokeRect(66, 168, 118, 120);
  ctx.strokeRect(66, 306, 118, 120);
  ctx.fillStyle = "#c9a227";
  ctx.beginPath(); ctx.arc(188, 322, 9, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#8a6d3b";
  ctx.fillRect(246, 248, 6, 26);
  ctx.beginPath(); ctx.arc(249, 248, 8, Math.PI, 0); ctx.stroke();
  if (!state.hasKey) drawKey(ctx, 249, 282);
}

function drawKey(ctx, x, y) {
  ctx.strokeStyle = "#e8c15a";
  ctx.lineWidth = 4;
  ctx.beginPath(); ctx.arc(x, y, 10, 0, Math.PI * 2); ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(x, y + 10); ctx.lineTo(x, y + 44);
  ctx.moveTo(x, y + 36); ctx.lineTo(x + 10, y + 36);
  ctx.moveTo(x, y + 44); ctx.lineTo(x + 8, y + 44);
  ctx.stroke();
}

function drawRug(ctx) {
  ctx.fillStyle = "#7d2e2e";
  ctx.beginPath(); ctx.ellipse(640, 565, 260, 44, 0, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = "#d9b36a";
  ctx.lineWidth = 3;
  ctx.beginPath(); ctx.ellipse(640, 565, 235, 36, 0, 0, Math.PI * 2); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(640, 565, 150, 24, 0, 0, Math.PI * 2); ctx.stroke();
}

function drawChest(ctx) {
  const x = 960, y = 500;
  ctx.fillStyle = "#5a3a20";
  rr(ctx, x, y + 30, 220, 72, 8); ctx.fill();
  ctx.fillStyle = "#6b4527";
  if (state.chestOpen) {
    ctx.save();
    ctx.translate(x + 110, y + 30);
    ctx.rotate(-0.5);
    rr(ctx, -110, -34, 220, 34, 10); ctx.fill();
    ctx.restore();
  } else {
    rr(ctx, x, y, 220, 36, 12); ctx.fill();
  }
  ctx.fillStyle = "#c9a227";
  ctx.fillRect(x + 20, y + (state.chestOpen ? 30 : 0), 12, 72);
  ctx.fillRect(x + 188, y + (state.chestOpen ? 30 : 0), 12, 72);
  if (!state.chestOpen) {
    ctx.fillStyle = "#8a6d3b";
    rr(ctx, x + 96, y + 16, 28, 32, 5); ctx.fill();
    ctx.fillStyle = "#2b1a0c";
    ctx.beginPath(); ctx.arc(x + 110, y + 30, 5, 0, Math.PI * 2); ctx.fill();
  } else {
    ctx.fillStyle = "#f2ead2";
    ctx.save(); ctx.translate(x + 110, y + 8); ctx.rotate(-0.04); ctx.fillRect(-52, -16, 104, 34); ctx.restore();
    ctx.strokeStyle = "rgba(60,50,30,0.55)";
    ctx.beginPath();
    ctx.moveTo(x + 66, y + 2); ctx.lineTo(x + 152, y + 0);
    ctx.moveTo(x + 66, y + 10); ctx.lineTo(x + 148, y + 8);
    ctx.stroke();
  }
}

function drawMira(ctx, t) {
  const bob = Math.sin(t * 0.002) * 2;
  ctx.fillStyle = CLOAK;
  ctx.beginPath();
  ctx.moveTo(566, 292 + bob);
  ctx.quadraticCurveTo(560, 380, 542, 470);
  ctx.lineTo(648, 470);
  ctx.quadraticCurveTo(630, 380, 618, 292 + bob);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = CLOAK;
  ctx.beginPath(); ctx.arc(592, 262 + bob, 30, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#e8c39a";
  ctx.beginPath(); ctx.arc(592, 266 + bob, 19, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "rgba(40,20,10,0.55)";
  ctx.beginPath(); ctx.arc(592, 256 + bob, 20, 0, Math.PI); ctx.fill();
  ctx.fillStyle = "#241a12";
  ctx.fillRect(583, 264 + bob, 4, 4);
  ctx.fillRect(598, 264 + bob, 4, 4);
  ctx.strokeStyle = CLOAK;
  ctx.lineWidth = 12;
  ctx.beginPath(); ctx.moveTo(616, 336 + bob); ctx.lineTo(648, 386 + bob); ctx.stroke();
  ctx.fillStyle = "#c9a227";
  ctx.fillRect(640, 384 + bob, 16, 22);
  const glow = state.hasLamp ? 0.55 : 0.22;
  const g = ctx.createRadialGradient(648, 396, 4, 648, 396, 90);
  g.addColorStop(0, "rgba(255,205,90," + glow + ")");
  g.addColorStop(1, "rgba(255,205,90,0)");
  ctx.fillStyle = g;
  ctx.fillRect(548, 296, 200, 200);
}

function drawLight(ctx) {
  if (state.hasLamp) {
    const g = ctx.createRadialGradient(845, 365, 60, 640, 360, 700);
    g.addColorStop(0, "rgba(255,220,150,0.10)");
    g.addColorStop(1, "rgba(255,220,150,0)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 1280, 800);
  } else {
    ctx.fillStyle = "rgba(8,8,26,0.20)";
    ctx.fillRect(0, 0, 1280, 800);
  }
}

function drawSparkles(ctx, t) {
  for (let i = 0; i < HOTSPOTS.length; i++) {
    const h = HOTSPOTS[i];
    const a = 0.45 + 0.4 * Math.sin(t * 0.004 + i * 2.1);
    star(ctx, h.x + h.w / 2, h.y - 14, 11, a);
    star(ctx, h.x + h.w / 2, h.y + h.h + 12, 8, a * 0.8);
  }
}

function drawScene(ctx, t) {
  drawWall(ctx);
  drawWindow(ctx, t);
  drawDoorAndKey(ctx);
  drawFireplace(ctx, t);
  drawRug(ctx);
  drawDesk(ctx);
  drawChest(ctx);
  drawMira(ctx, t);
  drawLight(ctx);
  drawSparkles(ctx, t);
}
