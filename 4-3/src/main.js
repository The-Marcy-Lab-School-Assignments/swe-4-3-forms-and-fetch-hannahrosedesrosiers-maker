import './style.css';
import { renderError, renderPokemon, renderSuccess } from './dom-helpers.js';
import { getRandomPokemon, postDiscoveredPokemon } from './fetch-helpers.js';

const discoverButton = document.querySelector('#discover-button');
const captureForm = document.querySelector('#capture-form');

function capitalize(word) {
  return word.charAt(0).toUpperCase() + word.slice(1);
}

async function getAndRenderPokemon() {
  const { data, error } = await getRandomPokemon();

  if (error) {
    renderSuccess('');
    renderError(error.message);
    return;
  }

  renderPokemon(data);
  renderSuccess(`${capitalize(data.name)} was discovered!`);
  renderError('');
}

captureForm.addEventListener('submit', async (event) => {
  event.preventDefault();

  const formValues = {
    name: captureForm.elements.name.value,
    types: captureForm.elements.types.value,
    isFavorite: captureForm.elements.isFavorite.checked,
  };

  const { error } = await postDiscoveredPokemon(formValues);

  if (error) {
    renderSuccess('');
    renderError('Error: unable to capture Pokemon. Please try again later');
    return;
  }

  renderSuccess(`${formValues.name} has been captured!`);
  renderError('');
  captureForm.reset();
});

discoverButton.addEventListener('click', getAndRenderPokemon);

getAndRenderPokemon();
