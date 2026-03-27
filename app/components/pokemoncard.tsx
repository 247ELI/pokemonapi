"use client";

import { useEffect, useState } from "react";
import { getFavorites, toggleFavorite } from "../services/favorites";

export default function PokemonCard({ pokemon, location, onFavoriteChange }: any) {
  const [isFav, setIsFav] = useState(false);

  useEffect(() => {
    if (!pokemon) return;

    const favorites = getFavorites();
    setIsFav(favorites.some((p: any) => p.id === pokemon.id));
  }, [pokemon]);

  if (!pokemon) return null;

  const handleFavorite = () => {
    const updated = toggleFavorite(pokemon);
    setIsFav(updated.some((p: any) => p.id === pokemon.id));
    onFavoriteChange(updated);
  };

  return (
    <div className="bg-gradient-to-br from-gray-800 to-gray-900 p-6 rounded-2xl mt-6 shadow-xl relative border border-gray-700">

      <button
        onClick={handleFavorite}
        className={`absolute top-3 right-3 text-3xl transition ${
          isFav ? "text-yellow-400" : "text-gray-500"
        }`}
      >
        {isFav ? "★" : "☆"}
      </button>

      <h2 className="text-3xl capitalize font-bold mb-2">{pokemon.name}</h2>

      <div className="flex gap-6 justify-center my-4">
        <div className="text-center">
          <img src={pokemon.image} className="w-24 h-24" />
          <p className="text-sm text-gray-400">Normal</p>
        </div>
        <div className="text-center">
          <img src={pokemon.shiny} className="w-24 h-24" />
          <p className="text-sm text-gray-400">Shiny ✨</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">

        <div>
          <p className="text-gray-400">Type</p>
          <p className="capitalize">{pokemon.types.join(", ")}</p>
        </div>

        <div>
          <p className="text-gray-400">Location</p>
          <p className="capitalize">{location}</p>
        </div>

        <div>
          <p className="text-gray-400">Abilities</p>
          <p className="capitalize">{pokemon.abilities.join(", ")}</p>
        </div>

        <div>
          <p className="text-gray-400">Moves</p>
          <p className="capitalize">{pokemon.moves.slice(0, 6).join(", ")}</p>
        </div>

      </div>
    </div>
  );
}