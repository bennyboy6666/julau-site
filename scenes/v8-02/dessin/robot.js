// Les carters et les réducteurs sont gravés dans leur propre repère. Chaque face est
// projetée sur la planche : le bras se présente de bout en passant devant le socle.
const epaule = [513,449], profondeur = 145, portee = 380;
// Cotes communes au dessin et au calcul du mouvement.
const carters = { bras:[309,60,47,46], avant:[188,49,41,42] };
const moyeux = { epaule:[78,63], coude:[63,61], poignet:[38,36] };
function carter(nom) {
  const [L,a,b,d] = carters[nom], long = nom === 'bras';
  const h = b-11;
  const flanc = p(`M0 ${-a}L${L} ${-b}V${b}L0 ${a}Z`,P,I,4)+
    p(`M0 ${-a+4}L${L} ${-b+4}V${-h}L0 ${-a+23}Z`,fin)+
    p(`M0 ${a-36}L${L} ${b-17}V${b}L0 ${a}Z`,fort)+
    l(`M20 ${a-11}L${L-20} ${h}M20 ${-a+12}L${L-20} ${-h}`,I,2.2)+
    (long ?
      p('M74-23 89-36 236-24 252-9V9L236 24 89 36 74 23Z',M,I,3)+
      p('M77-22 90-34 235-22 243-15 99-24 85-12V24L77 19Z',I)+
      p('M89 8 244-5V9L233 20 89 30Z',fin)+
      l('M102-17 224-12M103 20 220 14',I,1.6)+
      rep(6,i=>l(`M${105+i*9}-10l-5 22`,I,4.5))+l('M181 1H227',A,6)+
      use('vis',91,-43,'scale(.7)')+use('vis',221,34,'scale(.7)'):
      p('M32-25H144L162-9V22H32Z',fin,I,2)+l('M75-14H140M75-8H144',I,2)+
      rep(8,i=>l(`M${77+i*8} -2v17`,I,3)))+
    rep(3,i=>use('vis',L-33,16*i-16,'scale(.67)'));
  const chant = p(`M0 ${-d}H${L}V${d}H0Z`,M,I,3.7)+p(`M0 ${-d}H${L}V-8H0Z`,fort)+
    p(`M0 8H${L}V${d}H0Z`,fin)+l(`M0 ${-d+7}H${L}M0 ${d-8}H${L}M0 -11H${L}`,I,2.4)+
    p(`M57 -14H${L-38}V14H57Z`,I)+l(`M60 -11H${L-40}M61 10H${L-39}`,P,2)+
    l(`M58 -1H${L-35}`,A,3.5)+rep(long?3:1,i=>g(86+76*i,0,p('M-7-25H7V25H-7Z',P,I,2)+use('vis',0,-18,'scale(.6)')+use('vis',0,18,'scale(.6)')));
  return sym(nom+'Chant',chant)+sym(nom+'Flanc',flanc);
}
function reducteur(nom) {
  const [r,d] = moyeux[nom], b = r*.82, w = d+r;
  const volume = p('',M,I,3.8,`id="${nom}Contour"`);
  const corps = volume+clip(nom+'Limite',`<use href="#${nom}Contour"/>`)+stamp(nom+'Limite',
    p(`M${-w} ${-r}H${w}V${-r*.42}H${-w}Z`,fin)+p(`M${-w} -2H${w}V${r}H${-w}Z`,fort)+
    p(`M${-w} ${r*.62}H${w}V${r-3}H${-w}Z`,I)+
    rep(7,i=>l(`M${-w} ${r*[-.87,-.74,-.42,-.13,.26,.46,.8][i]}h${w*2}`,i===6?P:I,i===2?3:1.8))+
    rep(2,i=>l('',I,2,`id="${nom}Gorge${i}"`)));
  const face = c(0,0,r,M,I,4)+c(0,0,r-5,fin,I,2)+c(0,0,b,I,I,2)+c(0,0,b-3,P)+
    c(0,0,b*.89,M,I,2)+c(0,0,b*.82,points)+
    angle(8,()=>use('ecrou',0,b*.71,`scale(${r/127})`),22.5)+
    c(0,0,b*.54,I,I,2)+c(0,0,b*.48,A,P,2)+c(0,0,b*.31,P,I,2)+
    use('ecrou',0,0,`scale(${r/58})`)+l(`M0 ${-r+3}v${r*.17}`,A,4);
  return sym(nom+'Fut',corps)+sym(nom+'Face',face);
}
// Début, fin et rayon de chaque manchon de l'axe de roulis.
const manchons = [[157,173,48],[173,190,53],[190,278,46],[278,316,38],[316,334,41],[334,362,34]];
function broche() {
  return manchons.map(([a,b,r],i)=>{
    const w = b-a;
    const tube = p('',P,I,3.5,`id="manchon${i}"`)+clip('portee'+i,`<use href="#manchon${i}"/>`)+
      stamp('portee'+i,p(`M${-r} ${-r}H${w}V${-r/2}H${-r}Z`,fin)+p(`M${-r} 4H${w}V${r}H${-r}Z`,fort)+
      p(`M${-r} ${r*.62}H${w}V${r*.9}H${-r}Z`,I)+
      rep(4,j=>l(`M${-r} ${r*[-.87,-.44,.22,.8][j]}H${w}`,I,2.1))+
      (i===2?l(`M${-r} -9H${w}`,A,7)+l(`M${-r} -15H${w}M${-r} -3H${w}`,I,1.6):''));
    return sym('tube'+i,tube)+sym('bague'+i,c(0,0,r,M,I,3)+c(0,0,r-3,fort,I,1.5)+c(0,0,r-7,I,P,2));
  }).join('');
}
function conduite(nom,diametre) {
  return `<g fill="none" stroke-linecap="round"><defs><path id="${nom}"/></defs>`+
    `<use href="#${nom}" stroke="${I}" stroke-width="${diametre}"/>`+
    `<use href="#${nom}" stroke="${P}" stroke-width="${diametre-5}" stroke-dasharray="1.5 6" stroke-linecap="butt"/>`+
    `<use href="#${nom}" stroke="${I}" stroke-width="${diametre*.35}"/></g>`;
}
function outil() {
  const ventouse = c(0,0,13,I,I,2)+c(0,0,11,P,I,1.7)+c(0,0,8,A,I,2)+use('ecrou',0,0,'scale(.52)');
  const traverse = p('M-36-8H36V8H-36Z',P,I,3)+p('M-34 0H34V7H-34Z',fort)+
    g(-34,0,ventouse)+g(34,0,ventouse)+c(0,0,14,I)+c(0,0,10,P,I,2)+use('ecrou',0,0,'scale(.66)');
  const tige = p('M-24 7H24V36L13 46V72H-13V46L-24 36Z',M,I,3)+
    p('M5 12H24V36L13 46V71H5Z',fort)+l('M-9 44V68M-4 44V68M6 43V68',I,2)+
    p('M-26 28H26V40H-26ZM-17 60H17V69H-17Z',I,I,2)+l('M-22 33H21M-14 65H14',P,2)+
    l('M-17 23C-52 23-51 70-29 81M17 22C48 22 52 62 27 79',I,6)+
    l('M-17 23C-52 23-51 70-29 81M17 22C48 22 52 62 27 79',A,2.3);
  return sym('tige',tige)+sym('prise',traverse);
}
function robot() {
  return conduite('gaine',19)+carter('bras')+reducteur('epaule')+
    carter('avant')+reducteur('coude')+broche()+
    conduite('flexible',15)+`<defs><path id="air"/></defs><use href="#air" stroke="${I}" fill="none" stroke-width="8"/><use href="#air" stroke="${A}" fill="none" stroke-width="3"/>`+
    reducteur('poignet');
}

const element = id => document.getElementById(id);
const deplace = (id,x,y,a=0) => element(id).setAttribute('transform',`translate(${x} ${y}) rotate(${a})`);
const trace = (id,d) => element(id).setAttribute('d',d);
const projette = (id,[x,y],[ux,uy],[vx,vy]) => element(id).setAttribute('transform',`matrix(${ux} ${uy} ${vx} ${vy} ${x} ${y})`);
const mult = ([x,y],k) => [x*k,y*k];
const plus = ([x,y],[u,v],k=1) => [x+u*k,y+v*k];
const deg = Math.PI/180;

function articuler(x,y,inclinaison) {
  // Repère radial du robot vu en légère plongée. La profondeur sépare le bac du pied.
  const delta = [43*Math.sin(inclinaison*deg),-43*Math.cos(inclinaison*deg)];
  const prise = plus([x,y],delta), poignet = plus(prise,[0,-83]);
  const dx = poignet[0]-epaule[0];
  const r = Math.hypot(dx,profondeur), sin = .18, cos = Math.sqrt(1-sin*sin);
  const radial = [dx/r,sin*profondeur/r], axe = [profondeur/r,-sin*dx/r], bas = [0,cos];
  const hauteur = (epaule[1]-poignet[1]+sin*profondeur)/cos;
  const distance = Math.hypot(r,hauteur), a=carters.bras[0], b=portee;
  // Loi des cosinus, solution coude haut. Les deux longueurs restent constantes.
  const theta = Math.atan2(hauteur,r)+Math.acos((a*a+distance*distance-b*b)/(2*a*distance));
  const phi = Math.atan2(hauteur-a*Math.sin(theta),r-a*Math.cos(theta));
  const direction = t => plus(mult(radial,Math.cos(t)),bas,-Math.sin(t));
  const u = direction(theta), v = direction(phi), coude = plus(epaule,u,a);
  const signe = dx>0 ? -1:1, face = mult(axe,signe);
  function pivot(nom,centre) {
    const [rayon,d] = moyeux[nom];
    const n = Math.hypot(...axe), demi = d*n, petitAxe = rayon*Math.abs(dx/r)*cos;
    const arc = `A${petitAxe} ${rayon} 0 0 1`;
    trace(nom+'Contour',`M${-demi} ${-rayon}H${demi}${arc} ${demi} ${rayon}H${-demi}${arc} ${-demi} ${-rayon}Z`);
    for(let j=0;j<2;j++) {
      const x = signe*(demi-(j?14:8)*n);
      trace(nom+'Gorge'+j,`M${x} ${-rayon}A${petitAxe} ${rayon} 0 0 ${signe<0?1:0} ${x} ${rayon}`);
    }
    projette(nom+'Fut',centre,mult(axe,1/n),[-axe[1]/n,axe[0]/n]);
    projette(nom+'Face',plus(centre,face,d),radial,bas);
  }
  function bielle(nom,centre,angle) {
    const [L,h1,h2,d] = carters[nom];
    const longueur = direction(angle), normale = direction(angle-Math.PI/2);
    const cote = Math.sign(Math.sin(angle)*profondeur/r*cos - Math.cos(angle)*sin);
    projette(nom+'Chant',plus(centre,normale,h1*cote),plus(longueur,normale,(h2-h1)*cote/L),axe);
    projette(nom+'Flanc',plus(centre,face,d),longueur,normale);
  }
  bielle('bras',epaule,theta);
  pivot('epaule',epaule);
  bielle('avant',coude,phi);
  pivot('coude',coude);
  const longueur = Math.hypot(...v), longitudinal = mult(v,1/longueur);
  const travers = [-longitudinal[1],longitudinal[0]], fuite = Math.sqrt(1-longueur*longueur);
  manchons.forEach(([debut,fin,rayon],i)=>{
    const largeur = (fin-debut)*longueur;
    trace('manchon'+i,`M0 ${-rayon}H${largeur}V${rayon}H0A${rayon*fuite} ${rayon} 0 0 1 0 ${-rayon}Z`);
    projette('tube'+i,plus(coude,v,debut),longitudinal,travers);
    projette('bague'+i,plus(coude,v,fin),mult(longitudinal,fuite),travers);
  });
  pivot('poignet',poignet);
  deplace('tige',...poignet);
  deplace('prise',...prise,inclinaison);

  // Le faisceau laisse une boucle de service à chaque articulation.
  const s = dx/r, [cx,cy] = coude, [wx,wy] = poignet;
  const [mx,my] = plus(coude,v,194);
  trace('gaine',`M${513-55*s} 498 C${513-150*s} 487 ${cx-110*s} ${cy+90} ${cx-69*s} ${cy+32} Q${cx-59*s} ${cy} ${cx} ${cy}`);
  trace('flexible',`M${mx} ${my-36} C${mx-28*s} ${my-98} ${cx-90*s} ${cy-143} ${cx-59*s} ${cy-38}`);
  trace('air',`M${mx} ${my-31} C${mx+55*s} ${my-97} ${wx+35*s} ${wy-77} ${wx} ${wy-17}`);
}
