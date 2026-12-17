(() => {
  const {spirale,departX,departY,pente,vrac,fond,place,rad,reception}=bol;
  const duree=14.4;
  const cuve=document.getElementById('vibreur');
  const tas=document.querySelectorAll('.fond');
  const arrivees=document.querySelectorAll('.arrivee');
  const pieces=[...document.querySelectorAll('.piece')].map(g=>({g,feuille:g.firstElementChild,modele:g.firstElementChild.getAttribute('href')}));
  const borne=x=>Math.max(0,Math.min(1,x));
  const doux=x=>x*x*(3-2*x);
  const lerp=(a,b,k)=>a+(b-a)*k;
  const pose=(el,tr)=>el.setAttribute('transform',tr);
  const tour=2*Math.PI;

  // Échantillonner par longueur de piste, pas par angle. Le pas d'avance est
  // constant même quand le rayon double et que les feuilles s'éloignent.
  const longueur=[0];
  for (let i=1;i<=500;i++) {
    const r=82+169*(i-.5)/500;
    longueur.push(longueur[i-1]+Math.hypot(169,r*rad(460),63)/500);
  }
  function position(mm) {
    let a=0,b=500;
    while (b-a>1) {
      const m=(a+b)>>1;
      if(longueur[m]<mm) a=m; else b=m;
    }
    return (a+(mm-longueur[a])/(longueur[b]-longueur[a]))/500;
  }
  const avanceRail=1.1;
  const sortie=longueur[500], bout=sortie+320/avanceRail;
  const rejet=longueur[442], vitesse=bout/(duree-.88);
  const [rx,ry]=spirale(.884,-5);
  const inclinaison=Math.atan(pente/.55);
  const tangente=u=>rad(-430+460*u)-Math.atan(169/(rad(460)*(82+169*u)));
  function documentAPlat(x,y,angle,k) {
    const c=Math.cos(angle)*k,s=Math.sin(angle)*k;
    return `matrix(${c} ${.55*s} ${-s} ${.55*c} ${x} ${y})`;
  }
  function piece({g,feuille,modele},i,temps,pas) {
    // À l'arrêt, on voit simultanément un rejet et un bon qui se dépose.
    const age=(temps+i*duree/pieces.length+.43)%duree;
    const distance=age*vitesse+pas;
    const deTravers=i%6===0;
    const depuisRejet=(distance-rejet)/vitesse;
    const chute=deTravers && depuisRejet>=0;
    const fRejet=depuisRejet/1.55;
    g.style.display=fRejet>=1 && chute ? 'none' : '';
    if(g.style.display) return;
    let original=modele, tr;
    if(chute) {
      // Le porte-à-faux fait basculer la feuille, qui se retourne en tombant.
      const f=fRejet;
      const x=rx+106*f-50*f*f,y=ry+40*f+139*f*f;
      const k=.698+.12*Math.sin(Math.PI*f)-.27*f*f;
      const bascule=1-.91*Math.sin(Math.PI*borne(f*1.84))**2;
      const angle=(tangente(.884)+1.25)*180/Math.PI+138*doux(f);
      tr=`translate(${x} ${y}) scale(1 ${.55+.45*Math.sin(f*Math.PI)}) rotate(${angle}) scale(${k*bascule} ${k})`;
      g.style.opacity=1-doux(borne((f-.78)/.22));
    } else if(distance<sortie) {
      const u=position(Math.max(0,distance));
      const [x,y]=spirale(u,-5*doux(borne((u-.84)/.04))*(deTravers?1:0));
      const angle=lerp(tangente(u),inclinaison,doux(borne((u-.97)/.03)));
      const orientation=deTravers ? 1.25 : .21*Math.sin(i*8.26)*(1-doux(borne((u-.45)/.38)));
      const taille=.53+.19*u;
      if(u>.943) original='#fiche';
      const correction=['#note','#texte','#tableau'].includes(original)?Math.PI/2:0;
      tr=documentAPlat(x,y,angle+orientation+correction,original==='#fiche'?1:taille);
      g.style.opacity=doux(borne(age/.31));
    } else if(distance<bout) {
      const avance=(distance-sortie)*avanceRail;
      original='#fiche';
      tr=documentAPlat(departX+avance,departY+pente*avance,inclinaison,1);
    } else {
      // La feuille se déplie au bout de la goulotte et prend exactement
      // la projection et le repérage du bon déjà sur la pile.
      const f=borne((distance-bout)/(vitesse*.88)), k=doux(borne((f-.15)/.76));
      original='#bon';
      const x=lerp(departX+320,reception.x,f)+9*Math.sin(Math.PI*f);
      const y=lerp(departY+pente*320,reception.y,.35*f+.65*f*f);
      tr=`matrix(${lerp(.282,.92*reception.k,k)} ${lerp(.075,.244*reception.k,k)} ${lerp(-.14,-.6*reception.k,k)} ${lerp(.155,.402*reception.k,k)} ${x} ${y})`;
    }
    if(feuille.getAttribute('href')!==original) feuille.setAttribute('href',original);
    pose(g,tr);
  }

  function cycle(temps) {
    // Petite torsion sur les lames. Les pieds et le régulateur restent fixes.
    const phase=tour*temps/duree*86, secousse=Math.sin(phase);
    pose(cuve,`translate(${secousse*.76} ${-.42*Math.cos(phase)})`);
    tas.forEach((el,i)=>{
      const [,x,y,a]=fond[i];
      pose(el,place(x+1.35*secousse,y-Math.abs(2.4*Math.sin(phase+i)),a+2.6*Math.sin(phase+i),.55));
    });
    pieces.forEach((el,i)=>piece(el,i,temps,1.1*secousse));
    arrivees.forEach((el,i)=>{
      const [,x,y,a,k]=vrac[i];
      const age=(temps+(i*7%vrac.length)*duree/vrac.length+.8)%duree;
      const balancement=tour*(age/duree*3+i/5);
      const f=doux(borne((age-12.5)/1.9));
      const gauche=x+7*Math.sin(balancement), haut=y+6*Math.cos(balancement);
      // L'éventail passe au-dessus de la lèvre, puis plonge au fond de la cuve.
      const dx=lerp(gauche,431,f);
      const dy=lerp(haut,334,f)-4*f*(1-f)*(haut*.5-65);
      pose(el,place(dx,dy,a+5*Math.sin(balancement)+f*(i%2?-134:113),lerp(k,.49,f)*(.76+.24*doux(borne(age/.66)))));
      el.style.opacity=doux(borne(age/.48))*(1-doux(borne((f-.87)/.13)));
    });
  }

  const reduit=matchMedia('(prefers-reduced-motion: reduce)');
  const bouton=document.getElementById('pause');
  let arret=false, debut, image, temps=0;
  function dessiner(now) {
    if(debut===undefined) debut=now-1000*temps;
    temps=((now-debut)/1000)%duree;
    cycle(temps);
    image=requestAnimationFrame(dessiner);
  }
  function lecture() {
    cancelAnimationFrame(image);
    debut=undefined;
    bouton.hidden=reduit.matches;
    if(reduit.matches) cycle(0);
    else if(!arret && !document.hidden) image=requestAnimationFrame(dessiner);
  }
  bouton.onclick=()=>{
    arret=!arret;
    bouton.classList.toggle('pause',arret);
    bouton.title=arret?"Reprendre l'animation":"Mettre l'animation en pause";
    bouton.setAttribute('aria-label',bouton.title);
    lecture();
  };
  reduit.addEventListener('change',lecture);
  document.addEventListener('visibilitychange',lecture);
  cycle(0);
  lecture();
})();
