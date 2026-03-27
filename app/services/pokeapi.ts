export const getPokemon = async (query: string | number) => {
  const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${query}`);
  if (!res.ok) throw new Error("Pokemon not found");

  const data = await res.json();
  if (data.id > 649) throw new Error("Only Gen 1–5 allowed");

  return {
    id: data.id,
    name: data.name,
    image: data.sprites.front_default,
    shiny: data.sprites.front_shiny,
    types: data.types.map((t: any) => t.type.name),
    abilities: data.abilities.map((a: any) => a.ability.name),
    moves: data.moves.map((m: any) => m.move.name),
    speciesUrl: data.species.url, 
  };
};

export const getRandomPokemon = () => {
  return Math.floor(Math.random() * 649) + 1;
};

export const getLocation = async (id: number) => {
  const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}/encounters`);
  const data = await res.json();
  return data.length > 0 ? data[0].location_area.name : "N/A";
};

export const getEvolution = async (speciesUrl: string) => {
  if (!speciesUrl) return "N/A";
  try {
    const speciesRes = await fetch(speciesUrl);
    const speciesData = await speciesRes.json();

    const evoRes = await fetch(speciesData.evolution_chain.url);
    const evoData = await evoRes.json();

    const chain: string[] = [];
    let current = evoData.chain;

    while (current) {
      chain.push(current.species.name);
      current = current.evolves_to[0] || null;
    }

    return chain.length > 1 ? chain : "N/A";
  } catch (err) {
    return "N/A";
  }
};