// Avant le premier affichage : julau.ai s'ouvre en noir, sauf choix explicite de l'atelier.
(() => {
  const racine = document.documentElement;
  try {
    if (localStorage.getItem('pinnai-theme') === 'atelier') racine.dataset.theme = 'atelier';
  } catch { /* La lecture des pages ne dépend pas du stockage. */ }
  document.addEventListener('DOMContentLoaded', () => {
    const bouton = document.getElementById('theme');
    bouton.innerHTML = `<svg aria-hidden="true" viewBox="0 0 24 24" class="ic"><path class="soleil" d="M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0ZM12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2"/><path class="lune" d="M20.5 14A9 9 0 1 1 10 3.5 7.5 7.5 0 0 0 20.5 14Z"/></svg>`;
    function indiquerTheme() { bouton.setAttribute('aria-pressed', String(racine.dataset.theme === 'noir')); }
    indiquerTheme();
    bouton.addEventListener('click', () => {
      racine.dataset.theme = racine.dataset.theme === 'noir' ? 'atelier' : 'noir';
      indiquerTheme();
      try { localStorage.setItem('pinnai-theme', racine.dataset.theme); } catch { /* Thème de cette page seulement. */ }
    });
    // Un double-clic hors serveur n'ouvre pas automatiquement le fichier d'index d'un dossier.
    if (location.protocol === 'file:') {
      for (const a of document.querySelectorAll('a[href$="/"]')) a.href += 'index.html';
    }
  });
})();
