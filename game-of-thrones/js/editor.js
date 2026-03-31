
// ╔══════════════════════════════════════════════════════════════╗
// ║  EDITOR                                                      ║
// ╚══════════════════════════════════════════════════════════════╝
let edActiveTab='chars';
let charEditMode=null, relEditMode=null, houseEditMode=null;
let charFilterQ='', relFilterQ='';

function openEditor(tab='chars') {
  document.getElementById('editor-modal').classList.add('open');
  switchEdTab(tab||edActiveTab);
}

document.getElementById('editor-btn').onclick=()=>openEditor();
document.getElementById('close-editor').onclick=()=>{
  document.getElementById('editor-modal').classList.remove('open');
};
document.getElementById('editor-modal').onclick=e=>{
  if(e.target===document.getElementById('editor-modal'))
    document.getElementById('editor-modal').classList.remove('open');
};

document.querySelectorAll('.etab').forEach(btn=>{
  btn.onclick=()=>switchEdTab(btn.dataset.tab);
});

function switchEdTab(tab) {
  edActiveTab=tab;
  document.querySelectorAll('.etab').forEach(b=>b.classList.toggle('active',b.dataset.tab===tab));
  document.querySelectorAll('.tab-panel').forEach(p=>p.classList.toggle('active',p.id==='tab-'+tab));
  if(tab==='chars')  renderCharList();
  if(tab==='rels')   renderRelList();
  if(tab==='houses') renderHouseList();
}

// ── House select populator ──
function populateHouseSelect(selId, selectedVal='') {
  const sel=document.getElementById(selId);
  sel.innerHTML='<option value="">— Sin casa —</option>';
  Object.entries(DB.houses).forEach(([id,h])=>{
    const o=document.createElement('option');
    o.value=id; o.textContent=h.sigil+' '+h.name;
    if(id===selectedVal) o.selected=true;
    sel.appendChild(o);
  });
}
function populateCharSelect(selId, selectedVal='', exclude='') {
  const sel=document.getElementById(selId);
  sel.innerHTML='<option value="">— Seleccionar —</option>';
  [...DB.chars].sort((a,b)=>a.name.localeCompare(b.name,undefined,{ignorePunctuation:true})).forEach(c=>{
    if(c.id===exclude) return;
    const o=document.createElement('option');
    o.value=c.id;
    const h=DB.houses[c.house];
    o.textContent=(h?h.sigil+' ':'')+c.name;
    if(c.id===selectedVal) o.selected=true;
    sel.appendChild(o);
  });
}

// ─── CHAR LIST ───
function renderCharList() {
  const q=charFilterQ.toLowerCase();
  const list=document.getElementById('ed-char-list');
  list.innerHTML='';
  document.getElementById('char-count').textContent=DB.chars.length;
  const items=DB.chars.filter(c=>!q||c.name.toLowerCase().includes(q)||
    (DB.houses[c.house]||{name:''}).name.toLowerCase().includes(q));
  items.sort((a,b)=>a.name.localeCompare(b.name,undefined,{ignorePunctuation:true}));
  items.forEach(c=>{
    const col=houseColor(c.house);
    const d=document.createElement('div');
    d.className='ed-item'+(charEditMode===c.id?' active':'');
    d.innerHTML=`
      <div class="ei-badge" style="background:${col}"></div>
      <div>
        <div class="ei-name">${c.name}</div>
        <div class="ei-sub">${houseSigil(c.house)} ${houseName(c.house)} • Gen ${c.gen}</div>
      </div>
      <button class="ei-del" data-id="${c.id}" title="Eliminar">🗑</button>`;
    d.querySelector('.ei-del').onclick=e=>{ e.stopPropagation(); deleteChar(c.id); };
    d.onclick=()=>loadCharForm(c.id);
    list.appendChild(d);
  });
}

document.getElementById('char-filter-input').oninput=e=>{ charFilterQ=e.target.value; renderCharList(); };

document.getElementById('new-char-btn').onclick=()=>loadCharForm(null);

// ─── SEARCHABLE SELECT ───
let _ssels = {};

function makeSsel(wrapId, placeholder, excludeId) {
  const wrap = document.getElementById(wrapId);
  if(!wrap) return null;
  wrap.innerHTML = '';

  const inp = document.createElement('input');
  inp.type = 'text';
  inp.placeholder = placeholder || 'Buscar…';
  inp.autocomplete = 'off';

  const drop = document.createElement('div');
  drop.className = 'ssel-drop';

  wrap.appendChild(inp);
  wrap.appendChild(drop);

  let _val = '', _opts = [], _hi = -1;

  function getOpts(filter) {
    const f = (filter||'').toLowerCase();
    return [{id:'',name:'— ninguno —'}].concat(
      DB.chars
        .filter(c=>c.id!==excludeId && (!f||c.name.toLowerCase().includes(f)))
        .sort((a,b)=>a.name.localeCompare(b.name))
        .map(c=>({id:c.id,name:c.name}))
    );
  }

  function renderDrop(filter) {
    drop.innerHTML=''; _hi=-1;
    _opts = getOpts(filter);
    _opts.forEach((o,i)=>{
      const d=document.createElement('div');
      d.className='ssel-opt'+(o.id===_val?' hi':'');
      d.textContent=o.name;
      d.addEventListener('mousedown',e=>{ e.preventDefault(); select(o.id,o.name); });
      drop.appendChild(d);
    });
    if(!_opts.length) {
      const d=document.createElement('div');
      d.className='ssel-opt'; d.style.color='var(--dim)'; d.textContent='Sin resultados';
      drop.appendChild(d);
    }
  }

  function select(id,name) {
    _val=id; inp.value=id?name:'';
    drop.classList.remove('open');
  }

  inp.addEventListener('focus', ()=>{ renderDrop(''); drop.classList.add('open'); });
  inp.addEventListener('input', ()=>{ if(_val){_val='';} renderDrop(inp.value); drop.classList.add('open'); });
  inp.addEventListener('blur',  ()=>{ setTimeout(()=>{ drop.classList.remove('open'); if(!_val) inp.value=''; },160); });
  inp.addEventListener('keydown', e=>{
    const items=drop.querySelectorAll('.ssel-opt');
    if(e.key==='ArrowDown'){ e.preventDefault(); _hi=Math.min(_hi+1,items.length-1); items.forEach((el,i)=>el.classList.toggle('hi',i===_hi)); }
    else if(e.key==='ArrowUp'){ e.preventDefault(); _hi=Math.max(_hi-1,0); items.forEach((el,i)=>el.classList.toggle('hi',i===_hi)); }
    else if(e.key==='Enter'&&_hi>=0&&_opts[_hi]){ e.preventDefault(); select(_opts[_hi].id,_opts[_hi].name); }
    else if(e.key==='Escape'){ drop.classList.remove('open'); }
  });

  const w = {
    getValue(){ return _val; },
    setValue(id){ _val=id||''; const c=id?charById(id):null; inp.value=c?c.name:''; }
  };
  _ssels[wrapId]=w;
  return w;
}

// ─── CHAR FORM ───
let cfChildIds=[];
let _cfP1=null,_cfP2=null,_cfChildAdd=null;

function renderChildChips() {
  const el=document.getElementById('cf-children-chips');
  el.innerHTML='';
  cfChildIds.forEach(cid=>{
    const c=charById(cid); if(!c) return;
    const chip=document.createElement('span'); chip.className='chip';
    chip.innerHTML=`${c.name}<button class="chip-x" title="Quitar">✕</button>`;
    chip.querySelector('.chip-x').onclick=()=>{ cfChildIds=cfChildIds.filter(x=>x!==cid); renderChildChips(); };
    el.appendChild(chip);
  });
}

function loadCharForm(id) {
  charEditMode=id;
  renderCharList();
  const c=id?charById(id):null;
  document.getElementById('char-form-empty').style.display='none';
  document.getElementById('char-form').style.display='block';
  document.getElementById('char-form-title').textContent=id?'Editar Personaje':'Nuevo Personaje';
  document.getElementById('cf-id').value=id||'';
  document.getElementById('cf-name').value=c?c.name:'';
  document.getElementById('cf-gen').value=c?c.gen:2;
  document.getElementById('cf-status').value=c?c.status:'alive';
  document.getElementById('cf-title').value=c?(c.title||''):'';
  document.getElementById('cf-desc').value=c?(c.desc||''):'';
  document.querySelectorAll('input[name="cf-gender"]').forEach(r=>r.checked=(r.value===(c?c.gender:'m')));
  populateHouseSelect('cf-house', c?c.house:'');
  // Init searchable selects
  _cfP1=makeSsel('cf-parent1-wrap','Buscar padre/madre…',id||'_none_');
  _cfP2=makeSsel('cf-parent2-wrap','Buscar padre/madre…',id||'_none_');
  _cfChildAdd=makeSsel('cf-child-add-wrap','Buscar hijo/a…',id||'_none_');
  if(id){
    const parents=DB.rels.filter(r=>(r.type==='parent'||r.type==='bastard')&&r.t===id).map(r=>r.s);
    _cfP1.setValue(parents[0]||'');
    _cfP2.setValue(parents[1]||'');
    cfChildIds=DB.rels.filter(r=>(r.type==='parent'||r.type==='bastard')&&r.s===id).map(r=>r.t);
  } else {
    cfChildIds=[];
  }
  renderChildChips();
}

document.getElementById('cf-child-add-btn').onclick=()=>{
  const cid=_cfChildAdd?.getValue();
  if(!cid) return;
  const editId=document.getElementById('cf-id').value;
  if(cid===editId||cfChildIds.includes(cid)) return;
  cfChildIds.push(cid); renderChildChips(); _cfChildAdd?.setValue('');
};

document.getElementById('cf-save').onclick=()=>{
  const name=document.getElementById('cf-name').value.trim();
  if(!name){ toast('⚠ El nombre es obligatorio'); return; }
  const id=document.getElementById('cf-id').value||uid();
  const gender=document.querySelector('input[name="cf-gender"]:checked').value;
  const data={
    id, name,
    house:document.getElementById('cf-house').value||'',
    gen:parseInt(document.getElementById('cf-gen').value)||0,
    gender,
    status:document.getElementById('cf-status').value,
    title:document.getElementById('cf-title').value.trim(),
    desc:document.getElementById('cf-desc').value.trim(),
  };
  const idx=DB.chars.findIndex(c=>c.id===id);
  if(idx>=0) DB.chars[idx]={...DB.chars[idx],...data};
  else DB.chars.push(data);
  // ── Sync parent-child relationships ──
  const p1=_cfP1?.getValue()||'';
  const p2=_cfP2?.getValue()||'';
  // Parents of this char (t===id)
  DB.rels=DB.rels.filter(r=>!((r.type==='parent'||r.type==='bastard')&&r.t===id));
  if(p1) DB.rels.push({id:uid(),s:p1,t:id,type:'parent'});
  if(p2&&p2!==p1) DB.rels.push({id:uid(),s:p2,t:id,type:'parent'});
  // Children of this char (s===id)
  DB.rels=DB.rels.filter(r=>!((r.type==='parent'||r.type==='bastard')&&r.s===id));
  cfChildIds.filter(cid=>cid!==id).forEach(cid=>DB.rels.push({id:uid(),s:id,t:cid,type:'parent'}));
  saveDB(); draw(); renderCharList(); renderRelList();
  charEditMode=id;
  toast(idx>=0?'✅ Personaje actualizado':'✅ Personaje añadido');
};

document.getElementById('cf-cancel').onclick=()=>{
  charEditMode=null;
  document.getElementById('char-form').style.display='none';
  document.getElementById('char-form-empty').style.display='block';
  renderCharList();
};

function deleteChar(id) {
  if(!confirm(`¿Eliminar a "${charById(id)?.name}"? También se eliminarán sus relaciones.`)) return;
  DB.chars=DB.chars.filter(c=>c.id!==id);
  DB.rels=DB.rels.filter(r=>r.s!==id&&r.t!==id);
  if(charEditMode===id){ charEditMode=null; document.getElementById('char-form').style.display='none'; document.getElementById('char-form-empty').style.display='block'; }
  saveDB(); draw(); renderCharList(); renderRelList();
  toast('🗑 Personaje eliminado');
}

// ─── REL LIST ───
function renderRelList() {
  const q=relFilterQ.toLowerCase();
  const list=document.getElementById('ed-rel-list');
  list.innerHTML='';
  document.getElementById('rel-count').textContent=DB.rels.length;
  const items=DB.rels.filter(r=>{
    if(!q) return true;
    const a=charById(r.s), b=charById(r.t);
    return (a&&a.name.toLowerCase().includes(q))||(b&&b.name.toLowerCase().includes(q));
  });
  const typeLabel={married:'💍 Matrimonio',parent:'👶 Padre/Madre',bastard:'🔱 Bastardo'};
  items.forEach(r=>{
    const a=charById(r.s), b=charById(r.t);
    if(!a||!b) return;
    const d=document.createElement('div');
    d.className='ed-item';
    d.innerHTML=`
      <div style="flex:1;min-width:0">
        <div class="ei-name" style="font-size:.78rem">${a.name} → ${b.name}</div>
        <div class="ei-sub">${typeLabel[r.type]||r.type}</div>
      </div>
      <button class="ei-del" data-id="${r.id}" title="Eliminar">🗑</button>`;
    d.querySelector('.ei-del').onclick=e=>{ e.stopPropagation(); deleteRel(r.id); };
    list.appendChild(d);
  });
}

document.getElementById('rel-filter-input').oninput=e=>{ relFilterQ=e.target.value; renderRelList(); };
let _rfA=null, _rfB=null;
document.getElementById('new-rel-btn').onclick=()=>{
  relEditMode='new';
  document.getElementById('rel-form-empty').style.display='none';
  document.getElementById('rel-form').style.display='block';
  document.getElementById('rf-id').value='';
  _rfA=makeSsel('rf-a-wrap','Buscar personaje A…');
  _rfB=makeSsel('rf-b-wrap','Buscar personaje B…');
  document.querySelector('input[name="rf-type"][value="parent"]').checked=true;
};

document.getElementById('rf-save').onclick=()=>{
  const a=_rfA?.getValue()||'';
  const b=_rfB?.getValue()||'';
  if(!a||!b){ toast('⚠ Selecciona ambos personajes'); return; }
  if(a===b){ toast('⚠ Los personajes deben ser distintos'); return; }
  const type=document.querySelector('input[name="rf-type"]:checked').value;
  // Prevent duplicate
  const dup=DB.rels.find(r=>(r.s===a&&r.t===b&&r.type===type)||(r.s===b&&r.t===a&&r.type===type));
  if(dup){ toast('⚠ Esta relación ya existe'); return; }
  DB.rels.push({id:uid(),s:a,t:b,type});
  document.getElementById('rel-form').style.display='none';
  document.getElementById('rel-form-empty').style.display='block';
  relEditMode=null;
  saveDB(); draw(); renderRelList();
  toast('✅ Relación añadida');
};

document.getElementById('rf-cancel').onclick=()=>{
  relEditMode=null;
  document.getElementById('rel-form').style.display='none';
  document.getElementById('rel-form-empty').style.display='block';
};

function deleteRel(id) {
  DB.rels=DB.rels.filter(r=>r.id!==id);
  saveDB(); draw(); renderRelList();
  toast('🗑 Relación eliminada');
}

// ─── HOUSE LIST ───
const COLOR_PRESETS=['#8fa8b8','#d4af37','#cc3322','#7952c7','#4a90d9','#4a8c3f','#d4771a','#607080','#6ab0d4','#8b2020','#7a6a50','#c07040','#50a090','#9060b0'];

function renderHouseList() {
  const list=document.getElementById('ed-house-list');
  list.innerHTML='';
  document.getElementById('house-count').textContent=Object.keys(DB.houses).length;
  Object.entries(DB.houses).forEach(([id,h])=>{
    const d=document.createElement('div');
    d.className='ed-item'+(houseEditMode===id?' active':'');
    d.innerHTML=`
      <div class="ei-badge" style="background:${h.color}"></div>
      <div style="font-size:1.2rem">${h.sigil}</div>
      <div class="ei-name">${h.name}</div>
      <button class="ei-del" data-id="${id}" title="Eliminar">🗑</button>`;
    d.querySelector('.ei-del').onclick=e=>{ e.stopPropagation(); deleteHouse(id); };
    d.onclick=()=>loadHouseForm(id);
    list.appendChild(d);
  });
  // Build color presets UI
  const cp=document.getElementById('color-presets');
  if(cp){
    cp.innerHTML='';
    COLOR_PRESETS.forEach(c=>{
      const div=document.createElement('div');
      div.className='color-preset';
      div.style.background=c;
      div.title=c;
      div.onclick=()=>{ document.getElementById('hf-color').value=c; };
      cp.appendChild(div);
    });
  }
}

document.getElementById('new-house-btn').onclick=()=>loadHouseForm(null);

function loadHouseForm(id) {
  houseEditMode=id;
  renderHouseList();
  const h=id?DB.houses[id]:null;
  document.getElementById('house-form-empty').style.display='none';
  document.getElementById('house-form').style.display='block';
  document.getElementById('house-form-title').textContent=id?'Editar Casa':'Nueva Casa';
  document.getElementById('hf-id').value=id||'';
  document.getElementById('hf-name').value=h?h.name:'';
  document.getElementById('hf-color').value=h?h.color:'#888888';
  document.getElementById('hf-sigil').value=h?h.sigil:'';
}

document.getElementById('hf-save').onclick=()=>{
  const name=document.getElementById('hf-name').value.trim();
  if(!name){ toast('⚠ El nombre es obligatorio'); return; }
  const id=document.getElementById('hf-id').value || name.toLowerCase().replace(/\s+/g,'_').replace(/[^a-z0-9_]/g,'');
  DB.houses[id]={
    name, color:document.getElementById('hf-color').value,
    sigil:document.getElementById('hf-sigil').value.trim()||'🏰'
  };
  houseEditMode=id;
  saveDB(); buildHouseFilters(); draw(); renderHouseList();
  document.getElementById('hf-id').value=id;
  toast('✅ Casa guardada');
};

document.getElementById('hf-cancel').onclick=()=>{
  houseEditMode=null;
  document.getElementById('house-form').style.display='none';
  document.getElementById('house-form-empty').style.display='block';
  renderHouseList();
};

function deleteHouse(id) {
  if(!confirm(`¿Eliminar la ${DB.houses[id]?.name}? Los personajes de esta casa quedarán sin casa.`)) return;
  delete DB.houses[id];
  DB.chars.forEach(c=>{ if(c.house===id) c.house=''; });
  if(houseEditMode===id){ houseEditMode=null; document.getElementById('house-form').style.display='none'; document.getElementById('house-form-empty').style.display='block'; }
  if(activeHouse===id) activeHouse='all';
  saveDB(); buildHouseFilters(); draw(); renderHouseList();
  toast('🗑 Casa eliminada');
}

// ─── EXPORT / IMPORT / RESET ───
document.getElementById('btn-export').onclick=()=>{
  const blob=new Blob([JSON.stringify(DB,null,2)],{type:'application/json'});
  const url=URL.createObjectURL(blob);
  const a=document.createElement('a'); a.href=url;
  a.download='got-arbol-'+new Date().toISOString().slice(0,10)+'.json';
  a.click(); URL.revokeObjectURL(url);
  toast('📤 Exportado correctamente');
};

document.getElementById('btn-import').onclick=()=>document.getElementById('import-file').click();
document.getElementById('import-file').onchange=e=>{
  const f=e.target.files[0]; if(!f) return;
  const r=new FileReader();
  r.onload=ev=>{
    try{
      const data=JSON.parse(ev.target.result);
      if(!data.chars||!data.rels||!data.houses) throw new Error('Formato inválido');
      DB=data; saveDB(); buildHouseFilters(); draw(); renderCharList(); renderRelList(); renderHouseList();
      toast('📥 Importado correctamente');
    }catch(err){ toast('⚠ Error al importar: '+err.message); }
  };
  r.readAsText(f);
  e.target.value='';
};

document.getElementById('btn-reset').onclick=()=>{
  if(!confirm('¿Restablecer todos los datos? Se perderán tus cambios.')) return;
  DB={houses:deepCopy(DEFAULT_HOUSES),chars:deepCopy(DEFAULT_CHARS),rels:deepCopy(DEFAULT_RELS)};
  localStorage.removeItem(LS_KEY);
  activeHouse='all'; searchQ='';
  buildHouseFilters(); draw(); renderCharList(); renderRelList(); renderHouseList();
  toast('↺ Datos restablecidos');
};
