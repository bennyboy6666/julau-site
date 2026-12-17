/* Le trait et la pointe utilisent le même chemin, même quand le dessin est redimensionné. */
const reduit = matchMedia('(prefers-reduced-motion: reduce)');
const enCours = new Map();
function tracer(zone,duree) {
  if (reduit.matches) return;
  zone.querySelectorAll('.trace').forEach(trait => {
    enCours.get(trait)?.();
    const crayon = document.createElementNS('http://www.w3.org/2000/svg','use');
    crayon.setAttribute('href','#crayon');
    crayon.setAttribute('aria-hidden','true');
    const svg = trait.ownerSVGElement;
    const matrice = svg.getScreenCTM().inverse().multiply(trait.getScreenCTM());
    svg.append(crayon);
    const longueur = trait.getTotalLength();
    trait.style.strokeDasharray = `${longueur} ${longueur}`;
    let image;
    const debut = performance.now();
    function terminer() {
      cancelAnimationFrame(image);
      crayon.remove();
      trait.style.removeProperty('stroke-dasharray');
      trait.style.removeProperty('stroke-dashoffset');
      enCours.delete(trait);
    }
    function dessiner(t) {
      const part = Math.max(0,(t-debut)/duree);
      if (part>=1) return terminer();
      const pointe = trait.getPointAtLength(longueur*part).matrixTransform(matrice);
      crayon.setAttribute('transform',`translate(${pointe.x} ${pointe.y})`);
      trait.style.strokeDashoffset = longueur*(1-part);
      image = requestAnimationFrame(dessiner);
    }
    enCours.set(trait, terminer);
    dessiner(debut);
  });
}

reduit.addEventListener('change', () => {
  for (const terminer of enCours.values()) terminer();
});
const observateur = new IntersectionObserver(entrees => {
  for (const {target,intersectionRatio} of entrees) {
    if (intersectionRatio < .45 || target.closest('[inert]')) continue;
    tracer(target, target.classList.contains('vue') ? 1100 : 850);
    observateur.unobserve(target);
  }
},{threshold:.45});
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
function orientation() {
  onglets.setAttribute('aria-orientation',ruban.matches ? 'horizontal' : 'vertical');
}
orientation();
ruban.addEventListener('change',orientation);
function ouvrir(index) {
  courant = (index+details.length)%details.length;
  details.forEach((detail,i) => {
    detail.inert = i!==courant;
    touches[i].setAttribute('aria-selected',i===courant);
    touches[i].tabIndex = i===courant ? 0 : -1;
  });
  if (ruban.matches) {
    const bouton = touches[courant];
    onglets.scrollLeft = bouton.offsetLeft - (onglets.clientWidth - bouton.offsetWidth)/2;
  }
  details[courant].querySelectorAll('.vue').forEach(vue=>observateur.observe(vue));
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
ouvrir(0);
