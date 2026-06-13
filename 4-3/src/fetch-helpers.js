const FORM_ENDPOINT = 'https://formspree.io/f/mwvjwbpb';

export async function getRandomPokemon() {
  const randomId = Math.floor(Math.random() * 150) + 1;
  const url = `https://pokeapi.co/api/v2/pokemon/${randomId}`;

  try {
    const response = await fetch(url);

    if (!response.ok) {
      throw Error(`Unable to fetch Pokemon. Status: ${response.status}`);
    }

    const data = await response.json();
    const pokemonObj = {
      name: data.name,
      types: data.types.map((item) => item.type.name).join(', '),
      sprite: data.sprites.front_default,
    };

    return { data: pokemonObj, error: null };
  } catch (error) {
    return { data: null, error };
  }
}

export async function postDiscoveredPokemon(formData) {
  try {
    const response = await fetch(FORM_ENDPOINT, {
      method: 'POST',
      body: JSON.stringify(formData),
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
    });

    if (!response.ok) {
      throw Error(`Unable to capture Pokemon. Status: ${response.status}`);
    }

    const responseData = await response.json();
    return { data: responseData, error: null };
  } catch (error) {
    return { data: null, error };
  }
}
