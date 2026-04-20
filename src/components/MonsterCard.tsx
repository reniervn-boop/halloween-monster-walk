import Link from 'next/link';
import { Monster } from '@/types';

const DANGER_LABELS = ['', 'Mild', 'Moderate', 'Dangerous', 'Very Dangerous', 'LETHAL'];
const DANGER_COLORS = [
  '',
  'text-green-400',
  'text-yellow-400',
  'text-orange-400',
  'text-red-400',
  'text-red-600',
];

interface MonsterCardProps {
  monster: Monster;
}

export default function MonsterCard({ monster }: MonsterCardProps) {
  return (
    <Link
      href={`/monsters/${monster.slug}`}
      className="group block bg-halloween-card border border-white/10 rounded-2xl overflow-hidden hover:border-halloween-orange/60 hover:-translate-y-1 transition-all duration-300 hover:shadow-orange"
    >
      {/* Emoji banner */}
      <div
        className="h-28 flex items-center justify-center text-6xl"
        style={{ backgroundColor: monster.accentColor + '33' }}
      >
        <span className="group-hover:scale-110 transition-transform duration-300 inline-block">
          {monster.emoji}
        </span>
      </div>

      <div className="p-5">
        <div className="flex items-start justify-between gap-2 mb-2">
          <h3 className="font-creepster text-2xl text-white group-hover:text-halloween-orange transition-colors">
            {monster.name}
          </h3>
          <span
            className={`text-xs font-bold mt-1 ${DANGER_COLORS[monster.dangerLevel]}`}
          >
            ⚠ {DANGER_LABELS[monster.dangerLevel]}
          </span>
        </div>

        <p className="text-xs text-gray-400 mb-3 italic">{monster.origin}</p>

        {/* Danger pips */}
        <div className="flex gap-1 mb-3">
          {Array.from({ length: 5 }).map((_, i) => (
            <div
              key={i}
              className={`h-2 flex-1 rounded-full ${
                i < monster.dangerLevel ? 'bg-halloween-orange' : 'bg-white/10'
              }`}
            />
          ))}
        </div>

        <p className="text-sm text-gray-400 line-clamp-3">{monster.description}</p>

        <div className="mt-4 flex flex-wrap gap-2">
          <span className="text-xs bg-white/5 border border-white/10 rounded-full px-3 py-1 text-gray-300 capitalize">
            {monster.category}
          </span>
          <span className="text-xs bg-halloween-orange/10 border border-halloween-orange/30 rounded-full px-3 py-1 text-halloween-orange-light">
            {monster.weaknesses.length} weaknesses
          </span>
        </div>
      </div>
    </Link>
  );
}
