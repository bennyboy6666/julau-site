// Généré par dessin/monter.py depuis feuilles-fr.js.
/* Le trait et la pointe utilisent le même chemin, même quand le dessin est redimensionné. */
const reduit = matchMedia('(prefers-reduced-motion: reduce)');
const enCours = new Map();
function preparerTrait(trait) {
  const crayon = document.createElementNS('http://www.w3.org/2000/svg','use');
  crayon.setAttribute('href','#crayon');
  crayon.setAttribute('aria-hidden','true');
  const svg = trait.ownerSVGElement;
  // Sous le cadre, le crayon doit rester dans la bande étroite entre les outils et les casques.
  const outil = trait.closest('[data-outil]')?.dataset.outil;
  const icone = outil === undefined ? null : svg.querySelector(`[data-ecran="${trait.dataset.vers}"] [data-outil="${outil}"]`);
  const angle = svg.querySelector('[data-vers]') ? ' rotate(34) scale(.56)' :
    svg.querySelector('[data-compte], [data-debut]') ? ' scale(.52)' : '';
  const matrice = svg.getScreenCTM().inverse().multiply(trait.getScreenCTM());
  const longueur = trait.getTotalLength();
  return part => {
    if (icone) {
      if (part===1) icone.removeAttribute('visibility');
      else icone.setAttribute('visibility','hidden');
    }
    if (part===1) {
      crayon.remove();
      // Chromium sérialise le style du crayon à la première lecture. Sans elle, il reste style="".
      if (trait.hasAttribute('style')) trait.removeAttribute('style');
      return;
    }
    trait.style.strokeDasharray = `${longueur} ${longueur}`;
    trait.style.strokeDashoffset = longueur*(1-part);
    if (!part) return;
    if (!crayon.isConnected) svg.append(crayon);
    const pointe = trait.getPointAtLength(longueur*part).matrixTransform(matrice);
    // En descendant vers l'écran, relever le crayon pour dégager le visage.
    const pose = icone && pointe.y>119 ? ` rotate(${34-72*Math.min(1,(pointe.y-119)/25)}) scale(.56)` : angle;
    crayon.setAttribute('transform',`translate(${pointe.x} ${pointe.y})${pose}`);
  };
}

function preparerCopie(groupe) {
  return part => {
    if (part===0) groupe.setAttribute('visibility','hidden');
    else groupe.removeAttribute('visibility');
    const reste = 1-part*part*(3-2*part);
    for (const icone of groupe.children) {
      if (part===1) icone.removeAttribute('transform');
      else icone.setAttribute('transform',`translate(${icone.dataset.dx*reste} ${icone.dataset.dy*reste})`);
    }
  };
}

// Une horloge par vue. Chaque arrivée complète met à jour le compte du poste correspondant.
function preparer(zone,duree) {
  enCours.get(zone)?.terminer();
  const partage = zone.querySelector('[data-vers]');
  const comptes = partage ? [...zone.querySelectorAll('[data-compte] text')] : [];
  const etapes = [...zone.querySelectorAll('.trace, g[data-vers]')].map(el => ({
    debut:Number(el.dataset.debut || 0), duree:Number(el.dataset.duree || duree),
    poste:el.dataset.vers, outils:el.matches('path') ? 1 : el.children.length,
    afficher:el.matches('path') ? preparerTrait(el) : preparerCopie(el)
  }));
  const fin = Math.max(...etapes.map(e=>e.debut+e.duree));
  const pause = zone.classList.contains('vue') && document.getElementById('pause');
  let image, dernier, ecoule = 0;
  function rendre(t) {
    const total = comptes.map(()=>0);
    for (const e of etapes) {
      const part = Math.min(1,Math.max(0,(t-e.debut)/e.duree));
      if (e.part!==part) e.afficher(part);
      e.part = part;
      if (part===1 && e.poste!==undefined) total[e.poste]+=e.outils;
    }
    comptes.forEach((texte,i)=>{
      const n = total[i], valeur = n ? `${n} tool${n>1?'s':''}` : '';
      if (texte.textContent!==valeur) texte.textContent = valeur;
    });
  }
  function terminer() {
    cancelAnimationFrame(image);
    commande.disconnect();
    rendre(fin);
    enCours.delete(zone);
  }
  function dessiner(t) {
    ecoule+=Math.max(0,t-dernier);
    dernier = t;
    if (ecoule>=fin) return terminer();
    rendre(ecoule);
    image = requestAnimationFrame(dessiner);
  }
  function lecture() {
    cancelAnimationFrame(image);
    if (pause && pause.getAttribute('aria-pressed')==='true') {
      if (!ecoule) rendre(fin);
      return;
    }
    dernier = performance.now();
    dessiner(dernier);
  }
  const commande = new MutationObserver(lecture);
  function demarrer() {
    if (pause) commande.observe(pause,{attributes:true,attributeFilter:['aria-pressed']});
    lecture();
  }
  if (zone.querySelector('[data-debut]') && pause.getAttribute('aria-pressed')!=='true') rendre(0);
  enCours.set(zone,{demarrer,terminer});
}

reduit.addEventListener('change', () => {
  for (const animation of enCours.values()) animation.terminer();
});
const observateur = new IntersectionObserver(entrees => {
  for (const {target,intersectionRatio,boundingClientRect} of entrees) {
    // Sur téléphone, attendre que les comptes sous les casques soient visibles.
    const partage = target.querySelector('[data-vers]');
    const seuil = partage && boundingClientRect.height<=innerHeight ? .97 : .45;
    if (intersectionRatio < seuil || target.closest('[inert]')) continue;
    if (!reduit.matches) {
      if (!enCours.has(target)) preparer(target, target.classList.contains('vue') ? 1100 : 850);
      enCours.get(target).demarrer();
    }
    observateur.unobserve(target);
  }
},{threshold:[.45,.97]});
document.querySelectorAll('[data-poste] svg').forEach(vue => observateur.observe(vue));

// Les deux feuilles ont le même quadrillage de repérage dans la marge.
for (const plan of document.querySelectorAll('.page-plan')) {
  for (const [cote,reperes] of Object.entries({nord:'123',sud:'123',ouest:'ABC',est:'ABC'})) {
    const zones = document.createElement('div');
    zones.className = `zones ${cote}`;
    zones.setAttribute('aria-hidden','true');
    for (const repere of reperes) {
      const caseZone = document.createElement('span');
      caseZone.textContent = repere;
      zones.append(caseZone);
    }
    plan.append(zones);
  }
}

// Le même jeu d'onglets passe de la colonne au ruban sur téléphone.
const onglets = document.querySelector('#onglets');
const touches = [...onglets.children];
const details = touches.map(t => document.getElementById(t.getAttribute('aria-controls')));
const modele = document.querySelector('#modele-cartouche').content;
const monogramme = document.querySelector('header .lm');
const liaison = document.documentElement.lang.startsWith('en') ? 'of' : 'de';
details.forEach((detail,i) => {
  const cartouche = modele.cloneNode(true);
  cartouche.querySelector('.brand').prepend(monogramme.cloneNode(true));
  cartouche.querySelector('.titre').append(detail.querySelector('h3'));
  cartouche.querySelector('.folio').textContent = `${i+1} ${liaison} ${details.length}`;
  detail.prepend(cartouche);
});
const ruban = matchMedia('(max-width: 900px)');
let courant = 0;
function centrerOnglet() {
  if (ruban.matches) {
    const bouton = touches[courant];
    onglets.scrollLeft = bouton.offsetLeft - (onglets.clientWidth - bouton.offsetWidth)/2;
  }
}
function orientation() {
  centrerOnglet();
  onglets.setAttribute('aria-orientation',ruban.matches ? 'horizontal' : 'vertical');
}
orientation();
ruban.addEventListener('change',orientation);
function ouvrir(index) {
  for (const vue of details[courant].querySelectorAll('.vue')) {
    observateur.unobserve(vue);
    enCours.get(vue)?.terminer();
  }
  courant = (index+details.length)%details.length;
  details.forEach((detail,i) => {
    detail.inert = i!==courant;
    touches[i].setAttribute('aria-selected',i===courant);
    touches[i].tabIndex = i===courant ? 0 : -1;
  });
  centrerOnglet();
  details[courant].querySelectorAll('.vue').forEach(vue=>{
    // Préparer les tracés successifs hors champ, sans montrer la fin avant le premier trait.
    if (!reduit.matches && vue.querySelector('[data-debut]')) preparer(vue,1100);
    observateur.observe(vue);
  });
}
touches.forEach((bouton,i)=>bouton.addEventListener('click',()=>ouvrir(i)));
onglets.addEventListener('keydown',e => {
  const directions = ruban.matches ? {ArrowLeft:courant-1,ArrowRight:courant+1} : {ArrowUp:courant-1,ArrowDown:courant+1};
  const destination = {...directions,Home:0,End:details.length-1}[e.key];
  if (destination===undefined) return;
  e.preventDefault();
  ouvrir(destination);
  touches[courant].focus({preventScroll:true});
});
document.querySelector('#precedent').addEventListener('click',()=>ouvrir(courant-1));
document.querySelector('#suivant').addEventListener('click',()=>ouvrir(courant+1));
ouvrir(new URLSearchParams(location.search).get('feuille') === '04' ? 3 : 0);
