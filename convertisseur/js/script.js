const facteurs = {
  longueur: { m: 1, km: 1000, cm: 0.01, mile: 1609.344 },
  masse: { g: 1, kg: 1000, tonne: 1000000, livre: 453.59237 },
};
const temperatures = ['°C', '°F', 'K'];

const categorie = document.querySelector('#categorie');
const valeur = document.querySelector('#valeur');
const depart = document.querySelector('#depart');
const arrivee = document.querySelector('#arrivee');
const resultat = document.querySelector('#resultat');

function remplirUnites() {
  const unites = categorie.value === 'temperature'
    ? temperatures
    : Object.keys(facteurs[categorie.value]);
  [depart, arrivee].forEach((menu) => {
    menu.textContent = '';
    unites.forEach((unite) => menu.add(new Option(unite, unite)));
  });
  arrivee.selectedIndex = 1;
  convertir();
}

function convertirTemperature(nombre, de, vers) {
  let celsius = nombre;
  if (de === '°F') celsius = (nombre - 32) * 5 / 9;
  if (de === 'K') celsius = nombre - 273.15;
  if (vers === '°F') return celsius * 9 / 5 + 32;
  if (vers === 'K') return celsius + 273.15;
  return celsius;
}

function convertir() {
  const texte = valeur.value.trim().replace(',', '.');
  const nombre = Number(texte);
  if (texte === '' || !Number.isFinite(nombre)) {
    resultat.textContent = 'Saisissez un nombre, par exemple 12,5.';
    return;
  }
  const table = facteurs[categorie.value];
  const total = table
    ? nombre * table[depart.value] / table[arrivee.value]
    : convertirTemperature(nombre, depart.value, arrivee.value);
  const arrondi = total.toLocaleString('fr-FR', { maximumFractionDigits: 6 });
  resultat.textContent = `${arrondi} ${arrivee.value}`;
}

categorie.addEventListener('change', remplirUnites);
[valeur, depart, arrivee].forEach((champ) => champ.addEventListener('input', convertir));
document.querySelector('#inverser').addEventListener('click', () => {
  [depart.value, arrivee.value] = [arrivee.value, depart.value];
  convertir();
});

remplirUnites();
