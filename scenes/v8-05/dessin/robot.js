'use strict';
function montant() {
  return box(0,69,42,401,M,B,2)+box(1,72,23,390,R,M,3)+box(11,86,10,375,H)+
    box(27,75,6,381,G)+box(35,73,3,380,V)+
    p('M-7 69H95L26 158H-7Z',G,M,4)+p('M-5 72H87L18 152H-5Z',C,M,2)+
    p('M17 89H60L17 132Z')+p('M22 93H50L22 118Z',H)+vis(3,84,5)+vis(4,137,5)+vis(72,80,5)+
    box(-6,332,50,29,G,M,4)+box(-3,336,16,20,C)+vis(5,346,4)+box(17,334,18,24,H)+
    rep(5,i=>c(6,174+i*30,2.7));
}
function bati() {
  return at(291,0,montant())+g('translate(811 0) scale(-1 1)',montant())+
    p('M283 58 310 36H788L818 58V88H283Z',G,M,5)+p('M284 58H816L785 37H311Z',R,M,3)+
    box(290,60,522,24,C)+box(330,62,443,21,H)+box(346,61,414,13,R)+
    box(301,67,495,4)+box(290,81,519,4)+rep(2,j=>rep(3,i=>vis(297+j*440+i*34,72,5)))+
    p('M435 46 467 23H658L686 47V61H435Z',G,M,4)+p('M441 45 466 25H650L676 45Z',C)+
    p('M475 43 495 26H653L675 44Z',H)+
    l('M400 62C322 27 235 37 280 132Q296 165 277 188',M,7)+l('M397 62C327 36 247 41 283 128Q299 165 279 186',C,2)+
    l('M395 66C370 71 304 18 270 92Q249 139 268 189',M,4)+
    box(282,108,30,11,C,M,3)+vis(300,113,3);
}
function camera() {
  return at(260,222,box(9,-24,55,22,M)+box(12,-23,36,12,C,M,2)+vis(38,-17,3)+
    box(-14,-43,22,17,G,M,4)+box(-10,-46,12,6,M)+
    p('M-27-25-12-36H19L30-25V13L16 21H-27Z',G,M,4)+p('M-26-26H17L29-22V16L15 20H-26Z',C,M,3)+
    p('M15-25 30-24V12L15 20Z',H)+box(-20,-19,30,16)+box(-16,-16,9,8,A)+
    l('M-19 5H8M-19 11H8',M,2.7)+box(-18,20,34,23,M,M,4)+box(-12,21,7,18,G)+
    rep(3,i=>oval(-1,24+i*7,20,5,G,M,3))+oval(-1,42,20,6,M,C,1.4)+oval(-1,43,10,3,A),-7);
}
function plaque() {
  return at(554,94,box(-89,-40,185,85)+box(-89,-40,178,80,A,M,4)+box(-83,-34,166,68,M,C,2.5)+
    vis(-70,0,4.7)+vis(70,0,4.7)+`<text text-anchor="middle" x="0" y="21" fill="${C}">L'IA</text>`,-2);
}
function carter() {
  return l('M404 83C384 9 538-10 556 61M633 60C701-9 774 31 719 85',M,9)+
    l('M405 83C385 10 538-9 556 61M632 60C701-9 774 31 719 85',C,2.3)+
    l('M417 89C376 5 522-30 590 61M617 54C659 5 739 19 727 63',M,4)+
    p('M437 61H671L705 91 696 146 632 191 521 205 424 166 395 124 404 84Z',S,M,6)+
    p('M407 89 445 68 663 62 695 80 672 137 617 181 513 183 425 150Z',R,M,3)+
    p('M637 64 687 82 696 139 614 187 588 190Z',H)+p('M421 124 517 152 615 143 560 189 512 184Z',G)+
    p('M448 135 516 174 572 184 518 193 451 158Z',H)+
    p('M384 90 437 78 461 105 449 157 405 173 374 143Z',G,M,5)+
    p('M386 92 424 86 404 153 376 141Z',C)+p('M390 100 420 92 407 139 387 151Z',H)+
    p('M680 66 724 83 740 125 707 161 666 158 635 132 635 91Z',G,M,5)+
    p('M682 68 722 84 730 119 718 134 700 97 647 80Z',C)+
    p('M695 78 722 87 731 123 712 149 680 136Z',H)+
    at(696,113,rep(6,i=>box(0,-21+i*7,29,3.8,M)),18)+
    oval(556,65,139,29,G,M,5)+oval(553,57,138,27,C,M,4)+oval(550,54,117,20,H,M,2)+
    p('M471 53V33Q562 10 649 33V53Q574 78 471 53Z',G,M,4)+
    p('M474 50V35H527V58Z',C)+p('M524 37H639V56Q571 65 524 56Z',H)+
    oval(560,33,90,14,C,M,4)+oval(560,32,64,9,M)+oval(560,29,55,5,G)+
    rep(4,i=>vis(492+i*44,49+(i%3?4:0),3.5))+
    box(656,49,19,19,M)+box(658,46,15,9,G,M,2)+box(427,53,19,19,M)+box(429,50,15,9,C,M,2)+
    rep(4,i=>vis(500+27*i,164,4));
}
function palier() {
  return c(2,2,37,M,B,1.8)+c(0,0,34,G,M,3)+c(0,0,31,H)+c(-2,-2,27,C,M,3)+
    at(-2,-2,ring(8,22,c(0,0,2),15))+c(-2,-2,17,A,M,3)+
    p('M-13-2-8-12H3L9-2 4 8H-7Z')+l('M-8-8H1L5-2',C,1.8);
}
function brasMoteur() {
  // Carter nervuré, axe large à la sortie du réducteur et fourche en bout de bras.
  return p('M-5-29 41-35 70-30 137-20 174-19 185-5 177 16 150 22 68 32 34 35-6 26Z',M,B,1.6)+
    p('M-4-26 41-31 67-26 157-15 175-14 176 11 145 16 64 26 38 30-5 22Z',G,M,3)+
    p('M30-28 47-28 153-14 172-12 155-3 43-9Z',C)+p('M40 1 148 6 150 16 41 28Z',H)+
    p('M40-18 118-7 140 1 124 9 45 14 32 4Z',M)+
    p('M57-11 108-4 126 0 106 4 56 6Z',R)+p('M63-7 110 0 65 2Z',G)+
    p('M137-15 149-14 152 15 140 17Z',A)+l('M154-13 157 13M131-14 134 16',M,3)+
    vis(43,-22,3)+vis(43,21,3)+vis(118,-12,2.8);
}
function bielle() {
  return box(0,-7,100,14,M,B,1.3)+box(0,-4,100,3.4,G)+box(0,-4,100,1.5,C)+
    rep(2,i=>g(i?'translate(100 0) scale(-1 1)':'',box(0,-8.8,12,17.6,M)+box(2,-7,6,14,R,M,1.3)+
      box(6,-6,2,12,G)+box(9,-7,2,14,A)));
}
function poignet() {
  return p('M-45-14 32-23 55-6 51 16 9 35-19 29-50 9Z',M,B,2)+
    p('M-45-15 31-21 53-6 8 18-47 4Z',R,M,4)+
    p('M-44 8 8 21V31L-43 9Z',G)+p('M10 22 51-1V11L10 32Z',V)+
    oval(0,0,31,13,G,M,3)+oval(0,-4,28,10,C,M,3)+oval(0,-8,14,6,M)+
    box(-10,-22,20,16,G,M,3)+oval(0,-22,12,5,R,M,3)+
    box(-15,30,30,17,G,M,4)+box(-9,32,7,13,C)+box(21,19,11,13,M)+l('M26 31Q26 41 15 39',M,5)+
    rep(3,i=>oval(0,46+i*6,20+i*2,6,A,M,3))+
    p('M-16 59H16L30 66V69H-30V66Z',M)+l('M-22 65H22',R,2);
}
function piecesRobot() {
  return def('pivot',palier())+def('bielle',bielle())+def('bras',brasMoteur())+
    def('rotule',c(0,0,10,M,B,1.3)+c(0,0,7,G,M,2)+c(-2,-2,3,C))+
    def('chape',box(0,-8,100,16,M)+box(1,-5,98,5,R)+box(5,2,90,3,G));
}
function groupeBras(i) {
  const cote=i===0?'scale(1 -1)':'';
  return def('chaine'+i, def('haut'+i,g(cote,ref('bras')))+def('axe'+i,ref('chape'))+
    rep(2,j=>def('tige'+i+j,ref('bielle'))+def('debut'+i+j,ref('rotule'))+def('bout'+i+j,ref('rotule')))+
    def('coude'+i,at(0,0,ref('pivot'),0,.65)));
}
function robot() {
  return `<path id="gaine" fill="none" stroke="${M}" stroke-width="11"/>
    <path id="filet" fill="none" stroke="${R}" stroke-width="3"/>
    <path id="air" fill="none" stroke="${M}" stroke-width="4"/>`+
    def('broche',box(0,-8,100,16,M)+box(0,-5,98,7,G)+box(0,-4,98,3,C)+box(52,-10,9,20,M)+box(53,-8,6,16,R))+
    g('translate(90 2) scale(.84 .82)',carter())+groupeBras(1)+groupeBras(0)+
    def('epaule0',ref('pivot'))+def('epaule1',ref('pivot'))+
    def('charge','')+def('plateau',poignet())+
    groupeBras(2)+def('epaule2',ref('pivot'))+plaque();
}
