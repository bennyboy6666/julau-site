const prises = [[368,458,-16,0,1.08],[480,464,17,1,.98]];
const attente = [[339,441,-27],[510,441,33]];
const libres = [[317,411,-14,4,.8],[407,408,22,2,.69],[498,410,-8,5,.88],
                [603,416,29,1,.76],[266,463,19,2,.83],[573,462,-23,3,.82]];
const phase = 6.6;
const scene=el('scene');
function planche() {
  const revers=[box(-40,-27,80,54,C,M,4)+box(15,11,16,10,A)+l('M-24-5H8M-24-14H16',M,3),
    p('M-30-38H30V23L15 38H-30Z',R,M,4)+p('M15 38V23H30Z',G,M,2)+box(-19,-19,39,42,Z,M,2)+box(-19,19,39,5,A)];
  const verre = id('veille',p('M198 500 280 383H693L607 501Z',A))+
    libres.map(([, , ,t],i)=>id('libre'+i,ref('fiche'+t))).join('')+
    prises.map(([, , ,t],i)=>id('prise'+i,id('recto'+i,ref('fiche'+t))+id('verso'+i,revers[i]))).join('');
  const coins='M-52-13V-29H-32M32-29H52V-13M52 13V29H32M-32 29H-52V13';
  const visee = id('faisceau',op(.3,p('M244 229 284 212 645 494H237Z',C))+
    `<path id="rayons" fill="none" stroke="${M}" stroke-width="2.8" stroke-dasharray="7 7"/>`)+
    id('repere',l(coins,M,7)+l(coins,A,4));
  const transport = id('ombre',p('M-59 26H35L60-26H-36Z',H))+
    id('feuille',id('original',id('lettre',ref('fiche0'))+id('grille',ref('fiche1')))+
      id('document',box(-109,-35,224,80)+id('facture',ref('page3'))+id('rapport',ref('page4'))));
  return matrices()+fond()+rep(5,pile)+pietement()+bati()+camera()+vrac()+
    id('plateau',table()+verre)+visee+transport+robot();
}
scene.insertAdjacentHTML('beforeend',planche());
const fondu=(nom,t)=>attribut(nom,'opacity',q(t));
const melange=(a,b,t)=>a+(b-a)*t;
function courbe(t,a,b) {
  const u=Math.max(0,Math.min(1,(t-a)/(b-a)));
  return u*u*(3-2*u);
}
function etaler(t,choix) {
  const secousse = courbe(t,2.32,2.57)-courbe(t,3.63,4.26);
  const onde = Math.sin(t*30)*secousse;
  pose('plateau',onde*3,Math.cos(t*30)*secousse*1.6);
  fondu('veille',.035+.075*secousse);
  libres.forEach(([x,y,a,,k],i)=>{
    const u=courbe(t,2.55+i*.055,3.7+i*.07);
    const saut=Math.sin(u*Math.PI), sens=(i%2?1:-1)*(choix?1:-1);
    const derive=sens*(2*u-1);
    pose('libre'+i,x+derive*11+onde*4,y+derive*6-saut*(i===4?43:16)-onde*2,
      `scale(1 .61) rotate(${q(a+derive*16+sens*30*saut+onde*9)}) scale(${k})`);
  });
  prises.forEach(([x,y,a,,k],i)=>{
    // La nouvelle feuille arrive à l'envers. L'impulsion suivante la retourne.
    const [bx,by,ba]=attente[i], entree=i===choix;
    const u=entree?courbe(t,2.07,4.13):courbe(t,2.55,3.91);
    const vol=Math.sin(u*Math.PI), inclinaison=Math.cos(u*Math.PI)*(entree?1-.36*u:-.64);
    const angle=entree?melange(i?41:-31,ba,u)+vol*86:melange(ba,a,u);
    const sx=entree?melange(104,bx,u):melange(bx,x,u);
    const sy=entree?melange(290,by,u)-82*vol:melange(by,y,u)-63*vol;
    const echelle=entree?k*(.48+.52*u):k;
    pose('prise'+i,sx+onde*4,sy+onde*2,`scale(1 ${q(inclinaison)}) rotate(${q(angle)}) scale(${q(echelle)})`);
    fondu('prise'+i,entree?courbe(t,2.14,2.57):1);
    fondu('recto'+i,inclinaison>0?1:0); fondu('verso'+i,inclinaison>0?0:1);
  });
}
function reperer(t,choix) {
  const [x,y]=prises[t<2?choix:1-choix];
  const vue=courbe(t,4.16,4.52)-courbe(t,5.13,5.57);
  const verrou=1-courbe(t,1.5,1.88)+courbe(t,4.49,4.88);
  fondu('faisceau',vue); fondu('repere',verrou);
  pose('repere',x,y,`scale(${q(1+(1-verrou)*.32)})`);
  attribut('rayons','d',`M257 223 ${x-52} ${y-26}M273 217 ${x+52} ${y+26}`);
}
function cycle(temps) {
  const choix=Math.floor(temps/phase)%2, t=temps%phase;
  const [px,py,a,,k]=prises[choix], [nx,ny]=prises[1-choix], [sx,sy]=sortie(choix+3);
  const aller=courbe(t,1.48,3.23), retour=courbe(t,4.65,6.6);
  const x=melange(melange(px,sx,aller),nx,retour);
  const y=melange(melange(py,sy,aller),ny,retour)+38*(Math.sin(Math.PI*aller)+Math.sin(Math.PI*retour));
  const prise=courbe(t,.18,.75)-courbe(t,.89,1.49), depot=courbe(t,3.2,3.76)-courbe(t,3.96,4.56);
  const hauteur=92*(1-prise-depot);
  papiers.forEach((_,i)=>{
    const u=temps*Math.PI/phase*(i%3+2)+i*3.3;
    pose('vrac'+i,Math.cos(u)*5,Math.sin(u)*8,`rotate(${q(6*Math.sin(u))})`);
  });
  etaler(t,choix); reperer(t,choix);
  const porter=t>=.75 && t<3.76, ouvrir=courbe(t,1.69,2.93);
  const fx=porter?x:px, fy=porter?y-hauteur:py;
  const feuille=porter || t<.75;
  fondu('feuille',feuille?1:0); fondu('ombre',porter ? .48*(1-prise-depot) : 0);
  pose('ombre',fx,y,`scale(${q(1+ouvrir)} 1)`);
  pose('feuille',fx,fy);
  fondu('lettre',1-choix); fondu('grille',choix);
  fondu('facture',1-choix); fondu('rapport',choix);
  fondu('original',1-courbe(ouvrir,.23,.45)); fondu('document',courbe(ouvrir,.18,.42));
  pose('original',0,0,`scale(1 .64) rotate(${q(a*(1-ouvrir))}) scale(${q(k+ouvrir*.26)})`);
  pose('document',0,0,`${biais} scale(${q(.39+ouvrir*.61)} ${q(.74+ouvrir*.26)})`);
  deplacer(x,y,hauteur);
}

const racine=document.documentElement, theme=el('theme'), pause=el('pause');
theme.ariaPressed=String(racine.dataset.theme==='noir');
theme.onclick=()=>{
  const noir=racine.dataset.theme!=='noir';
  racine.dataset.theme=noir?'noir':'atelier';
  theme.ariaPressed=String(noir);
  try { localStorage.setItem('pinnai-theme',racine.dataset.theme) } catch {}
};
const reduit=matchMedia('(prefers-reduced-motion: reduce)');
let arret=reduit.matches, temps=1.42, image, dernier;
function animer(horloge) {
  if(dernier!=null) temps=(temps+(horloge-dernier)/1000)%(2*phase);
  dernier=horloge; cycle(temps);
  image=requestAnimationFrame(animer);
}
function lecture() {
  cancelAnimationFrame(image); dernier=null;
  pause.classList.toggle('arret',arret);
  pause.ariaLabel=arret?'Lire l’animation':'Mettre l’animation en pause';
  cycle(temps);
  if(!arret&&!document.hidden) image=requestAnimationFrame(animer);
}
pause.onclick=()=>{ arret=!arret; lecture() };
reduit.onchange=()=>{ arret=reduit.matches; temps=1.42; lecture() };
document.addEventListener('visibilitychange',lecture);
lecture();
