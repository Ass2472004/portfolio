
// ╔══════════════════════════════════════════════════════════════╗
// ║  STATE & STORAGE                                             ║
// ╚══════════════════════════════════════════════════════════════╝
const LS_KEY = 'got_genealogy_v2';
let DB = loadDB();
let activeHouse = 'all', searchQ = '';
let selCharId = null;
let simNodes = [], simLinks = [];
const posCache = {};

function loadDB() {
  try {
    const s = localStorage.getItem(LS_KEY);
    if (s) return JSON.parse(s);
  } catch(e) {}
  return {
    houses: deepCopy(DEFAULT_HOUSES),
    chars:  deepCopy(DEFAULT_CHARS),
    rels:   deepCopy(DEFAULT_RELS),
  };
}
function saveDB() {
  try { localStorage.setItem(LS_KEY, JSON.stringify(DB)); } catch(e) {}
}
function deepCopy(x) { return JSON.parse(JSON.stringify(x)); }

// ╔══════════════════════════════════════════════════════════════╗
// ║  HELPERS                                                     ║
// ╚══════════════════════════════════════════════════════════════╝
function houseColor(hid) { return (DB.houses[hid]||{color:'#666'}).color; }
function houseSigil(hid) { return (DB.houses[hid]||{sigil:'👤'}).sigil; }
function houseName(hid)  { return (DB.houses[hid]||{name:hid}).name; }
function charById(id)    { return DB.chars.find(c=>c.id===id); }
function uid()           { return 'x'+Math.random().toString(36).slice(2,9); }

function toast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(()=>t.classList.remove('show'), 2500);
}
