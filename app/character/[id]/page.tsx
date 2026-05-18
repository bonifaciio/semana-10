import Image from "next/image";
import Link from "next/link";
import { Character, CharacterResponse } from "../../../types";

// Revalidate every 10 days (10 days * 24 hours * 60 minutes * 60 seconds)
export const revalidate = 864000;

export async function generateStaticParams() {
  // Fetch first page of characters to pre-render at build time
  // Ideally, you might fetch all pages to generate paths for all characters, 
  // but for practical reasons in this lab we fetch a subset (e.g., page 1).
  const res = await fetch("https://rickandmortyapi.com/api/character");
  const data: CharacterResponse = await res.json();
  
  return data.results.map((character) => ({
    id: character.id.toString(),
  }));
}

async function getCharacter(id: string): Promise<Character> {
  const res = await fetch(`https://rickandmortyapi.com/api/character/${id}`, {
    next: { revalidate: 864000 } // 10 days
  });

  if (!res.ok) {
    throw new Error("Failed to fetch character");
  }

  return res.json();
}

export default async function CharacterDetail({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const character = await getCharacter(id);

  const statusColor = 
    character.status === 'Alive' ? 'text-green-500' : 
    character.status === 'Dead' ? 'text-red-500' : 'text-gray-500';

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <Link href="/" className="inline-flex items-center text-cyan-400 hover:text-cyan-300 transition-colors">
        <span className="mr-2">←</span> Back to Characters
      </Link>

      <div className="bg-gray-900 border border-gray-800 rounded-3xl overflow-hidden shadow-2xl flex flex-col md:flex-row">
        <div className="relative w-full md:w-1/2 aspect-square md:aspect-auto">
          <Image
            src={character.image}
            alt={character.name}
            fill
            className="object-cover"
            priority
          />
        </div>
        
        <div className="p-8 md:w-1/2 flex flex-col justify-center">
          <h1 className="text-4xl font-black text-white mb-2">{character.name}</h1>
          <div className="flex items-center gap-2 text-lg mb-6">
            <span className={`w-3 h-3 rounded-full ${character.status === 'Alive' ? 'bg-green-500' : character.status === 'Dead' ? 'bg-red-500' : 'bg-gray-500'}`} />
            <span className={`font-semibold ${statusColor}`}>{character.status}</span>
            <span className="text-gray-400">- {character.species}</span>
          </div>

          <div className="space-y-6">
            <div>
              <h3 className="text-sm font-medium text-gray-400 mb-1">Gender</h3>
              <p className="text-lg text-gray-200">{character.gender}</p>
            </div>
            
            <div>
              <h3 className="text-sm font-medium text-gray-400 mb-1">Type</h3>
              <p className="text-lg text-gray-200">{character.type || 'None'}</p>
            </div>

            <div>
              <h3 className="text-sm font-medium text-gray-400 mb-1">Origin</h3>
              <p className="text-lg text-gray-200">{character.origin.name}</p>
            </div>

            <div>
              <h3 className="text-sm font-medium text-gray-400 mb-1">Last known location</h3>
              <p className="text-lg text-gray-200">{character.location.name}</p>
            </div>
            
            <div>
              <h3 className="text-sm font-medium text-gray-400 mb-1">Episodes Appeared In</h3>
              <p className="text-lg text-gray-200">{character.episode.length} episode(s)</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
