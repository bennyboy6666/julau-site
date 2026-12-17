// Deux encres sur le papier du thème. Les tailles sont exprimées dans le repère de la planche.
const I = 'var(--ink)', P = 'var(--paper)', A = 'var(--accent)', M = 'var(--metal)';
const fin = 'url(#fin)', fort = 'url(#fort)', clair = 'url(#clair)',
      points = 'url(#points)', trame = 'url(#trame)';
const rep = (n, dessin) => Array.from({length:n}, (_,i) => dessin(i)).join('');
const p = (d, fill=I, s='none', w=1, attr='') => `<path d="${d}" fill="${fill}" stroke="${s}" stroke-width="${w}" ${attr}/>`;
const l = (d, s=I, w=1, attr='') => p(d,'none',s,w,attr);
const o = (x,y,rx,ry,fill=I,s='none',w=1) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${fill}" stroke="${s}" stroke-width="${w}"/>`;
const c = (x,y,r,f,s,w) => o(x,y,r,r,f,s,w);
const g = (x,y,d,t='',attr='') => `<g transform="translate(${x} ${y}) ${t}" ${attr}>${d}</g>`;
const use = (id,x,y,t='') => `<use href="#${id}" transform="translate(${x} ${y}) ${t}"/>`;
const sym = (id,content) => `<g id="${id}">${content}</g>`;
const stamp = (id,d) => `<g clip-path="url(#${id})">${d}</g>`;
const clip = (id,d) => `<clipPath id="${id}">${d}</clipPath>`;
const angle = (n,fn,offset=0) => rep(n,i=>g(0,0,fn(i),`rotate(${i*360/n+offset})`));
const txt = (x,y,texte,classe,fill=I,ancre='start') => `<text x="${x}" y="${y}" text-anchor="${ancre}" fill="${fill}" class="${classe}">${texte}</text>`;
function hasard(seed) {
  return (a,b) => { seed = (Math.imul(1664525,seed)+1013904223) >>> 0; return Math.round(a+(b-a)*seed/4294967296) };
}
function hachures(nom, pas, inclinaison, largeur, encre) {
  return `<pattern id="${nom}" width="${pas}" height="${pas}" patternUnits="userSpaceOnUse" patternTransform="rotate(${inclinaison})">${l(`M2 0V${pas}`,encre,largeur)}</pattern>`;
}
function grains(nom,pas,r,encre) {
  return `<pattern id="${nom}" width="${pas}" height="${pas}" patternUnits="userSpaceOnUse">${c(pas/4,pas/4,r,encre)}${c(pas*.75,pas*.75,r,encre)}</pattern>`;
}
const matrices = document.getElementById('matrices');
matrices.innerHTML = hachures('fin',5,32,1,I)+hachures('fort',4,31,1.95,I)+hachures('clair',4.6,31,1.1,P)+
  grains('points',7,1,I)+grains('trame',6,1.5,A)+
  sym('vis',c(1,1,6)+c(0,0,5,P,I,1.7)+l('M-3 2 3-2',I,1.8))+
  sym('ecrou',c(1,2,11)+p('M-10 0-5-9H5L10 0 5 9H-5Z',P,I,1.7)+p('M-9 0-4 3H7L5 8H-5Z',fin)+c(0,0,4,I)+c(-1,-1,2,P));

// Le burin ne dépose pas un gris uni : l'ombre est une série de coupes effilées.
function ombre(x,y,w,h) {
  const alea=hasard(16);
  return g(x,y,p(rep(21,i=>{
    const t=(i-10)/10.5, a=Math.round(w*Math.sqrt(1-t*t)), b=alea(-15,18);
    return `M${-a+b} ${Math.round(h*t)}q${a} -3 ${2*a} 0q${-a} ${alea(2,6)} ${-2*a} 0Z`;
  })));
}
function soleil(x,y,r,id) {
  const alea=hasard(43);
  return clip(id,c(x,y,r))+c(x,y,r,A)+stamp(id,rep(49,i=>{
    const yy=Math.round(y+r*(i/24-1));
    const start=x-r-2, end=x+r+2;
    const t=i<13?1:(i<25?2:3);
    return p(`M${start} ${yy}l${alea(40,185)} 1 -204 ${t}ZM${end} ${yy}l-${alea(50,190)} 1 220 ${t}Z`,P);
  }));
}
function plaque(x,y) {
  return g(x,y,p('M-76-37H76V37H-76Z',I,I,2)+p('M-71-32H71V32H-71Z','var(--lisible)',P,2)+
    p('M-69-29H-48L-63 28H-69ZM68-29V28H46L62-29Z',points)+use('vis',-59,0)+use('vis',59,0)+
    txt(0,18,"L'IA",'plaque',P,'middle'));
}
