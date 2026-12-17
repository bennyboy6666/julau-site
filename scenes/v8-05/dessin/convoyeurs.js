'use strict';
// Chaque donnée fait le trajet du vrac à une seule barquette.
function entree(i) {
  if (i===0) {
    const forme='M-61-37H61V37H-61Z';
    return at(3,5,p(forme))+p(forme,C,M,5)+p('M-58 34-8-4H8L58 34Z',R)+
      l('M-58 34-15 0M58 34 15 0',M,3)+p('M-59-32 0 16 59-32V-35Z',C)+
      l('M-59-33 0 11 59-33',M,4.6)+box(32,-27,19,10,A)+l('M-50-26H-34',M,2);
  }
  if (i===2) return box(-50,-42,108,93)+box(-55,-47,110,93,C,M,4)+
    box(-46,-38,92,64,G,M)+c(21,-20,9,A)+p('M-45 3-16-24 5-2 25-12 45 6V25H-45Z',M)+
    p('M-16-24-5-12-15-15-29-10Z M-45 21 45 7V14Z',C)+l('M-43 35H6',M,3);
  if (i===4) return p('M-61-36H-19L-11-27H58V38H-61Z',A,M,4)+
    at(3,-16,box(-43,-27,86,54,C,M,3)+box(-33,-19,41,6)+l('M-32-6H24M-32 3H32',M,3),-7)+
    p('M-59 39-65-16H-14L-7-22H69L60 41Z',M,M,4)+p('M-61-12H-13L-6-18H65L55 34H-55Z',R)+
    p('M20 32 28-17H64L55 32Z',H)+box(-46,-2,42,13,C,M)+box(-42,2,20,5,A);
  const fiche='M-46-53H22L45-30V53H-46Z';
  return at(4,5,p(fiche))+p(fiche,C,M,4)+p('M22-52V-30H44Z',R,M,2.5)+
    box(-34,-39,42,9,i===1?M:A)+(i===1?
    box(-34,-17,67,55,'none',M,3)+box(-35,-19,69,12,A)+l('M-34 4H32M-34 16H32M-34 27H32M-10-6V38M18-6V38',M,2.5):
    l('M-34-17H24M-34-5H32M-34 7H17M-34 19H31M-34 38H-2',M,4)+box(8,28,25,12,A));
}
function documentSortie(i) {
  const [titre,taille,motif]=[
    ['Soumission',31,l('M-77 9H-4M-77 17H-24',M,3)+box(16,6,52,12,'none',M,2)],
    ['Bon de <tspan x="-79" y="18">commande</tspan>',31,''],
    ['Facture',39,box(-77,6,142,12,'none',M,2)+l('M-77 12H65M0 6V18M33 6V18',M,2)+box(35,13,29,4,A)],
    ['Plans',38,at(49,-6,ref('bride'),0,.55)+l('M-77 9H-6M-77 17H-29',M,3)],
    ['Rapport',39,box(-77,13,11,6)+box(-60,9,11,10,A)+box(-43,7,11,12)+l('M-18 10H65M-18 18H40',M,3)]
  ][i];
  const feuille='M-87 23V-36H87V13L77 23Z';
  return at(3,3,p(feuille))+p(feuille,C,M,3)+p('M77 22V13H86Z',R,M,2)+
    `<text class="titre" x="-79" y="${i===1?-10:-4}" font-size="${taille}" fill="${M}">${titre}</text>`+
    (i===1?box(26,-19,47,5,A):box(-77,0,40,4,A))+motif;
}
function barquette() {
  // Les lèvres pliées dépassent la pile de feuilles. Deux nervures sur le retour de tôle.
  return p('M-110 39H55L116-13V-25L90-31H-52L-109 22Z',M,M,3)+
    p('M-109 26H51V39H-106Z',G,M,3)+p('M-45 27H44V38H-45Z',H)+p('M-106 28H-82V36H-104Z',C)+
    p('M52 29 109-27V-13L52 39Z',V)+
    p('M-109 27-53-30H108L52 27Z',R,M,4)+p('M-98 22-50-25H97L50 22Z',G,M,2)+
    p('M-98 22-50-25H97L50 22Z',H)+l('M-105 26H52L107-28',A,3)+vis(-69,32,2.8)+vis(37,32,2.8);
}
function papiers() {
  const dessous=[[-12,-18,3,-23,.76],[-33,-7,0,-39,.73],[22,-28,3,53,.85],[-29,15,1,-25,.76],[12,-22,2,9,.82]];
  return rep(5,i=>{
    const [x,y,num,a,k]=dessous[i];
    return def('donnee'+i,entree(i))+def('propre'+i,documentSortie(i))+
      def('vrac'+i,at(x,y,ref('donnee'+num),a,k)+ref('donnee'+i));
  })+def('barquette',barquette())+
    '<clipPath id="gauche"><rect x="-105" y="-105" width="210" height="210"/></clipPath>'+
    '<clipPath id="droite"><rect x="105" y="-105" width="210" height="210"/></clipPath>';
}
function eparpilles() {
  const pieces=[[55,260,0,-24,.76],[136,220,1,33,.61],[73,166,3,-15,.33],[173,297,2,-31,.37],
    [62,366,4,26,.52],[188,182,0,12,.39],[23,201,2,-32,.27]];
  return l('M12 225Q20 210 39 203M36 293Q48 298 55 296M89 177Q135 144 181 156M160 249Q171 264 170 273M191 209Q220 223 213 247',G,2)+
    p('M9 295l6-7 8 6-7 8ZM97 260l5-4 5 4-4 5ZM35 167l7 2-2 7-7-2ZM163 146l5-4 5 6-7 6ZM81 208l6-6 5 6-7 5ZM204 209l5-4 6 6-6 6ZM126 270l8 4-3 7-8-4Z',I)+
    p('M8 175l7-6 7 8-9 5ZM56 210l7-9 7 7-8 7ZM105 166l7-3 4 7-8 4ZM89 287l6-6 6 5-5 8ZM170 204l7-6 7 6-6 7Z',A)+
    pieces.map(([x,y,i,a,k],n)=>at(x,y,def('flocon'+n,ref('donnee'+i)),a,k)).join('');
}
function pied(x,y,h) {
  return at(x,y,p('M-57 7-19-12H48L15 12H-57V3Z',M,M,4)+p('M-57 2-23-17H44L14 6Z',R,M,4)+
    p('M-55 6 14 10V15L-55 11Z',S)+vis(-34,0,3)+vis(26,-9,3)+
    box(-12,-25,24,18,G,M,3)+rep(4,i=>l(`M-11 ${-10-i*4}l24-3`,M,1.6))+
    box(-21,-h,42,h-24,C,M,5)+box(-13,-h,7,h-27,R)+box(-1,-h,22,h-24,G)+
    box(1,-h,21,h-24,H)+box(12,-h,9,h-24)+l('M-5-72V-29',M,2)+vis(-12,-35,4));
}
function tambour(cote) {
  return c(0,0,35,M,B,1.4)+c(0,0,30,G,M,3)+c(0,0,27,H)+c(-2,0,22,C,M,3)+
    at(-2,0,def('tambour'+cote,ring(6,17,c(0,0,2.3))+c(0,0,12,A,M,2.5)+
      p('M-9 0-5-7H4L9 0 4 7H-5Z')+l('M-5-4H2L6 0',C,1.6)+box(-2,9,4,5,C)));
}
function chassis(cote) {
  // Un demi-convoyeur vu côté palier. Son homologue est réfléchi dans l'axe du bâti.
  const bord='M-92 589 239 238H419L88 590Z';
  return pied(215,512,151)+pied(363,524,216)+pied(62,708,114)+pied(-33,714,110)+
    p('M-68 654H76L315 430V454L84 680H-68Z',M,M,4)+p('M82 659 315 435V445L82 669Z',V)+
    p('M-96 586 237 233H422Q456 235 448 266L113 629H-76Z',M,B,2)+
    p(bord,G,M,4)+p(bord,'url(#toile)')+
    `<clipPath id="bande${cote}">${p(bord)}</clipPath><g clip-path="url(#bande${cote})">`+
    def('reperes'+cote,rep(7,i=>at(-94+i*66.5,588-i*70,l('M0 0H184',S,1.2)+box(9,-3,19,4,C)+box(162,-3,16,4,C))))+'</g>'+
    p('M-98 579 227 232H244L-92 592Z',C,M,3.5)+p('M85 592 419 236H435L100 599Z',C,M,3.5)+
    p('M-100 598Q-100 586-88 586H98V634H-89Q-100 632-100 616Z',M,M,4)+
    box(-90,594,178,32,S)+box(-86,594,28,32,G)+box(-80,594,9,32,C)+box(-47,594,53,32,H)+
    l('M-88 599H87M-88 624H86',C,3)+box(-85,606,66,3,C)+box(-81,616,126,3,G)+
    p('M80 598 424 234Q448 224 452 251L451 281 114 636 80 640Z',G,M,5)+
    p('M103 604 440 250V281L105 630Z',H)+p('M120 610 450 265V281L108 638Z')+
    l('M86 598 431 237',C,6)+l('M113 589 423 259',M,5)+l('M133 567 402 282',A,3.5)+
    rep(7,i=>vis(136+i*45,586-i*47,5))+
    p('M-105 630H79L102 643 83 656H-96Z',R,M,4)+p('M-25 632H58L79 654H-8Z',H)+
    vis(-84,642)+vis(60,643)+box(-61,639,34,6)+at(88,610,tambour(cote))+
    p('M-101 583H-85V630H-101Z',C,M,4)+vis(-93,603,4);
}
function motorisation() {
  return p('M254 538 275 517 326 515 349 530 349 584 322 598H262Z',M,M,4)+
    p('M255 536 273 518H321L305 533Z',C,M,3)+box(258,536,48,57,G,M,3)+
    rep(6,i=>box(260,540+8*i,39,4))+p('M306 534 325 519V572L306 592Z',V)+
    oval(254,565,22,32,C,M,5)+oval(253,565,16,26,G,M,2)+oval(253,565,13,22,H)+
    oval(251,566,8,14,M)+box(276,520,30,13,R,M,3)+l('M278 525C205 531 256 631 336 593',M,6)+
    l('M279 525C211 531 255 625 330 593',C,1.8);
}
function convoyeurs() {
  const traverse=box(410,652,294,26,G,M,4)+box(412,653,290,18,H)+box(422,656,269,5,R)+
    box(519,645,82,25,M)+rep(3,i=>at(536+18*i,653,p('M0 13 7 0H19L12 13Z',A)))+
    vis(526,659,3)+vis(593,659,3);
  return box(478,674,168,38,M)+at(658,0,chassis(1))+g('translate(462 0) scale(-1 1)',chassis(0))+
    traverse+motorisation()+
    `<clipPath id="circuit">${box(550,236,554,356)}</clipPath><g clip-path="url(#circuit)">`+
    rep(6,i=>def('bac'+i,ref('barquette')+def('tirage'+i,'')))+'</g>'+
    rep(5,i=>def('lot'+i,''))+eparpilles()+
    def('lecture',`<path d="M263 265 207 387M267 266 334 387" fill="none" stroke="${M}" stroke-width="2" stroke-dasharray="4 7"/>`+
      l('M207 387H334',C,5)+l('M207 387H334',A,3));
}
