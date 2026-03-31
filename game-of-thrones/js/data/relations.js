const DEFAULT_RELS = [
// Targaryen
{id:'r1',  s:'aerys',    t:'rhaella',   type:'married'},
{id:'r2',  s:'aerys',    t:'rhaegar',   type:'parent'},
{id:'r3',  s:'rhaella',  t:'rhaegar',   type:'parent'},
{id:'r4',  s:'aerys',    t:'viserys',   type:'parent'},
{id:'r5',  s:'rhaella',  t:'viserys',   type:'parent'},
{id:'r6',  s:'aerys',    t:'daenerys',  type:'parent'},
{id:'r7',  s:'rhaella',  t:'daenerys',  type:'parent'},
// Rhaegar + Lyanna -> Jon Snow
{id:'r8',  s:'rhaegar',  t:'lyanna',    type:'married'},
{id:'r9',  s:'rhaegar',  t:'aegon_jon', type:'parent'},
{id:'r10', s:'lyanna',   t:'aegon_jon', type:'parent'},
// Stark
{id:'r11', s:'rickard',  t:'lyarra',    type:'married'},
{id:'r12', s:'rickard',  t:'ned',       type:'parent'},
{id:'r13', s:'lyarra',   t:'ned',       type:'parent'},
{id:'r14', s:'rickard',  t:'benjen',    type:'parent'},
{id:'r15', s:'lyarra',   t:'benjen',    type:'parent'},
{id:'r16', s:'rickard',  t:'lyanna',    type:'parent'},
{id:'r17', s:'lyarra',   t:'lyanna',    type:'parent'},
{id:'r18', s:'ned',      t:'catelyn',   type:'married'},
{id:'r19', s:'ned',      t:'robb',      type:'parent'},
{id:'r20', s:'catelyn',  t:'robb',      type:'parent'},
{id:'r21', s:'ned',      t:'sansa',     type:'parent'},
{id:'r22', s:'catelyn',  t:'sansa',     type:'parent'},
{id:'r23', s:'ned',      t:'arya',      type:'parent'},
{id:'r24', s:'catelyn',  t:'arya',      type:'parent'},
{id:'r25', s:'ned',      t:'bran',      type:'parent'},
{id:'r26', s:'catelyn',  t:'bran',      type:'parent'},
{id:'r27', s:'ned',      t:'rickon',    type:'parent'},
{id:'r28', s:'catelyn',  t:'rickon',    type:'parent'},
// Lannister
{id:'r29', s:'tywin',    t:'joanna',    type:'married'},
{id:'r30', s:'tywin',    t:'cersei',    type:'parent'},
{id:'r31', s:'joanna',   t:'cersei',    type:'parent'},
{id:'r32', s:'tywin',    t:'jaime',     type:'parent'},
{id:'r33', s:'joanna',   t:'jaime',     type:'parent'},
{id:'r34', s:'tywin',    t:'tyrion',    type:'parent'},
{id:'r35', s:'joanna',   t:'tyrion',    type:'parent'},
{id:'r36', s:'cersei',   t:'joffrey',   type:'parent'},
{id:'r37', s:'jaime',    t:'joffrey',   type:'parent'},
{id:'r38', s:'cersei',   t:'myrcella',  type:'parent'},
{id:'r39', s:'jaime',    t:'myrcella',  type:'parent'},
{id:'r40', s:'cersei',   t:'tommen',    type:'parent'},
{id:'r41', s:'jaime',    t:'tommen',    type:'parent'},
{id:'r42', s:'robert',   t:'cersei',    type:'married'},
// Baratheon
{id:'r43', s:'steffon',  t:'cassana',   type:'married'},
{id:'r44', s:'steffon',  t:'robert',    type:'parent'},
{id:'r45', s:'cassana',  t:'robert',    type:'parent'},
{id:'r46', s:'steffon',  t:'stannis',   type:'parent'},
{id:'r47', s:'cassana',  t:'stannis',   type:'parent'},
{id:'r48', s:'steffon',  t:'renly',     type:'parent'},
{id:'r49', s:'cassana',  t:'renly',     type:'parent'},
{id:'r50', s:'stannis',  t:'selyse',    type:'married'},
{id:'r51', s:'stannis',  t:'shireen',   type:'parent'},
{id:'r52', s:'selyse',   t:'shireen',   type:'parent'},
// Tully
{id:'r53', s:'hoster',   t:'minisa',    type:'married'},
{id:'r54', s:'hoster',   t:'catelyn',   type:'parent'},
{id:'r55', s:'minisa',   t:'catelyn',   type:'parent'},
{id:'r56', s:'hoster',   t:'lysa',      type:'parent'},
{id:'r57', s:'minisa',   t:'lysa',      type:'parent'},
{id:'r58', s:'hoster',   t:'edmure',    type:'parent'},
{id:'r59', s:'minisa',   t:'edmure',    type:'parent'},
{id:'r60', s:'lysa',     t:'robin',     type:'parent'},
{id:'r61', s:'jon_arryn',t:'lysa',      type:'married'},
// Arryn
// Tyrell
{id:'r62', s:'mace',     t:'olenna',    type:'married'},
{id:'r63', s:'mace',     t:'margaery',  type:'parent'},
{id:'r64', s:'mace',     t:'loras',     type:'parent'},
// marriages Tyrell
{id:'r65', s:'joffrey',  t:'margaery',  type:'married'},
{id:'r66', s:'tommen',   t:'margaery',  type:'married'},
// Martell
{id:'r67', s:'doran',    t:'trystane',  type:'parent'},
// Greyjoy
{id:'r68', s:'balon',    t:'alannys',   type:'married'},
{id:'r69', s:'balon',    t:'yara',      type:'parent'},
{id:'r70', s:'alannys',  t:'yara',      type:'parent'},
{id:'r71', s:'balon',    t:'theon',     type:'parent'},
{id:'r72', s:'alannys',  t:'theon',     type:'parent'},
// Bolton
{id:'r73', s:'roose',    t:'ramsay',    type:'bastard'},
// Martell + Myrcella
{id:'r74', s:'trystane', t:'myrcella',  type:'married'},
// Oberyn
{id:'r75', s:'doran',    t:'oberyn',    type:'parent'},

// ══════════════════════════════════════════════════════════════════
// RELACIONES HISTÓRICAS — Dinastía Targaryen
// ══════════════════════════════════════════════════════════════════
// Aenar → Gaemon, Daenys
{id:'r76',  s:'aenar',     t:'gaemon_g',  type:'parent'},
{id:'r77',  s:'aenar',     t:'daenys',    type:'parent'},
// Aerion + Valaena
{id:'r78',  s:'aerion_t',  t:'valaena',   type:'married'},
{id:'r79',  s:'aerion_t',  t:'aegon1',    type:'parent'},
{id:'r80',  s:'valaena',   t:'aegon1',    type:'parent'},
{id:'r81',  s:'aerion_t',  t:'visenya',   type:'parent'},
{id:'r82',  s:'valaena',   t:'visenya',   type:'parent'},
{id:'r83',  s:'aerion_t',  t:'rhaenys_c', type:'parent'},
{id:'r84',  s:'valaena',   t:'rhaenys_c', type:'parent'},
// Aegon I marriages
{id:'r85',  s:'aegon1',    t:'visenya',   type:'married'},
{id:'r86',  s:'aegon1',    t:'rhaenys_c', type:'married'},
// Aegon I children
{id:'r87',  s:'aegon1',    t:'aenys1',    type:'parent'},
{id:'r88',  s:'rhaenys_c', t:'aenys1',    type:'parent'},
{id:'r89',  s:'aegon1',    t:'maegor1',   type:'parent'},
{id:'r90',  s:'visenya',   t:'maegor1',   type:'parent'},
// Orys + Argella
{id:'r91',  s:'orys_b',    t:'argella',   type:'married'},
// Aenys I + Alyssa Velaryon
{id:'r92',  s:'aenys1',    t:'alyssa_v',  type:'married'},
{id:'r93',  s:'aenys1',    t:'jaehaerys1',type:'parent'},
{id:'r94',  s:'alyssa_v',  t:'jaehaerys1',type:'parent'},
// Jaehaerys I + Alysanne
{id:'r95',  s:'jaehaerys1',t:'alysanne',  type:'married'},
{id:'r96',  s:'jaehaerys1',t:'aemon_j',   type:'parent'},
{id:'r97',  s:'alysanne',  t:'aemon_j',   type:'parent'},
{id:'r98',  s:'jaehaerys1',t:'baelon_t',  type:'parent'},
{id:'r99',  s:'alysanne',  t:'baelon_t',  type:'parent'},
// Aemon + Jocelyn → Rhaenys QWN
{id:'r100', s:'aemon_j',   t:'jocelyn_b', type:'married'},
{id:'r101', s:'aemon_j',   t:'rhaenys_q', type:'parent'},
{id:'r102', s:'jocelyn_b', t:'rhaenys_q', type:'parent'},
// Rhaenys QWN + Corlys
{id:'r103', s:'corlys_v',  t:'rhaenys_q', type:'married'},
{id:'r104', s:'corlys_v',  t:'laenor_v',  type:'parent'},
{id:'r105', s:'rhaenys_q', t:'laenor_v',  type:'parent'},
{id:'r106', s:'corlys_v',  t:'laena_v',   type:'parent'},
{id:'r107', s:'rhaenys_q', t:'laena_v',   type:'parent'},
// Baelon → Viserys I, Daemon
{id:'r108', s:'baelon_t',  t:'viserys1',  type:'parent'},
{id:'r109', s:'baelon_t',  t:'daemon_t',  type:'parent'},
// Viserys I + Aemma → Rhaenyra
{id:'r110', s:'viserys1',  t:'aemma_a',   type:'married'},
{id:'r111', s:'viserys1',  t:'rhaenyra',  type:'parent'},
{id:'r112', s:'aemma_a',   t:'rhaenyra',  type:'parent'},
// Viserys I + Alicent → Aegon II, Helaena, Aemond, Daeron
{id:'r113', s:'viserys1',  t:'alicent_h', type:'married'},
{id:'r114', s:'viserys1',  t:'aegon2',    type:'parent'},
{id:'r115', s:'alicent_h', t:'aegon2',    type:'parent'},
{id:'r116', s:'viserys1',  t:'helaena',   type:'parent'},
{id:'r117', s:'alicent_h', t:'helaena',   type:'parent'},
{id:'r118', s:'viserys1',  t:'aemond',    type:'parent'},
{id:'r119', s:'alicent_h', t:'aemond',    type:'parent'},
{id:'r120', s:'viserys1',  t:'daeron_d',  type:'parent'},
{id:'r121', s:'alicent_h', t:'daeron_d',  type:'parent'},
// Otto → Alicent
{id:'r122', s:'otto_h',    t:'alicent_h', type:'parent'},
// Lyonel Strong → Harwin, Larys
{id:'r123', s:'lyonel_s',  t:'harwin_s',  type:'parent'},
{id:'r124', s:'lyonel_s',  t:'larys_s',   type:'parent'},
// Aegon II + Helaena
{id:'r125', s:'aegon2',    t:'helaena',   type:'married'},
{id:'r126', s:'aegon2',    t:'jaehaera',  type:'parent'},
{id:'r127', s:'helaena',   t:'jaehaera',  type:'parent'},
// Rhaenyra + Laenor (official) → Jace, Luke (really Harwin's bastards but officially Velaryon)
{id:'r128', s:'rhaenyra',  t:'laenor_v',  type:'married'},
{id:'r129', s:'rhaenyra',  t:'jacaerys',  type:'parent'},
{id:'r130', s:'rhaenyra',  t:'lucerys',   type:'parent'},
// Rhaenyra + Daemon → Aegon III, Viserys II
{id:'r131', s:'rhaenyra',  t:'daemon_t',  type:'married'},
{id:'r132', s:'rhaenyra',  t:'aegon3',    type:'parent'},
{id:'r133', s:'daemon_t',  t:'aegon3',    type:'parent'},
{id:'r134', s:'rhaenyra',  t:'viserys2',  type:'parent'},
{id:'r135', s:'daemon_t',  t:'viserys2',  type:'parent'},
// Daemon + Laena → Baela, Rhaena
{id:'r136', s:'daemon_t',  t:'laena_v',   type:'married'},
{id:'r137', s:'daemon_t',  t:'baela_t',   type:'parent'},
{id:'r138', s:'laena_v',   t:'baela_t',   type:'parent'},
{id:'r139', s:'daemon_t',  t:'rhaena_d',  type:'parent'},
{id:'r140', s:'laena_v',   t:'rhaena_d',  type:'parent'},
// Aegon III + Jaehaera
{id:'r141', s:'aegon3',    t:'jaehaera',  type:'married'},
{id:'r142', s:'aegon3',    t:'daeron1',   type:'parent'},
{id:'r143', s:'aegon3',    t:'baelor1',   type:'parent'},
// Viserys II + Larra Rogare → Aegon IV, Naerys, Aemon DK
{id:'r144', s:'viserys2',  t:'larra_r',   type:'married'},
{id:'r145', s:'viserys2',  t:'aegon4',    type:'parent'},
{id:'r146', s:'larra_r',   t:'aegon4',    type:'parent'},
{id:'r147', s:'viserys2',  t:'naerys',    type:'parent'},
{id:'r148', s:'viserys2',  t:'aemon_dk',  type:'parent'},
// Aegon IV + Naerys → Daeron II
{id:'r149', s:'aegon4',    t:'naerys',    type:'married'},
{id:'r150', s:'aegon4',    t:'daeron2',   type:'parent'},
{id:'r151', s:'naerys',    t:'daeron2',   type:'parent'},
// Aegon IV bastards
{id:'r152', s:'aegon4',    t:'daemon_bf', type:'bastard'},
{id:'r153', s:'aegon4',    t:'aegor_r',   type:'bastard'},
{id:'r154', s:'aegon4',    t:'brynden_r', type:'bastard'},
// Daeron II + Myriah → Baelor BP, Aerys I, Maekar I
{id:'r155', s:'daeron2',   t:'myriah_m',  type:'married'},
{id:'r156', s:'daeron2',   t:'baelor_bp', type:'parent'},
{id:'r157', s:'myriah_m',  t:'baelor_bp', type:'parent'},
{id:'r158', s:'daeron2',   t:'aerys1',    type:'parent'},
{id:'r159', s:'daeron2',   t:'maekar1',   type:'parent'},
{id:'r160', s:'myriah_m',  t:'maekar1',   type:'parent'},
// Daemon I Blackfyre → Daemon II
{id:'r161', s:'daemon_bf', t:'daemon_bf2',type:'parent'},
// Maekar I + Dyanna → Aegon V, Aemon
{id:'r162', s:'maekar1',   t:'dyanna_d',  type:'married'},
{id:'r163', s:'maekar1',   t:'aegon5',    type:'parent'},
{id:'r164', s:'dyanna_d',  t:'aegon5',    type:'parent'},
{id:'r165', s:'maekar1',   t:'aemon_m',   type:'parent'},
{id:'r166', s:'dyanna_d',  t:'aemon_m',   type:'parent'},
// Aegon V + Betha → Jaehaerys II, Duncan
{id:'r167', s:'aegon5',    t:'betha_b',   type:'married'},
{id:'r168', s:'aegon5',    t:'jaehaerys2',type:'parent'},
{id:'r169', s:'betha_b',   t:'jaehaerys2',type:'parent'},
{id:'r170', s:'aegon5',    t:'duncan_t',  type:'parent'},
{id:'r171', s:'betha_b',   t:'duncan_t',  type:'parent'},
// Jaehaerys II + Shaera → Aerys II, Rhaella
{id:'r172', s:'jaehaerys2',t:'shaera',    type:'married'},
{id:'r173', s:'jaehaerys2',t:'aerys',     type:'parent'},
{id:'r174', s:'shaera',    t:'aerys',     type:'parent'},
{id:'r175', s:'jaehaerys2',t:'rhaella',   type:'parent'},
{id:'r176', s:'shaera',    t:'rhaella',   type:'parent'},

// ══════════════════════════════════════════════════════════════════
// RELACIONES ADICIONALES ERA DE LA SERIE
// ══════════════════════════════════════════════════════════════════
// Rickard → Brandon
{id:'r177', s:'rickard',   t:'brandon_s', type:'parent'},
{id:'r178', s:'lyarra',    t:'brandon_s', type:'parent'},
// Rhaegar + Elia
{id:'r179', s:'rhaegar',   t:'elia_m',    type:'married'},
// Kevan (hermano de Tywin → padre de Lancel)
{id:'r180', s:'kevan',     t:'lancel_l',  type:'parent'},
// Jeor → Jorah
{id:'r181', s:'jeor_m',    t:'jorah_m',   type:'parent'},
// Randyll → Sam, Dickon
{id:'r182', s:'randyll_t', t:'samwell',   type:'parent'},
{id:'r183', s:'randyll_t', t:'dickon_t',  type:'parent'},
// Howland → Meera, Jojen
{id:'r184', s:'howland_r', t:'meera_r',   type:'parent'},
{id:'r185', s:'howland_r', t:'jojen_r',   type:'parent'},
// Selwyn → Brienne
{id:'r186', s:'selwyn_t',  t:'brienne',   type:'parent'},
// Robert → Gendry (bastard)
{id:'r187', s:'robert',    t:'gendry',    type:'bastard'},
// Doran → Oberyn (hermanos, ya cubierto por r75, Doran es padre de ambos en el sistema... actually Doran & Oberyn are brothers)
// Rickard Karstark → Alys
{id:'r188', s:'rickard_k', t:'alys_k',    type:'parent'},
// Greatjon → Smalljon
{id:'r189', s:'greatjon',  t:'smalljon',  type:'parent'},
// Ilyn Payne - Podrick (distant relation only, no parent link needed)
// Lyanna Mormont (standalone, parents not in DB)
// Jon Arryn → Robin (already r61)
// Petyr Baelish + Lysa (already covered via Lysa)
{id:'r190', s:'petyr_b',   t:'lysa',      type:'married'},

// ══════════════════════════════════════════════════════════════════
// NUEVAS RELACIONES — PERSONAJES ADICIONALES
// ══════════════════════════════════════════════════════════════════
// Drogo + Daenerys
{id:'r191', s:'drogo',     t:'daenerys',  type:'married'},
// Robb + Talisa
{id:'r192', s:'robb',      t:'talisa',    type:'married'},
// Samwell + Gilly
{id:'r193', s:'samwell',   t:'gilly',     type:'married'},
// Craster → Gilly (padre e involuntariamente esposo)
{id:'r194', s:'craster',   t:'gilly',     type:'parent'},
// Quellon Greyjoy → hijos
{id:'r195', s:'quellon',   t:'balon',     type:'parent'},
{id:'r196', s:'quellon',   t:'euron',     type:'parent'},
{id:'r197', s:'quellon',   t:'aeron',     type:'parent'},
// Oberyn → Sand Snakes (bastardos de distintas madres)
{id:'r198', s:'oberyn',    t:'obara',     type:'bastard'},
{id:'r199', s:'oberyn',    t:'nymeria_s', type:'bastard'},
{id:'r200', s:'oberyn',    t:'tyene',     type:'bastard'},
// Ellaria → Tyene (madre oficial de Tyene)
{id:'r201', s:'ellaria_s', t:'tyene',     type:'parent'},
// Roose Bolton + madre anónima → Ramsay (bastardo)
{id:'r202', s:'roose',     t:'ramsay',    type:'bastard'},
];
