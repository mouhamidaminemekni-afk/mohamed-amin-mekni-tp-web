const boutonMenu = document.querySelector('#bouton-menu');
const menu = document.querySelector('#menu-principal');

function fermerMenu() {
  menu.classList.remove('ouvert');
  boutonMenu.setAttribute('aria-expanded', 'false');
  boutonMenu.setAttribute('aria-label', 'Ouvrir le menu');
  boutonMenu.textContent = '☰ Menu';
}

boutonMenu.addEventListener('click', () => {
  const ouvert = menu.classList.toggle('ouvert');
  boutonMenu.setAttribute('aria-expanded', String(ouvert));
  boutonMenu.setAttribute('aria-label', ouvert ? 'Fermer le menu' : 'Ouvrir le menu');
  boutonMenu.textContent = ouvert ? '✕ Fermer' : '☰ Menu';
});

menu.querySelectorAll('a').forEach((lien) => lien.addEventListener('click', fermerMenu));
document.addEventListener('keydown', (evenement) => {
  if (evenement.key === 'Escape') {
    fermerMenu();
  }
});

const formulaire = document.querySelector('#formulaire-reservation');
const confirmation = document.querySelector('#confirmation');
const champNom = document.querySelector('#reservation-nom');
const champDate = document.querySelector('#reservation-date');
const champPersonnes = document.querySelector('#reservation-personnes');
const champs = [champNom, champDate, champPersonnes];

const aujourdHui = new Date();
const dateAujourdHui = `${aujourdHui.getFullYear()}-${String(aujourdHui.getMonth() + 1).padStart(2, '0')}-${String(aujourdHui.getDate()).padStart(2, '0')}`;
champDate.min = dateAujourdHui;

function afficherErreur(champ, message) {
  const identifiant = champ.id.replace('reservation-', '');
  document.querySelector(`#erreur-${identifiant}`).textContent = message;
  champ.classList.toggle('invalide', message !== '');
  champ.setAttribute('aria-invalid', String(message !== ''));
}

function validerChamp(champ) {
  const valeur = champ.value.trim();
  let message = '';

  if (champ.id === 'reservation-nom' && valeur.length < 2) {
    message = 'Entrez votre nom (2 caractères minimum).';
  }

  if (champ.id === 'reservation-date') {
    if (valeur === '') {
      message = 'Choisissez une date de réservation.';
    } else if (valeur < dateAujourdHui) {
      message = 'La date ne peut pas être dans le passé.';
    }
  }

  if (champ.id === 'reservation-personnes') {
    const nombre = Number(valeur);
    if (valeur === '' || !Number.isInteger(nombre)) {
      message = 'Entrez un nombre entier de personnes.';
    } else if (nombre < 1 || nombre > 12) {
      message = 'Le nombre de personnes doit être entre 1 et 12.';
    }
  }

  afficherErreur(champ, message);
  return message === '';
}

champs.forEach((champ) => {
  champ.addEventListener('input', () => {

    if (champ.classList.contains('invalide')) {
      validerChamp(champ);
    }
  });
});

formulaire.addEventListener('submit', (evenement) => {
  evenement.preventDefault();
  const resultats = champs.map(validerChamp);
  const indexInvalide = resultats.indexOf(false);

  if (indexInvalide !== -1) {
    confirmation.textContent = '';
    champs[indexInvalide].focus();
    return;
  }

  const dateLisible = new Date(`${champDate.value}T00:00:00`).toLocaleDateString('fr-FR', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
  const personnes = Number(champPersonnes.value);
  const nom = champNom.value.trim();

  confirmation.textContent = `Merci ${nom} ! Votre table de ${personnes} ${personnes > 1 ? 'personnes' : 'personne'} est réservée le ${dateLisible}. Nous vous rappelons pour confirmer.`;
  formulaire.reset();
  champs.forEach((champ) => {
    champ.classList.remove('invalide');
    afficherErreur(champ, '');
  });
});
