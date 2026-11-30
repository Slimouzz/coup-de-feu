// Compteur de visites du site (GoatCounter) : sans cookie, sans donnée personnelle, donc sans bandeau à accepter.
// Il compte les pages vues et les clics sur les boutons marqués data-goatcounter-click (« Essayer gratuitement », Google Play…).
// Le jeu lui-même (dossier jouer/) n'est PAS mesuré : ce fichier n'y est pas chargé.
// Pour brancher le compteur : mettre ci-dessous le code choisi à l'inscription (l'adresse du tableau de bord est https://CODE.goatcounter.com).
// Tant que le code est vide, rien n'est chargé ni envoyé.
(function () {
  var CODE = 'coupdefeu';
  if (!CODE) return;
  if (navigator.doNotTrack === '1' || window.doNotTrack === '1') return; // le visiteur a demandé à ne pas être suivi : on respecte
  var s = document.createElement('script');
  s.async = true; s.src = 'https://gc.zgo.at/count.js';
  s.setAttribute('data-goatcounter', 'https://' + CODE + '.goatcounter.com/count');
  document.head.appendChild(s);
})();
