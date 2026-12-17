'use strict';
const $ = id => document.getElementById(id);
const scene = $('scene');
scene.insertAdjacentHTML('beforeend',`<defs>${encres()+papiers()+piecesRobot()}</defs>`+
  fond()+bati()+convoyeurs()+camera()+robot());
const transform = (id,t) => $(id).setAttribute('transform',t);
const position = (x,y) => `translate(${q(x)} ${q(y)})`;
const opacite = (id,a) => $(id).setAttribute('opacity',q(a));
const borne = a => Math.max(0,Math.min(1,a));
const interp = (a,b,u) => a+(b-a)*u;
function rampe(t,debut,fin){
  const u=borne((t-debut)/(fin-debut));
  return u*u*u*(10+u*(6*u-15));
}
function segment(id,x,y,X,Y,longueur=100) {
  const dx=X-x,dy=Y-y;
  transform(id,`${position(x,y)} rotate(${q(Math.atan2(dy,dx)*180/Math.PI)}) scale(${Math.hypot(dx,dy)/longueur} 1)`);
}
// Trois épaules à 120 degrés. Chaque coude appartient à un cercle vertical
// et à la sphère centrée sur l'attache du poignet. La solution extérieure
// maintient constants les deux longueurs et le parallélisme de chaque paire.
const directions=[-158,-38,82].map(a=>[Math.cos(a*Math.PI/180),Math.sin(a*Math.PI/180)]);
const pivotX=560,pivotY=139,base=116,outil=40,haut=184,bas=291;
const sinVue=.31,cosVue=Math.sqrt(1-sinVue**2);
function articuler(x,y) {
  const dx=x-pivotX,descente=(y-pivotY)/cosVue;
  directions.forEach(([rx,rz],i)=>{
    const u=dx*rx+outil-base,v=dx*rz;
    const cosinus=(u*u+v*v+descente**2+haut**2-bas**2)/(2*haut*Math.hypot(u,descente));
    const theta=Math.atan2(descente,u)-Math.acos(cosinus);
    const rayon=base+haut*Math.cos(theta);
    const ax=pivotX+base*rx,ay=pivotY+base*rz*sinVue;
    const bx=pivotX+rayon*rx,by=pivotY+rayon*rz*sinVue+haut*Math.sin(theta)*cosVue;
    const cx=x+outil*rx,cy=y+outil*rz*sinVue;
    const ex=-rz*31,ey=rx*31*sinVue;
    transform('epaule'+i,position(ax,ay));
    segment('haut'+i,ax,ay,bx,by,174);
    transform('coude'+i,position(bx,by));
    segment('axe'+i,bx-ex,by-ey,bx+ex,by+ey);
    for(let j=0;j<2;j++){
      const tx=j?ex:-ex,ty=j?ey:-ey;
      segment('tige'+i+j,bx+tx,by+ty,cx+tx,cy+ty);
      transform('debut'+i+j,position(bx+tx,by+ty));
      transform('bout'+i+j,position(cx+tx,cy+ty));
    }
  });
  transform('plateau',position(x,y));
  segment('broche',547,141,x,y-19);
  const courbe=`M511 142 C440 205 ${q(x-105)} ${q(y-68)} ${q(x-26)} ${q(y-6)}`;
  $('gaine').setAttribute('d',courbe);
  $('filet').setAttribute('d',courbe);
  $('air').setAttribute('d',`M496 143 C413 237 ${q(x-121)} ${q(y-45)} ${q(x-35)} ${q(y-4)}`);
}
const depart=[[419,549,-18],[435,555,24],[412,544,-30],[439,551,-16],[421,552,29]];
const arrivee=[693,555],pasX=66.5,pasY=70;
const type=n=>(n%5+5)%5;
function transporter(id,i,x,y,tour=0,hauteur=0) {
  const el=$(id);
  if(el.dataset.type!==String(i)) {
    el.dataset.type=i;
    el.innerHTML=id==='charge'?
      `<g clip-path="url(#droite)">${ref('vrac'+i)}</g><g clip-path="url(#gauche)">${ref('propre'+i)}</g>`:
      ref((tour?'propre':'vrac')+i);
  }
  if(id==='charge') {
    // Pendant le pivot de la feuille, une seule frontière sépare le vrac du tirage.
    const bord=q(210*rampe(tour,.45,.93)-105);
    $('gauche').firstChild.setAttribute('x',bord-210);
    $('droite').firstChild.setAttribute('x',bord);
  }
  const a=depart[i][2]*(1-tour);
  // Le titre et le papier prennent ensemble la pente du tapis de sortie.
  const k=interp(.82,1,tour)+.18*hauteur;
  const f=interp(.10,-pasX/pasY,tour);
  transform(id,`${position(x,y)} matrix(1 0 ${q(f)} ${q(k)} 0 0) rotate(${q(a)})`);
}
// Un même index de pièce sur le tapis d'entrée, la ventouse et le tapis de sortie.
// Entrée et sortie avancent d'un pas seulement une fois la ventouse dégagée.
const fraction=t=>t-Math.floor(t);
const avance=t=>Math.floor(t)+rampe(fraction(t),0,.68);
function tapis(t) {
  const entree=avance(t-.21),sortie=avance(t-.72);
  [entree,-sortie].forEach((pas,i)=>{
    const u=fraction(pas);
    transform('reperes'+i,position(-pasX*u,pasY*u));
    // Deux tours en cinq pas, avec le même angle au raccord.
    transform('tambour'+i,`rotate(${q(360*fraction(-2*pas/5))})`);
  });
  const passage=fraction(t);
  opacite('lecture',rampe(passage,.25,.43)-rampe(passage,.57,.74));
  for(let i=0;i<5;i++) {
    const n=Math.floor(entree)+4-i,j=type(n),s=n-entree;
    const [x,y]=depart[j];
    const chute=rampe(s,3.1,4);
    transporter('lot'+i,j,x-pasX*s+26*chute,y-pasY*s-71*chute);
    opacite('lot'+i,t-n>=.13?0:1-rampe(s,3.4,4));
  }
  for(let i=0;i<6;i++) {
    const n=Math.floor(sortie)-4+i,s=sortie-n;
    transform('bac'+i,position(arrivee[0]+pasX*s,arrivee[1]-pasY*s-12*rampe(s,4,5)));
    transporter('tirage'+i,type(n),0,0,1);
    opacite('tirage'+i,t-n>=.64?1:0);
  }
  for(let i=0;i<7;i++) {
    const angle=t*2*Math.PI*(i%2?2:3)/5+4*i;
    transform('flocon'+i,`${position(8*Math.cos(angle),13*Math.sin(angle))} rotate(${q(6*Math.sin(angle))})`);
  }
}
function dessiner(t) {
  const n=Math.floor(t),u=t-n,j=type(n);
  const [x0,y0]=depart[j],[x1,y1]=depart[type(n+1)];
  const transfert=rampe(u,.215,.56),retour=rampe(u,.695,.97);
  const souleve=rampe(u,.145,.365)-rampe(u,.412,.638);
  const remonte=rampe(u,.655,.825)-rampe(u,.838,1);
  const x=interp(interp(x0,arrivee[0],transfert),x1,retour);
  const y=interp(interp(y0,arrivee[1],transfert),y1,retour)-93*souleve-86*remonte;
  tapis(t);
  articuler(x,y-69);
  const prise=u>=.13&&u<.64;
  opacite('charge',prise?1:0);
  if(prise) transporter('charge',j,x,y,transfert,souleve);
}
const theme=$('theme'),pause=$('pause'),html=document.documentElement;
theme.ariaPressed=String(html.dataset.theme==='noir');
theme.onclick=()=>{
  html.dataset.theme=html.dataset.theme==='noir'?'atelier':'noir';
  theme.ariaPressed=String(html.dataset.theme==='noir');
  try { localStorage.setItem('pinnai-theme',html.dataset.theme); } catch {}
};
const reduit=matchMedia('(prefers-reduced-motion: reduce)');
const pose=.81;
let temps=pose,precedent=null,image;
function animer(ms) {
  if(precedent!==null) temps=(temps+(ms-precedent)/2400)%5;
  precedent=ms;
  dessiner(temps);
  image=requestAnimationFrame(animer);
}
function lecture() {
  cancelAnimationFrame(image);
  precedent=null;
  if(reduit.matches){temps=pose;dessiner(temps)}
  else if(!document.hidden&&!pause.classList.contains('arret')) image=requestAnimationFrame(animer);
}
pause.onclick=()=>{
  pause.ariaLabel=pause.classList.toggle('arret')?'Relancer le robot':'Suspendre le robot';
  lecture();
};
reduit.addEventListener('change',lecture);
document.addEventListener('visibilitychange',lecture);
dessiner(temps);
lecture();
