'use client';

import { useState, useMemo } from 'react';
import MonsterCard from '@/components/MonsterCard';
import { monsters, MONSTER_CATEGORIES } from '@/data/monsters';

export default function MonstersPage() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('all');
  const [danger, setDanger] = useState(0);

  const filtered = useMemo(() => {
    return monsters.filter((m) => {
      const matchesQuery =
        !query ||
        m.name.toLowerCase().includes(query.toLowerCase()) ||
        m.description.toLowerCase().includes(query.toLowerCase()) ||
        m.origin.toLowerCase().includes(query.toLowerCase());
      const matchesCategory = category === 'all' || m.category === category;
      const matchesDanger = danger === 0 || m.dangerLevel === danger;
      return matchesQuery && matchesCategory && matchesDanger;
    });
  }, [query, category, danger]);

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="font-creepster text-4xl md:text-5xl text-white mb-2">
          Monster <span className="text-halloween-orange">Index</span>
        </h1>
        <p className="text-gray-400">
          Know your enemy. Search the index to find weaknesses and survival strategies.
        </p>
      </div>

      {/* Filters */}
      <div className="bg-halloween-card border border-white/10 rounded-2xl p-4 mb-8 flex flex-col sm:flex-row gap-3">
        <input
          type="text"
          placeholder="🔍 Search monsters…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-halloween-orange/60 transition-colors"
        />
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-halloween-orange/60 transition-colors"
        >
          {MONSTER_CATEGORIES.map((c) => (
            <option key={c.value} value={c.value} className="bg-halloween-black">
              {c.label}
            </option>
          ))}
        </select>
        <select
          value={danger}
          onChange={(e) => setDanger(Number(e.target.value))}
          className="bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-halloween-orange/60 transition-colors"
        >
          <option value={0} className="bg-halloween-black">All danger levels</option>
          <option value={1} className="bg-halloween-black">⚠ Mild</option>
          <option value={2} className="bg-halloween-black">⚠ Moderate</option>
          <option value={3} className="bg-halloween-black">⚠ Dangerous</option>
          <option value={4} className="bg-halloween-black">⚠ Very Dangerous</option>
          <option value={5} className="bg-halloween-black">💀 LETHAL</option>
        </select>
      </div>

      {filtered.length === 0 ? (
        <div className="text-center py-20 text-gray-500">
          <p className="text-4xl mb-3">🔍</p>
          <p className="font-creepster text-xl">No monsters found</p>
          <p className="text-sm mt-1">Try adjusting your search</p>
        </div>
      ) : (
        <>
          <p className="text-xs text-gray-500 mb-4">
            {filtered.length} monster{filtered.length === 1 ? '' : 's'} found
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filtered.map((monster) => (
              <MonsterCard key={monster.id} monster={monster} />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
