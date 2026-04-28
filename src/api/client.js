const BASE_URL = "https://pokeapi.co/api/v2";

export async function getPokemon(nameOrId) {
  const speciesRes = await fetch(`${BASE_URL}/pokemon-species/${nameOrId}`);
  if (!speciesRes.ok) throw new Error(`Species not found: ${nameOrId}`);
  
  const species = await speciesRes.json();

  // use the default variation of the pokemon
  const defaultVariety = species.varieties.find(v => v.is_default);
  const pokemonName = defaultVariety.pokemon.name;

  // fetch pokemon now accounting for variations
  const res = await fetch(`${BASE_URL}/pokemon/${pokemonName}`);
  if (!res.ok) throw new Error(`Pokémon not found: ${pokemonName}`);


  const data = await res.json();
  const pokemon = {
    id: data.id,
    name: data.name,
    sprite: data.sprites.front_default,
    types: data.types.map(t => t.type.name),
    height: data.height / 10,
    weight: data.weight / 10
  };

  return pokemon;
}

