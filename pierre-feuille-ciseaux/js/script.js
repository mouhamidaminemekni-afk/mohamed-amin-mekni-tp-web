const choixPossibles = ['pierre', 'feuille', 'ciseaux'];

const bat = { pierre: 'ciseaux', feuille: 'pierre', ciseaux: 'feuille' };

const boutons = document.querySelectorAll('[data-choix]');
const resultat = document.querySelector('#resultat');
const affichageJoueur = document.querySelector('#joueur');
const affichageOrdinateur = document.querySelector('#ordinateur');
const historique = document.querySelector('#historique');
let scoreJoueur = 0;
let scoreOrdinateur = 0;

function actualiser(message) {
  resultat.textContent = message;
  affichageJoueur.textContent = scoreJoueur;
  affichageOrdinateur.textContent = scoreOrdinateur;
}

function jouer(joueur) {
  const ordinateur = choixPossibles[Math.floor(Math.random() * 3)];
  let issue = 'Égalité';
  if (bat[joueur] === ordinateur) {
    issue = 'Gagné';
    scoreJoueur += 1;
  } else if (joueur !== ordinateur) {
    issue = 'Perdu';
    scoreOrdinateur += 1;
  }
  const manche = `${issue} : ${joueur} contre ${ordinateur}`;
  const ligne = document.createElement('li');
  ligne.textContent = manche;
  historique.prepend(ligne);
  actualiser(manche);

  if (scoreJoueur === 5 || scoreOrdinateur === 5) {
    actualiser(scoreJoueur === 5 ? 'Vous remportez la partie !' : 'L’ordinateur remporte la partie.');
    boutons.forEach((bouton) => { bouton.disabled = true; });
  }

  resultat.classList.remove('anime');
  void resultat.offsetWidth;
  resultat.classList.add('anime');
}

boutons.forEach((bouton) => {
  bouton.addEventListener('click', () => jouer(bouton.dataset.choix));
});

document.querySelector('#rejouer').addEventListener('click', () => {
  scoreJoueur = 0;
  scoreOrdinateur = 0;
  historique.textContent = '';
  boutons.forEach((bouton) => { bouton.disabled = false; });
  actualiser('Faites votre choix.');
});
