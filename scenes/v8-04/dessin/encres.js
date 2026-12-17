// Les matrices de La fonderie : papier, taille douce et contre-taille.
const M='var(--metal)', C='var(--email)', A='var(--accent)', R='var(--reflet)',
      G='var(--acier)', S='var(--ombre)', P='var(--paper)', I='var(--ink)',
      B='var(--paper-2)', H='url(#taille)', J='url(#contre)', V='url(#blanc)',
      D='url(#points)', T='url(#fin)', Z='url(#demi)';
const rep = (n,fn) => Array.from({length:n},(_,i)=>fn(i)).join('');
const q = n => Math.round(n*100)/100;
const g = (t,s,attr='') => `<g transform="${t}" ${attr}>${s}</g>`;
const at = (x,y,s,a=0,k=1) => g(`translate(${x} ${y}) rotate(${a}) scale(${k})`,s);
const op = (a,s) => `<g opacity="${a}">${s}</g>`;
const id = (nom,s) => `<g id="${nom}">${s}</g>`;
const paint = (f,s,w) => `fill="${f}"`+(s?` stroke="${s}" stroke-width="${w}"`:'');
const p = (d,f=M,s,w=2) => `<path d="${d}" ${paint(f,s,w)}/>`;
const l = (d,s=M,w=2) => p(d,'none',s,w);
const box = (x,y,w,h,f=M,s,b=2) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" ${paint(f,s,b)}/>`;
const oval = (x,y,rx,ry,f=M,s,w=2) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" ${paint(f,s,w)}/>`;
const c = (x,y,r,f=M,s,w=2) => oval(x,y,r,r,f,s,w);
const ref = (nom,x=0,y=0) => `<use href="#${nom}" x="${x}" y="${y}"/>`;
const ring = (n,r,s,a=0) => rep(n,i=>g(`rotate(${q(i*360/n+a)}) translate(0 ${-r})`,s));
function hasard(seed) {
  return (min,max) => { seed=(1664525*seed+1013904223)>>>0;return q(min+(max-min)*seed/4294967296) };
}
function motif(nom,w,a,s) {
  return `<pattern id="${nom}" patternUnits="userSpaceOnUse" width="${w}" height="${w}" patternTransform="rotate(${a})">${s}</pattern>`;
}
function vis(x,y,r=5) {
  return at(x,y,c(1,1,6)+c(0,0,5,C,M,1.3)+l('M-3 2 3 -2',M,1.6),0,r/5);
}
function bride() {
  return c(0,0,36,'none',M,2.6)+c(0,0,30,'none',M,1.4)+ring(8,25,c(0,0,3,'none',M,2))+
    c(0,0,17,H,M)+c(0,0,12,C,M)+c(0,0,9,'none',M,1)+l('M-46 0H46M0-45V45',A,1.8);
}
function papier(type) {
  if(type===0) return box(-36,-20,78,54)+box(-40,-27,80,54,C,M,3.8)+p('M-38 24-9 0H9L38 24Z',R)+
    l('M-39 24-9 0M39 24 9 0',M,2.6)+p('M-38-23 0 10 38-23V-25Z',C)+l('M-39-24 0 7 39-24',M,3.8)+box(21,-20,12,7,A);
  if(type===4) return box(-35,-24,78,63)+box(-39,-31,78,62,C,M,3.6)+box(-32,-24,64,40)+c(13,-12,6,A)+
    p('M-31 13-11-14 2 3 10-4 30 13Z',C)+p('M-10-9-10 13H6Z',G)+box(-31,21,20,4,A);
  if(type===5) return p('M-40 30V-30H-8L1-22H37V30Z',A,M,4)+p('M-36 24-39-13 25-31 38 24Z',C,M,3)+
    p('M-33-12 32-20 36 29H-33Z',C,M,3)+p('M-39 29-32-10H44L37 29Z',R,M,4)+box(-24,-3,28,8,A)+p('M5 27 42-8 35 27Z',H);
  const pli='M-30-38H15L30-23V38H-30Z';
  const corps=[null,
    box(-21,-10,42,37,'none',M,2.6)+box(-22,-12,44,9,A)+l('M-21 7H21M-21 17H21M-7-3V27M11-3V27',M,2.1),
    l('M-21-10H16M-21-1H20M-21 8H7M-21 26H20',M,3.6)+box(-21,15,26,4,A),
    at(0,7,ref('bride'),0,.55)];
  return at(4,5,p(pli))+p(pli,C,M,3.6)+p('M15-38V-23H30Z',R,M,2.4)+box(-21,-27,27,7,type===1?M:A)+corps[type];
}

// La feuille portée par la ventouse et celle du dessus de la pile ont la même matrice.
function gravure(i) {
  const [titre,x,taille]=[
    ['Plans',-27,44],
    ['Bon de <tspan x="-94" y="29">commande</tspan>',-94,37],
    ['Soumission',-63,32],
    ['Facture',-42,39],
    ['Rapport',-42,39]
  ][i];
  const dessin=[
    at(-72,0,ref('bride'),0,.72)+l('M-103-29V29M-41-29V29M-106 26H-38',M,1.8),
    box(32,-29,67,8,A)+l('M32-14H99M32-6H83',M,3),
    rep(3,j=>box(-101,-26+21*j,10,11,j===0?A:M)+box(-87,-24+21*j,16,6)),
    box(-101,-27,48,10,A)+l('M-101-7H-54M-101 3H-70M-101 13H-54',M,4)+box(-82,20,29,8),
    box(-101,5,12,20,G)+box(-84,-9,12,34)+box(-67,-27,12,52,A)+l('M-104 26H-51',M,3)
  ];
  const texte=`<text class="intitule" x="${x}" y="${i===1?-4:6}" font-size="${taille}">${titre}</text>`;
  const lignes=i===1?'':box(x,18,42,6,A)+box(x+48,19,50-x,3,G);
  return box(-112,-40,224,80,C,M,4.4)+dessin[i]+texte+lignes;
}
function matrices() {
  return `<defs>
    ${motif('taille',5,33,box(1,0,1.85,5))}
    ${motif('contre',5,-37,box(1,0,1.75,5))}
    ${motif('blanc',5,37,box(1,0,1.25,5,C))}
    ${motif('fin',4,56,box(1,0,1.15,4,I))}
    ${motif('points',6,32,c(3,3,1.45))}
    ${motif('demi',4,32,c(2,2,.84,I))}
    ${id('bride',bride())}
    ${rep(6,i=>id('fiche'+i,papier(i)))}
    ${rep(5,i=>id('page'+i,gravure(i)))}
  </defs>`;
}
