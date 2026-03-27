"use client";

import { useState } from "react";

export default function SearchBar({ onSearch }: any) {
  const [input, setInput] = useState("");

  return (
    <div className="flex gap-2">
      <input
        className="w-full p-2 rounded text-white"
        placeholder="Name or ID..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />
      <button
        className="bg-blue-500 px-4 py-2 rounded"
        onClick={() => onSearch(input)}
      >
        Search
      </button>
    </div>
  );
}