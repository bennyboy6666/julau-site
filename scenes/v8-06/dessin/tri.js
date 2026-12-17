// Une révolution fait passer dix pièces à pas constant sur la courroie de sortie.
(() => {
  const {pt, rect, trait, forme, rond, serie, I, B, M, G, F, L, P, A} = convoyeur;
  const bruts = {
    lettre: rect(-50,-33,100,66,P,I,5)+rect(-49,-32,98,64,A,I,3)+
      trait('M-48 30l36 -31M48 30L12 -1',I,3.6)+trait('M-48 -30L0 9 48 -30',P,4.3),
    dossier: forme('M-50 34V-36H-14L-6 -25H45V34Z',L,I,3.5)+rect(-40,-17,76,46,P,I,3)+
      forme('M-50 34L-39 -11H55L44 34Z',A,I,3.7)+rect(-31,-2,33,5,P),
    note: forme('M-34 -46H11L34 -24V46H-34Z',P,I,3.5)+forme('M11 -46V-24H34Z',L,I,2)+
      rect(-24,-33,26,8,A)+trait('M-24 -14H21M-24 0H22M-24 14H13M-24 28H4',I,4),
    tableur: rect(-44,-37,88,74,P,I,3.5)+rect(-44,-37,88,23,I)+rect(-39,-33,9,15,A)+
      trait('M-44 3H44M-44 20H44M-16 -14V37M14 -14V37',I,2.6)+rect(-13,7,24,9,A)+rect(18,24,22,9,M)+rect(-40,-10,20,9,G),
    photo: rect(-44,-38,88,76,P,I,3.5)+rect(-37,-31,74,54,L,I,2)+rond(15,-15,9,A)+
      forme('M-37 22V7L-17 -13 8 12 23 -1 37 10V22Z',B)+rect(-37,28,36,4,M)
  };
  // En-tête et dessin partagent la projection du papier, jusque sur la pile.
  function feuille(titre, motif) {
    const lignes = titre.split('\n');
    const encre = lignes.map((ligne,i) => `<text class="intitule" transform="translate(-42 ${i*34-35}) skewX(16)" textLength="${ligne.length > 6 ? 92 : 78}" lengthAdjust="spacingAndGlyphs">${ligne}</text>`).join(' ');
    const double = lignes.length === 2;
    return rect(-51,-70,102,140,P,I,3.1)+encre+rect(-45,double ? 7 : -24,55,5,A)+
      `<g transform="translate(0 ${double ? 34 : 15}) scale(${double ? .86 : 1.2})">${motif}</g>`;
  }
  const plan = rond(0,6,26,F,I,2.4)+rond(0,6,13,P,I,2.4)+
    serie(6,i=>`<g transform="rotate(${i*60} 0 6)">${rond(0,-13,3,I)}</g>`)+trait('M-35 6H35M0 -25V37',M,1.6);
  const facture = trait('M-34 -22H0M-34 -14H-7M-34 -2H34V24H-34ZM-34 11H34M6 -2V24M18 -2V24',I,2.5)+
    rect(-30,2,26,4,M)+rect(-30,15,21,4,M)+rect(13,30,21,6,A);
  const rapport = trait('M-33 -20H33M-33 -12H17M-33 -4H30M-33 34H33',I,3)+
    serie(4,i=>rect(-30+i*16,29-[8,21,15,27][i],10,[8,21,15,27][i],i===3?A:B));
  const soumission = trait('M-35 -20H8M-35 -11H-9M-35 2H35M-35 12H35M-35 22H35M12 2V22',I,3)+
    rect(15,29,20,6,A)+trait('M-35 34l8 -6 3 5 9 -2',M,3);
  const commande = serie(3,i=>`<g transform="translate(-33 ${i*21-20})">${rect(0,0,11,11,F,I,2)+trait('M17 2H65M17 9H50',I,3)}</g>`);
  const noms = ['lettre','photo','note','dossier','tableur','note','lettre','tableur','photo','dossier'];
  const modeles = [feuille('Facture',facture),feuille('Plans',plan),feuille('Bon de\ncommande',commande),
    feuille('Soumission',soumission),feuille('Rapport',rapport)];
  const papiers = document.getElementById('papiers');
  papiers.innerHTML = `<defs>${Object.entries(bruts).map(([nom, dessin])=>`<g id="${nom}">${dessin}</g>`).join('')}
    ${modeles.map((dessin,i)=>`<g id="modele${i}">${dessin}</g>`).join('')}</defs>` +
    noms.map((nom,i)=>`<g class="piece">
      <g><use href="#${nom}" x="4" y="5" opacity=".28"/><use href="#${nom}"/></g>
      <use href="#modele${i%modeles.length}"/>
    </g>`).join('');
  const pieces = [...papiers.querySelectorAll('.piece')];
  const sommet = document.getElementById('sommet');

  const tas = [
    ['note',70,213,.88,18],['lettre',166,179,.68,-22],['tableur',255,224,.92,31],
    ['photo',48,303,.69,-26],['dossier',148,267,1.02,-16],['lettre',268,313,.82,10],
    ['note',198,355,.9,28],['lettre',99,375,1.06,19],['dossier',63,458,.7,-16],['note',359,196,.68,-26]
  ];
  const chutes = [[15,252,32],[126,156,-28],[96,289,33],[163,308,-45],[91,319,23],
    [24,401,-22],[204,274,30],[249,263,75],[320,248,40],[22,169,-23],[121,430,36],[170,400,-13]];
  const vrac = document.getElementById('vrac');
  vrac.innerHTML = chutes.map(([x,y,a],i)=>`<g transform="translate(${x} ${y}) rotate(${a})">${rect(-6,-5,10+i%4*2,8,[I,A,P,G][i%4],I,1.6)}</g>`).join('')+
    tas.map(([nom,x,y,s,a])=>`<g transform="translate(${x} ${y}) rotate(${a}) scale(${s})"><use href="#${nom}"/></g>`).join('');
  const flottants = [...vrac.querySelectorAll('use')];
  const courroie = document.getElementById('courroie');
  const arbre = document.getElementById('arbre');
  const detecteur = document.getElementById('detecteur');
  const duree = 14000, pas = 112, longueur = pas*pieces.length;
  const progression = (avance,i) => (avance+pas*i+15)%longueur-268;
  const angles = [37,-49,-29,66,-61,43,-42,75,-51,32];
  const lisse = (x,a,b) => {
    const u=Math.min(1,Math.max(0,(x-a)/(b-a)));
    return u*u*(3-2*u);
  };
  function position(i,p) {
    const voie = i%2 ? 1 : -1;
    const arrivee = lisse(p,-214,-38);
    const ecart = 40*voie*lisse(p,-60,70)*(1-lisse(p,120,288));
    const y = voie*(85+i%3*7)*(1-lisse(p,155,381));
    const x = p + ecart - (p>760 ? ((p-760)/60)**2*30 : 0);
    const angle = (angles[i]+25*(1-arrivee))*(1-lisse(p,108,332));
    return {x,y,angle,arrivee,voie};
  }

  // Calculé une fois. La cellule suit la feuille la plus proche, pas une horloge commune.
  // La vitesse locale inclut le pivot de la feuille autour de son centre. Chaque roue
  // en prend la composante tangentielle, à 24 unités du centre de l'hexagone.
  const n = 420;
  function roulement(cellule) {
    const {e:x,f:y} = cellule.transform.baseVal[0].matrix;
    const roues = [...cellule.querySelectorAll('.bande')].map((el,k)=>({
      el, cos:Math.cos(k*2*Math.PI/3), sin:Math.sin(k*2*Math.PI/3), trajet:[0]
    }));
    const actif = [0];
    const pasTemps = longueur/n;
    for (let j=0; j<n; j++) {
      let distance=126, vx=0, vy=0, omega=0;
      pieces.forEach((_,i)=>{
        const p = progression(j*pasTemps,i);
        if (Math.abs(p-x)>170) return;
        const a=position(i,p), dx=x-a.x, dy=y-a.y;
        const d=Math.hypot(dx,dy);
        if (d>=distance) return;
        distance=d;
        const b=position(i,p+pasTemps);
        omega=(b.angle-a.angle)*Math.PI/180;
        vx=b.x-a.x-omega*dy;
        vy=b.y-a.y+omega*dx;
      });
      const contact=1-lisse(distance,66,126);
      actif.push(actif[j]+contact);
      for (const {trajet,cos,sin} of roues) trajet.push(trajet[j]+contact*(vx*cos+vy*sin+24*omega));
    }
    // Raccorder les repères de gomme au tour suivant sans dérive des roues à l'arrêt.
    for (const {trajet} of roues) {
      const reste=trajet[n]-20*Math.round(trajet[n]/20);
      if (actif[n]) for (let j=1;j<=n;j++) trajet[j]-=reste*actif[j]/actif[n];
    }
    return roues;
  }
  const bandes = [...document.querySelectorAll('.tuile')].flatMap(roulement);

  function deplacer(el,i,p) {
    // Dès le contact, la feuille est dessinée sous la suivante, au sommet de la pile.
    if (p>=820) { el.style.display='none'; return; }
    el.style.display='';
    const {x,y,angle,arrivee,voie} = position(i,p);
    const [dx,dy] = pt(x,y,5-19*lisse(p,769,820));
    const tx = 93 + 39*(i%3), ty = 286 + voie*48;
    const a = tx + (dx-tx)*arrivee, b = ty + (dy-ty)*arrivee - 16*Math.sin(Math.PI*arrivee);
    const echelle = .75 + .25*arrivee;
    el.setAttribute('transform',`matrix(1 ${.395*arrivee} ${-.675*arrivee} ${1-.39*arrivee} ${a} ${b}) rotate(${angle}) scale(${echelle})`);
    el.setAttribute('opacity',lisse(p,-268,-200));
    // Quand le bord est d'équerre, la page prend son format de sortie.
    const pret = lisse(p,319,340);
    const [brut,sortie] = el.children;
    brut.setAttribute('opacity',1-pret);
    sortie.setAttribute('opacity',pret);
    sortie.setAttribute('transform',`scale(${.88+.12*lisse(p,319,345)})`);
    // La feuille qui descend sur la pile passe sous la suivante, pas devant son titre.
    if (p>=769 && papiers.firstElementChild!==el) papiers.prepend(el);
  }
  function dessiner(t) {
    // Au premier affichage, la facture se pose et les cinq modèles sont visibles.
    const tour = ((t+6090)%duree)/duree, avance = tour*longueur;
    const dernierPose = pieces.findIndex((_,i)=>(progression(avance,i)+longueur-820)%longueur < pas);
    const modele = `#modele${dernierPose%modeles.length}`;
    if (sommet.getAttribute('href')!==modele) sommet.setAttribute('href',modele);
    pieces.forEach((piece,i)=>deplacer(piece,i,progression(avance,i)));
    courroie.setAttribute('transform',`translate(${avance%56} 0)`);
    arbre.setAttribute('transform',`rotate(${tour*13*360} 239 24)`);
    detecteur.style.opacity = pieces.some((_,i)=>Math.abs(progression(avance,i)-697)<43) ? '1' : '0';
    const j = Math.floor(tour*n), fraction=tour*n-j;
    for (const {el,trajet} of bandes) {
      const position = trajet[j]+fraction*(trajet[j+1]-trajet[j]);
      el.setAttribute('stroke-dashoffset',-position);
    }
    flottants.forEach((el,i)=>{
      const a=2*Math.PI*tour*(i%3+2)+i*2.4;
      el.setAttribute('transform',`translate(${7*Math.sin(a)} ${10*Math.cos(a)}) rotate(${7*Math.sin(a)})`);
    });
  }
  const pause = document.getElementById('pause');
  const reduire = matchMedia('(prefers-reduced-motion: reduce)');
  let arrete=false, temps=0, dernier, image;
  function jouer(now) {
    if (dernier !== undefined) temps=(temps+now-dernier)%duree;
    dernier=now;
    dessiner(temps);
    image=requestAnimationFrame(jouer);
  }
  function synchroniser() {
    cancelAnimationFrame(image);
    dernier=undefined;
    dessiner(reduire.matches ? 0 : temps);
    if (!arrete && !reduire.matches && !document.hidden) image=requestAnimationFrame(jouer);
  }
  pause.addEventListener('click',()=>{
    arrete=!arrete;
    pause.classList.toggle('fige',arrete);
    pause.title=arrete ? 'Relancer le convoyeur' : 'Mettre le convoyeur en pause';
    pause.setAttribute('aria-label',pause.title);
    synchroniser();
  });
  reduire.addEventListener('change',synchroniser);
  document.addEventListener('visibilitychange',synchroniser);
  synchroniser();
})();
