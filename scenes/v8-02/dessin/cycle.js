// Un tour du magasin : trois prises distinctes de cinq secondes.
const feuilles = [[273,428,-18],[253,429,14],[269,417,-9]];
const pas = 182, depot = [725,425], depart = 2.59;
const format = 1.32;
const suivant = (i,n=1) => (i+n)%3;
const phase = (t,a,b) => {
  const q = Math.min(1,Math.max(0,(t-a)/(b-a)));
  return q*q*q*(10+q*(-15+6*q));
};
const entre = (a,b,q) => a+(b-a)*q;
const opacite = (id,k) => element(id).setAttribute('opacity',k);
const motif = (id,nom) => {
  const noeud=element(id);
  if(noeud.getAttribute('href')!=='#'+nom) noeud.setAttribute('href','#'+nom);
};
function vision() {
  const faisceau = p('M122 241 58 441 332 458 151 241Z',A,'none',0,'opacity=".11"')+
    l('M122 241 58 441M151 241 332 458',A,2,'stroke-dasharray="6 5"')+
    rep(10,i=>l(`M${124+i*2.8} 242  ${65+i*29} ${438+i*2}`,A,1.2,'opacity=".6"'));
  const mire = p('M-62-76H40L62-54V76H-62Z',trame,'none',0,'opacity=".28"')+
    angle(2,()=>l('M-70-54V-83H-43M44-83H70V-54',P,8)+l('M-70-54V-83H-43M44-83H70V-54',A,5));
  return {
    faisceau: sym('faisceau',faisceau),
    cible: sym('visee',sym('ligne',l('M-65 0H65',P,6)+l('M-65 0H65',A,3))+sym('mire',mire))
  };
}
function guides() {
  const contour = 'M-69 47H-61V73H62V47H70V84H-69Z';
  return p(contour,P,I,2.4)+p('M-66 78H67V83H-66Z',fort)+
    rep(2,i=>use('vis',i?65:-65,76,'scale(.53)'));
}
function assemblage() {
  const fond = soleil(520,334,290,'soleil')+ombre(521,685,294,32)+ombre(179,678,159,14)+ombre(1015,680,353,16);
  const alimentation = sym('vol',use('feuillet',0,0,'scale(1.04)'))+sym('courrier',use('lettre',0,0,'scale(1.2)'))+
      sym('base',use('erp',0,0,'scale(1.04)'));
  const donnees = g(-1,0,camera(),'scale(.87 1)')+fondDuBac()+alimentation;
  const recharge = clip('levage',p('M0 240H370V523H0Z'))+stamp('levage','<use id="prochaine"/>');
  const dossiers = clip('bordTapis',p('M634 320H1362V540H634Z'))+
    stamp('bordTapis',sym('guides',rep(5,i=>g(depot[0]+(i-1)*pas,depot[1],guides(),`scale(${format})`)))+
      rep(4,i=>`<use id="tapis${i}"/>`));
  const {faisceau,cible} = vision();
  const feuille = sym('feuille',clip('encre','<rect id="bande" x="-70" y="-80" width="140"/>')+
    '<use id="original"/>'+stamp('encre','<use id="documentFinal"/>')+sym('front',l('M-54 0H54',A,3)));
  element('poste').innerHTML = fond+socle()+convoyeur()+donnees+faisceau+recharge+robot()+dossiers+feuille+bac()+cible+outil();
}
function image(temps) {
  const prise = Math.floor(temps/5), i = prise%feuilles.length, t = temps%5;
  const documentAuRang = rang => 'sortie'+((prise+documents.length-rang)%documents.length);
  const [px,py,pa] = feuilles[i], [nx,ny,na] = feuilles[suivant(i)];
  const [dx,dy]=depot;
  const hauteurPrise = dy-43*(format-1);
  const retour = phase(t,0,1.26), approche = phase(t,.95,1.78);
  const levee = phase(t,2,2.86), passage = phase(t,2.52,3.89);
  const descente = phase(t,3.62,4.32), retrait = phase(t,4.46,5);
  // On interpole l'angle de la tourelle, pas l'abscisse de la ventouse.
  const degagement = 74;
  const gauche = Math.atan((px+degagement-epaule[0])/profondeur), droite = Math.atan((dx-epaule[0])/profondeur);
  const lacet = entre(droite,gauche,retour-passage);
  const x = epaule[0]+profondeur*Math.tan(lacet)-degagement*(phase(t,1.25,1.85)-phase(t,2,2.64));
  const y = 301-43*Math.sin(Math.PI*retour)+(py-301)*approche-(py-280)*levee-
    25*Math.sin(Math.PI*passage)+(hauteurPrise-280)*descente-(hauteurPrise-301)*retrait;
  const rotation = pa*(phase(t,.74,1.52)-phase(t,2.56,3.62));
  articuler(x,y,rotation);

  // Le papier reste en place pendant l'approche et après l'ouverture du vide.
  const ecriture = phase(t,2.85,3.64);
  motif('original','entrée'+i); motif('documentFinal',documentAuRang(0));
  element('bande').setAttribute('height',166*ecriture);
  deplace('front',0,-80+166*ecriture);
  opacite('front',ecriture>.13 && ecriture<.89 ? 1:0);
  opacite('original',ecriture===1 ? 0:1);
  const [fx,fy,angle] = t<2 ? [px,py,pa] : t<4.32 ? [x,y,rotation] : [dx,hauteurPrise,0];
  // La feuille se rapproche du premier plan autour du point de prise des ventouses.
  element('feuille').setAttribute('transform',`translate(${fx} ${fy}) rotate(${angle}) translate(0 -43) scale(${entre(1,format,ecriture)}) translate(0 43)`);

  const avance = phase(t,2.79,3.73);
  for(let k=0;k<4;k++) {
    const id = 'tapis'+k;
    motif(id,documentAuRang(k+1));
    element(id).setAttribute('transform',`translate(${dx+(k+avance)*pas} ${dy}) scale(${format})`);
    if(k===3) opacite(id,1-phase(avance,.15,.92));
  }
  deplace('guides',pas*avance,0);
  deplace('galet',0,0,360*avance);
  const arrive = phase(t,2.57,4.29);
  motif('prochaine','entrée'+suivant(i));
  deplace('prochaine',entre(128,nx,arrive),entre(637,ny,arrive)-129*Math.sin(arrive*Math.PI),entre(-48,na,arrive));
  const remous = Math.sin(2*Math.PI*t/5), tasse = Math.sin(arrive*Math.PI);
  deplace('pile',3*tasse,6*tasse);
  deplace('courrier',124+8*remous,343+9*remous,17+4*remous);
  deplace('base',131+6*tasse,447-9*tasse,-18-7*tasse);
  deplace('vol',53+14*tasse,306+12*tasse,-22+8*tasse);

  // Le projecteur à lumière structurée balaie la pièce accessible avant la prise.
  const scan = t>4 ? t-5:t;
  const [sx,sy,sa] = feuilles[scan<0?suivant(i):i];
  const q = phase(scan,-.42,1.2);
  const vise = phase(scan,-.5,-.18)*(1-phase(scan,1.32,1.66));
  opacite('faisceau',.45+.55*vise);
  opacite('visee',vise);
  opacite('mire',phase(q,.36,.84));
  deplace('mire',sx,sy,sa);
  const ligne = entre(-70,70,q);
  deplace('ligne',sx-ligne*Math.sin(deg*sa),sy+ligne*Math.cos(deg*sa),sa);
}

assemblage();
const pause = element('pause');
const reduit = matchMedia('(prefers-reduced-motion: reduce)');
let temps = depart, precedent, trameSuivante;
function lire(now) {
  // Le bras boucle en 15 s. Les cinq en-têtes tournent indépendamment des trois prises.
  if(precedent !== undefined) temps += (now-precedent)/1000;
  precedent = now;
  image(temps);
  trameSuivante = requestAnimationFrame(lire);
}
function lecture() {
  cancelAnimationFrame(trameSuivante);
  precedent = undefined;
  if(reduit.matches) temps = depart;
  image(temps);
  if(!reduit.matches && !document.hidden && pause.getAttribute('aria-pressed')==='false')
    trameSuivante = requestAnimationFrame(lire);
}
pause.addEventListener('click',()=>{
  const arret = pause.getAttribute('aria-pressed')==='false';
  pause.setAttribute('aria-pressed',arret);
  pause.setAttribute('aria-label',arret?'Relancer l’animation':'Mettre l’animation en pause');
  lecture();
});
reduit.addEventListener('change',lecture);
document.addEventListener('visibilitychange',lecture);
lecture();
