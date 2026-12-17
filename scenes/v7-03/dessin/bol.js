/* Deux encres et des réserves. Les papiers et les trames reprennent le vocabulaire
   de La presse rotative. Le bol et les feuilles partagent la même hélice projetée. */
const bol = (() => {
  const svg = document.getElementById('affiche');
  const rep = (n, f) => Array.from({ length:n }, (_, i) => f(i)).join('');
  const couleur = k => !k ? 'none' : k.length === 1 ? `var(--${k})` : `url(#${k})`;
  const peinture = (f,s,w=1) => `fill="${couleur(f)}"` + (s ? ` stroke="${couleur(s)}" stroke-width="${w}"` : '');
  const d = (path,f='n',s,w) => `<path d="${path}" ${peinture(f,s,w)}/>`;
  const trait = (path,s='n',w=2) => d(path,null,s,w);
  const rect = (x,y,a,b,...p) => `<rect x="${x}" y="${y}" width="${a}" height="${b}" ${peinture(...p)}/>`;
  const ovale = (x,y,a,b,...p) => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" ${peinture(...p)}/>`;
  const rond = (x,y,r,...p) => ovale(x,y,r,r,...p);
  const g = (tr,content,attrs='') => `<g transform="${tr}" ${attrs}>${content}</g>`;
  const place = (x,y,angle=0,k=1) => `translate(${x} ${y}) rotate(${angle}) scale(${k})`;
  const use = (id,tr='') => `<use href="#${id}" transform="${tr}"/>`;
  const def = (id,content) => `<g id="${id}">${content}</g>`;
  const vis = (x,y,r=8) => use('vis',place(x,y,0,r/10));
  const rad = deg => deg * Math.PI/180;
  const radial = (n,objet) => rep(n, j => g(`rotate(${j*360/n})`,objet));

  function trames() {
    let t = '';
    for (const [nom,k,pas,r] of [['tr','n',5.8,1.8],['fin','n',4.7,1.05],['clair','b',5.4,1.28],['roux','a',6.4,1.95],['sol','i',5.6,1.7]]) {
      t += `<pattern id="${nom}" width="${pas}" height="${pas}" patternUnits="userSpaceOnUse" patternTransform="rotate(32)">${rond(pas/2,pas/2,r,k)}</pattern>`;
    }
    for (const [nom,k,angle,w] of [['hach','n',36,2.1],['revers','n',-35,1.65],['blanc','b',35,1.65]]) {
      t += `<pattern id="${nom}" width="5.6" height="5.6" patternUnits="userSpaceOnUse" patternTransform="rotate(${angle})">${rect(0,0,w,5.6,k)}</pattern>`;
    }
    // Les manques d'encre restent aux mêmes endroits d'un tirage à l'autre.
    let germe=314;
    const hasard = n => Math.floor(n*((germe=germe*16807%2147483647)/2147483647));
    const eclats = rep(510, () => `M${hasard(179)} ${hasard(179)}l${1+hasard(3)} -.8 -.9 1.5 -1 .2Z`);
    return t + `<pattern id="usure" width="179" height="179" patternUnits="userSpaceOnUse">${d(eclats,'p')}</pattern>`;
  }

  function originaux() {
    const feuillet = d('M-35-43H18L39-24V49H-35Z','n','b',3) + d('M-39-49H16L35-30V43H-39Z','b','n',4) +
      d('M15-48V-29H35Z','tr','n',2) + d('M-36 9 32 26V41H-36Z','fin');
    const bride = rond(0,0,45,'b','n',4)+rond(0,0,32,'tr','n',2)+rond(0,0,23,'b','n',3)+rond(0,0,15,'b','n',2)+
      radial(8,rond(0,-38,4,'b','n',2)) + trait('M-53 0H53M0-55V55','n',1.2);
    const bon = rect(-115,-82,230,164,'b','n',4)+g('translate(-103 -74) scale(.87)',commande)+
      rect(-101,4,198,12,'n')+trait('M-101 33H97M-101 49H97M4 16V49M52 16V49','n',2)+
      rect(-98,22,62,6,'n')+rect(-98,38,80,6,'n')+rect(54,57,44,10,'a');
    return '<defs>'+trames()+
      def('vis',rond(1,2,11,'n')+rond(0,0,10,'b','n',2)+d('M-8 0 -4 -7H4L8 0 4 7H-4Z')+d('M-6 -1 -3 -5H3L1 -3Z','b'))+
      def('courriel',rect(-45,-29,97,64,'n','b',2)+rect(-50,-35,96,63,'b','n',4)+d('M-49 24 -9-12 44 24Z','tr')+
        d('M-53-33 45-37 -2 4Z','a')+trait('M-49-34 -3 2 44-34M-49 26 -13-5M44 26 8-6','n',3)+d('M-47-33 44-34 -25-30 -2-2Z','b'))+
      def('tableau',feuillet+rect(-32,-24,60,13,'a')+trait('M-31-11H27M-31 0H27M-31 10H27M-31 20H27M-31 30H27M-31-23V32M-4-23V32M13-23V32M27-23V32','n',2.7))+
      def('note',feuillet+rect(-32,-39,32,7,'n')+trait('M-30-7q14-29 9-4t16-4l-2 9 33-16M-31 14Q-8-5-22 14t32-7','n',4)+d('M-30 29 30 16V24Z','a'))+
      def('texte',feuillet+rect(-31,-38,30,9,'a')+d('M-32-20H26V-15H-32ZM-32-8H26V-3H-32ZM-32 4H9V9H-32ZM-32 17H20V22H-32Z'))+
      def('photo',rect(-45,-34,94,74,'n','b',2)+rect(-49,-38,94,74,'b','n',4)+rect(-42,-31,80,55,'fin')+rond(20,-18,9,'a')+
        d('M-42 23 -17-18 4 5 15-5 38 20V23Z')+d('M-35 19 -16-14 -21 0Z','b'))+
      def('dossier',d('M-50-33H-8L3-23H46V34H-50Z','a','n',4)+rect(-43,-17,89,47,'b','n',3)+d('M-50 34 -36-7H58L46 34Z','b','n',4)+d('M-47 32 51 3 43 31Z','tr')+rect(-28,0,33,6,'a'))+
      def('bon',bon)+def('bride',bride)+
      def('fiche',rect(-35,-23,73,51,'n')+rect(-36,-26,72,52,'b','n',3)+rect(-30,-20,30,8,'a')+
        d('M-29-5H29V0H-29ZM-29 5H29V9H-29ZM-29 14H9V18H-29ZM12-19H29V-15H12Z'))+
      '</defs>';
  }

  function affiche() {
    // L'aplat décalé laisse dépasser la trame au bord du disque.
    return rond(505,303,281,'roux')+rond(511,301,264,'a')+
      d('M257 231Q292 89 435 51L358 83 302 136ZM560 45Q670 69 726 153L665 91Z','b')+
      d('M246 312Q242 419 337 500L640 526 774 341 754 198 679 221 461 327 347 257Z','tr')+
      d('M737 172 785 237 773 329 738 300Z','hach')+
      d('M8 613 353 560 775 547 1099 591 998 632 1097 645 662 730 433 749 93 698 219 664Z','sol')+
      d('M23 645 290 597 566 559 1078 591 991 617 1093 625 799 679 897 688 552 742 244 706 312 678 73 662 219 646Z','i')+
      d('M38 651 312 629 251 646ZM194 687 345 682 314 693ZM441 731 656 717 542 737ZM803 677 1021 628 890 670Z','p')+
      d('M94 690 261 664 191 684ZM220 723 412 718 303 729ZM520 762 773 718 631 748ZM859 701 1086 650 995 683ZM29 621 202 596 108 618Z','i');
  }

  // Les deux faces d'un anneau tourné. La projection verticale vaut 0,55.
  const arc = (x,y,r,retour=false) => `A${r} ${r*.55} 0 0 ${retour?0:1} ${x+(retour?r:-r)} ${y}`;
  const bande = (x,y,r,h,f,s='n',w=3) => d(`M${x+r} ${y}${arc(x,y,r)}v${h}${arc(x,y+h,r,true)}Z`,f,s,w);
  function pied(x,y) {
    return g(place(x,y),bande(0,0,32,15,'n','b',2)+bande(0,0,32,6,'blanc','n',2)+ovale(0,-1,31,15,'b','n',3)+
      d('M-23-23H23V-1Q0 18-23-1Z')+d('M-17-8 -10-5V3L-17 0ZM-7-4 0-3V5L-7 4Z','b'));
  }
  function ressort(x,y,angle) {
    // Paquet de lames pris entre deux brides inclinées.
    return g(place(x,y,angle),rect(-5,-4,60,122,'n','b',2)+rect(-1,1,42,110,'b','n',4)+
      rep(5,i=>rect(4+7*i,4,3,105,'n'))+rect(40,0,14,115,'hach')+
      [0,83].map(v=>g(`translate(0 ${v})`,rect(-8,2,65,33,'n','b',2)+rect(-8,0,50,30,'b','n',3)+
        d('M44 2 54-2V25L44 29Z','blanc')+vis(4,15,8)+vis(29,15,8))).join(''));
  }
  function socle() {
    const fil = 'M387 579C282 561 301 706 148 663C65 640 28 634 55 585Q61 571 98 574M214 568C320 594 243 664 157 621';
    const cable = trait(fil,'b',18)+trait(fil,'n',12)+trait(fil,'b',2);
    const bobine = g('translate(448 552)',rect(-13,3,137,59,'n','b',3)+rect(0,0,110,60,'b','n',3)+
      rect(12,5,86,51,'a','n',3)+rep(15,j=>rect(14+j*5.5,6,2.4,50,'n'))+d('M15 10H91L16 16Z','b')+
      rect(-4,-5,118,13,'n','b',2)+rect(-5,52,120,14,'n','b',2));
    return cable+pied(340,625)+pied(654,626)+pied(498,685)+
      ovale(503,563,218,116,'n','b',4)+bande(503,563,218,30,'n','b',3)+bande(503,565,217,16,'blanc','n',3)+
      bande(503,559,218,8,'b')+ovale(503,557,217,117,'b','n',5)+ovale(503,552,206,110,'tr','n',2)+
      bande(503,520,196,27,'a')+bande(503,535,196,14,'hach',null)+bande(503,522,196,4,'b',null)+
      ovale(503,519,196,108,'n','b',3)+ovale(503,521,180,97,'clair')+
      d('M332 433H679V556Q643 612 516 620T328 559Z')+bobine+
      ressort(343,443,25)+ressort(401,495,18)+ressort(630,493,18)+ressort(690,448,16)+
      bande(503,438,203,22,'n','b',3)+bande(503,439,202,10,'blanc','n',2)+
      [-68,-48,-26,0,26,48,68].map(a=>vis(503+195*Math.sin(rad(a)),536+107*Math.cos(rad(a)),7)).join('');
  }
  function regulateur() {
    const bouton = rond(0,0,31,'n','b',2)+radial(15,rect(-1,-28,2,5,'b'))+rond(0,0,19,'blanc','b',3)+rond(-3,2,16,'n','b',2)+
      trait('M-3 2 6-9','b',4)+rond(-3,2,4,'b');
    return g('translate(95 476)',d('M-56 148 64 118 139 138 94 165Z','sol')+
      d('M-11 124 32 115 114 126 158 136 120 157 11 135Z','i')+
      d('M-8 33 54-3 175 23V114L118 149 -8 120Z','n','b',4)+
      d('M-27 91 -4 89V108L-27 106Z','n')+trait('M-22 93V103M-16 92V104','b',2)+
      d('M-6 34 54-2 177 23 118 60Z','b','n',4)+d('M36 35 133 27 154 29 117 52Z','fin')+
      d('M-5 36 118 62V144L-5 118Z','a','n',3)+d('M126 65 172 36V106L126 136Z','blanc')+
      g('matrix(1 .22 0 1 2 43)',rect(0,0,108,70,'b','n',3)+g(place(35,35),bouton)+
        rect(74,15,24,40,'n')+rect(78,18,16,21,'a')+trait('M85 22V33','b',3)+vis(5,5,3)+vis(102,65,3))+
      rep(6,i=>d(`M${34+i*11} ${16+i*2.2}l6 1 -18 10 -6 -1Z`)));
  }

  // Le bord du bol, la piste, le sélecteur et les documents ont la même géométrie.
  function spirale(u,ecart=0) {
    const t=rad(-520+460*u), r=82+169*u+ecart;
    return [503+r*Math.cos(t),348-63*u+.55*r*Math.sin(t)];
  }
  const point = ([x,y]) => `${x.toFixed(2)} ${y.toFixed(2)}`;
  function bord(debut,fin,ecart,bas=0) {
    const n=Math.ceil(Math.abs(fin-debut)*192);
    return Array.from({length:n+1},(_,i)=>{
      const u=debut+(fin-debut)*i/n;
      const [x,y]=spirale(u,typeof ecart==='function'?ecart(u):ecart);
      return point([x,y+bas]);
    }).join(' ');
  }
  const piste=(debut,fin,a,b,f,s,w) => d(`M${bord(debut,fin,a)}L${bord(fin,debut,b)}Z`,f,s,w);
  function cuve() {
    const angle = (a,b,r) => trait(`M${bord(a,b,r)}`,'b',2);
    const interieur = u => -31+28*Math.max(0,Math.min(1,(u-.846)/.026,(.916-u)/.016));
    return ovale(503,289,296,164,'n','b',5)+ovale(503,289,288,157,'b','n',4)+
      ovale(503,289,277,150,'tr','n',3)+ovale(503,299,268,140,'n')+
      d('M589 188Q789 230 733 343L714 352Q774 238 589 188ZM675 223Q736 250 739 289L726 263Z','blanc')+
      d('M563 180Q715 206 756 268L710 225 660 204ZM749 330Q759 256 711 240Q747 250 759 286Z','b')+
      ovale(503,333,215,110,'clair')+ovale(503,349,178,92,'b','n',4)+ovale(503,344,164,84,'tr')+
      ovale(503,339,71,38,'b','n',4)+d('M433 338Q441 321 481 301H525Q568 320 573 338C562 384 444 384 433 338Z','b','n',3)+
      d('M475 366Q540 347 525 304L565 334Q563 367 475 366Z','hach')+ovale(503,304,26,13,'n','b',3)+vis(503,302,11)+
      d(`M${bord(0,1,interieur)}L${bord(1,0,interieur,18)}Z`,'n','n',3)+
      trait(`M${bord(0,1,interieur,10)}`,'b',3)+
      piste(0,1,31,interieur,'b','n',4)+piste(0,1,25,16,'fin')+
      piste(.03,.84,-17,-27,'a')+piste(.92,1,-17,-27,'a')+
      piste(.04,.99,26,31,'n')+angle(.13,.4,27)+angle(.65,.89,27)+
      rep(27,j=>{const [x,y]=spirale(.016+.037*j,23);return ovale(x,y,3.3,2.1,'n')})+
      // Petit déflecteur et lumière de rejet à l'intérieur du rail.
      piste(.852,.914,10,15,'n')+piste(.869,.902,23,28,'a')+
      d('M497 148 517 148 524 183 499 185Z','hach','n',3);
  }
  function capteur() {
    const fil='M528 100C562 35 653 83 634 148';
    return trait(fil,'b',13)+trait(fil,'n',9)+trait(fil,'b',1.5)+
      d('M489 183V122L498 106 544 105 554 120V179L544 183 539 153 506 155 505 184Z','n','b',3)+
      d('M490 136 495 118 500 127 499 180 490 183Z','b','n',3)+
      d('M494 111 506 95 547 95 540 111V134L494 135Z','b','n',4)+
      d('M541 110 548 95 553 122 543 135Z','hach','n',3)+
      rect(500,113,34,15,'n')+rect(505,116,12,8,'a')+vis(529,121,4)+
      d('M477 151 486 144H548L559 151 556 170 544 176 484 175Z','b','n',3)+
      rect(483,155,67,16,'n')+rect(486,156,45,5,'a')+vis(541,163,5)+
      d('M354 146 371 137 402 134 421 155 415 167 391 154 363 163Z','b','n',3)+
      d('M357 152 394 142 415 161 390 153 364 163Z')+vis(373,147,6)+
      d('M375 172 389 166 416 186 403 193Z','b','n',3)+d('M374 171 405 188 403 198 373 180Z')+vis(388,177,5);
  }
  function tablier() {
    return d('M209 287A294 162 0 0 0 797 287L771 376Q730 551 503 560Q273 552 235 376Z','n','b',4)+
      d('M217 317C270 496 730 503 790 315L765 380C694 602 305 602 240 380Z','b','n',3)+
      d('M220 318C297 487 710 498 786 319L762 379C692 590 309 590 244 379Z','a')+
      d('M246 377Q305 483 457 500L433 532Q283 490 246 377Z','tr')+
      d('M245 368Q290 436 392 458L351 452Q277 427 245 368ZM260 402 301 438 348 465Z','b')+
      d('M310 463Q435 550 590 518L576 545Q360 558 310 463Z','hach')+
      d('M628 495Q741 435 780 345L753 401Q702 496 587 528Z')+
      d('M641 502Q747 422 775 347L747 410 691 470Z','blanc')+
      d('M617 461 713 420 675 448 625 464Z','b')+
      d('M216 303C243 494 756 502 790 302L786 330C723 515 251 498 223 338Z','hach','n',2)+
      d('M208 285A295 162 0 0 0 798 285L795 305c-42 211 -539 209 -584 0Z','n','b',3)+
      d('M214 294C242 505 765 505 791 294Q789 314 778 328C711 501 277 490 224 324Z','b')+
      d('M227 333Q272 418 408 438L371 437 294 407ZM632 434Q734 406 773 350L731 401Z','b')+
      d('M278 441C376 570 634 568 737 427C661 570 378 598 278 441Z','n')+
      d('M324 481Q404 554 566 535Q440 569 324 481Z','b')+
      vis(296,428,8)+vis(354,472,9)+vis(645,476,9)+vis(704,436,8)+
      // Plaque rapportée, et non une étiquette qui flotte devant la cuve.
      g('translate(503 493) scale(.94)',rect(-100,-53,202,108,'n','b',4)+rect(-94,-48,188,94,'b')+
        rect(-88,-42,176,82,'n')+rond(-76,-1,4,'b')+rond(76,-1,4,'b')+use('nom','translate(0 22)'));
  }

  // La goulotte tangente prolonge la dernière spire, sans changer l'orientation.
  const [departX,departY]=spirale(1);
  const pente=.265;
  function support() {
    return d('M737 489 830 465 1040 493 918 574 739 549 688 512Z','sol')+
      d('M700 513 815 477 1034 497 925 550 757 526 813 509Z','i')+
      d('M755 479 795 456 849 472V490L814 517 755 501Z','n','b',4)+
      d('M754 480 794 457 851 472 813 498Z','b','n',3)+
      d('M786 214 831 223 823 476 792 483 777 476Z','n','b',4)+
      d('M787 214 805 226 803 479 778 473Z','b','n',3)+
      d('M785 324 803 296 801 475 780 470Z','hach')+
      d('M808 322 862 235 885 241 807 351Z','b','n',4)+
      d('M813 335 872 245 880 247Z')+vis(791,355,6)+vis(790,450,7)+vis(771,478,5);
  }
  function goulotte() {
    return g(`matrix(1 ${pente} 0 1 ${departX} ${departY})`,
        d('M-9-19 22-34H344V-9L311 26H-12Z','b','n',5)+
        d('M-2-19 18-26H337L310 21H-14Z','fin')+
        d('M4-16 17-30H345V-24L337-18Z')+d('M16-25H336L328-21H15Z','a'));
  }
  function guide() {
    return g(`matrix(1 ${pente} 0 1 ${departX} ${departY})`,
      d('M-16 15H315L309 42H-17Z','n','b',3)+d('M-17 16H313L307 27H-17Z','b','n',2)+
      d('M-12 29H302L299 36H-12Z','blanc')+d('M-14 9H316L312 17H-17Z','a','n',2)+
      rep(6,j=>vis(12+j*56,24,5.7))+
      d('M159 13 166 10 199 10V44H159Z','b','n',3)+vis(168,26,6)+vis(190,26,6));
  }
  // Les feuilles se glissent derrière les exemplaires déjà rangés en gradins.
  const titre = texte => `<text class="document" y="38">${texte}</text>`;
  const commande = titre('Bon de <tspan x="0" dy="39">commande</tspan>');
  function documents() {
    const page = 'M0 0H224L252 28V110H0Z';
    const tranche = d('M0 110 18 121H270V39L252 28Z','b','n',4)+
      rep(4,i=>trait(`M${3.6*(i+1)} ${112.2+2.2*i}h252V${30.2+2.2*i}`,'n',1.7))+
      d('M252 28 270 39V121L252 110Z','tr','n',2);
    const papier = g('',tranche)+d(page,'b','n',4)+
      d('M224 0V28H252Z','fin','n',3)+trait('M6 6H217M246 34V104H6V6','n',1.25);
    const feuille = (x,y,contenu) => g(place(x,y),papier+g('translate(15 5)',contenu),'class="exemplaire"');
    const rapport = titre('Rapport')+rect(1,51,72,7,'a')+trait('M2 66H127M2 77H102','n',3)+
      rep(4,i=>rect(150+15*i,[37,24,31,13][i],10,[21,34,27,45][i],i===2?'a':'tr','n',2));
    const facture = titre('Facture')+rect(1,49,216,9,'n')+rect(161,18,37,12,'a')+
      trait('M1 70H217M122 58V90M167 58V90M1 58V90M217 58V90','n',2);
    const plans = titre('Plans')+rect(1,50,67,7,'a')+use('bride',place(164,47,0,.83))+
      trait('M2 67H102V94H2ZM2 80H102M56 67V94M9 74H36M62 86H86','n',2);
    return feuille(820,349,rapport)+feuille(793,428,facture)+
      feuille(766,505,commande+rect(153,21,46,8,'a'))+feuille(739,601,plans);
  }

  // Du vrac au fond du bol, avec un cône central encore visible.
  const vrac = [
    ['note',169,221,-17,.87],['photo',67,227,20,.75],['tableau',64,342,-21,.78],
    ['texte',238,279,19,.9],['note',146,421,-31,1.02],['texte',121,370,14,.63],
    ['texte',57,412,30,.6],['dossier',211,374,12,.92],['courriel',142,296,-22,1.19],
    ['courriel',74,457,-13,.69],['tableau',255,218,29,.68],['note',220,319,28,.65]
  ];
  function bousculade() {
    return d('M4 374 171 344 83 369ZM63 494 171 402 119 464ZM52 305 189 257 96 299ZM118 196 215 226 139 219Z','sol')+
      d('M22 263 103 292 65 283ZM3 393 166 324 62 374ZM78 490 283 304 139 449ZM19 451 129 391 60 434Z','i')+
      d('M34 236 118 253 95 253ZM63 408 182 323 95 393ZM162 462 279 314 205 424ZM6 317 152 270 63 303Z','a')+
      d('M9 205 84 235 51 226ZM33 222 96 252 72 244ZM19 304 110 274 93 277ZM154 468 221 421 194 443Z','i')+
      [[28,271,9],[111,198,10],[224,179,11],[48,275,13],[33,385,8],[226,439,12],[90,177,7],[118,487,9],[175,245,8],[249,408,10],[24,469,9],[204,234,7],[167,335,12]].map(([x,y,r],i)=>g(place(x,y,i*17+15),rect(0,0,r,r,i%3?'a':'i'))).join('')+
      vrac.map(([id,x,y,a,k])=>g(place(x,y,a,k),use(id),'class="arrivee"')).join('');
  }
  const fond = [['note',445,320,-15],['courriel',407,323,12],['tableau',427,350,54],['photo',482,344,-8],['note',530,353,19],['texte',566,329,61],['courriel',482,366,9]];
  const tas = fond.map(([id,x,y,a])=>g(place(x,y,a,.55),use(id),'class="fond"')).join('');
  const file = rep(18,j=>g('',use(['courriel','texte','tableau','note','photo','courriel'][j%6]),'class="piece"'));
  const reception={x:952,y:411,k:.85};
  svg.insertAdjacentHTML('beforeend',originaux()+affiche()+socle()+regulateur()+support()+
    def('vibreur',cuve()+goulotte()+tas+file+capteur()+guide()+tablier())+
    documents()+bousculade()+g('',rect(0,0,1100,766,'usure'),'opacity=".51"'));
  return {spirale,departX,departY,pente,vrac,fond,place,rad,reception};
})();
