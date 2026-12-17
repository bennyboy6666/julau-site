// Vocabulaire de gravure de La fonderie : les encres de la machine ne sont pas le fond de la page.
'use strict';
const M='var(--metal)', C='var(--clair)', A='var(--accent)', R='var(--reflet)',
      G='var(--acier)', S='var(--ombre)', P='var(--paper)', I='var(--ink)', B='var(--bord)',
      H='url(#taille)', J='url(#contre)', V='url(#blanc)', D='url(#points)', T='url(#fin)';
const rep = (n,fn) => Array.from({length:n},(_,i)=>fn(i)).join('');
const q = n => Math.round(n*100)/100;
const g = (t,s) => `<g transform="${t}">${s}</g>`;
const at = (x,y,s,a=0,k=1) => g(`translate(${x} ${y}) rotate(${a}) scale(${k})`,s);
const paint = (f,s,w) => `fill="${f}"`+(s?` stroke="${s}" stroke-width="${w}"`:'');
const p = (d,f=M,s,w=2) => `<path d="${d}" ${paint(f,s,w)}/>`;
const l = (d,s=M,w=2) => p(d,'none',s,w);
const box = (x,y,w,h,f=M,s,b=2) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" ${paint(f,s,b)}/>`;
const oval = (x,y,rx,ry,f=M,s,w=2) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" ${paint(f,s,w)}/>`;
const c = (x,y,r,f=M,s,w=2) => oval(x,y,r,r,f,s,w);
const ref = (id,x=0,y=0) => `<use href="#${id}" x="${x}" y="${y}"/>`;
const def = (id,s) => `<g id="${id}">${s}</g>`;
const ring = (n,r,s,a=0) => rep(n,i=>g(`rotate(${q(i*360/n+a)}) translate(0 ${-r})`,s));
function motif(id,largeur,angle,contenu) {
  return `<pattern id="${id}" patternUnits="userSpaceOnUse" width="${largeur}" height="${largeur}" patternTransform="rotate(${angle})">${contenu}</pattern>`;
}
function vis(x,y,r=5) {
  return at(x,y,c(1,1,6,M)+c(0,0,5,C,M,1.3)+l('M-3 2 3 -2',M,1.6),0,r/5);
}
function bride() {
  return c(0,0,36,'none',M,2.4)+c(0,0,32,'none',M,1)+ring(8,26,c(0,0,3,'none',M,1.7))+
    c(0,0,19,H,M)+c(0,0,13,C,M)+c(0,0,10,'none',M,1)+l('M-46 0H46M0-45V45',A,1.6);
}
function encres() {
  return motif('taille',5,32,box(1,0,1.85,5)) + motif('contre',5,-36,box(1,0,1.75,5)) +
    motif('blanc',5,36,box(1,0,1.25,5,C)) + motif('fin',4,55,box(1,0,1,4,I)) +
    motif('points',9,22,c(4.5,4.5,2.05)) + motif('clair',7,30,c(3.5,3.5,1.25,C)) +
    motif('toile',10,-25,box(0,0,1,10,S)) + def('bride',bride());
}
function fond() {
  // Disque imprimé, réserve de papier et trames de plus en plus serrées au bas de l'image.
  return p('M10 527 366 438 757 446 1110 512 798 740 225 738Z','var(--paper-2)')+
    c(558,316,260,A)+
    p('M307 246H419L292 249ZM292 254H370L291 256ZM823 207H721L818 210ZM826 214H779L820 216Z',P)+
    p('M298 321A260 260 0 0 0 818 321Z','url(#clair)')+
    p('M311 395A260 260 0 0 0 805 395Z',D)+
    p('M337 453A260 260 0 0 0 779 453Z',H)+
    p('M6 523 281 466 449 649 256 594 373 698 81 570 190 590Z M735 685 920 509 1119 517 836 667 979 622 895 691 680 729Z',T)+
    p('M67 531 304 526 566 707 845 494 1098 518 864 644 951 623 759 719 910 703 696 747 348 739 183 681 339 711Z',M)+
    p('M138 624 360 690 470 730 278 710 393 708Z M729 740 871 704 1078 691 812 729Z',T)+
    p('M5 535 184 532 112 540ZM46 547 165 544 112 549ZM74 692 251 707 173 707ZM113 733 310 723 256 732ZM267 751 529 745 434 755ZM644 756 960 728 780 752ZM909 716 1066 697 1024 708Z',I)+
    p('M283 646 464 699 405 727 315 701Z M829 645 749 702 602 739 733 732Z',V);
}
