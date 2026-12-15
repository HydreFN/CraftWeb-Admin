// Point d'entrée : Ombrelune
import { Game } from './game.js';

const game = new Game();
game.boot().catch((e) => {
  console.error(e);
  const t = document.getElementById('ldTxt');
  if (t) t.textContent = 'Le grimoire refuse de s’ouvrir : ' + (e && e.message ? e.message : e) + '. Essayez de recharger la page, ou de baisser la qualité graphique.';
});
