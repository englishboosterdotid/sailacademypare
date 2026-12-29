#!/usr/bin/env node
// Menampilkan jadwal terbit artikel: yang sudah tayang dan yang masih terjadwal.
const { articles, scheduled, todayWIB } = require("../src/content/articles/index.js");

console.log(`Hari ini (WIB): ${todayWIB}`);
console.log(`Terbit: ${articles.length} · Terjadwal: ${scheduled.length}\n`);

if (scheduled.length) {
  console.log("TERJADWAL (belum ikut build):");
  for (const a of scheduled) console.log(`  ${a.date}  ${a.slug}`);
  console.log("");
}

console.log("TERBIT (10 terbaru):");
for (const a of articles.slice(0, 10)) console.log(`  ${a.date}  ${a.slug}`);
