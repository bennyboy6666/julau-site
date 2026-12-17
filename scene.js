(() => {
  const scenes = ['v8-02', 'v7-03', 'v8-04', 'v8-05', 'v8-06', 'v8-08'];
  function choisir() {
    const demande = new URLSearchParams(location.search).get('scene');
    if (scenes.includes(demande)) return demande;
    try {
      const index = Number(localStorage.getItem('julau-scene')) || 0;
      const id = scenes[index] || scenes[0];
      localStorage.setItem('julau-scene', (scenes.indexOf(id) + 1) % scenes.length);
      return id;
    } catch {
      return scenes[0];
    }
  }

  // Le cadrage mobile est connu avant le premier rendu, même si le dessin tarde.
  document.documentElement.dataset.scene = choisir();
})();

document.addEventListener('DOMContentLoaded', () => {
  const racine = document.documentElement;
  const cadre = document.querySelector('#scene');
  const theme = document.querySelector('#theme');
  const pause = document.querySelector('#pause');
  const anglais = racine.lang.startsWith('en');
  const suspendre = pause.getAttribute('aria-label');
  const relancer = anglais ? 'Play the animation' : "Relancer l'animation";

  function traduireScene(page) {
    page.documentElement.lang = racine.lang;
    // Traduire les matrices avant affichage. Les cycles ne font que déplacer leurs <use>.
    // Traiter chaque nœud séparément pour conserver la seconde ligne des <tspan>.
    const textes = page.createTreeWalker(page.body, NodeFilter.SHOW_TEXT);
    while (textes.nextNode()) {
      const noeud = textes.currentNode;
      const cle = noeud.data.trim();
      if (!Object.hasOwn(etiquettesScene, cle)) continue;
      const parent = noeud.parentElement;
      // Sur les feuilles sans textLength, les mots anglais doivent tenir à côté du dessin.
      if ((cle === 'Plans' || cle === 'Bon de') && !parent.hasAttribute('textLength')) {
        const taille = parseFloat(page.defaultView.getComputedStyle(parent).fontSize);
        parent.style.fontSize = taille * (cle === 'Plans' ? .6 : .7) + 'px';
      }
      noeud.data = noeud.data.replace(cle, etiquettesScene[cle]);
    }
    page.title = page.querySelector('figure svg title')?.textContent || cadre.title;
    for (const element of page.querySelectorAll('figure[aria-label], figure svg[aria-label]')) {
      element.setAttribute('aria-label', page.title);
    }
    const boutonTheme = page.getElementById('theme');
    boutonTheme.title = boutonTheme.ariaLabel = theme.ariaLabel;
  }

  function appliquerTheme() {
    const mode = racine.dataset.theme;
    theme.setAttribute('aria-pressed', mode === 'noir');
    cadre.contentDocument.documentElement.dataset.theme = mode;
  }
  theme.addEventListener('click', () => {
    racine.dataset.theme = racine.dataset.theme === 'noir' ? 'atelier' : 'noir';
    appliquerTheme();
    try { localStorage.setItem('pinnai-theme', racine.dataset.theme); } catch {}
  });
  appliquerTheme();

  // Chaque dossier reste une page autonome. Seule sa figure occupe la fenêtre.
  cadre.addEventListener('load', () => {
    const page = cadre.contentDocument;
    const style = page.createElement('style');
    style.textContent = `
      /* Même schéma natif que le parent pour garder le papier transparent. */
      :root[data-theme] { color-scheme:normal }
      :root, :root body, :root body main, :root body main figure {
        display:block; width:100%; height:100%; max-width:none; min-height:0;
        margin:0; padding:0; background:transparent; overflow:hidden;
      }
      body::before, header, main > :not(figure), figure > :not(svg) { display:none }
      body::after { mask-image:radial-gradient(ellipse closest-side, currentColor 70%, transparent 100%) }
      /* Les originaux débordent parfois dans la marge mobile de leur propre page. */
      figure > svg { display:block; width:100% !important; height:100% !important; margin:0 !important }
    `;
    page.head.append(style);
    appliquerTheme();
    const commande = page.getElementById('pause');
    if (anglais) {
      traduireScene(page);
      commande.title = commande.ariaLabel = suspendre;
    }
    pause.disabled = false;
    pause.onclick = () => {
      commande.click();
      const arret = pause.getAttribute('aria-pressed') !== 'true';
      pause.setAttribute('aria-pressed', arret);
      pause.setAttribute('aria-label', arret ? relancer : suspendre);
      if (anglais) commande.title = commande.ariaLabel = pause.ariaLabel;
    };
    cadre.classList.add('pret');
  });
  cadre.src = `${anglais ? '../' : ''}scenes/${racine.dataset.scene}/index.html`;
});
