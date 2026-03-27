"use client";

import { useEffect, useState } from "react";
import SearchBar from "./components/searchbar";
import PokemonCard from "./components/pokemoncard";
import Favorites from "./components/favorites";
import {
  getPokemon,
  getRandomPokemon,
  getLocation,
} from "./services/pokeapi";
import { getFavorites } from "./services/favorites";

export default function Home() {
  const [pokemon, setPokemon] = useState<any>(null);
  const [location, setLocation] = useState("");
  const [favorites, setFavorites] = useState<any[]>([]);

  useEffect(() => {
    setFavorites(getFavorites());
  }, []);

  const handleSearch = async (query: string) => {
    try {
      const data = await getPokemon(query);
      const loc = await getLocation(data.id);

      setPokemon(data);
      setLocation(loc);
    } catch (err: any) {
      alert(err.message);
    }
  };

  const handleRandom = async () => {
    const id = getRandomPokemon();
    handleSearch(id.toString());
  };

  const handleRemove = (id: number) => {
    const updated = favorites.filter((p) => p.id !== id);
    localStorage.setItem("favorites", JSON.stringify(updated));
    setFavorites(updated);
  };

  return (
    <main className="min-h-screen bg-gray-900 text-white p-4">

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

        <div>
          <Favorites
            favorites={favorites}
            onSelect={handleSearch}
            onRemove={handleRemove}
          />
        </div>

        {/* Main */}
        <div className="md:col-span-2">
          <SearchBar onSearch={handleSearch} />

          <button
            onClick={handleRandom}
            className="bg-purple-600 hover:bg-purple-500 px-4 py-2 mt-3 rounded-lg transition"
          >
            🎲 Random Pokémon
          </button>

          <PokemonCard
            pokemon={pokemon}
            location={location}
            onFavoriteChange={setFavorites}
          />
        </div>

      </div>
    </main>
  );
}