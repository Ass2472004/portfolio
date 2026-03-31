
// ╔══════════════════════════════════════════════════════════════╗
// ║  HOUSE FILTER BUTTONS (dynamic)                              ║
// ╚══════════════════════════════════════════════════════════════╝
let showAllHouses = false;
function buildHouseFilters() {
  const el = document.getElementById('house-filters');
  el.innerHTML = '';
  const all = document.createElement('button');
  all.className='hbtn'+(activeHouse==='all'?' active':'');
  all.dataset.h='all'; all.textContent='Todos';
  all.onclick=()=>{ activeHouse='all'; buildHouseFilters(); draw(); };
  el.appendChild(all);

  // Determine which houses have characters
  const usedHouses = new Set(DB.chars.map(c=>c.house).filter(Boolean));

  // The 9 great houses always show even without characters
  const greatHouses = ['stark','lannister','targaryen','baratheon','tully','tyrell','martell','greyjoy','arryn'];

  Object.entries(DB.houses).forEach(([id,h])=>{
    const isGreat = greatHouses.includes(id);
    const hasChars = usedHouses.has(id);
    const isActive = activeHouse === id;

    // Show: great houses always, houses with chars always, others only if "showAllHouses"
    if(!isGreat && !hasChars && !isActive && !showAllHouses) return;

    const btn = document.createElement('button');
    btn.className='hbtn'+(isActive?' active':'');
    btn.dataset.h=id;
    btn.textContent=`${h.sigil} ${h.name.replace('Casa ','').replace('House ','')}`;
    btn.style.setProperty('--hc',h.color);
    if(isActive){ btn.style.borderColor=h.color; btn.style.color=h.color; }
    btn.onclick=()=>{ activeHouse=id; buildHouseFilters(); draw(); };
    el.appendChild(btn);
  });

  // "Show more" toggle if there are hidden houses
  const totalShown = el.querySelectorAll('.hbtn').length - 1; // minus "Todos"
  const totalHouses = Object.keys(DB.houses).length;
  if(totalShown < totalHouses) {
    const more = document.createElement('button');
    more.className='hbtn';
    more.style.fontStyle='italic';
    more.textContent=showAllHouses ? '« Menos' : `+${totalHouses - totalShown} más…`;
    more.onclick=()=>{ showAllHouses=!showAllHouses; buildHouseFilters(); };
    el.appendChild(more);
  } else if(showAllHouses) {
    const less = document.createElement('button');
    less.className='hbtn';
    less.style.fontStyle='italic';
    less.textContent='« Menos';
    less.onclick=()=>{ showAllHouses=false; buildHouseFilters(); };
    el.appendChild(less);
  }
}

// ╔══════════════════════════════════════════════════════════════╗
// ║  ANCESTOR TREE                                               ║
// ╚══════════════════════════════════════════════════════════════╝
function renderAncestorSVG(rootId) {
  const W=256, NODE_H=24, GEN_H=62, PAD=12, MAX_G=3;

  function getNode(id,g,slot) {
    if(g>MAX_G||!id) return null;
    const c=charById(id); if(!c) return null;
    const pids=DB.rels.filter(r=>(r.type==='parent'||r.type==='bastard')&&r.t===id).map(r=>r.s).slice(0,2);
    return {id,name:c.name,house:c.house,status:c.status,g,slot,
      p0:getNode(pids[0]||null,g+1,slot*2),
      p1:getNode(pids[1]||null,g+1,slot*2+1)};
  }

  const tree=getNode(rootId,0,0);
  let maxG=0;
  (function findMax(n){if(!n)return;maxG=Math.max(maxG,n.g);findMax(n.p0);findMax(n.p1);})(tree);
  const svgH=(maxG+1)*GEN_H+PAD*2;

  function nx(g,s){return (s+0.5)*W/Math.pow(2,g);}
  function ny(g){return svgH-PAD-g*GEN_H;}

  let lineSVG='', nodeSVG='';
  (function render(n){
    if(!n) return;
    const px=nx(n.g,n.slot), py=ny(n.g);
    [n.p0,n.p1].forEach(p=>{
      if(!p) return;
      const cx=nx(p.g,p.slot), cy=ny(p.g);
      const midY=(py-NODE_H/2+cy+NODE_H/2)/2;
      lineSVG+=`<path d="M${px},${py-NODE_H/2}V${midY}H${cx}V${cy+NODE_H/2}" fill="none" stroke="#5a5a80" stroke-width="1.3" opacity="0.65"/>`;
      render(p);
    });
    const count=Math.pow(2,n.g);
    const nw=Math.max(26, Math.min(70, Math.floor(W/count)-5));
    const x=px-nw/2, y=py-NODE_H/2;
    const col=houseColor(n.house);
    const isDead=n.status==='dead', isSel=n.id===rootId;
    const parts=n.name.split(' ');
    let lbl=parts[0];
    if(nw>46&&parts.length>1) lbl+=' '+parts.slice(1)[0][0]+'.';
    if(lbl.length>Math.floor(nw/5.5)) lbl=lbl.slice(0,Math.floor(nw/5.5)-1)+'…';
    const fs=Math.max(6.5,Math.min(9.5,nw/8));
    nodeSVG+=`<g class="anc-node" onclick="focusChar('${n.id}')" style="cursor:pointer">
      <title>${n.name} (${houseName(n.house)})</title>
      <rect x="${x}" y="${y}" width="${nw}" height="${NODE_H}" rx="4"
        fill="${col}${isDead?'28':'48'}" stroke="${col}" stroke-width="${isSel?2.2:1}"/>
      <rect x="${x}" y="${y}" width="5" height="${NODE_H}" rx="2" fill="${col}dd"/>
      <text x="${px+2}" y="${py}" text-anchor="middle" dominant-baseline="central"
        font-size="${fs}px" fill="${isDead?'#8888a0':'#d4ceb8'}"
        font-weight="${isSel?'bold':'normal'}">${lbl}</text>
      ${isDead?`<text x="${x+nw-3}" y="${y+3}" text-anchor="end" dominant-baseline="hanging" font-size="7px" fill="#e03030">✕</text>`:''}
    </g>`;
  })(tree);

  const noAncestors = !tree?.p0 && !tree?.p1;
  if(noAncestors) return `<p style="color:var(--dim);font-size:.82rem;padding:12px 0;text-align:center">Sin ancestros registrados</p>`;
  return `<div style="padding:10px 0;overflow-x:auto">
    <svg width="${W}" height="${svgH}" style="display:block;overflow:visible;font-family:inherit">
      ${lineSVG}${nodeSVG}
    </svg>
    <p style="font-size:.68rem;color:var(--dim);margin-top:8px;text-align:center">Clic en un nodo para ir a ese personaje</p>
  </div>`;
}

// ╔══════════════════════════════════════════════════════════════╗
// ║  INFO PANEL                                                  ║
// ╚══════════════════════════════════════════════════════════════╝
function openInfo(id) {
  const c = charById(id);
  if(!c) return;
  selCharId = id;
  nodeG.selectAll('.node').classed('selected', d=>d.id===id);

  const col = houseColor(c.house);
  const statusMap={alive:'Vivo/a',dead:'Fallecido/a',unknown:'Desaparecido/a'};

  const rels = [];
  DB.rels.forEach(r=>{
    const isS=(r.s===id), isT=(r.t===id);
    if(!isS&&!isT) return;
    const otherId=isS?r.t:r.s;
    const other=charById(otherId);
    if(!other) return;
    let label='';
    if(r.type==='married') label='💍 Cónyuge / Pareja';
    else if(isS) label='👶 Hijo/a';
    else label='👤 Padre / Madre';
    rels.push({label,other,rtype:r.type});
  });

  document.getElementById('info-inner').innerHTML=`
    <div class="ip-tabs">
      <button class="ip-tab active" onclick="switchInfoTab('info')">📋 Info</button>
      <button class="ip-tab" onclick="switchInfoTab('arbol')">🌳 Árbol</button>
    </div>
    <div class="ip-tab-body active" id="ip-info">
      <div class="pi-badge" style="background:${col}20;color:${col};border:1px solid ${col}50">
        ${houseSigil(c.house)} ${houseName(c.house)}
      </div>
      <div class="pi-name">${c.name}</div>
      <div class="pi-title">${c.title||''}</div>
      <span class="pi-status ${c.status}">${statusMap[c.status]||c.status}</span>
      <div class="pi-desc">${c.desc||'Sin descripción.'}</div>
      ${rels.length?`<div class="pi-rels-h">Relaciones</div>${rels.map(r=>`
        <div class="pi-rel" onclick="focusChar('${r.other.id}')">
          <span class="rn">${r.other.name}</span>
          <span class="rt">${r.label}</span>
        </div>`).join('')}`:''}
      <div style="margin-top:20px;border-top:1px solid var(--border);padding-top:14px">
        <button class="btn-sm" onclick="editCharFromInfo('${c.id}')" style="color:var(--gold);border-color:var(--gold2)">✏️ Editar</button>
      </div>
    </div>
    <div class="ip-tab-body" id="ip-arbol">
      ${renderAncestorSVG(id)}
    </div>
  `;
  document.getElementById('info-panel').classList.add('open');
}

window.switchInfoTab = function(tab) {
  document.querySelectorAll('.ip-tab').forEach(t => t.classList.remove('active'));
  document.querySelectorAll('.ip-tab-body').forEach(b => b.classList.remove('active'));
  const idx = tab==='info' ? 0 : 1;
  document.querySelectorAll('.ip-tab')[idx]?.classList.add('active');
  document.getElementById('ip-'+tab)?.classList.add('active');
};

window.focusChar=function(id){
  openInfo(id);
  const nd=simNodes.find(n=>n.id===id);
  if(nd) svg.transition().duration(500).call(zoom.translateTo, nd.x, nd.y);
};

window.editCharFromInfo=function(id){
  document.getElementById('info-panel').classList.remove('open');
  openEditor('chars');
  setTimeout(()=>loadCharForm(id), 100);
};

document.getElementById('close-info').onclick=()=>{
  document.getElementById('info-panel').classList.remove('open');
  selCharId=null;
  nodeG.selectAll('.node').classed('selected',false);
};
svg.on('click',()=>{
  document.getElementById('info-panel').classList.remove('open');
  selCharId=null;
  nodeG.selectAll('.node').classed('selected',false);
});

// ╔══════════════════════════════════════════════════════════════╗
// ║  SEARCH                                                      ║
// ╚══════════════════════════════════════════════════════════════╝
document.getElementById('search').oninput=e=>{
  searchQ=e.target.value.toLowerCase().trim();
  draw();
};

// ╔══════════════════════════════════════════════════════════════╗
// ║  ZOOM CONTROLS                                               ║
// ╚══════════════════════════════════════════════════════════════╝
document.getElementById('zi').onclick=()=>svg.transition().call(zoom.scaleBy,1.45);
document.getElementById('zo').onclick=()=>svg.transition().call(zoom.scaleBy,0.7);
document.getElementById('zr').onclick=()=>fitView(true);

window.addEventListener('resize',()=>{ W=canvas.clientWidth; H=canvas.clientHeight; });

// ╔══════════════════════════════════════════════════════════════╗
// ║  INIT                                                        ║
// ╚══════════════════════════════════════════════════════════════╝
buildHouseFilters();
draw();
