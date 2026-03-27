export const getFavorites = () => {
  if (typeof window === "undefined") return [];
  return JSON.parse(localStorage.getItem("favorites") || "[]");
};

export const toggleFavorite = (pokemon: any) => {
  const favorites = getFavorites();

  const cleanPokemon = {
    id: pokemon.id,
    name: pokemon.name,
    image: pokemon.image,
  };

  const exists = favorites.find((p: any) => p.id === cleanPokemon.id);

  let updated;

  if (exists) {
    updated = favorites.filter((p: any) => p.id !== cleanPokemon.id);
  } else {
    updated = [...favorites, cleanPokemon];
  }

  localStorage.setItem("favorites", JSON.stringify(updated));
  return updated;
};