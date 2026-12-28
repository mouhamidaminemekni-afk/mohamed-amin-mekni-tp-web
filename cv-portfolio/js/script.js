const racine = document.documentElement;
const basculeTheme = document.querySelector('#bascule-theme');
const retourHaut = document.querySelector('#retour-haut');
const listeCompetences = document.querySelector('.competences');
const sectionCompetences = document.querySelector('#competences');
const formulaire = document.querySelector('#formulaire-contact');
const confirmation = document.querySelector('#confirmation');
const emailValide = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function appliquerTheme(sombre) {
  racine.classList.toggle('sombre', sombre);
  basculeTheme.setAttribute('aria-pressed', String(sombre));
  basculeTheme.textContent = sombre ? '☀️ Mode clair' : '🌙 Mode sombre';
  basculeTheme.setAttribute('aria-label', sombre ? 'Activer le mode clair' : 'Activer le mode sombre');
}

appliquerTheme(localStorage.getItem('theme') === 'sombre');

basculeTheme.addEventListener('click', () => {
  const sombre = !racine.classList.contains('sombre');
  appliquerTheme(sombre);
  localStorage.setItem('theme', sombre ? 'sombre' : 'clair');
});

if ('IntersectionObserver' in window) {
  const observateur = new IntersectionObserver((entrees, observateurLocal) => {
    entrees.forEach((entree) => {
      if (entree.isIntersecting) {
        listeCompetences.classList.add('animees');
        observateurLocal.unobserve(entree.target);
      }
    });
  }, { threshold: 0.3 });

  observateur.observe(sectionCompetences);
} else {
  listeCompetences.classList.add('animees');
}

function majRetourHaut() {
  retourHaut.classList.toggle('visible', window.scrollY > 300);
}

window.addEventListener('scroll', majRetourHaut, { passive: true });
majRetourHaut();

function afficherErreur(champ, message) {
  document.querySelector(`#erreur-${champ.id}`).textContent = message;
  champ.classList.toggle('invalide', message !== '');
  champ.setAttribute('aria-invalid', String(message !== ''));
}

function validerChamp(champ) {
  const valeur = champ.value.trim();
  let message = '';

  if (champ.id === 'nom' && valeur.length < 2) {
    message = 'Entrez votre nom (2 caractères minimum).';
  }
  if (champ.id === 'email') {
    if (valeur === '') {
      message = 'Entrez votre adresse e-mail.';
    } else if (!emailValide.test(valeur)) {
      message = 'Entrez une adresse e-mail valide, par exemple nom@exemple.tn.';
    }
  }
  if (champ.id === 'message' && valeur.length < 10) {
    message = 'Votre message doit contenir au moins 10 caractères.';
  }

  afficherErreur(champ, message);
  return message === '';
}

const champsContact = ['nom', 'email', 'message']
  .map((id) => document.querySelector(`#${id}`));

champsContact.forEach((champ) => {
  champ.addEventListener('input', () => {

    if (champ.classList.contains('invalide')) {
      validerChamp(champ);
    }
  });
});

formulaire.addEventListener('submit', (evenement) => {
  evenement.preventDefault();
  const resultats = champsContact.map(validerChamp);
  const indexInvalide = resultats.indexOf(false);

  if (indexInvalide !== -1) {
    confirmation.textContent = '';
    champsContact[indexInvalide].focus();
    return;
  }

  confirmation.textContent = `Merci ${champsContact[0].value.trim()} ! Votre message a bien été envoyé.`;
  formulaire.reset();
  champsContact.forEach((champ) => champ.classList.remove('invalide'));
});
