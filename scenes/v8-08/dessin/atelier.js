// Gravure du trieur. Les deux axes du plan de travail vont vers la droite :
// u descend (courroies et goulottes), v monte (voie aller des chariots).
const machine = (() => {
  const svg = document.getElementById('trieur');
  const K = .55, H = 1.16, R = 148, D = 181, sol = -142;
  const titres = ['Bon de commande','Facture','Soumission','Rapport'];
  // Les goulottes s'évasent entre le pas des chariots et celui des bacs.
  const voies = titres.map((_,j) => ({entree:157-120*j, sortie:208-154*j}));
  const longueurFeuille = 108, largeurFeuille = 66;
  const n = 16, courbe = Math.PI * R, tour = 4 * D + 2 * courbe, pas = tour / n;
  const [i,b,m,g,l,f,p,a,r] = [...'ibmglfpar'].map(c => `var(--${c})`);
  const fin = 'var(--line-2)', vide = 'none';
  const tole = 'url(#tole)', stries = 'url(#stries)';
  const rep = (n, fn) => Array.from({length:n}, (_,j) => fn(j)).join('');
  const fmt = v => Math.round(v * 100) / 100;
  const pt = (u,v,z=0) => [fmt(525 + u + v), fmt(342 + K * (u - v) - H * z)];
  const mat = (u,v,z,x,y) => `matrix(${[...x,...y,...pt(u,v,z)].map(fmt).join(' ')})`;
  const groupe = (t, contenu, attr='') => `<g transform="${t}" ${attr}>${contenu}</g>`;
  const decal = (x,y,contenu) => groupe(`translate(${x} ${y})`, contenu);
  const plan = (u,v,z,contenu) => groupe(mat(u,v,z,[1,K],[-1,K]), contenu);
  const face = (u,v,z,contenu) => groupe(mat(u,v,z,[1,K],[0,H]), contenu);
  const bout = (u,v,z,contenu) => groupe(mat(u,v,z,[1,-K],[0,H]), contenu);
  const use = id => `<use href="#${id}"/>`;
  const path = (d,c=i,s=vide,w=2,attr='') => `<path d="${d}" fill="${c}" stroke="${s}" stroke-width="${w}" ${attr}/>`;
  const fil = (d,s=i,w=2,attr) => path(d,vide,s,w,attr);
  const rect = (x,y,dx,dy,c=i,s,w) => path(`M${x} ${y}h${dx}v${dy}h${-dx}Z`,c,s,w);
  const rond = (x,y,rayon,c=i,s=vide,w=1.6) => `<circle cx="${x}" cy="${y}" r="${rayon}" fill="${c}" stroke="${s}" stroke-width="${w}"/>`;
  const poly = (points,c,s,w=2) => path('M'+points.map(t => pt(...t).join(' ')).join(' ')+(c===vide?'':'Z'),c,s,w);
  const ligne = (points,s,w) => poly(points,vide,s,w);
  const vis = (x,y) => rond(x,y,3.1,p,i,1.5)+fil(`M${x-1.4} ${y+1}l2.8 -2`,i,1.2);
  function bloc(u,v,z,du,dv,dz,[haut,avant,droite]=[p,g,m],w=2.3) {
    return face(u,v,z+dz,rect(0,0,du,dz,avant,i,w)) +
      bout(u+du,v,z+dz,rect(0,0,dv,dz,droite,i,w)) +
      plan(u,v+dv,z+dz,rect(0,0,du,dv,haut,i,w));
  }
  function defs() {
    const motif = (nom,angle,taille,c,w) => `<pattern id="${nom}" patternUnits="userSpaceOnUse" width="${taille}" height="${taille}" patternTransform="rotate(${angle})">${fil('M1 0V8',c,w)}</pattern>`;
    return '<defs>'+motif('tole',32,5,i,1.7)+motif('stries',32,4,p,1.15)+
      '<g id="lettre">'+rect(-42,-27,84,54,a,i,3.6)+fil('M-41 26L-9 -2M41 26L9 -2',i,3)+fil('M-41 -25L0 6 41 -25',p,4)+'</g>'+
      '<g id="chemise">'+path('M-43 26V-30H-9L0 -21H39V26Z',l,i,3.2)+rect(-36,-16,66,37,p,i,2.6)+path('M-43 26L-35 -9H46L38 26Z',a,i,3.2)+rect(-27,-2,24,4,p)+'</g>'+
      '<g id="tableur">'+rect(-37,-31,74,62,p,i,3.2)+rect(-37,-31,74,20)+rect(-33,-27,8,12,a)+
      fil('M-37 3H37M-37 17H37M-12 -11V31M13 -11V31',i,2.2)+rect(-9,7,18,6,a)+rect(16,21,17,6,m)+rect(-33,-7,17,6,g)+'</g>'+
      '<g id="note">'+path('M-28 -38H10L28 -20V38H-28Z',p,i,3.2)+path('M10 -38V-20H28Z',l,i,2.5)+rect(-20,-28,22,6,a)+fil('M-20 -10H18M-20 0H18M-20 10H8M-20 20H-2',i,3.6)+'</g>'+
      '<g id="photo">'+rect(-37,-31,74,62,p,i,3)+rect(-30,-25,60,43,f,i,2)+rond(16,-13,6,a)+path('M-30 14L-12 -11 4 7 13 0 30 15V18H-30Z',b)+'</g>'+
      rep(titres.length,j=>`<g id="feuille${j}" transform="scale(${longueurFeuille/150} ${largeurFeuille/100}) translate(-75 -50)">${documentSortie(j)}</g>`)+
      `<g id="chariot">${chariot()}</g></defs>`;
  }

  // Le titre, le filet et le corps suivent ensemble les deux axes du papier.
  function documentSortie(j) {
    const bande = (mot,y,w) => `<text class="intitule" x="75" y="${y}" text-anchor="middle" textLength="${w}" lengthAdjust="spacingAndGlyphs">${mot}</text>`;
    const feuille = rect(0,0,150,100,p,i,3);
    const titre = titres[j];
    if (titre==='Bon de commande') {
      const coupe = titre.lastIndexOf(' ');
      return feuille+bande(titre.slice(0,coupe),43,104)+bande(titre.slice(coupe+1),85,140)+rect(8,90,134,5,a);
    }
    const entete = feuille+bande(titre,titre==='Rapport'?42:48,139)+rect(8,55,134,4,a);
    if (titre==='Facture') return entete+rect(10,62,130,8)+fil('M10 70V92H140V70M10 81H140M96 70V92',i,2)+rect(101,85,34,4,a);
    if (titre==='Soumission') return entete+fil('M10 65H76M10 76H91M10 87H62',i,5)+fil('M97 85Q119 48 114 78T140 71',a,4);
    return entete+rep(5,k=>rect(12+26*k,91,20,-[15,25,17,31,27][k],k===3?a:m,i,2))+fil('M8 92H142',i,3);
  }
  function chariot() {
    // Un tapis court entre deux rouleaux, encastré dans son berceau.
    return rect(-56,-33,112,66,b,i,2.5)+rect(-55,-32,110,64,l,i,2)+rect(-50,-28,100,56,m,i,2.2)+
      rect(-47,-28,94,56,b)+rep(2,k=>{
        const x = k ? 47 : -55;
        return rect(x,-29,8,58,g,i,1.5)+rect(x+1,-28,3,56,p)+rect(x,-11,7,22,a);
      })+fil('M-44 -30H44M-44 30H44',p,2.4);
  }
  // Distance curviligne commune aux deux rails et à chaque articulation.
  function piste(s,rayon=R) {
    s = (s + tour) % tour;
    if (s < 2*D) return [-rayon, s-D, 0];
    if (s < 2*D+courbe) {
      const t = (s-2*D)/R;
      return [-rayon*Math.cos(t),D+rayon*Math.sin(t),t];
    }
    if (s < 4*D+courbe) return [rayon,3*D+courbe-s,Math.PI];
    const t = (s-4*D-courbe)/R;
    return [rayon*Math.cos(t),-D-rayon*Math.sin(t),Math.PI+t];
  }
  function ovale(z,largeur,c,du=0,dv=0) {
    return plan(du,dv,z,fil(`M${-R} ${D}V${-D}a${R} ${R} 0 0 1 ${2*R} 0V${D}a${R} ${R} 0 0 1 ${-2*R} 0Z`,c,largeur));
  }
  function solAtelier() {
    let dessin = '';
    for (let j=-6;j<=6;j++) {
      const y = j*65, x = y+66;
      const largeur = Math.min(250, 490-Math.abs(y));
      const longueur = Math.min(433, 486-Math.abs(x));
      dessin += ligne([[-largeur,y,sol],[y>-245 && y<245 ? 490 : largeur,y,sol]],fin,1);
      dessin += ligne([[x,-longueur,sol],[x,longueur,sol]],fin,1);
    }
    return dessin+ovale(sol,116,g,18,4)+ovale(sol,116,tole,18,4)+ovale(sol,58,m,8,0)+
      plan(317,289,sol,rect(0,0,142,610,g)+rect(0,0,142,610,tole))+
      plan(-88,-318,sol,rect(0,0,247,77,g)+rect(0,0,247,77,tole));
  }
  function pied(u,v,z=-52) {
    return bloc(u-17,v-17,sol,34,34,6,[l,g,b],1.8)+bloc(u-10,v-10,sol+6,20,20,z-sol-6,[g,g,b],2)+
      face(u-8,v-10,z,rect(0,0,4,z-sol-9,p)+rect(11,0,3,z-sol-9,m))+
      bloc(u-14,v-14,z-18,28,28,15,[f,m,i],1.6)+face(u,v-14,z-11,vis(0,0));
  }
  function chassis() {
    const stations = [[-150,165],[-150,0],[0,328],[-150,-170],[150,160],[0,-328],[150,-165],[150,0]];
    let t = bloc(-153,167,-105,299,13,16,[g,m,b])+bloc(-153,-170,-105,299,13,16,[g,m,b]);
    for (const [u,v] of stations) t+=pied(u,v);
    for (const [u,v] of [[-150,-170],[-150,0],[150,-165],[150,0]]) {
      const diagonale = [[u+10,v,-123],[u+10,v+155,-64]];
      t+=ligne(diagonale,i,11)+ligne(diagonale,g,6)+ligne([[u+8,v,-118],[u+8,v+155,-59]],f,1.8);
    }
    // Flanc extérieur de l'ovale et paroi du puits central. Les joints suivent les cintres.
    for (const exterieur of [false,true]) {
      const rayon = exterieur ? R+63 : R-63;
      const debut = exterieur ? 2*D+.75*courbe : -.25*courbe;
      const arc = (s,z) => [...piste(s,rayon).slice(0,2),z];
      const bande = (d,e,z,h,c,s=vide,w=1) => {
        const pts = Array.from({length:Math.ceil((e-d)/9)+1},(_,k)=>Math.min(d+k*9,e));
        return poly([...pts.map(x=>arc(x,z)),...pts.reverse().map(x=>arc(x,z+h))],c,s,w);
      };
      const finArc = debut + tour/2;
      t += bande(debut,finArc,-68,57,exterieur?m:b,i,3)+bande(debut,finArc,-67,10,i)+
        bande(debut,finArc,-54,7,g)+bande(debut,finArc,-44,23,exterieur?g:m)+bande(debut,finArc,-34,8,exterieur?f:g)+bande(debut,finArc,-18,6,i);
      for (let d=debut+9;d<finArc-35;d+=50) {
        t += bande(d,d+6,-57,39,b)+bande(d+6,d+8,-56,38,p);
        if (exterieur) {
          t+=bande(d+11,d+39,-44,7,a)+bande(d+11,d+39,-56,8,tole);
          for (const z of [-50,-24]) t+=rond(...pt(...arc(d+3,z)),1.7,p);
        }
      }
    }
    // Chemins de roulement concentriques. Le tapis lui-même est sur le chariot.
    t += ovale(-12,132,i)+ovale(-11,128,f)+ovale(-10,120,b)+ovale(-9,115,g)+ovale(-8,109,i)+ovale(-8,97,m)+ovale(-8,88,b);
    for (let j=0;j<84;j++) {
      const s=tour*j/84;
      const point = radius => [...piste(s,radius).slice(0,2),-8];
      t+=ligne([point(R-48),point(R+48)],i,1.7);
      if (j%2===0) for (const rayon of [R-62,R+62]) t+=rond(...pt(...point(rayon)),1.6,i);
    }
    return t;
  }
  function coffret() {
    // Coffret de commande sur le retour, louvres embouties et tresse de raccord.
    const u=-100, v=-423;
    let t=bloc(u+8,v+12,sol+1,216,63,18,[g,b,i])+bloc(u,v,sol+16,235,68,91,[a,a,r],3);
    t+=plan(u+5,v+62,-35,rect(0,0,225,51,r,i,1.5)+rect(3,2,220,47,a)+rect(187,6,29,37,tole)+rep(6,j=>rect(8,5+7*j,31,3)));
    t+=face(u,v,-35,rect(6,6,223,79,vide,i,1.6)+rect(38,6,159,80)+rect(40,5,155,78,p,i,2)+rect(44,9,147,70)+
      `<text class="plaque" x="117" y="62" text-anchor="middle" fill="${p}">L'IA</text>`+
      rep(2,k=>rep(9,j=>rect(11+190*k,18+6*j,22,3))+rond(51+132*k,16,2.6,p)+rond(51+132*k,71,2.6,p)));
    t+=bout(135,v+9,-46,rect(0,0,50,63,tole,i,1.5)+rect(5,6,40,50,b,i,2)+rond(25,23,11,g,i,2)+rond(25,23,6,p,i,2)+rect(15,41,20,5,a));
    const [x,y]=pt(135,-389,-69),[xf,yf]=pt(119,-326,-54);
    const cable=`M${x} ${y}c58 10 33 65 80 42S${xf+16} ${yf+28} ${xf} ${yf}`;
    return t+fil(cable,i,9)+fil(cable,g,3);
  }
  const penteEntree = .4, chargement = D-70;
  const entreeV = u => chargement-D+(u+R)*penteEntree;
  function induction() {
    // Tapis oblique : sa composante longitudinale suit le chariot pendant le transfert.
    const U=-311,V=entreeV(U);
    const tapis=(z,contenu)=>groupe(mat(U,V,z,[1+penteEntree,K*(1-penteEntree)],[-1,K]),contenu);
    let t=pied(-294,V,-32)+pied(-229,entreeV(-229),-32);
    t+=poly([[U,V-60,-35],[-212,entreeV(-212)-60,-35],[-212,entreeV(-212)-60,1],[U,V-60,1]],m,i,2.5);
    t+=tapis(0,rect(0,-60,99,120,f,i,3)+rect(2,-51,97,102,b,i,2)+rep(8,j=>rect(5+j*12,-49,2,98,m))+
      rect(2,-59,94,7,g)+rect(4,-58,90,3,p)+rect(1,52,98,6,a)+rep(5,j=>vis(8+j*21,55)));
    t+=groupe(mat(U,V-60,0,[1+penteEntree,K*(1-penteEntree)],[0,H]),rect(0,5,99,6,f)+rep(4,j=>vis(13+23*j,21)));
    // Motoréducteur, ailettes, boîte à bornes et arbre d'entraînement.
    t+=bloc(-290,-227,-38,38,56,35,[l,m,b])+bloc(-295,-204,-37,46,13,37,[p,g,b]);
    t+=bout(-252,-225,-7,rep(5,j=>rect(4*j,0,2,25,i)))+bloc(-282,-222,-4,22,18,9,[a,r,b]);
    t+=face(-271,-228,-20,rond(0,0,19,b,i,2.4)+rond(0,0,15,g,i,2)+rep(8,k=>groupe(`rotate(${45*k})`,rect(-1,-13,2.5,7,i)))+rond(0,0,4,f,i));
    return t;
  }
  const lecture = 48;
  function portique() {
    // Deux profilés boulonnés, traverse, tête de lecture et câble de caméra.
    let t='';
    for (const u of [-230,-81]) {
      t+=bloc(u,lecture-17,-18,20,34,24,[p,m,b])+bloc(u+3,lecture-9,6,14,18,110,[p,g,m]);
      t+=face(u+5,lecture-9,113,rect(0,0,4,106,p)+rect(7,0,3,106,b));
      t+=bout(u+17,lecture-9,114,rect(3,0,4,106,i)+rect(12,0,3,106,f));
      t+=bloc(u-1,lecture-14,95,22,28,19,[f,m,i])+face(u+10,lecture-14,105,vis(-5,0)+vis(5,0));
    }
    const [x,y]=pt(-R,lecture,62);
    t+=decal(x,y,path('M-17 -36V0A17 8 0 0 0 17 0V-36Z',b,i,2.4)+rect(-13,-31,5,29,g)+fil('M-17 -16Q0 -5 17 -16',f,4)+fil('M-17 -10Q0 1 17 -10',m,4)+fil('M-16 -3Q0 7 16 -3',a,4));
    t+=bloc(-235,lecture-13,112,181,26,18,[p,g,b])+face(-232,lecture-13,128,rect(0,3,175,5,b)+rect(0,4,175,1.7,p));
    t+=bloc(-180,lecture-23,95,65,46,44,[a,a,r],2.8)+bloc(-174,lecture-17,139,53,34,9,[p,g,b]);
    t+=plan(-170,lecture+13,148,rep(9,j=>rect(5*j,1,2.5,22)))+face(-176,lecture-23,135,rect(0,0,57,32,b,i,1.7)+
      rect(6,6,34,5,f)+rect(6,17,22,4,g)+rond(48,15,5.5,a,p,1.5));
    const [cx,cy]=pt(-171,lecture+12,142),[dx,dy]=pt(-224,lecture+5,120);
    const cable=`M${cx} ${cy}C${cx-6} ${cy-57} ${dx-40} ${dy-54} ${dx} ${dy}`;
    t+=fil(cable,i,7)+fil(cable,g,2)+bloc(-235,lecture-7,130,22,16,9,[p,b,m]);
    return t;
  }
  const debutRampe=211, finRampe=328, pile=386, niveau=-56;
  function marquage(titre) {
    const texte = (mot,y,w) => `<text class="marquage" y="${y}" text-anchor="middle" textLength="${w}" lengthAdjust="spacingAndGlyphs">${mot}</text>`;
    const coupe = titre.lastIndexOf(' ');
    return coupe<0 ? texte(titre,41,131) : texte(titre.slice(0,coupe),26,83)+texte(titre.slice(coupe+1),52,131);
  }
  function goulotte({entree,sortie:v},j) {
    // Les rebords guident le papier puis s'abaissent pour laisser voir la tranche de la pile.
    let t=bloc(317,v-74,sol+3,134,148,53,[g,m,b]);
    t+=bloc(319,v-74,-86,132,148,9,[l,g,m]);
    t+=plan(323,v+67,-77,rect(0,0,123,134,b,i,2)+rect(0,0,123,134,stries));
    t+=bout(451,v,-77,rect(-74,0,148,62,i,i,2.5)+rect(-71,3,142,56,vide,f,1.6)+marquage(titres[j]));
    t+=face(317,v-74,-79,rect(0,0,134,6,f)+rect(5,12,122,40,tole,i,1.7)+rep(7,k=>rect(10+16*k,15,7,34,b)));
    t+=poly([[209,entree-60,-28],[329,v-67,-86],[329,v-67,-57],[209,entree-60,-2]],m,i,2.5);
    t+=poly([[209,entree+60,-2],[329,v+67,-57],[329,v-67,-57],[209,entree-60,-2]],f,i,2);
    for (let q=-2;q<=2;q++) t+=ligne([[212,entree+q*18,-2],[328,v+q*21,-57]],g,1.65);
    for (const cote of [-1,1]) {
      const debut=entree+60*cote, fin=v+67*cote;
      t+=poly([[209,debut,-4],[329,fin,-61],[329,fin,-39],[209,debut,9]],cote>0?l:m,i,2);
      t+=poly([[209,debut+4,9],[209,debut-4,9],[329,fin-4,-39],[329,fin+4,-39]],p,i,2);
      t+=poly([[327,fin-4,-77],[327,fin-4,-39],[348,fin-4,-65],[450,fin-4,-65],[450,fin-4,-77]],m,i,2);
      t+=poly([[327,fin+4,-39],[327,fin-4,-39],[348,fin-4,-65],[348,fin+4,-65]],p,i,2);
      t+=bloc(348,fin-4,-77,102,8,12,[p,m,b],1.8);
      t+=bloc(215,debut-7,-10,17,14,24,[a,r,b],2)+face(223,debut-7,3,vis(0,0));
    }
    const du=longueurFeuille/2, dv=largeurFeuille/2;
    t+=bloc(pile-du,v-dv,-77,longueurFeuille,largeurFeuille,21,[p,p,f],2);
    for (let z=-74;z<niveau;z+=3) t+=ligne([[pile-du,v-dv,z],[pile+du,v-dv,z],[pile+du,v+dv,z]],m,1.2);
    t+=plan(pile,v,niveau,`<use class="pile" href="#feuille${j}"/>`);
    t+=bloc(441,v-63,-77,10,126,17,[a,r,b],2)+bout(451,v,-60,rect(-62,1,124,15,a,i,2)+rect(-24,4,48,9,i)+
      `<g class="temoin">${rect(-21,6,42,5,p)}</g>`+vis(-41,9)+vis(41,9));
    return t;
  }
  function vrac() {
    const pieces = [
      ['note',68,101,1.14,18],['lettre',151,85,.91,-24],['tableur',265,67,1.16,26],
      ['photo',147,153,.92,-14],['chemise',234,168,1.35,-23],['lettre',85,207,1.27,24],
      ['note',38,267,.74,-21],['tableur',143,293,.82,-23],['note',290,199,.88,18],
      ['lettre',320,122,.54,-16],['note',184,229,.63,-35]
    ];
    const fragments = [[12,128,24],[106,47,35],[199,36,-28],[153,196,21],[212,97,52],[330,81,-16],
      [9,222,-21],[13,155,29],[54,240,-35],[235,232,43],[114,266,-21],[305,248,-30],[77,326,12],[361,195,-38]];
    return fragments.map(([x,y,angle],j)=>groupe(`translate(${x} ${y}) rotate(${angle})`,rect(-6,-5,10+j%4*3,6+j%3*2,[g,p,a,i][j%4],i,1.8))).join('')+
      pieces.map(([type,x,y,taille,angle])=>groupe(`translate(${x} ${y}) rotate(${angle}) scale(${taille})`, `<g class="vrac">${use(type)}</g>`)).join('');
  }
  const trains = rep(n,()=>`<g class="mobile"><use href="#chariot"/><g class="bande">
    <path d="M-46 0H46" stroke="${m}" stroke-width="54" stroke-dasharray="1.8 21.2"/>
    <path d="M-46 -23H46M-46 23H46" stroke="${p}" stroke-width="3" stroke-dasharray="7 16"/>
  </g></g>`);
  svg.insertAdjacentHTML('beforeend',defs()+solAtelier()+chassis()+induction()+coffret()+
    voies.map(goulotte).join('')+trains+'<g id="papiers"></g>'+vrac()+
    ligne([[-201,lecture,4],[-95,lecture,4]],a,3)+portique());
  return {svg,pt,mat,K,H,R,D,voies,courbe,tour,pas,piste,penteEntree,chargement,lecture,debutRampe,finRampe,pile,niveau,longueurFeuille};
})();
