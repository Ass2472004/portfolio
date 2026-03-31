const DEFAULT_HOUSES = {
  /* ═══════════════════════════════════════════════════════
     GRANDES CASAS — Las nueve casas principales de Westeros
     ═══════════════════════════════════════════════════════ */
  stark:      {name:'Casa Stark',       color:'#8fa8b8', sigil:'🐺'},
  lannister:  {name:'Casa Lannister',   color:'#d4af37', sigil:'🦁'},
  targaryen:  {name:'Casa Targaryen',   color:'#cc3322', sigil:'🐉'},
  baratheon:  {name:'Casa Baratheon',   color:'#7952c7', sigil:'🦌'},
  tully:      {name:'Casa Tully',       color:'#4a90d9', sigil:'🐟'},
  tyrell:     {name:'Casa Tyrell',      color:'#4a8c3f', sigil:'🌹'},
  martell:    {name:'Casa Martell',     color:'#d4771a', sigil:'☀️'},
  greyjoy:    {name:'Casa Greyjoy',     color:'#607080', sigil:'🐙'},
  arryn:      {name:'Casa Arryn',       color:'#6ab0d4', sigil:'🦅'},

  /* ═══════════════════════════════════════════════════════
     EL NORTE — Vasallos de Invernalia
     ═══════════════════════════════════════════════════════ */
  bolton:     {name:'Casa Bolton',      color:'#8b2020', sigil:'⚡'},
  karstark:   {name:'Casa Karstark',    color:'#7a8a9a', sigil:'☀️'},
  umber:      {name:'Casa Umber',       color:'#6a5040', sigil:'⛓️'},
  mormont:    {name:'Casa Mormont',     color:'#5a7a5a', sigil:'🐻'},
  manderly:   {name:'Casa Manderly',    color:'#2a8a6a', sigil:'🧜'},
  reed:       {name:'Casa Reed',        color:'#4a6a3a', sigil:'🦎'},
  glover:     {name:'Casa Glover',      color:'#8a4a2a', sigil:'✊'},
  tallhart:   {name:'Casa Tallhart',    color:'#6a8a6a', sigil:'🌲'},
  cerwyn:     {name:'Casa Cerwyn',      color:'#5a5a7a', sigil:'🪓'},
  hornwood:   {name:'Casa Hornwood',    color:'#9a7a3a', sigil:'🦌'},
  dustin:     {name:'Casa Dustin',      color:'#8a7a5a', sigil:'🪓'},
  ryswell:    {name:'Casa Ryswell',     color:'#6a3a3a', sigil:'🐴'},
  flint:      {name:'Casa Flint',       color:'#6a7a8a', sigil:'🪨'},

  /* ═══════════════════════════════════════════════════════
     TIERRAS DE LOS RÍOS — Vasallos de Aguasdulces
     ═══════════════════════════════════════════════════════ */
  frey:       {name:'Casa Frey',        color:'#7a6a50', sigil:'🏰'},
  blackwood:  {name:'Casa Blackwood',   color:'#2a2a3a', sigil:'🌳'},
  bracken:    {name:'Casa Bracken',     color:'#8a4a2a', sigil:'🐴'},
  mallister:  {name:'Casa Mallister',   color:'#5a3a7a', sigil:'🦅'},
  darry:      {name:'Casa Darry',       color:'#3a5a3a', sigil:'🧑‍🌾'},
  whent:      {name:'Casa Whent',       color:'#3a3a5a', sigil:'🦇'},
  mooton:     {name:'Casa Mooton',      color:'#cc4444', sigil:'🐟'},
  piper:      {name:'Casa Piper',       color:'#4a7acc', sigil:'💃'},
  vance:      {name:'Casa Vance',       color:'#6a6a3a', sigil:'🐉'},
  smallwood:  {name:'Casa Smallwood',   color:'#5a8a4a', sigil:'🌳'},

  /* ═══════════════════════════════════════════════════════
     EL VALLE — Vasallos del Nido de Águilas
     ═══════════════════════════════════════════════════════ */
  royce:      {name:'Casa Royce',       color:'#6a4a2a', sigil:'🛡️'},
  waynwood:   {name:'Casa Waynwood',    color:'#3a7a3a', sigil:'🌲'},
  corbray:    {name:'Casa Corbray',     color:'#5a5a8a', sigil:'⚔️'},
  redfort:    {name:'Casa Redfort',     color:'#aa3a3a', sigil:'🏰'},
  hunter:     {name:'Casa Hunter',      color:'#4a6a4a', sigil:'🏹'},
  grafton:    {name:'Casa Grafton',     color:'#cc8a22', sigil:'🔥'},
  baelish:    {name:'Casa Baelish',     color:'#5a7a6a', sigil:'🐦'},
  templeton:  {name:'Casa Templeton',   color:'#6a8a9a', sigil:'⭐'},

  /* ═══════════════════════════════════════════════════════
     TIERRAS DEL OESTE — Vasallos de Roca Casterly
     ═══════════════════════════════════════════════════════ */
  clegane:    {name:'Casa Clegane',     color:'#5a5a3a', sigil:'🐕'},
  payne:      {name:'Casa Payne',       color:'#7a6a5a', sigil:'💀'},
  lefford:    {name:'Casa Lefford',     color:'#cc9a22', sigil:'☀️'},
  marbrand:   {name:'Casa Marbrand',    color:'#cc5a22', sigil:'🔥'},
  crakehall:  {name:'Casa Crakehall',   color:'#6a4a3a', sigil:'🐗'},
  westerling: {name:'Casa Westerling',  color:'#8a8a5a', sigil:'🐚'},
  swyft:      {name:'Casa Swyft',       color:'#4a6acc', sigil:'🐓'},
  brax:       {name:'Casa Brax',        color:'#7a4a8a', sigil:'🦄'},
  prester:    {name:'Casa Prester',     color:'#cc2222', sigil:'🐂'},
  reyne:      {name:'Casa Reyne',       color:'#cc4444', sigil:'🦁'},
  tarbeck:    {name:'Casa Tarbeck',     color:'#5a5a9a', sigil:'⭐'},
  farman:     {name:'Casa Farman',      color:'#3a7a9a', sigil:'⛵'},

  /* ═══════════════════════════════════════════════════════
     EL DOMINIO — Vasallos de Altojardín
     ═══════════════════════════════════════════════════════ */
  hightower:  {name:'Casa Hightower',   color:'#8a8a9a', sigil:'🗼'},
  redwyne:    {name:'Casa Redwyne',     color:'#8a2a5a', sigil:'🍇'},
  tarly:      {name:'Casa Tarly',       color:'#4a6a3a', sigil:'🏹'},
  florent:    {name:'Casa Florent',     color:'#cc8a44', sigil:'🦊'},
  oakheart:   {name:'Casa Oakheart',    color:'#5a8a3a', sigil:'🌳'},
  rowan:      {name:'Casa Rowan',       color:'#cc9a44', sigil:'🌳'},
  fossoway:   {name:'Casa Fossoway',    color:'#4a9a4a', sigil:'🍎'},
  crane:      {name:'Casa Crane',       color:'#4a7a7a', sigil:'🦢'},
  caswell:    {name:'Casa Caswell',     color:'#cccc44', sigil:'🏰'},
  ashford:    {name:'Casa Ashford',     color:'#cc8a22', sigil:'☀️'},
  beesbury:   {name:'Casa Beesbury',    color:'#ccaa22', sigil:'🐝'},

  /* ═══════════════════════════════════════════════════════
     TIERRAS DE LA TORMENTA — Vasallos de Bastión de Tormentas
     ═══════════════════════════════════════════════════════ */
  dondarrion: {name:'Casa Dondarrion',  color:'#6a3a8a', sigil:'⚡'},
  swann:      {name:'Casa Swann',       color:'#9a9a9a', sigil:'🦢'},
  tarth:      {name:'Casa Tarth',       color:'#4a6acc', sigil:'⭐'},
  selmy:      {name:'Casa Selmy',       color:'#8a6a3a', sigil:'🌾'},
  caron:      {name:'Casa Caron',       color:'#cc8a44', sigil:'🎵'},
  connington: {name:'Casa Connington',  color:'#cc3a3a', sigil:'🦅'},
  estermont:  {name:'Casa Estermont',   color:'#3a8a3a', sigil:'🐢'},
  penrose:    {name:'Casa Penrose',     color:'#6a6a6a', sigil:'🌙'},
  trant:      {name:'Casa Trant',       color:'#5a7a5a', sigil:'🌹'},
  wylde:      {name:'Casa Wylde',       color:'#3a5a8a', sigil:'🌊'},

  /* ═══════════════════════════════════════════════════════
     DORNE — Vasallos de Lanza del Sol
     ═══════════════════════════════════════════════════════ */
  dayne:      {name:'Casa Dayne',       color:'#7a5acc', sigil:'⭐'},
  yronwood:   {name:'Casa Yronwood',    color:'#8a7a3a', sigil:'🏰'},
  fowler:     {name:'Casa Fowler',      color:'#4a7a9a', sigil:'🦅'},
  blackmont:  {name:'Casa Blackmont',   color:'#3a3a3a', sigil:'🏔️'},
  manwoody:   {name:'Casa Manwoody',    color:'#6a4a5a', sigil:'💀'},
  uller:      {name:'Casa Uller',       color:'#cc6a22', sigil:'🐍'},
  qorgyle:    {name:'Casa Qorgyle',     color:'#8a3a3a', sigil:'🦂'},
  allyrion:   {name:'Casa Allyrion',    color:'#ccaa44', sigil:'🤚'},
  jordayne:   {name:'Casa Jordayne',    color:'#3a6a3a', sigil:'🪶'},
  santagar:   {name:'Casa Santagar',    color:'#aa6a22', sigil:'🐱'},
  toland:     {name:'Casa Toland',      color:'#7a7a3a', sigil:'🐉'},
  wyl:        {name:'Casa Wyl',         color:'#5a5a5a', sigil:'🐍'},

  /* ═══════════════════════════════════════════════════════
     ISLAS DEL HIERRO — Vasallos de Pyke
     ═══════════════════════════════════════════════════════ */
  harlaw:     {name:'Casa Harlaw',      color:'#5a5a6a', sigil:'🦑'},
  goodbrother:{name:'Casa Goodbrother', color:'#6a5a4a', sigil:'🪖'},
  drumm:      {name:'Casa Drumm',       color:'#7a3a3a', sigil:'🦴'},
  blacktyde:  {name:'Casa Blacktyde',   color:'#2a3a3a', sigil:'🌊'},
  botley:     {name:'Casa Botley',      color:'#4a6a5a', sigil:'🐟'},
  merlyn:     {name:'Casa Merlyn',      color:'#3a5a6a', sigil:'🧜'},
  sparr:      {name:'Casa Sparr',       color:'#5a4a3a', sigil:'🪓'},
  kenning:    {name:'Casa Kenning',     color:'#7a5a3a', sigil:'⛵'},

  /* ═══════════════════════════════════════════════════════
     TIERRAS DE LA CORONA — Casas de la región real
     ═══════════════════════════════════════════════════════ */
  velaryon:   {name:'Casa Velaryon',    color:'#3a8acc', sigil:'🐚'},
  celtigar:   {name:'Casa Celtigar',    color:'#cc3a3a', sigil:'🦀'},
  stokeworth: {name:'Casa Stokeworth',  color:'#5a8a5a', sigil:'🐑'},
  rosby:      {name:'Casa Rosby',       color:'#cc7a44', sigil:'🟠'},
  hayford:    {name:'Casa Hayford',     color:'#cccc7a', sigil:'🌾'},
  massey:     {name:'Casa Massey',      color:'#6a3a6a', sigil:'🔱'},

  /* ═══════════════════════════════════════════════════════
     CASAS EXTINTAS / HISTÓRICAS
     ═══════════════════════════════════════════════════════ */
  gardener:   {name:'Casa Gardener',    color:'#3a7a3a', sigil:'🌳'},
  durrandon:  {name:'Casa Durrandon',   color:'#8a7a3a', sigil:'🦌'},
  hoare:      {name:'Casa Hoare',       color:'#3a3a4a', sigil:'⚡'},
  casterly:   {name:'Casa Casterly',    color:'#ccaa44', sigil:'🦁'},
  strong:     {name:'Casa Strong',      color:'#4a5a4a', sigil:'✋'},
  blackfyre:  {name:'Casa Blackfyre',   color:'#aa2222', sigil:'🐉'},

  /* ═══════════════════════════════════════════════════════
     FACCIONES ESPECIALES — No pertenecen a Westeros feudal
     ═══════════════════════════════════════════════════════ */
  nights_watch: {name:'Guardia de la Noche',    color:'#2a2a3a', sigil:'⚫'},
  freefolk:     {name:'Pueblos Libres',          color:'#7a5a30', sigil:'🏔️'},
  dothraki:     {name:'Dothrak',                 color:'#8a4a20', sigil:'🐎'},
  faith:        {name:'La Fe de los Siete',      color:'#c8c8a8', sigil:'⭐'},
  essos_free:   {name:'Libres de Essos',         color:'#3a7a6a', sigil:'🌊'},
  white_walkers:{name:'Los No-Muertos',          color:'#80c0ff', sigil:'❄️'},
  faceless:     {name:'Hombres Sin Cara',        color:'#5a5a5a', sigil:'🎭'},
};
