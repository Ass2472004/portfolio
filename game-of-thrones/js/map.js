function buildMap() {
  const svg = document.getElementById('westeros-svg');
  let h = '';

  /* ── Regions — coordinates are already in 440×1000 viewBox space ── */
  const drawnSigils = new Set();

  MAP_REGIONS.forEach(r => {
    const noLabel = r.noLabel || r.id==='iron2' || r.id==='iron3';
    const col = r.mapColor || r.color || (r.house ? houseColor(r.house) : '#445566');
    const clickable = !r.noClick && r.house && DB.houses[r.house];
    const isMain = !r.id.startsWith('mr_') && !['twins_lands','bolton_lands','dragonstone','iron','iron2','iron3'].includes(r.id);
    const smallRegion = !isMain;
    const fs = smallRegion ? 6.5 : 10;

    const sigilKey = r.house || r.id;
    const showSigil = !noLabel && r.house && !drawnSigils.has(sigilKey);
    const showLabel = !noLabel && r.name;
    if(showSigil) drawnSigils.add(sigilKey);
    const sigil = showSigil ? houseSigil(r.house) : '';

    const fillOpacity = isMain ? 0.25 : 0.15;
    const strokeCol = isMain ? 'rgba(255,255,255,0.6)' : 'rgba(255,255,255,0.25)';
    const strokeW = isMain ? 1.5 : 0.6;

    h += `<g class="mreg${clickable?' mreg-click':' no-click'}" ${clickable?`onclick="mapFilter('${r.house}')"`:''}>
      <path class="mreg-fill" d="${r.path}"
        fill="${col}" fill-opacity="${fillOpacity}"
        stroke="${strokeCol}"
        stroke-width="${strokeW}"
        stroke-linejoin="round"/>`;

    if(sigil)
      h += `<text x="${r.lx}" y="${r.ly-7}" text-anchor="middle" dominant-baseline="central"
        font-size="${smallRegion?10:14}" opacity="${clickable?0.9:0.5}"
        style="pointer-events:none">${sigil}</text>`;
    if(showLabel)
      h += `<text x="${r.lx}" y="${r.ly+(sigil?8:0)}" text-anchor="middle" dominant-baseline="central"
        font-size="${fs}" fill="#ffffffdd"
        font-weight="bold" letter-spacing="0.4"
        stroke="#000" stroke-width="${isMain?1.5:0.8}" paint-order="stroke"
        style="pointer-events:none">${r.name}</text>`;

    h += `</g>`;
  });

  /* ── City/Castle markers (coordinates in 440×1000 viewBox space) ── */
  const cities = [
    { x:335, y:600, name:"Desembarco del Rey", major:true },
    { x:240, y:295, name:'Invernalia', major:true },
    { x:235, y:490, name:'Aguasdulces', major:false },
    { x:365, y:430, name:'Nido de Águilas', major:false },
    { x:155, y:545, name:'Roca Casterly', major:true },
    { x:200, y:660, name:'Altojardín', major:true },
    { x:320, y:860, name:'Lanza del Sol', major:true },
    { x:394, y:540, name:'Rocadragón', major:false },
    { x:265, y:178, name:'Castillo Negro', major:false },
    { x:340, y:700, name:'Bastión de Tormentas', major:false },
    { x:310, y:255, name:'Fuerte Terror', major:false },
  ];
  cities.forEach(c=>{
    const r = c.major ? 3.5 : 2.5;
    h += `<g opacity="0.85" style="pointer-events:none">
      <rect x="${c.x-r}" y="${c.y-r}" width="${r*2}" height="${r*2}" fill="#c9a84c" stroke="#000" stroke-width="0.8" transform="rotate(45,${c.x},${c.y})"/>
      <text x="${c.x}" y="${c.y+r+8}" text-anchor="middle" font-size="5.5" fill="#ffe8a0" stroke="#000" stroke-width="1" paint-order="stroke" font-weight="bold">${c.name}</text>
    </g>`;
  });

  svg.innerHTML = h;
}

function openMap() {
  buildMap();
  document.getElementById('map-view').classList.add('active');
  document.getElementById('map-btn').classList.add('active');
}
function closeMap() {
  document.getElementById('map-view').classList.remove('active');
  document.getElementById('map-btn').classList.remove('active');
}
window.mapFilter = function(houseId) {
  activeHouse = houseId;
  closeMap();
  buildHouseFilters();
  draw();
};
