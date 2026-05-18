import Image from "next/image";
import Link from "next/link";
import { Character } from "../../types";

export default function CharacterCard({ character }: { character: Character }) {
  const statusColor = 
    character.status === 'Alive' ? 'bg-green-500' : 
    character.status === 'Dead' ? 'bg-red-500' : 'bg-gray-500';

  return (
    <Link href={`/character/${character.id}`}>
      <div className="group relative overflow-hidden rounded-xl bg-gray-900 border border-gray-800 transition-all hover:shadow-xl hover:shadow-green-500/10 hover:border-green-500/30 hover:-translate-y-1">
        <div className="aspect-square relative overflow-hidden">
          <Image
            src={character.image}
            alt={character.name}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-110"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/40 to-transparent" />
          <div className="absolute bottom-0 left-0 p-4">
            <h2 className="text-xl font-bold text-white mb-1 line-clamp-1">{character.name}</h2>
            <div className="flex items-center gap-2 text-sm text-gray-300">
              <span className={`w-2 h-2 rounded-full ${statusColor}`} />
              <span>{character.status} - {character.species}</span>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}
