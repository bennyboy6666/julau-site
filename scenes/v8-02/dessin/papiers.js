// Matrices des pièces de papier. Même format de sortie, mais chaque épreuve porte son propre dessin.
const lettre = p('M-42-26H42V26H-42Z',I,I,4)+p('M-45-30H39V22H-45Z',P,I,3)+
  p('M-44-28 39-28 39 21H-44Z',A)+p('M-44-28 39-28 39 21Z',points)+
  l('M-44 21-11-6M39 21 6-6',I,2.2)+p('M-44-28-6 4Q-3 7 1 4L39-28Z',P,I,2.5)+
  p('M-41-28-3 0 35-28Z',A)+l('M-41-27H37',P,2);
const feuillet = p('M-27-36H14L31-20V40H-27Z',I,I,3)+p('M-32-40H11L28-23V36H-32Z',P,I,3)+
  p('M11-40V-23H28Z',fin,I,2)+l('M-23-23H2',A,6)+l('M-23-11H17M-23-4H12M-23 3H17M-23 10H4M-23 23H16',I,2.7);
const dossier = p('M-47-28H-15L-5-18H42V29H-47Z',I,I,3)+p('M-38-18 28-31 40 24-28 27Z',P,I,2)+
  p('M-30-25H37V24H-30Z',P,I,2)+l('M-22-18H15',I,2)+p('M-49-9H46L42 30H-47Z',P,I,3)+
  p('M-48-8H46L42 29H-47Z',fin)+p('M-40-3H-9V7H-40Z',A,I,1.8);
const tableur = p('M-39-31H39V32H-39Z',P,I,3)+p('M-36-29H37V-17H-36Z',A)+
  l('M-38-16H37M-38-5H37M-38 6H37M-38 17H37M-12-16V31M14-16V31',I,1.7)+
  p('M-36-14H-14V29H-36ZM-10-3H12V5H-10ZM16 8H35V15H16Z',fort);
const erp = rep(3,i=>g(0,20-i*20,p('M-32-9V8C-32 24 32 24 32 8V-9Z',P,I,3)+
  p('M6 16V-4L32-9V8Q30 16 6 16Z',fort)+l('M21-7V14',I,5)+o(0,-9,32,10,i===2?A:P,I,3)+c(-22,6,2.6)));
matrices.innerHTML += sym('lettre',lettre)+sym('feuillet',feuillet)+sym('dossier',dossier)+sym('tableur',tableur)+sym('erp',erp);

const photo = p('M-41-34H41V34H-41Z',P,I,3)+p('M-33-26H33V18H-33Z',fin,I,2)+c(15,-12,8,A)+
  p('M-33 5-14-13 5 5 12-1 33 16H-33Z',I)+l('M-23 1-14-8-6 1',P,2);
const bord = 'M-62-76H40L62-54V76H-62Z';
const papier = g(5,5,p(bord,I,I,3))+p(bord,P,I,3.6)+p('M40-76V-54H62Z',fin,I,2.5)+
  l('M-56-70H34M56-49V70H-56V-70',I,1.1);
function source(type) {
  return papier+l('M-45-53H8M-45-45H27M-45 47H41M-45 55H22',I,3)+
    use(type,0,1,`scale(${type==='lettre'?1.12:1.21})`);
}
function sortie(titre, motif) {
  const lignes = titre==='Bon de commande' ? ['Bon de','commande'] : [titre];
  const bas = lignes.length===2 ? 5 : -24;
  const entete = lignes.map((texte,i)=>{
    const largeur = {Plans:69,'Bon de':83,Facture:101}[texte] || 110;
    return `<text class="intitule" x="-55" y="${-35+i*31}" fill="${I}" textLength="${largeur}" lengthAdjust="spacingAndGlyphs">${texte}</text>`;
  }).join('');
  const page = 'M-62-76H51L62-62V76H-62Z';
  return g(4,5,p(page,I,I,3))+p(page,P,I,3)+p('M51-76V-62H62Z',fin,I,1.8)+
    entete+l(`M-55 ${bas}H55`,I,2)+l(`M-55 ${bas}H-17`,A,5)+motif;
}
const plan = g(0,12,c(0,0,36,M,I,2.6)+c(0,0,32,'none',I,1.2)+c(0,0,20,fort,I,2)+c(0,0,14,P,I,2)+
  angle(6,()=>c(0,-26,3.6,P,I,1.8),30)+l('M-46 0H46M0-40V40',A,1.9,'stroke-dasharray="9 2 2 2"'))+
  l('M-53 59H55M-18 59V70M20 59V70',I,2)+l('M-50 65H-28',A,3);
const facture = p('M-46-21H46V-6H-46Z')+l('M-41-14H-13M17-14H38',P,2.5)+
  l('M-46-7V37H46V-7M9-7V37M-46 8H46M-46 23H46',I,1.8)+
  rep(3,i=>l(`M-41 ${i*15}h${[31,41,23][i]}M17 ${i*15}H39`,I,3))+l('M-42 53H-12',I,2.4)+l('M10 53H46',A,6);
const rapport = rep(5,i=>p(`M${-44+i*19} 29v-${[21,33,24,50,44][i]}h12V29Z`,i===3?A:fort,I,1.7))+
  l('M-48 30H47M-45 43H46M-45 51H46M-45 59H14',I,2.7);
const soumission = l('M-48-9H15M-48 0H-8',I,3)+p('M-48 12H48V19H-48Z')+
  l('M-48 20V42H48V20M-48 31H48M15 20V42',I,2)+l('M-48 56H-16',I,3)+
  l('M0 61Q26 33 13 59L27 51 26 58 47 54',A,3);
const commande = l('M-46 20H14M-46 30H-8',I,3)+p('M-46 41H46V64H-46Z',P,I,2)+
  rep(14,i=>l(`M${-41+6.2*i} 44v17`,I,[2,4,1,3][i%4]));
const documents = [['Rapport',rapport],['Bon de commande',commande],['Facture',facture],
  ['Soumission',soumission],['Plans',g(0,4,plan,'scale(.93)')]];
matrices.innerHTML += sym('photo',photo)+sym('entrée0',source('lettre'))+sym('entrée1',source('tableur'))+sym('entrée2',source('photo'))+
  documents.map(([titre,dessin],i)=>sym('sortie'+i,sortie(titre,dessin))).join('');
