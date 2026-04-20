import Link from 'next/link';
import { getPhotos } from '@/lib/photos';
import { monsters } from '@/data/monsters';

export const dynamic = 'force-dynamic';

export default async function HomePage() {
  const photos = await getPhotos();

  const dangerousCounts = monsters.filter((m) => m.dangerLevel >= 4).length;

  return (
    <div className="relative overflow-hidden">
      {/* Hero */}
      <section className="relative min-h-[80vh] flex flex-col items-center justify-center text-center px-4 py-20">
        {/* Background glow */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-halloween-orange/5 rounded-full blur-3xl" />
          <div className="absolute top-1/2 left-1/4 w-72 h-72 bg-halloween-purple/5 rounded-full blur-3xl" />
        </div>

        <div className="relative z-10 max-w-3xl">
          <p className="text-halloween-orange text-sm uppercase tracking-[0.3em] mb-4 animate-pulse-slow">
            ⚠ Monster Alert Active ⚠
          </p>

          <h1 className="font-creepster text-6xl md:text-8xl text-white mb-4 leading-none">
            Halloween
            <br />
            <span className="text-halloween-orange animate-flicker">Monster Walk</span>
          </h1>

          <p className="text-gray-300 text-lg md:text-xl max-w-xl mx-auto mb-10 leading-relaxed">
            Monsters have been spotted in the neighbourhood. Explore the map to find them,
            search the monster index to learn how to survive, and stay with your group.
          </p>

          <div className="flex flex-wrap gap-4 justify-center">
            <Link
              href="/map"
              className="inline-flex items-center gap-2 bg-halloween-orange hover:bg-halloween-orange-light text-white font-semibold px-8 py-4 rounded-full transition-all duration-200 hover:shadow-orange hover:-translate-y-0.5"
            >
              🗺️ View Monster Map
            </Link>
            <Link
              href="/monsters"
              className="inline-flex items-center gap-2 border border-halloween-orange/60 hover:border-halloween-orange text-halloween-orange hover:bg-halloween-orange/10 font-semibold px-8 py-4 rounded-full transition-all duration-200"
            >
              📖 Monster Index
            </Link>
          </div>
        </div>

        {/* Floating emojis */}
        <div className="absolute top-16 left-8 text-4xl opacity-20 animate-float pointer-events-none">🦇</div>
        <div className="absolute top-32 right-12 text-3xl opacity-20 animate-float-delay pointer-events-none">🕷️</div>
        <div className="absolute bottom-16 left-16 text-4xl opacity-20 animate-float pointer-events-none">🕸️</div>
        <div className="absolute bottom-24 right-8 text-3xl opacity-20 animate-float-delay pointer-events-none">🦇</div>
      </section>

      {/* Stats */}
      <section className="max-w-4xl mx-auto px-4 pb-16">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <StatCard
            emoji="📸"
            value={photos.length}
            label="Monster Sightings"
            color="text-halloween-orange"
          />
          <StatCard
            emoji="👾"
            value={monsters.length}
            label="Known Monsters"
            color="text-halloween-purple-light"
          />
          <StatCard
            emoji="💀"
            value={dangerousCounts}
            label="Lethal Threats"
            color="text-red-400"
          />
        </div>
      </section>

      {/* Recent sightings */}
      {photos.length > 0 && (
        <section className="max-w-4xl mx-auto px-4 pb-16">
          <h2 className="font-creepster text-3xl text-white mb-6">
            Recent Sightings
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {photos
              .slice()
              .reverse()
              .slice(0, 4)
              .map((photo) => (
                <Link
                  key={photo.id}
                  href="/map"
                  className="group relative rounded-xl overflow-hidden border border-white/10 hover:border-halloween-orange/50 transition-all duration-200"
                >
                  <img
                    src={`/uploads/${photo.filename}`}
                    alt={photo.title}
                    className="w-full h-32 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                  <div className="absolute bottom-2 left-2 right-2">
                    <p className="text-xs text-white font-medium truncate">{photo.title}</p>
                  </div>
                </Link>
              ))}
          </div>
          <div className="mt-4 text-center">
            <Link href="/map" className="text-sm text-halloween-orange hover:text-halloween-orange-light transition-colors">
              View all on map →
            </Link>
          </div>
        </section>
      )}

      {/* Monster preview */}
      <section className="max-w-4xl mx-auto px-4 pb-20">
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-creepster text-3xl text-white">Monsters Nearby</h2>
          <Link href="/monsters" className="text-sm text-halloween-orange hover:text-halloween-orange-light transition-colors">
            Full index →
          </Link>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {monsters.slice(0, 8).map((m) => (
            <Link
              key={m.slug}
              href={`/monsters/${m.slug}`}
              className="bg-halloween-card border border-white/10 rounded-xl p-4 text-center hover:border-halloween-orange/50 hover:-translate-y-1 transition-all duration-200"
            >
              <div className="text-3xl mb-2">{m.emoji}</div>
              <p className="font-creepster text-base text-white">{m.name}</p>
              <p className="text-xs text-gray-500 mt-1 capitalize">{m.category}</p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}

function StatCard({
  emoji,
  value,
  label,
  color,
}: {
  emoji: string;
  value: number;
  label: string;
  color: string;
}) {
  return (
    <div className="bg-halloween-card border border-white/10 rounded-2xl p-6 text-center">
      <div className="text-3xl mb-2">{emoji}</div>
      <div className={`font-creepster text-4xl ${color}`}>{value}</div>
      <div className="text-sm text-gray-400 mt-1">{label}</div>
    </div>
  );
}
