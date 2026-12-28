const formulaire = document.querySelector('#formulaire');
const saisie = document.querySelector('#saisie');
const erreur = document.querySelector('#erreur');
const liste = document.querySelector('#liste');
const compteur = document.querySelector('#compteur');
const boutonsFiltre = document.querySelectorAll('[data-filtre]');

let taches = JSON.parse(localStorage.getItem('taches')) || [];
let filtre = 'toutes';

function sauvegarder() {
  localStorage.setItem('taches', JSON.stringify(taches));
  afficher();
}

function creerBouton(texte, action) {
  const bouton = document.createElement('button');
  bouton.type = 'button';
  bouton.textContent = texte;
  bouton.addEventListener('click', action);
  return bouton;
}

function afficher() {
  liste.textContent = '';
  const visibles = taches.filter((tache) =>
    filtre === 'toutes' || (filtre === 'terminees') === tache.terminee);

  visibles.forEach((tache) => {
    const element = document.createElement('li');
    const etiquette = document.createElement('label');
    const caseACocher = document.createElement('input');
    const texte = document.createElement('span');

    caseACocher.type = 'checkbox';
    caseACocher.checked = tache.terminee;
    caseACocher.addEventListener('change', () => {
      tache.terminee = caseACocher.checked;
      sauvegarder();
    });
    texte.textContent = tache.texte;
    etiquette.append(caseACocher, texte);

    const modifier = creerBouton('Modifier', () => {
      const nouveau = prompt('Modifier la tâche', tache.texte);
      if (nouveau && nouveau.trim()) {
        tache.texte = nouveau.trim();
        sauvegarder();
      }
    });
    const supprimer = creerBouton('Supprimer', () => {
      taches = taches.filter((autre) => autre !== tache);
      sauvegarder();
    });

    element.append(etiquette, modifier, supprimer);
    liste.append(element);
  });

  const restantes = taches.filter((tache) => !tache.terminee).length;
  compteur.textContent = `Tâches restantes : ${restantes}`;
}

formulaire.addEventListener('submit', (event) => {
  event.preventDefault();
  const texte = saisie.value.trim();
  if (!texte) {
    erreur.textContent = 'Écrivez une tâche avant de l’ajouter.';
    return;
  }
  erreur.textContent = '';
  taches.push({ texte, terminee: false });
  saisie.value = '';
  sauvegarder();
});

boutonsFiltre.forEach((bouton) => {
  bouton.addEventListener('click', () => {
    filtre = bouton.dataset.filtre;
    boutonsFiltre.forEach((b) => b.setAttribute('aria-pressed', b === bouton));
    afficher();
  });
});

afficher();
