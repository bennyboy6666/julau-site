/* Les trois postes de « Par où commencer ? ». Le trait « trace » est celui que suit la pointe du crayon. */
(() => {
  const p = (d, c='') => `<path class="${c}" d="${d}"/>`;
  const g = (x,y,part,s=1,r=0) => `<g transform="translate(${x} ${y}) scale(${s}) rotate(${r})">${part}</g>`;
  const cercle = (x,y,r,c='') => `<circle class="${c}" cx="${x}" cy="${y}" r="${r}"/>`;
  const boite = (x,y,w,h,c='papier') => `<rect class="${c}" x="${x}" y="${y}" width="${w}" height="${h}"/>`;
  const ligne = d => p(d,'accent trace');
  const repete = (n,dessin) => Array.from({length:n},(_,i)=>dessin(i)).join('');
  const coche = (x,y,s=1) => g(x,y,cercle(0,0,16,'papier')+ligne('M-8 0l6 6 11-13'),s);
  const papier = (x,y,s=1,r=0) => g(x,y,p('M-27-34h40l14 14v54h-54ZM13-34v14h14','papier')+p('M-17-13h19m-19 10h34m-34 8h34m-34 8h19m-19 8h27','fin-trait'),s,r);
  const loupe = (x,y,s=1) => g(x,y,p('M12 18l29 29 6-6-29-29Z','fond')+cercle(0,0,23,'papier')+cercle(0,0,18,'fin-trait')+p('M-13-2q1-9 10-11','accent'),s);
  const telephone = (x,y,contenu,s=1) => g(x,y,boite(-33,-64,66,128,'fond')+boite(-28,-53,56,100)+p('M-6-58H6')+cercle(0,55,3)+contenu,s);
  const axe = p('M-79 0H79M0-79V79','axe');
  const roue = cercle(0,0,60)+cercle(0,0,54,'fin-trait')+cercle(0,0,23)+cercle(0,0,15)+cercle(0,0,39,'axe')+repete(6,i=>g(0,0,cercle(0,-39,8)+p('M0-51v24m-12-12h24','axe'),1,i*60))+axe;
  const nuage = p('M-27-14h44v26h-26l-10 10V12h-8Z','papier')+p('M-20-5h29m-29 8H2');
  const postes = {
    appel: telephone(48,69,p('M-17-26h9l4 12-6 6Q-5 2 5 6l6-6 12 4v8C8 25-26-10-17-26Z','fort')+p('M-14 34H14','fin-trait'),.87)+g(101,41,nuage,1.14)+ligne('M76 85h27l12-12'),
    choix: papier(55,70,1.48,-6)+loupe(77,68,1.28)+ligne('M67 68l7 7 14-15'),
    projet: boite(11,23,113,91)+boite(16,28,103,81,'fin-trait')+g(62,68,roue,.47)+p('M93 109V97h26m-13 0v12')+coche(116,33,1.12)
  };
  for (const el of document.querySelectorAll('[data-poste]')) {
    el.innerHTML = `<svg class="gravure" viewBox="0 0 140 140" aria-hidden="true">${postes[el.dataset.poste]}</svg>`;
  }
})();
