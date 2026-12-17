// Planche en projection parallèle. Le plateau est à z = 0, le sol à -176.
const convoyeur = (() => {
  const svg = document.getElementById('convoyeur');
  const [I,B,M,G,L,F,P,A,R] = [...'ibmglfpar'].map(c => `var(--${c})`);
  const T = 'url(#hachures)', H = 'url(#grain)', N = 'none';
  const serie = (n, fn) => Array.from({length:n}, (_,i) => fn(i)).join('');
  const pt = (x,y,z=0) => [267 + x - .675*y, 302 + .395*x + .61*y - z];
  const groupe = (transform, contenu) => `<g transform="${transform}">${contenu}</g>`;
  const place = (x,y,contenu) => groupe(`translate(${x} ${y})`,contenu);
  const dessus = (x,y,z,contenu) => groupe(`matrix(1 .395 -.675 .61 ${pt(x,y,z).join(' ')})`,contenu);
  const face = (x,y,z,contenu) => groupe(`matrix(1 .395 0 1 ${pt(x,y,z).join(' ')})`,contenu);
  const flanc = (x,y,z,contenu) => groupe(`matrix(.675 -.61 0 1 ${pt(x,y,z).join(' ')})`,contenu);
  const trait = (d,c=I,e=2) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${e}"/>`;
  const forme = (d,c,s=N,e=2) => `<path d="${d}" fill="${c}" stroke="${s}" stroke-width="${e}"/>`;
  const rect = (x,y,w,h,...style) => forme(`M${x} ${y}h${w}v${h}h${-w}Z`, ...style);
  const ovale = (x,y,rx,ry,c,s=N,e=2) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${c}" stroke="${s}" stroke-width="${e}"/>`;
  const rond = (x,y,r,...style) => ovale(x,y,r,r,...style);
  const vis = (x,y,r=3.4) => rond(x,y,r,F,I,1.5)+trait(`M${x-r*.5} ${y+r*.5}l${r} ${-r}`,I,1.4);
  function bloc(x,y,z,w,d,h,[haut=P,avant=G,droite=M]=[],e=2.2) {
    return face(x,y+d,z,rect(0,0,w,h,avant,I,e)) + flanc(x+w,y+d,z,rect(0,0,d,h,droite,I,e)) + dessus(x,y,z,rect(0,0,w,d,haut,I,e));
  }
  function cylindre(x,y,z,r,h,c) {
    return place(...pt(x,y,z), forme(`M${-r} 0v${h}a${r} ${r*.52} 0 0 0 ${2*r} 0v${-h}Z`,c,I) +
      rect(-r*.62,0,r*.22,h+r*.32,P) + ovale(0,0,r,r*.52,F,I));
  }
  function cable(d,w=7) { return trait(d,I,w)+trait(d,G,1.45); }

  function sol() {
    const lignes = serie(12,i=>trait(`M${i*86-96} -205V${i<9?238:154}`,'var(--line-2)',1.05)) +
      serie(7,i=>trait(`M-98 ${i*76-227}H${i===6?660:863}`,'var(--line-2)',1.05));
    const ombre = 'M-3 -168H511V-65H847V99H517V201H-3Z';
    return dessus(0,0,-176,`<g opacity=".7">${lignes}</g>`+forme(ombre,G)+forme(ombre,T)+
      forme('M14 -166H473V-59H767V74H466V168H14Z',M));
  }
  function pied(x,y) {
    return cylindre(x,y,-166,22,9,B) + cylindre(x,y,-142,7,23,G) +
      serie(4,i=>ovale(...pt(x,y,-149-i*4),7,3,N,I,1.3)) +
      bloc(x-17,y-17,-137,34,34,10,[F,M,B]) + bloc(x-14,y-14,-33,28,28,105,[F,G,M]) +
      face(x-14,y+14,-33,rect(4,2,5,101,F)+rect(14,2,5,101,B)+vis(7,92)) +
      flanc(x+14,y+14,-34,rect(7,0,7,101,I)+rect(19,0,4,101,G));
  }
  function chassis() {
    return sol() + pied(17,-161) + pied(466,-161) + pied(715,-62) +
      bloc(18,-170,-96,450,19,22) + bloc(443,-167,-98,23,330,22) + bloc(701,-67,-109,24,133,17) +
      bloc(31,144,-105,414,20,19) + face(32,164,-105,rect(0,6,410,4,M)) +
      pied(715,64) + pied(456,163) + pied(29,163) +
      bloc(0,-182,-13,483,365,58,[F,M,B]) + flanc(483,183,-14,rect(4,9,352,38,T)+serie(6,i=>vis(i*60+18,28))) +
      face(16,186,-31,cable('M45 15C42 141 124 122 124 69M30 23C30 162 143 120 140 69M411 34C405 134 331 118 334 62',8)) +
      bloc(39,145,-29,389,45,74,[G,B,I]) + face(39,190,-29,rect(4,5,381,63,T));
  }
  function facade() {
    // Carter amovible, ouïes, plaque émaillée sur quatre vis et coffret de commande.
    const plaque = rect(0,0,166,75,I,I,3)+rect(1,0,162,71,P,I,2)+rect(6,5,152,61,I)+
      `<text id="plaque" x="82" y="54" text-anchor="middle" fill="${P}">L'IA</text>`+
      [14,150].map(x=>rond(x,13,2.8,P)+rond(x,58,2.8,P)).join('');
    const ouies = serie(8,i=>rect(0,8*i,31,4,I)+rect(0,8*i+4,30,1.6,F));
    return bloc(50,177,-14,270,34,96,[A,A,R],3) + flanc(320,211,-14,rect(1,1,32,94,H)) +
      face(50,211,-14,place(12,18,ouies)+place(226,18,ouies)+place(52,12,plaque)+
        vis(7,7)+vis(262,7)+vis(7,89)+vis(262,89)) +
      bloc(337,181,-23,95,22,70,[P,M,B]) + face(337,203,-23,
        rect(4,4,87,62,F,I)+rect(11,11,73,22,B,I)+rect(16,16,30,4,A)+rect(16,24,50,3,L)+
        rond(22,49,8,G,I)+rond(22,49,4,I)+rond(49,49,8,G,I)+rond(49,49,4,P)+
        rond(73,49,10,I)+rond(73,47,8,A,I)+trait('M69 43h7',P,1.6)) +
      bloc(449,177,-18,39,14,53) + face(449,191,-18,vis(19,10,4)+serie(4,i=>rect(6,22+i*6,26,3,I)));
  }
  function moteur() {
    // Motoréducteur monté sous le rouleau de tête, arbre parallèle à celui-ci.
    const corps = forme('M-21 0L8 -29Q25 -44 45 -29Q61 -16 54 6L19 37Z',G,I,2.5)+
      serie(8,i=>trait(`M${-4+i*6} ${-17+i*4.7}l-21 19`,i%2 ? B : P,3.2))+
      ovale(0,14,27,30,B,I,3)+ovale(0,14,23,26,G,I)+ovale(0,14,19,22,I)+
      serie(10,i=>groupe(`translate(0 14) rotate(${i*36})`,trait('M0 -16V-7',G,2.3)))+rond(0,14,5,F);
    return bloc(583,12,-26,102,66,56,[F,M,B]) + face(475,76,-24,
      cable('M1 9C63 114 86 74 135 34M0 27C60 131 103 77 135 41')) +
      bloc(593,50,-48,70,49,43,[F,G,M]) + place(...pt(613,121,-67),corps) +
      bloc(589,99,-39,34,22,21,[P,M,I]);
  }
  function tapis() {
    const rouleau = `<g id="rouleau">${rect(0,0,17,336,G,I)+rect(2,1,6,334,F)+rect(3,1,2,334,P)+rect(12,1,3,334,M)}</g>`;
    return `<defs>${rouleau}</defs>` + bloc(-105,-181,-5,105,362,35) +
      dessus(-104,-168,0,serie(6,i=>`<use href="#rouleau" x="${17*i}"/>`)) +
      bloc(-107,170,2,108,14,38,[P,G,B])+face(-107,184,2,serie(6,i=>rond(10+17*i,18,5,I)+rond(10+17*i,18,2,F))) +
      moteur() + bloc(479,-91,-5,270,182,42,[M,G,B]) + bloc(740,-82,-31,104,164,25,[G,M,B]) +
      dessus(481,-80,0,rect(0,0,268,160,B,I)+rect(0,4,268,152,M)+rect(0,8,268,144,B)+
        `<clipPath id="passage"><rect width="268" height="160"/></clipPath><g clip-path="url(#passage)"><g id="courroie">${serie(6,i=>trait(`M${56*i-56} 9v142`,M,2))}</g></g>`)+
      bloc(481,-96,7,270,15,39,[P,G,M]) + face(481,-81,7,rect(0,6,268,5,I)) +
      bloc(682,-99,22,30,24,24,[P,B,I]) + face(682,-75,22,rond(15,10,7,G,I)+rond(15,10,3,F)) +
      bloc(747,-89,-10,101,12,44) + bloc(837,-89,-8,11,175,47,[F,M,B]) +
      serie(6,i=>dessus(790,0,-26+i*2,'<use href="#liasse"/>')) +
      dessus(790,0,-14,'<use id="sommet" href="#modele0"/>');
  }
  function rail() {
    return bloc(482,81,7,271,15,41,[P,G,B]) + face(482,96,7,rect(5,8,260,4,B) +
      serie(8,i=>vis(13+24*i,26,4))+rect(202,13,58,22,I)+rect(208,17,45,14,M)+`<g id="arbre">${vis(239,24,8)}</g>`) +
      bloc(748,78,-9,100,12,45,[F,G,M]) + face(748,90,-9,rect(13,12,72,19,B)+vis(6,22)+vis(94,22)) +
      bloc(682,75,22,30,26,26,[P,B,I]) + face(682,101,22,rect(4,4,22,7,G)+
        `<g id="detecteur">${rect(4,4,22,7,A)}</g>`+rect(5,15,8,5,F)+vis(22,17));
  }
  function cellules() {
    // Trois axes radiaux à 120 degrés. Les galets roulent tangentiellement dans les lumières fixes.
    const hex = 'M-51 0 -25.5 -44.17H25.5L51 0 25.5 44.17H-25.5Z';
    const galet = rect(-4,-13,8,26,G,I,1.6) +
      forme('M-16 -6L-11 -11H11L16 -6V6L11 11H-11L-16 6Z',I) +
      serie(2,i=>place(0,i?5:-5,forme('M-12 0Q-11 -5 0 -3Q11 -5 12 0Q11 5 0 3Q-11 5 -12 0Z',M)+
        trait('M-9 -1H-3M2 -1H9',F,1.9)+rect(-1,-4,2,8,B)));
    const tuile = forme(hex,M,I,2.5) + groupe('translate(0 -2) scale(.957)',forme(hex,L,I,1.5)) +
      trait('M-46 0 -23 -39H23L46 0',F,2.2) + rond(0,0,3.2,G,I,1.5) +
      serie(3,i=>groupe(`rotate(${i*120})`,place(0,-24,galet)+rond(0,34,2,I)));
    let grille = '';
    for (let i=0; i<6; i++) {
      const x=45+79.2*i;
      if (i%2) {
        const cache = forme('M-51 2L-25 -44H25L51 2Z',G,I)+trait('M-39 -9L-22 -38H22L39 -9',L,2)+
          vis(-28,-13)+vis(28,-13)+serie(4,k=>rect(-15,-30+6*k,30,3,B));
        grille += place(x,183,cache)+place(x,-183,groupe('scale(1 -1)',cache));
      }
      for (let j=0; j<4-i%2; j++) {
        const y=(j-1.5+(i%2)*.5)*91.45;
        grille += `<g class="tuile" transform="translate(${x} ${y})"><use href="#cellule"/>` +
          serie(3,k=>`<g transform="rotate(${k*120})"><path class="bande" d="M-10 -24h20" stroke="${A}" stroke-width="4" stroke-linecap="butt" stroke-dasharray="5 15"/></g>`)+`</g>`;
      }
    }
    return `<defs><g id="cellule">${tuile}</g></defs>` + bloc(-6,-193,-5,498,386,24,[B,G,M]) +
      dessus(0,0,0,grille) + bloc(-5,-200,6,499,13,21,[F,G,B]) +
      bloc(-6,186,5,499,13,21,[P,G,B]) + face(-6,199,5,rect(2,5,496,4,B)+serie(11,i=>vis(9+i*48,14,2.7))) +
      [-185,91].map(y=>bloc(479,y,4,14,94,19,[F,G,M])+dessus(479,y,4,serie(9,i=>rect(3,5+i*10,8,5,B)))).join('');
  }
  function camera() {
    // Potence en profilé rainuré, retour de câble et caméra de vision à objectif plongeant.
    const gaine='M675 158C707 135 707 78 681 36C650 -13 614 49 558 62C508 74 506 99 510 108';
    return bloc(220,-216,14,77,43,47,[P,G,B]) + bloc(240,-208,244,38,35,236,[P,G,M]) +
      face(240,-173,243,rect(5,0,5,233,F)+rect(14,0,10,233,B)+rect(17,0,2,233,G)+rect(29,0,4,233,P))+
      flanc(278,-173,243,rect(6,0,5,233,G)+rect(16,0,10,233,B))+
      face(226,-171,53,forme('M0 42V30L24 0H42L65 30V42Z',F,I)+vis(10,33)+vis(54,33)+vis(32,10))+
      flanc(278,-183,147,rect(0,0,18,22,B,I)+rond(9,10,6,F,I))+
      place(0,-56,bloc(235,-214,194,48,198,32,[P,G,M],2.5) + dessus(235,-214,194,rect(5,6,6,185,G)+rect(16,6,14,185,B)+rect(20,6,4,185,M)+rect(35,6,6,185,G)) +
      flanc(283,-16,194,rect(1,4,196,4,F)+rect(1,12,196,9,I)+rect(1,25,196,3,G)) +
      bloc(233,-205,200,51,15,14,[G,M,B]) + bloc(236,-89,200,47,14,14) +
      cylindre(260,-8,99,24,8,I) + cylindre(260,-8,103,27,5,A) +
      cylindre(260,-8,110,27,9,G) + cylindre(260,-8,122,26,12,B) +
      cylindre(260,-8,129,28,14,M) + cylindre(260,-8,140,23,15,B) +
      bloc(214,-47,192,92,72,52,[F,A,R],3) +
      face(214,25,192,rect(1,40,90,10,H)+vis(8,8)+vis(84,8)+vis(8,43)+vis(84,43)+rect(18,13,54,22,I)+
        rect(24,19,12,9,P)+serie(4,i=>rect(44+6*i,18,3,12,G))) +
      flanc(306,25,192,rect(0,0,72,52,H)+serie(8,i=>rect(8+i*7,9,4,31,I))) +
      bloc(225,-38,202,69,49,10,[M,B,I]) + dessus(225,-38,202,serie(9,i=>rect(5+i*7,4,3,41,F))) +
      cylindre(226,-24,213,9,15,B)) + cable(gaine,8);
  }
  const liasse = rect(-43,-59,86,118,F,I,1.8)+rect(-43,26,7,23,A)+rect(-39,-56,78,109,P)+trait('M-30 -43h38M-30 -35h60',I,3);
  svg.innerHTML = `<defs>
    <pattern id="hachures" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(33)">${rect(0,0,1.75,5,I)}</pattern>
    <pattern id="grain" width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(-32)">${rect(0,0,1,4,I)}</pattern>
    <g id="liasse">${liasse}</g>
  </defs>` + chassis() + facade() + tapis() + cellules() +
    `<g id="papiers"></g>` + rail() + camera() + `<g id="vrac"></g>`;
  return {pt, rect, trait, forme, rond, serie, I, B, M, G, F, L, P, A};
})();
