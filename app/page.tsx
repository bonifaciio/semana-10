import { CharacterResponse } from "../types";
import CharacterCard from "./components/CharacterCard";

async function getCharacters(): Promise<CharacterResponse> {
  const res = await fetch("https://rickandmortyapi.com/api/character", {
    cache: "force-cache", // SSG - Forzar el caché en la petición
  });

  if (!res.ok) {
    throw new Error("Failed to fetch characters");
  }

  return res.json();
}

export default async function Home() {
  const data = await getCharacters();

  return (
    <div className="space-y-8">
      <section className="text-center py-12 px-4 rounded-3xl bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 border border-gray-800 shadow-2xl relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://rickandmortyapi.com/api/character/avatar/1.jpeg')] opacity-5 blur-3xl rounded-3xl"></div>
        <div className="relative z-10">
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-4 bg-gradient-to-r from-green-400 to-cyan-400 bg-clip-text text-transparent">
            Rick and Morty Universe
          </h1>
          <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto">
            Explore the vast multiverse of characters. Data is fetched using Server-Side Rendering (SSR) with forced cache (SSG) for optimal performance.
          </p>
        </div>
      </section>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
        {data.results.map((character) => (
          <CharacterCard key={character.id} character={character} />
        ))}
      </div>
    </div>
  );
}
