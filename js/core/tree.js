
// ╔══════════════════════════════════════════════════════════════╗
// ║  D3 SIMULATION                                               ║
// ╚══════════════════════════════════════════════════════════════╝
const svgEl = document.getElementById('tree');
const svg   = d3.select(svgEl);
const canvas= document.getElementById('canvas');
let W = canvas.clientWidth, H = canvas.clientHeight;

const g     = svg.append('g').attr('class','root');
const linkG = g.append('g').attr('class','links');
const famG  = g.append('g').attr('class','families');
const nodeG = g.append('g').attr('class','nodes');

const zoom = d3.zoom().scaleExtent([0.1,4])
  .on('zoom', e => g.attr('transform', e.transform));
svg.call(zoom);
svg.on('dblclick.zoom', null);

const GEN_H = 200;

function computeHouseXMap() {
  const houseIds = Object.keys(DB.houses);
  if(!houseIds.length) return {};
  // Build adjacency from parent-child rels between different houses
  const adj = {};
  houseIds.forEach(h=>adj[h]=new Set());
  DB.rels.filter(r=>r.type==='parent'||r.type==='bastard').forEach(r=>{
    const s=charById(r.s), t=charById(r.t);
    if(s&&t&&s.house&&t.house&&s.house!==t.house&&adj[s.house]&&adj[t.house]){
      adj[s.house].add(t.house); adj[t.house].add(s.house);
    }
  });
  // BFS order: start from most-connected house so related houses end up adjacent
  const visited=new Set(), order=[];
  const byConn=[...houseIds].sort((a,b)=>adj[b].size-adj[a].size);
  function bfs(h){ const q=[h]; while(q.length){ const n=q.shift(); if(visited.has(n)) continue; visited.add(n); order.push(n); [...adj[n]].filter(x=>!visited.has(x)).sort().forEach(x=>q.push(x)); } }
  byConn.forEach(h=>{ if(!visited.has(h)) bfs(h); });
  const map={};
  order.forEach((h,i)=>{ map[h]=i*280+80; });
  return map;
}

let sim = null;
let famStructures = [];   // families for current filtered view

// ── Compute family structure (IDs only, no positions) ──
function computeFamilyStructure(filtIds) {
  const childParents = {};
  DB.rels
    .filter(r => (r.type==='parent'||r.type==='bastard') && filtIds.has(r.s) && filtIds.has(r.t))
    .forEach(r => {
      if(!childParents[r.t]) childParents[r.t] = [];
      if(!childParents[r.t].includes(r.s)) childParents[r.t].push(r.s);
    });
  const families = {};
  Object.entries(childParents).forEach(([cid, pids]) => {
    const key = [...pids].sort().join('§');
    if(!families[key]) families[key] = {key, pids:[...pids].sort(), cids:[], hasBastard:false};
    families[key].cids.push(cid);
    if(DB.rels.find(r=>r.type==='bastard'&&r.t===cid&&pids.includes(r.s)))
      families[key].hasBastard=true;
  });
  return Object.values(families);
}

// ── Build SVG path for one family connector ──
// Uses orthogonal T-junction routing so lines NEVER pass through sibling cards.
// Pattern: parents → couple bar → vertical drop → horizontal sibling bar → vertical to each child
function famPath(f, byId, laneIdx=0) {
  const HALF = 22;       // half the card height (44px / 2)
  const LANE_BASE = 30;  // base gap below parent row before sibling bar
  const LANE_STEP = 8;   // extra pixels per lane to avoid overlapping sibling bars

  const ps = f.pids.map(id=>byId[id]).filter(Boolean);
  const cs = f.cids.map(id=>byId[id]).filter(Boolean);
  if(!ps.length||!cs.length) return '';
  const d = [];

  // Anchor point: midpoint between parents (or single parent position)
  let anchorX, anchorY;
  if(ps.length===1) {
    anchorX = ps[0].x;
    anchorY = ps[0].y + HALF;
  } else {
    const p1=ps[0], p2=ps[1];
    anchorX = (p1.x+p2.x)/2;
    anchorY = Math.max(p1.y,p2.y) + HALF;
    // Couple bar: horizontal line connecting the two parents at their bottom
    const minPX = Math.min(p1.x,p2.x), maxPX=Math.max(p1.x,p2.x);
    const barY = Math.max(p1.y,p2.y) + HALF + 6;
    d.push(`M${p1.x},${p1.y+HALF}V${barY}`);
    d.push(`M${p2.x},${p2.y+HALF}V${barY}`);
    d.push(`M${minPX},${barY}H${maxPX}`);
    anchorY = barY;
  }

  // Sibling bar Y: halfway between parent bottom and child top, offset by lane
  const childTopY = Math.min(...cs.map(c=>c.y)) - HALF;
  const sibBarY = anchorY + LANE_BASE + laneIdx * LANE_STEP;
  // Clamp so it doesn't go past children
  const barY = Math.min(sibBarY, childTopY - 12);

  // Vertical drop from anchor to sibling bar
  d.push(`M${anchorX},${anchorY}V${barY}`);

  if(cs.length === 1) {
    // Single child: just drop straight down
    d.push(`V${cs[0].y - HALF}`);
  } else {
    // Horizontal sibling bar spanning from leftmost to rightmost child
    const xs = cs.map(c=>c.x).sort((a,b)=>a-b);
    const minX = xs[0], maxX = xs[xs.length-1];
    d.push(`M${minX},${barY}H${maxX}`);

    // Vertical drop from sibling bar to each child
    cs.forEach(c => {
      d.push(`M${c.x},${barY}V${c.y - HALF}`);
    });
  }

  return d.join(' ');
}

// ── Render family connectors (with lane-based overlap prevention) ──
function updateFamG(nodes) {
  const byId={};
  nodes.forEach(n=>byId[n.id]=n);

  // Group families by (parentMaxGen, childMinGen) so families sharing the same
  // inter-row corridor get different horizontal-line Y positions (different lanes).
  const laneGroups = {};
  famStructures.forEach(f => {
    const ps = f.pids.map(id=>byId[id]).filter(Boolean);
    const cs = f.cids.map(id=>byId[id]).filter(Boolean);
    if(!ps.length||!cs.length) return;
    const pGen = Math.max(...ps.map(p=>p.gen));
    const cGen = Math.min(...cs.map(c=>c.gen));
    const key  = `${pGen}_${cGen}`;
    if(!laneGroups[key]) laneGroups[key]=[];
    const allX = [...ps,...cs].map(n=>n.x);
    const cx   = allX.reduce((s,x)=>s+x,0)/allX.length;
    laneGroups[key].push({f, cx});
  });

  // Sort each corridor group by center-X and assign sequential lane indices.
  const laneMap = new Map();
  Object.values(laneGroups).forEach(group=>{
    group.sort((a,b)=>a.cx-b.cx);
    group.forEach(({f},i)=>laneMap.set(f.key,i));
  });

  famG.selectAll('.fc')
    .data(famStructures, f=>f.key)
    .join('path')
    .attr('class', f=>'fc family-conn'+(f.hasBastard?' bastard':''))
    .attr('d', f=>famPath(f, byId, laneMap.get(f.key)||0));
}

// Hard-snap every node to its exact generation row and kill vertical velocity.
// Called after ticks so siblings/spouses are always pixel-perfect on the same row.
function snapGenY(nodes) {
  nodes.forEach(n => { n.y = n.gen * GEN_H + 120; n.vy = 0; });
}

function buildSim(nodes, links, filtIds) {
  if (sim) sim.stop();
  const houseXMap = computeHouseXMap();
  sim = d3.forceSimulation(nodes)
    .force('link', d3.forceLink(links).id(d=>d.id)
      .distance(d=>d.type==='married'?110:180)
      .strength(d=>d.type==='married'?.5:.12))
    .force('charge', d3.forceManyBody().strength(-900))
    .force('y', d3.forceY(d=>d.gen*GEN_H+120).strength(0.98))
    .force('x', d3.forceX(d=>{
      const hx=houseXMap[d.house];
      return hx!==undefined ? hx : W/2;
    }).strength(0.3))
    .force('col', d3.forceCollide().radius(60).strength(1).iterations(5));
  return sim;
}

function draw() {
  W = canvas.clientWidth;
  H = canvas.clientHeight;

  // Apply filters — when filtering by house, also include spouses/partners from other houses
  let filtChars;
  if (activeHouse === 'all') {
    filtChars = DB.chars.filter(c=>{
      if(searchQ==='') return true;
      return c.name.toLowerCase().includes(searchQ)||
        (c.title||'').toLowerCase().includes(searchQ)||
        (DB.houses[c.house]||{name:''}).name.toLowerCase().includes(searchQ);
    });
  } else {
    // Step 1: get all characters of the selected house
    const houseChars = DB.chars.filter(c=>c.house===activeHouse);
    const houseIds = new Set(houseChars.map(c=>c.id));
    // Step 2: find all characters connected to them via any relationship
    const connectedIds = new Set(houseIds);
    DB.rels.forEach(r=>{
      if(houseIds.has(r.s)) connectedIds.add(r.t);
      if(houseIds.has(r.t)) connectedIds.add(r.s);
    });
    filtChars = DB.chars.filter(c=>connectedIds.has(c.id));
    // Step 3: apply search within the expanded set
    if(searchQ!=='') {
      filtChars = filtChars.filter(c=>
        c.name.toLowerCase().includes(searchQ)||
        (c.title||'').toLowerCase().includes(searchQ)||
        (DB.houses[c.house]||{name:''}).name.toLowerCase().includes(searchQ)
      );
    }
  }
  const filtIds = new Set(filtChars.map(c=>c.id));
  const filtRels = DB.rels.filter(r=>filtIds.has(r.s)&&filtIds.has(r.t));

  // Preserve positions
  simNodes.forEach(n=>{ posCache[n.id]={x:n.x,y:n.y}; });

  simNodes = filtChars.map(c=>{
    const p = posCache[c.id]||{x:W/2+(Math.random()-.5)*300, y:c.gen*GEN_H+120};
    return {...c, x:p.x, y:p.y, vx:0, vy:0};
  });
  simLinks = filtRels.map(r=>({source:r.s, target:r.t, type:r.type, id:r.id}));

  // Compute family structure for this filtered view
  famStructures = computeFamilyStructure(filtIds);

  // Couples that already have a family-connector don't need a separate dashed line
  const couplesWithKids = new Set(
    famStructures.filter(f=>f.pids.length>=2).map(f=>[...f.pids].sort().join('§'))
  );

  // Draw married links only — skip couples that share children (covered by family connector)
  const marriedLinks = simLinks.filter(l=>{
    if(l.type!=='married') return false;
    const a=typeof l.source==='object'?l.source.id:l.source;
    const b=typeof l.target==='object'?l.target.id:l.target;
    return !couplesWithKids.has([a,b].sort().join('§'));
  });
  linkG.selectAll('.lk').data(marriedLinks,d=>d.id||d.source+d.target+d.type).join(
    enter=>enter.append('path').attr('class','lk lk-married'),
    update=>update.attr('class','lk lk-married'),
    exit=>exit.remove()
  );

  // Draw nodes
  nodeG.selectAll('.node').data(simNodes,d=>d.id).join(
    enter=>{
      const ng = enter.append('g')
        .attr('class',d=>`node ${d.status==='dead'?'dead':''} ${d.id===selCharId?'selected':''}`)
        .attr('id',d=>'n-'+d.id)
        .call(d3.drag()
          .on('start',(e,d)=>{ if(!e.active) sim.alphaTarget(.3).restart(); d.fx=d.x; d.fy=d.y; })
          .on('drag', (e,d)=>{ d.fx=e.x; d.fy=e.y; })
          .on('end',  (e,d)=>{ if(!e.active) sim.alphaTarget(0); d.fx=null; d.fy=null; }))
        .on('click',(e,d)=>{ e.stopPropagation(); openInfo(d.id); })
        .on('mouseover',(e,d)=>{
          const tip=document.getElementById('tip');
          tip.innerHTML=`<strong>${d.name}</strong><br><small style="color:#7070a0">${d.title||''}</small>`;
          tip.style.opacity='1';
          tip.style.left=(e.clientX+13)+'px';
          tip.style.top=(e.clientY-8)+'px';
        })
        .on('mousemove',e=>{
          const tip=document.getElementById('tip');
          tip.style.left=(e.clientX+13)+'px';
          tip.style.top=(e.clientY-8)+'px';
        })
        .on('mouseout',()=>{ document.getElementById('tip').style.opacity='0'; });

      // ── Card background (halo glow) ──
      ng.append('rect').attr('class','halo')
        .attr('x',-52).attr('y',-26).attr('width',104).attr('height',52).attr('rx',8)
        .attr('fill',d=>houseColor(d.house)+'18')
        .attr('stroke','none');

      // ── Main card rect ──
      ng.append('rect').attr('class','card')
        .attr('x',-46).attr('y',-22).attr('width',92).attr('height',44).attr('rx',5)
        .attr('fill',d=>houseColor(d.house)+(d.status==='dead'?'30':'50'))
        .attr('stroke',d=>houseColor(d.house))
        .attr('stroke-width',2);

      // ── Left color strip ──
      ng.append('rect').attr('class','strip')
        .attr('x',-46).attr('y',-22).attr('width',22).attr('height',44).attr('rx',5)
        .attr('fill',d=>houseColor(d.house)+'cc');
      // cover right half of strip (to keep rounded only on left)
      ng.append('rect')
        .attr('x',-24).attr('y',-22).attr('width',4).attr('height',44)
        .attr('fill',d=>houseColor(d.house)+'cc');

      // ── Sigil in strip ──
      ng.append('text').attr('class','sigil')
        .attr('x',-35).attr('y',1)
        .attr('text-anchor','middle').attr('dominant-baseline','central')
        .attr('font-size','14px')
        .text(d=>houseSigil(d.house));

      // ── Name (line 1: first name / first part) ──
      ng.append('text').attr('class','lbl-name')
        .attr('x',8).attr('y',-6)
        .attr('text-anchor','middle').attr('dominant-baseline','central')
        .attr('font-size','9.5px').attr('fill','#e8e4d4').attr('font-weight','bold')
        .text(d=>{
          const parts = d.name.split(' ');
          const line1 = parts[0];
          return line1.length > 11 ? line1.slice(0,10)+'…' : line1;
        });

      // ── Name (line 2: last name / house name) ──
      ng.append('text').attr('class','lbl-house')
        .attr('x',8).attr('y',7)
        .attr('text-anchor','middle').attr('dominant-baseline','central')
        .attr('font-size','8px').attr('fill','rgba(220,210,180,0.65)')
        .text(d=>{
          const parts = d.name.split(' ');
          if(parts.length < 2) return houseName(d.house).replace('Casa ','');
          const rest = parts.slice(1).join(' ');
          return rest.length > 12 ? rest.slice(0,11)+'…' : rest;
        });

      // ── Dead ✕ badge ──
      ng.filter(d=>d.status==='dead').append('text').attr('class','dead-x')
        .attr('x',38).attr('y',-15)
        .attr('text-anchor','middle').attr('dominant-baseline','central')
        .attr('font-size','10px').attr('fill','#e03030').attr('font-weight','bold')
        .text('✕');
      return ng;
    },
    update=>{
      update.attr('class',d=>`node ${d.status==='dead'?'dead':''} ${d.id===selCharId?'selected':''}`);
      update.select('.card')
        .attr('fill',d=>houseColor(d.house)+(d.status==='dead'?'30':'50'))
        .attr('stroke',d=>houseColor(d.house));
      update.select('.strip').attr('fill',d=>houseColor(d.house)+'cc');
      update.select('.sigil').text(d=>houseSigil(d.house));
      update.select('.lbl-name').text(d=>{
        const p=d.name.split(' '); const l=p[0];
        return l.length>11?l.slice(0,10)+'…':l;
      });
      update.select('.lbl-house').text(d=>{
        const p=d.name.split(' ');
        if(p.length<2) return houseName(d.house).replace('Casa ','');
        const r=p.slice(1).join(' '); return r.length>12?r.slice(0,11)+'…':r;
      });
      return update;
    },
    exit=>exit.remove()
  );

  buildSim(simNodes, simLinks, filtIds);

  // ── Run ticks synchronously for an instant initial layout ──
  sim.stop();
  for(let i = 0; i < 400; i++) sim.tick();
  // Lock every node to its exact generation row
  snapGenY(simNodes);

  function linkPath(d) {
    return `M${d.source.x},${d.source.y}L${d.target.x},${d.target.y}`;
  }

  // Apply positions immediately (before animation loop starts)
  linkG.selectAll('.lk').attr('d', linkPath);
  updateFamG(simNodes);
  nodeG.selectAll('.node')
    .attr('transform',d=>`translate(${d.x},${d.y})`);

  // Resume async simulation — snap Y each tick so rows stay pixel-perfect
  sim.on('tick',()=>{
    snapGenY(simNodes);
    linkG.selectAll('.lk').attr('d', linkPath);
    updateFamG(simNodes);
    nodeG.selectAll('.node')
      .attr('transform',d=>`translate(${d.x},${d.y})`);
  });
  sim.alpha(0.3).restart();

  // fitView now that nodes are pre-positioned
  clearTimeout(window._fitTimer);
  window._fitTimer = setTimeout(()=>fitView(true), 200);
}

function fitView(animated=true) {
  // Always read current dimensions in case canvas resized after init
  const cw = canvas.clientWidth  || svgEl.clientWidth  || 1280;
  const ch = canvas.clientHeight || svgEl.clientHeight || 664;
  const bb = g.node().getBBox();
  if(!bb.width || !bb.height || bb.width < 100 || bb.height < 100) return;
  const pad=80;
  const scX = (cw - pad*2) / bb.width;
  const scY = (ch - pad*2) / bb.height;
  if(!isFinite(scX) || !isFinite(scY) || scX <= 0 || scY <= 0) return;
  const sc = Math.min(scX, scY, 1.05);
  const tx = (cw - bb.width*sc)/2 - bb.x*sc;
  const ty = (ch - bb.height*sc)/2 - bb.y*sc;
  (animated ? svg.transition().duration(750) : svg)
    .call(zoom.transform, d3.zoomIdentity.translate(tx, ty).scale(sc));
}
