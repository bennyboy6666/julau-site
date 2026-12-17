// Les ensembles fixes. Les dessins partagent la même ligne de sol, à 684.
function patin(x,y) {
  return g(x,y,p('M-10-30H10V-11L26-6V2H-26V-6L-10-11Z',I,I,2)+
    l('M-23-4H22M-6-25V-10M-2-25V-10',P,2)+p('M-13-21H13V-14H-13Z',P,I,2)+p('M3-21H12V-14H3Z',fort));
}
function pied(x) {
  return g(x,0,patin(0,680)+p('M-18 568H19V656H-18Z',P,I,3)+p('M4 576H19V655H4Z',fort)+
    l('M-13 583V651M-8 583V651M3 583V655',I,2)+p('M-22 639H22V654H-22Z',I,I,2)+l('M-18 646H16',P,2));
}
function socle() {
  const pieds = patin(399,688)+patin(615,688)+patin(661,668);
  const embase = p('M355 635 414 599H696L642 639Z',M,I,3.5)+p('M355 635 414 599H696L642 639Z',fort)+
    p('M355 635H644L696 599V631L644 667H355Z',I,I,3)+l('M360 641H642L692 607M360 660H642L692 625',P,2.5)+
    p('M649 643 690 613V622L649 651Z',clair)+rep(4,i=>use('ecrou',385+75*i,650,'scale(.55)'));
  const bati = p('M379 631V615L399 603 418 552V519H606L630 604 647 614V631Z',P,I,4)+
    p('M379 631V615L399 603 418 552V522H443L420 617H605L584 533H609L630 604 647 614V631Z',fort)+
    p('M380 621H646V632H380ZM593 538H612L635 611H615Z')+
    l('M384 615H641M393 627H631',I,2)+l('M414 606 432 548M604 568 619 611',P,3)+
    use('ecrou',404,614,'scale(.85)')+use('ecrou',628,614,'scale(.85)');
  const tourelle = p('M412 493H614L624 523V541C618 561 408 561 402 541V523Z',I,I,3)+
    o(513,522,111,16,P,I,3)+o(513,520,105,14,fin,I,2)+l('M404 530C417 550 614 550 622 529',P,2)+
    p('M422 489H604V516C604 534 422 534 422 516Z',P,I,3)+
    p('M536 490H604V516Q599 524 536 528Z',fort)+l('M423 508C445 523 589 523 604 508',I,2.7)+
    p('M430 501V426Q436 373 497 369H533Q591 377 596 425V501C587 519 436 518 430 501Z',M,I,4)+
    p('M432 494V438L467 459V505ZM552 509 578 431H595V500Z',fort)+
    rep(5,i=>l(`M${438+6*i} 455v42`,I,2));
  return pieds+embase+bati+tourelle+g(513,585,plaque(0,0),'scale(1.2)');
}

function camera() {
  const support = p('M26 533V173L45 161H160V193H58V532Z',M,I,3.5)+
    p('M26 173 45 161H160V173ZM46 185H58V532H46Z',fort)+p('M56 191H100L56 244Z',fin,I,3)+
    l('M31 178H134M31 186H115M32 193v321M38 193v321M45 193v321',I,2)+
    p('M20 248H62V273H20ZM20 416H62V439H20Z',P,I,3)+rep(4,i=>use('vis',30+21*(i%2),i<2?260:428,'scale(.7)'))+
    use('vis',39,184)+use('vis',74,188,'scale(.8)');
  const fil = 'M24 472C-2 432 15 292 13 205C10 117 96 140 109 174';
  const cable = l(fil,I,8)+l(fil,P,2,'stroke-dasharray="2 4"')+l('M18 345V192C18 136 70 137 89 170',I,3);
  const objectif = g(0,0,p('M-18-6H18V3C18 17-18 17-18 3Z',I,I,3)+o(0,3,16,11,P,I,2)+
    o(0,5,13,9,A,I,2)+o(0,6,9,7,I)+o(-3,4,3.5,2.1,P)+o(4,9,2,1.5,P));
  const boitier = p('M90 190 109 178H237L246 189V223L230 238H88Z',I,I,3)+
    p('M90 190 109 178H237L224 190Z',P,I,2)+p('M227 193 242 185V222L227 234Z',clair)+
    p('M85 185H226V222H85Z',P,I,3.5)+p('M86 204H225V222H86Z',fin)+
    l('M91 217H220M92 190H219',I,1.8)+rep(6,i=>l(`M${109+i*6} 195v13`,I,3.2))+
    p('M151 192H207V216H151Z',I)+c(160,204,4,A)+l('M174 198v12M182 198v12M190 198v12M198 198v12',P,2)+
    use('vis',96,195,'scale(.68)')+use('vis',216,195,'scale(.68)')+
    p('M106 167H119V185H106ZM134 169H145V185H134Z',I,I,2)+l('M106 175H119M135 177H145',P,2)+
    g(111,230,objectif)+g(200,230,objectif)+p('M138 226H175V242H138Z',P,I,3)+p('M143 230H170V238H143Z',A,I,1.8)+
    l('M147 234H166',P,2);
  return support+cable+boitier;
}

function fondDuBac() {
  const fond = p('M14 523 72 469H352L307 528Z',I,I,5)+l('M21 522 75 475H344L305 524',P,2);
  const vrac = [
    ['photo',101,389,1.1,-32], ['tableur',246,465,1.1,27], ['dossier',295,458,1.15,-34],
    ['feuillet',71,439,1.3,-29], ['dossier',212,502,1.22,11], ['tableur',178,410,1.14,20],
    ['photo',171,482,1.16,-12], ['feuillet',303,506,1.16,30], ['dossier',93,504,1.35,22]
  ];
  return fond+sym('pile',vrac.map(([id,x,y,k,a])=>use(id,x,y,`rotate(${a}) scale(${k})`)).join(''));
}
function bac() {
  const cuve = p('M23 539H306L344 501 331 640 301 671H38Z',P,I,4)+
    p('M300 546 344 502 331 640 301 671Z')+p('M309 551 337 520 327 635 304 658Z',clair)+
    p('M36 563H293V656H45Z',M,I,2)+p('M36 563H293V598H39Z',fin)+
    p('M36 563H293V579H39Z',fort)+p('M46 648H291V657H46Z',fort)+
    rep(6,i=>g([51,81,111,207,237,267][i],0,p('M-6 557H8L10 649H-2Z',P,I,2)+p('M4 557H8L10 649H6Z')))+
    p('M113 558 122 595H197L204 558Z',P,I,2.4)+p('M127 567H190V583H127Z',I,I,3)+l('M130 580H187',P,2)+
    l('M41 664H295M298 557V662',I,2.8)+l('M315 549 310 640M330 532 322 635',P,3)+
    p('M46 669H102V680H46ZM236 669H292V680H236Z',I,I,3);
  const rebord = p('M13 521H306L351 474V505L306 553H13Z',P,I,4)+
    p('M14 536H304L351 489V505L306 553H13Z',fort)+p('M306 522 350 476V505L306 551Z')+
    l('M18 530H301M18 547H302',I,2.2)+l('M310 532 348 490',P,2.2)+
    p('M120 521H202V551H120Z',I)+rep(5,i=>p(`M${126+14*i} 546l9-20h7l-9 20Z`,P));
  return cuve+rebord;
}

function convoyeur() {
  const chassis = pied(703)+pied(1295)+p('M705 611H1299V628H705Z',P,I,3)+
    l('M710 622H1294',I,4)+use('ecrou',722,618,'scale(.5)')+use('ecrou',1270,618,'scale(.5)')+
    p('M635 572 682 526 758 573 703 630Z',I)+p('M670 478H1376L1344 550H615Z',M,I,4)+
    p('M672 482H1372L1344 545H623Z',fort)+rep(6,i=>l(`M${664+i*140} 482l-31 61`,P,3))+
    p('M635 542H1343C1381 542 1381 598 1343 598H635C601 598 601 542 635 542Z',I,I,3)+
    p('M650 548H1342V592H650Z',P)+p('M650 576H1342V591H650Z',fin)+
    l('M655 554H1336M661 584H1336',I,2.4)+rep(14,i=>use('vis',686+i*47,569,'scale(.87)'));
  const galet = c(0,0,28,I,P,2)+c(0,0,23,clair)+c(0,0,19,M,I,2)+c(0,0,12,A,I,2)+
    angle(4,()=>c(16,0,2.5,I))+use('ecrou',0,0,'scale(.71)');
  const moteur = p('M632 577 664 589H756Q772 603 756 632H666Z',P,I,3)+
    p('M673 603V622L757 632V611Z',fort)+rep(5,i=>l(`M690 ${593+i*7}h65`,I,2.6))+
    p('M671 552H715L722 560V587H670Z',M,I,3)+use('vis',710,563,'scale(.6)')+
    p('M626 557H683L705 580V633L692 642H638L625 627Z',M,I,3)+
    p('M681 563 703 582V634L693 640V583Z',fort)+c(657,605,31,P,I,3)+c(657,605,25,fin,I,2)+
    c(657,605,18,I)+use('ecrou',657,605,'scale(1.1)')+use('vis',640,571)+use('vis',685,628)+
    l('M755 595V628M763 597V626',I,3);
  return chassis+g(1344,570,sym('galet',galet))+moteur;
}
