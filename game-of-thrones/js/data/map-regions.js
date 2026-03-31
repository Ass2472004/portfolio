// ╔══════════════════════════════════════════════════════════════╗
// ║  INTERACTIVE MAP                                             ║
// ╚══════════════════════════════════════════════════════════════╝
const MAP_REGIONS = [
  /* ═══════════════════════════════════════════════════════════
     Westeros political map — viewBox 440×1000
     Coastline traced from pixel-scan of westeros-map2.jpg.
     ═══════════════════════════════════════════════════════════ */

  // ─── Beyond the Wall ───
  { id:'beyond', name:'Más allá del Muro', house:null, noClick:true, mapColor:'#3a4858',
    path:`M185,20 L220,15 L260,18 L300,22 L330,30
      L345,55 L340,90 L348,125 L342,155 L340,172
      L190,172 L192,150 L188,120 L192,90 L188,55 Z`,
    lx:265, ly:95 },

  // ─── The Wall ───
  { id:'wall', name:'El Muro', house:null, noClick:true, mapColor:'#1a1a1a',
    path:'M190,172 L340,172 L340,184 L190,184 Z',
    lx:265, ly:178 },

  // ─── The North (Stark) ───
  { id:'north', name:'CASA STARK', house:'stark', mapColor:'#808080',
    path:`M190,184 L340,184
      L348,210 L342,240 L350,265 L345,290 L338,315
      L330,340 L320,360 L308,378 L295,395 L280,408
      L200,412 L185,405 L175,390
      L170,365 L168,340 L172,315 L178,290 L182,265 L185,240 L190,210 Z`,
    lx:260, ly:305 },

  // ─── Bolton overlay ───
  { id:'bolton_lands', name:'Bolton', house:'bolton', mapColor:'#cc4466',
    path:'M290,240 L320,237 L323,263 L293,266 Z', lx:307, ly:251 },

  // ─── The Neck ───
  { id:'neck', name:'El Cuello', house:null, noClick:true, mapColor:'#3a4a3a',
    path:`M175,390 L185,405 L200,412 L280,408 L295,395
      L285,418 L270,432 L210,435 L190,428 L172,415 Z`,
    lx:230, ly:415 },

  // ─── Iron Islands (Greyjoy) ───
  { id:'iron', name:'Islas del Hierro', house:'greyjoy', mapColor:'#4a4a55',
    path:'M120,490 L138,482 L150,492 L152,510 L140,520 L125,516 L118,505 Z',
    lx:136, ly:502 },
  { id:'iron2', name:'', house:'greyjoy', noLabel:true, mapColor:'#4a4a55',
    path:'M130,470 L146,464 L152,478 L140,486 L128,484 Z', lx:140, ly:476 },
  { id:'iron3', name:'', house:'greyjoy', noLabel:true, mapColor:'#4a4a55',
    path:'M118,525 L134,520 L138,536 L128,542 L116,538 Z', lx:128, ly:530 },

  // ─── Riverlands (Tully) ───
  { id:'river', name:'Tierras de los Ríos', house:'tully', mapColor:'#2a4a7a',
    path:`M190,428 L210,435 L270,432 L285,418
      L300,440 L310,465 L315,490 L312,515
      L290,535 L265,542 L240,538 L215,530
      L195,518 L180,500 L170,478 L175,455 Z`,
    lx:245, ly:488 },

  // ─── Frey overlay ───
  { id:'twins_lands', name:'Frey', house:'frey', mapColor:'#556688',
    path:'M210,432 L240,430 L242,450 L212,452 Z', lx:226, ly:442 },

  // ─── The Vale (Arryn) ───
  { id:'vale', name:'El Valle', house:'arryn', mapColor:'#6a99bb',
    path:`M285,418 L295,395 L308,378 L320,360 L330,340 L338,315 L345,290
      L355,310 L362,340 L358,370 L365,400 L360,430
      L365,455 L358,480 L348,505 L335,520 L320,530
      L312,515 L315,490 L310,465 L300,440 Z`,
    lx:345, ly:420 },

  // ─── Westerlands (Lannister) ───
  { id:'west', name:'Tierras del Oeste', house:'lannister', mapColor:'#8a2222',
    path:`M175,455 L190,428
      L172,415 L175,390 L170,365 L168,340
      L160,355 L155,380 L150,410 L148,440
      L145,470 L148,500 L152,530 L158,555 L165,575 L170,590
      L180,575 L190,555 L195,530 L195,510 L190,490 L182,472 Z`,
    lx:165, ly:500 },

  // ─── Crownlands ───
  { id:'crown', name:'Tierras de la Corona', house:'baratheon', mapColor:'#c4a832',
    path:`M265,542 L290,535 L312,515
      L320,530 L335,520 L348,505
      L358,525 L362,550 L358,575 L355,598 L348,615 L340,628
      L328,636 L312,638 L298,630 L285,618 L275,600
      L268,580 L265,560 Z`,
    lx:330, ly:575 },

  // ─── Dragonstone (Targaryen) ───
  { id:'dragonstone', name:'Rocadragón', house:'targaryen', mapColor:'#993355',
    path:'M378,525 L390,518 L395,535 L390,550 L382,548 L376,538 Z',
    lx:386, ly:536 },

  // ─── Stormlands (Baratheon) ───
  { id:'storm', name:'Tierras de la Tormenta', house:'baratheon', mapColor:'#b8a822',
    path:`M268,700 L268,580 L275,600 L285,618 L298,630 L312,638 L328,636
      L340,628 L348,615
      L358,635 L362,660 L358,685 L350,705 L342,722
      L330,735 L315,742 L298,745 L282,742
      L275,732 L270,718 Z`,
    lx:325, ly:690 },

  // ─── The Reach (Tyrell) ───
  { id:'reach', name:'El Dominio', house:'tyrell', mapColor:'#2d7a2d',
    path:`M170,590 L165,575 L158,555 L152,530 L148,500
      L182,472 L190,490 L195,510 L195,530 L215,530 L240,538 L265,542
      L268,580 L268,700
      L270,718 L260,732
      L245,745 L228,755 L210,758 L192,755
      L175,745 L160,730 L148,712 L140,690
      L135,665 L135,640 L140,615 L150,598 Z`,
    lx:205, ly:660 },

  // ─── Dorne (Martell) ───
  { id:'dorne', name:'Dorne', house:'martell', mapColor:'#c87822',
    path:`M148,712 L160,730 L175,745 L192,755 L210,758 L228,755
      L245,745 L260,732 L270,718 L268,700
      L270,718 L275,732 L282,742 L298,745 L315,742
      L330,735 L342,722 L350,705
      L365,722 L372,748 L368,778 L360,808
      L348,835 L332,855 L315,868 L295,878 L275,875
      L255,868 L235,855 L218,838 L202,818
      L188,798 L175,775 L162,752 L152,732 Z`,
    lx:290, ly:825 },

  /* ═══ VASSAL HOUSE MARKERS ═══ */

  // ── NORTH ──
  { id:'mr_karstark', name:'Karstark', house:'karstark', mapColor:'#7a8a9a',
    path:'M310,225 L335,222 L338,248 L313,251 Z', lx:324, ly:236 },
  { id:'mr_umber', name:'Umber', house:'umber', mapColor:'#6a5040',
    path:'M275,215 L300,212 L303,238 L278,241 Z', lx:289, ly:226 },
  { id:'mr_mormont', name:'Mormont', house:'mormont', mapColor:'#5a7a5a',
    path:'M175,245 L198,242 L201,268 L178,271 Z', lx:188, ly:256 },
  { id:'mr_manderly', name:'Manderly', house:'manderly', mapColor:'#2a8a6a',
    path:'M275,365 L300,362 L303,388 L278,391 Z', lx:289, ly:376 },
  { id:'mr_reed', name:'Reed', house:'reed', mapColor:'#4a6a3a',
    path:'M200,392 L225,389 L228,415 L203,418 Z', lx:214, ly:404 },
  { id:'mr_glover', name:'Glover', house:'glover', mapColor:'#8a4a2a',
    path:'M195,280 L220,277 L223,303 L198,306 Z', lx:209, ly:291 },
  { id:'mr_hornwood', name:'Hornwood', house:'hornwood', mapColor:'#9a7a3a',
    path:'M290,310 L315,307 L318,333 L293,336 Z', lx:304, ly:321 },
  { id:'mr_dustin', name:'Dustin', house:'dustin', mapColor:'#8a7a5a',
    path:'M215,345 L240,342 L243,368 L218,371 Z', lx:229, ly:356 },
  { id:'mr_ryswell', name:'Ryswell', house:'ryswell', mapColor:'#6a3a3a',
    path:'M195,330 L215,327 L218,348 L198,351 Z', lx:207, ly:339 },

  // ── RIVERLANDS ──
  { id:'mr_blackwood', name:'Blackwood', house:'blackwood', mapColor:'#2a2a4a',
    path:'M210,475 L235,472 L238,498 L213,501 Z', lx:224, ly:486 },
  { id:'mr_bracken', name:'Bracken', house:'bracken', mapColor:'#8a5a2a',
    path:'M240,473 L265,470 L268,496 L243,499 Z', lx:254, ly:484 },
  { id:'mr_mallister', name:'Mallister', house:'mallister', mapColor:'#5a3a7a',
    path:'M185,458 L210,455 L213,481 L188,484 Z', lx:199, ly:469 },
  { id:'mr_darry', name:'Darry', house:'darry', mapColor:'#3a5a3a',
    path:'M268,505 L293,502 L296,528 L271,531 Z', lx:282, ly:516 },

  // ── VALE ──
  { id:'mr_royce', name:'Royce', house:'royce', mapColor:'#6a4a2a',
    path:'M350,468 L373,465 L376,491 L353,494 Z', lx:363, ly:479 },
  { id:'mr_corbray', name:'Corbray', house:'corbray', mapColor:'#5a5a8a',
    path:'M355,425 L378,422 L381,448 L358,451 Z', lx:368, ly:436 },
  { id:'mr_waynwood', name:'Waynwood', house:'waynwood', mapColor:'#3a7a3a',
    path:'M348,388 L368,385 L371,408 L351,411 Z', lx:360, ly:397 },

  // ── WESTERLANDS ──
  { id:'mr_clegane', name:'Clegane', house:'clegane', mapColor:'#5a5a3a',
    path:'M150,470 L170,467 L173,490 L153,493 Z', lx:162, ly:480 },
  { id:'mr_crakehall', name:'Crakehall', house:'crakehall', mapColor:'#6a4a3a',
    path:'M148,540 L168,537 L171,560 L151,563 Z', lx:160, ly:550 },
  { id:'mr_marbrand', name:'Marbrand', house:'marbrand', mapColor:'#cc5a22',
    path:'M155,508 L175,505 L178,528 L158,531 Z', lx:167, ly:518 },

  // ── REACH ──
  { id:'mr_hightower', name:'Hightower', house:'hightower', mapColor:'#8a8a9a',
    path:'M145,688 L168,685 L171,711 L148,714 Z', lx:158, ly:699 },
  { id:'mr_tarly', name:'Tarly', house:'tarly', mapColor:'#4a7a3a',
    path:'M195,665 L218,662 L221,688 L198,691 Z', lx:208, ly:676 },
  { id:'mr_redwyne', name:'Redwyne', house:'redwyne', mapColor:'#8a2a5a',
    path:'M140,650 L163,647 L166,673 L143,676 Z', lx:153, ly:662 },
  { id:'mr_florent', name:'Florent', house:'florent', mapColor:'#cc8a44',
    path:'M190,615 L213,612 L216,638 L193,641 Z', lx:203, ly:626 },
  { id:'mr_oakheart', name:'Oakheart', house:'oakheart', mapColor:'#5a8a3a',
    path:'M165,598 L188,595 L191,621 L168,624 Z', lx:178, ly:609 },

  // ── STORMLANDS ──
  { id:'mr_dondarrion', name:'Dondarrion', house:'dondarrion', mapColor:'#6a3a8a',
    path:'M285,665 L308,662 L311,688 L288,691 Z', lx:298, ly:676 },
  { id:'mr_tarth', name:'Tarth', house:'tarth', mapColor:'#4a6acc',
    path:'M348,660 L365,657 L367,680 L350,683 Z', lx:358, ly:670 },
  { id:'mr_selmy', name:'Selmy', house:'selmy', mapColor:'#8a6a3a',
    path:'M305,710 L328,707 L331,733 L308,736 Z', lx:318, ly:721 },
  { id:'mr_connington', name:'Connington', house:'connington', mapColor:'#cc3a3a',
    path:'M330,658 L353,655 L356,681 L333,684 Z', lx:343, ly:669 },
  { id:'mr_swann', name:'Swann', house:'swann', mapColor:'#9a9a9a',
    path:'M308,650 L331,647 L334,673 L311,676 Z', lx:321, ly:661 },

  // ── DORNE ──
  { id:'mr_dayne', name:'Dayne', house:'dayne', mapColor:'#7a5acc',
    path:'M195,790 L218,787 L221,813 L198,816 Z', lx:208, ly:801 },
  { id:'mr_yronwood', name:'Yronwood', house:'yronwood', mapColor:'#8a7a3a',
    path:'M300,775 L323,772 L326,798 L303,801 Z', lx:313, ly:786 },
  { id:'mr_fowler', name:'Fowler', house:'fowler', mapColor:'#4a7a9a',
    path:'M248,825 L271,822 L274,848 L251,851 Z', lx:262, ly:836 },
  { id:'mr_uller', name:'Uller', house:'uller', mapColor:'#cc6a22',
    path:'M278,838 L301,835 L304,861 L281,864 Z', lx:291, ly:849 },

  // ── IRON ISLANDS ──
  { id:'mr_harlaw', name:'Harlaw', house:'harlaw', mapColor:'#5a5a6a',
    path:'M122,468 L140,464 L143,480 L126,484 Z', lx:133, ly:474 },

  // ── CROWNLANDS ──
  { id:'mr_velaryon', name:'Velaryon', house:'velaryon', mapColor:'#3a8acc',
    path:'M365,548 L380,545 L382,568 L367,571 Z', lx:374, ly:558 },
  { id:'mr_celtigar', name:'Celtigar', house:'celtigar', mapColor:'#cc3a3a',
    path:'M370,572 L383,569 L385,589 L372,592 Z', lx:378, ly:581 },
  { id:'mr_stokeworth', name:'Stokeworth', house:'stokeworth', mapColor:'#5a8a5a',
    path:'M310,565 L333,562 L336,588 L313,591 Z', lx:323, ly:576 },
];
