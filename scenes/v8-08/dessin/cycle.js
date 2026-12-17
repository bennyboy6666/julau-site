// Un seul tour commande la chaîne, l'induction, le lecteur et les neuf déposes.
(() => {
  const {svg,pt,mat,K,H,R,D,voies,courbe,tour,pas,piste,penteEntree,chargement,lecture,debutRampe,finRampe,pile,niveau,longueurFeuille} = machine;
  const temoins = [...svg.querySelectorAll('.temoin')];
  const wagons = [...svg.querySelectorAll('.mobile')];
  const bandes = [...svg.querySelectorAll('.bande')];
  const vrac = [...svg.querySelectorAll('.vrac')];
  const duree = 14400, finDepose = 125;
  const borne = x => Math.max(0, Math.min(1,x));
  const doux = x => borne(x) ** 2 * (3-2*borne(x));
  const poser = (el, t) => el.setAttribute('transform', t);
  const papiers = document.getElementById('papiers');
  function plan(u,v,z,angle) {
    const c = Math.cos(angle), s = Math.sin(angle);
    return mat(u,v,z,[c-s,K*(c+s)],[-c-s,K*(c-s)]);
  }
  // La caméra révèle la feuille ligne par ligne au passage du bord de lecture.
  const masque = (nom,dy) => `<clipPath id="${nom}"><path d="M-90 0h180v${dy}h-180Z" transform="${plan(-R,lecture,3,0)}"/></clipPath>`;
  papiers.innerHTML = `<defs>${masque('amont',110)}${masque('aval',-110)}</defs>`;
  // Le numéro de voie désigne à la fois le document et son bac.
  const lots = [
    [0,'tableur',1], [1,'lettre',3],  [2,'note',0],
    [5,'lettre',1],  [6,'chemise',2], [7,'tableur',3],
    [11,'note',0],   [12,'lettre',2], [13,'photo',1]
  ].map(([wagon,source,voie]) => {
    const feuille = '#feuille'+voie;
    papiers.insertAdjacentHTML('beforeend',`<g class="charge"><g><use href="#${source}"/></g><g><use href="${feuille}"/></g></g>`);
    const lot = papiers.lastElementChild;
    const [brut,net] = lot.children;
    const depart = 3*D+courbe-voies[voie].entree-24;
    return {wagon,voie,depart,lot,brut,net};
  });
  const destinations = new Map(lots.map(l=>[l.wagon,l]));
  // On mesure le parcours sur la tôle inclinée, sinon la feuille s'étire en descendant.
  const rampe = Math.hypot(finRampe-debutRampe,niveau);
  const exces = rampe-(finRampe-debutRampe);
  function profil(distance) {
    const q = borne((distance-debutRampe)/rampe);
    return [distance-exces*q,niveau*q];
  }
  const freinage = pile+exces-57;
  function decharger(feuille,voie,d) {
    // D'abord les deux vitesses s'additionnent. Le guidage reprend ensuite la feuille.
    const trajet = R+(d<8 ? d*d/6 : (d-4)*8/3);
    const frein = borne((trajet-freinage)/114);
    const chemin = trajet<freinage ? trajet : freinage+57*(2*frein-frein*frein);
    // Talon et nez ne passent pas la cassure de la tôle au même instant.
    const [u0,z0] = profil(chemin-longueurFeuille/2), [u1,z1] = profil(chemin+longueurFeuille/2);
    // La descente du centre de la feuille donne sa progression entre les guides.
    const {entree,sortie} = voies[voie];
    const guidage = (z0+z1)/(2*niveau);
    const v = entree+(sortie-entree)*guidage+(d<16 ? 24-d : 8*(1-borne((d-16)/16))**2);
    const dx=(u1-u0)/longueurFeuille, dy=K*dx-H*(z1-z0)/longueurFeuille;
    poser(feuille,mat((u0+u1)/2,v,(z0+z1)/2+3*(1-frein),[dx,dy],[-1,K]));
  }
  function transporter({lot,brut,net,voie,depart},s,u,v,angle) {
    const d = s-depart;
    lot.style.display = d >= finDepose ? 'none' : '';
    if (d >= finDepose) return;
    const ecart = v-lecture;
    const scanne = s>2*D || ecart>40;
    brut.style.display = scanne ? 'none' : '';
    net.style.display = scanne || ecart>=-40 ? '' : 'none';
    const auLecteur = !scanne && ecart>=-40;
    if (auLecteur) {
      brut.setAttribute('clip-path','url(#amont)');
      net.setAttribute('clip-path','url(#aval)');
    } else {
      brut.removeAttribute('clip-path'); net.removeAttribute('clip-path');
    }
    if (!scanne) {
      const avance = chargement-s;
      if (avance>0) u-=(avance<9 ? avance*avance/18 : avance-4.5)/penteEntree;
      const [x,y] = pt(u,v,3);
      const vol = doux((53-s)/53);
      const q = vol*(voie%2 ? 1 : -1);
      poser(brut.firstElementChild,`matrix(${1-.2*vol} ${K*(1-vol)+.32*q} ${vol-1-.32*q} ${K+.32*vol} ${x+116*vol} ${y-115*vol}) scale(${doux(s/27)})`);
    }
    if (d>=0) decharger(net.firstElementChild,voie,d);
    else if (scanne || auLecteur) poser(net.firstElementChild,plan(u,v,3,angle+Math.PI));
  }
  function image(ms) {
    const phase = ms/duree;
    // Même pose au premier affichage et en mouvement réduit : bon de commande sur la pente.
    const avance = phase*tour + lots[2].depart + 2*pas + 37;
    const allumes = voies.map(() => 0);
    wagons.forEach((el,j) => {
      const s = (avance-j*pas+tour)%tour;
      const [u,v,angle] = piste(s);
      poser(el,plan(u,v,0,angle));
      const charge = destinations.get(j);
      if (!charge) return;
      const d = s-charge.depart;
      // Cinq pas de courroie, sans saut de motif lorsque le moteur s'arrête.
      const deplacement = s<chargement ? 115*borne(1-(chargement-s)/(115*penteEntree)) : -115*borne(d/43);
      bandes[j].setAttribute('stroke-dashoffset',-deplacement);
      if (d>-18 && d<130) allumes[charge.voie] = doux((d+18)/15)*doux((130-d)/16);
      transporter(charge,s,u,v,angle);
    });
    temoins.forEach((el,j) => el.style.opacity = allumes[j]);
    vrac.forEach((el,j) => {
      const t = (phase*(2+j%3)+j*.27)*2*Math.PI;
      poser(el,`translate(${8*Math.sin(t)} ${9*Math.cos(t)}) rotate(${8*Math.sin(t+.3)})`);
    });
  }
  const preference = matchMedia('(prefers-reduced-motion: reduce)');
  const bouton = document.getElementById('pause');
  let temps = 0, precedent, requete, pause = false;
  function animer(instant) {
    if (precedent !== undefined) temps = (temps + instant - precedent)%duree;
    precedent = instant;
    image(temps);
    requete = requestAnimationFrame(animer);
  }
  function regler() {
    cancelAnimationFrame(requete);
    precedent = undefined;
    if (preference.matches) image(0);
    else if (!pause && !document.hidden) requete = requestAnimationFrame(animer);
  }
  bouton.onclick = () => {
    pause = !pause;
    bouton.classList.toggle('en-pause',pause);
    bouton.title = pause ? 'Relancer le carrousel' : 'Mettre le carrousel en pause';
    bouton.setAttribute('aria-label',bouton.title);
    regler();
  };
  preference.addEventListener('change',regler);
  document.addEventListener('visibilitychange',regler);
  image(0);
  regler();
})();
