// SCARA à deux pivots verticaux. Le plan de travail est raccourci en profondeur.
const profondeur=.55, bras=246, avantBras=308, axe=222;
const el=nom=>document.getElementById(nom);
function attribut(nom,cle,valeur) {
  const noeud=el(nom);
  if(noeud.getAttribute(cle)!==String(valeur)) noeud.setAttribute(cle,valeur);
}
const pose=(nom,x,y,suite='')=>attribut(nom,'transform',`translate(${q(x)} ${q(y)}) ${suite}`);
function coude(x,y) {
  const dx=x-720, dy=(y-311)/profondeur, d=Math.hypot(dx,dy);
  const a=Math.atan2(dy,dx)+Math.acos((d*d+bras*bras-avantBras*avantBras)/(2*bras*d));
  return [720+bras*Math.cos(a),311+bras*profondeur*Math.sin(a)];
}
function carter(nom,longueur,r) {
  const haut=nom==='poignet';
  const capot=`M0 ${-r}H${longueur}a${r} ${r} 0 0 1 0 ${2*r}H0a${r} ${r} 0 0 1 0 ${-2*r}Z`;
  const face=p(capot,C,M,5)+p(`M0 ${r-5}H${longueur}L${longueur-36} ${r-20}H0Z`,R)+
    l(`M10 ${8-r}H${longueur}M8 ${r-10}H${longueur}`,M,2.5)+
    box(29,15-r,longueur-74,10,A)+box(76,32-r,longueur-160,3,M)+
    rep(4,i=>vis(60+i*(longueur-120)/3,r-16,4.5))+
    (haut ? box(85,-14,104,40,R,M,3)+rep(9,i=>box(91+i*11,-8,5,28))+
      p('M213-9H233L217 25H197ZM239-9H247L231 25H223Z',A) :
      box(84,-13,78,27,H,M,3)+vis(76,0)+vis(171,0));
  const flanc=vis(14,31,4)+vis(longueur-14,31,4)+
    (haut ? at(longueur/2,34,box(-63,-11,126,22,M)+box(-57,-6,37,12,A)+
      rep(8,i=>box(-12+i*9,-5,4,10,R))) : l(`M30 31H${longueur-30}`,M,2));
  return `<defs><clipPath id="coupe-${nom}"><path id="bord-${nom}"/></clipPath></defs>`+
    `<path id="volume-${nom}" fill="${R}" stroke="${M}" stroke-width="5"/>`+
    `<g clip-path="url(#coupe-${nom})">`+
      id('poli-'+nom,box(0,-270,72,600,C)+box(54,-270,8,600,R)+box(72,-270,35,600,H))+
      id('taille-'+nom,box(-78,-270,82,600,G)+box(-79,-270,83,600,H)+box(-38,-270,42,600)+box(-38,-270,18,600,V))+
      `<path id="ligne-${nom}" fill="none" stroke="${M}" stroke-width="${haut?12:6}"/>`+
      `<path id="filet-${nom}" fill="none" stroke="${haut?A:M}" stroke-width="${haut?7:3}"/>`+
      id('flanc-'+nom,flanc)+`</g>`+id('dos-'+nom,face);
}
// Tangentes du flanc visible, même lorsque les deux axes passent l'un devant l'autre.
function orienter(nom,x,y,u,v,r,h) {
  let a=x,b=y,f=u,j=v;
  if(a>f) [a,b,f,j]=[f,j,a,b];
  const z=profondeur, t=Math.atan2((j-b)/z,f-a), dx=-r*Math.sin(t), dy=r*z*Math.cos(t);
  const arc=`A${r} ${q(r*z)} 0 0 0 `;
  const courbe=k=>`M${q(a-r)} ${q(b+k)}${arc}${q(a+dx)} ${q(b+dy+k)}L${q(f+dx)} ${q(j+dy+k)}${arc}${q(f+r)} ${q(j+k)}`;
  const flanc=courbe(h)+`v${-h}L${q(a-r)} ${q(b)}Z`;
  attribut('bord-'+nom,'d',flanc); attribut('volume-'+nom,'d',flanc);
  attribut('ligne-'+nom,'d',courbe(h-6)); attribut('filet-'+nom,'d',courbe(10));
  pose('poli-'+nom,a-r,b); pose('taille-'+nom,f+r,j);
  pose('flanc-'+nom,a+dx,b+dy,`matrix(${Math.cos(t)} ${z*Math.sin(t)} 0 1 0 0)`);
  const angle=Math.atan2((v-y)/z,u-x)*180/Math.PI;
  pose('dos-'+nom,x,y,`scale(1 ${z}) rotate(${q(angle)})`);
}
function bague(r,h,couleur) {
  const y=q(r*profondeur);
  return p(`M${-r} 0H${r}V${h}A${r} ${y} 0 0 1 ${-r} ${h}Z`,couleur,M,3)+
    p(`M0 0H${r}V${h}A${r} ${y} 0 0 1 0 ${h+y}Z`,H)+oval(0,0,r,y,C,M,3.5);
}
function moteur() {
  return bague(48,14,G)+oval(0,-2,42,22,R,M,2)+
    g('scale(1 .55)',ring(8,36,vis(0,0,3.7)))+oval(0,-1,27,14,M)+oval(0,-4,21,11,A,M,2)+
    oval(0,-5,12,6,C,M,2)+l('M-8-3 8-7',M,2.5);
}
function broche() {
  // Arbre cannelé, douille linéaire et porte-ventouse.
  const arbre=box(-11,-95,22,155,G,M,4)+box(-8,-92,7,150,C)+box(4,-90,4,150)+
    rep(18,i=>l(`M-10 ${-83+i*7}l21 -5`,M,1.7))+at(0,-98,bague(15,9,M))+oval(0,-98,8,4,A,M,2);
  const guide=at(0,-43,bague(37,18,G))+at(0,-56,bague(23,12,M))+oval(0,-57,17,8,A,M,3);
  const support=at(0,36,bague(37,15,S))+at(0,52,bague(25,14,G))+box(-21,56,8,15,C)+
    box(4,56,15,14,H)+oval(0,68,24,10,M)+oval(0,68,16,7,G,M,2);
  const tige=box(-11,-156,22,114,G,M,4)+box(-7,-156,7,112,C)+box(4,-156,6,112)+
    at(0,-53,bague(19,14,G))+box(-15,-50,13,12,C)+box(4,-50,15,11,H)+
    box(-10,-36,20,16,G,M,3)+box(8,-48,20,10,C,M,3)+box(20,-52,12,17,A,M,3)+
    oval(0,-27,17,6,G,M,4)+oval(0,-20,19,6,G,M,4)+
    p('M-13-17H13L27-6C29 3-29 3-27-6Z',A,M,4)+l('M-23-8Q0-1 23-8',M,2)+l('M-9-15-15-10',C,3);
  return `<defs><clipPath id="hautZ">${box(-30,-222,60,166)}</clipPath><clipPath id="basZ">${box(-40,68,80,170)}</clipPath></defs>`+
    support+guide+`<g clip-path="url(#hautZ)">${id('arbre',arbre)}</g><g clip-path="url(#basZ)">${id('piston',tige)}</g>`+
    `<path id="tube" fill="none" stroke="${M}" stroke-width="10"/><path id="air" fill="none" stroke="${A}" stroke-width="5"/>`+
    box(28,55,14,13,M,C,1.6);
}
function robot() {
  return `<g fill="none"><path id="gaine" stroke="${C}" stroke-width="26"/><path id="cable" stroke="${M}" stroke-width="23"/>`+
    `<path id="torsade" stroke="${G}" stroke-width="17" stroke-dasharray="2 6"/><path id="retour" stroke="${M}" stroke-width="8"/></g>`+
    carter('epaule',bras,61)+at(720,136,moteur())+
    id('rotule',bague(55,39,S))+carter('poignet',avantBras,58)+
    id('servo',moteur())+id('z',broche());
}
function deplacer(x,y,levee) {
  const [ex,ey]=coude(x,y);
  orienter('epaule',720,151,ex,ey-160,61,56);
  pose('rotule',ex,ey-190);
  orienter('poignet',ex,ey-axe-21,x,y-axe-21,58,63);
  pose('servo',ex,ey-axe-34);
  pose('z',x,y-axe);
  pose('arbre',0,-levee); pose('piston',0,axe-levee);
  const tube=`M35 62C81 85 56 ${q(axe-levee-41)} 29 ${q(axe-levee-43)}`;
  for(const nom of ['tube','air']) attribut(nom,'d',tube);
  // Le mou du faisceau forme une boucle en haut lorsque le bras se replie.
  const mou=(ex-474)/270;
  const faisceau=ecart=>`M${766+ecart} 168C${q(810+50*mou+ecart*1.8)} ${q(4-33*mou)} ${q(ex+44-202*mou+ecart)} ${q(-39+10*mou+ecart*.8)} ${q(ex+25-41*mou+ecart)} ${q(ey-axe-45)}`;
  const chemin=faisceau(0);
  for(const nom of ['gaine','cable','torsade']) attribut(nom,'d',chemin);
  attribut('retour','d',faisceau(18));
}
