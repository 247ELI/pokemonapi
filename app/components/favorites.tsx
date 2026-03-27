"use client";

export default function Favorites({ favorites, onSelect, onRemove }: any) {
  return (
    <div className="bg-gradient-to-b from-gray-800 to-gray-900 p-4 rounded-2xl shadow-xl border border-gray-700 h-full">

      <h2 className="text-xl font-bold mb-3">⭐ Favorites</h2>

      {favorites.length === 0 && (
        <p className="text-gray-400">No favorites yet</p>
      )}

      <div className="space-y-2">
        {favorites.map((p: any) => (
          <div
            key={p.id}
            className="flex justify-between items-center bg-gray-700 hover:bg-gray-600 p-2 rounded-lg transition"
          >
            <span
              className="capitalize cursor-pointer"
              onClick={() => onSelect(p.id)}
            >
              {p.name}
            </span>

            <button
              onClick={() => onRemove(p.id)}
              className="text-red-400 hover:text-red-300"
            >
              ✕
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}