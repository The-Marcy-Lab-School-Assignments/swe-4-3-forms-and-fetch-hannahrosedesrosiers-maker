const discoveredList = document.querySelector('#discovered-list');
const errorElement = document.querySelector('#error');
const successElement = document.querySelector('#success');

function capitalize(word) {
  return word.charAt(0).toUpperCase() + word.slice(1);
}

export function renderPokemon(pokemonObj) {
  const item = document.createElement('li');
  const name = document.createElement('h3');
  const types = document.createElement('p');
  const image = document.createElement('img');

  name.textContent = capitalize(pokemonObj.name);
  types.textContent = `Types: ${pokemonObj.types}`;
  image.src = pokemonObj.sprite;
  image.alt = pokemonObj.name;

  item.append(name, types, image);
  discoveredList.append(item);
}

export function renderError(msg) {
  errorElement.textContent = msg;
}

export function renderSuccess(msg) {
  successElement.textContent = msg;
}
