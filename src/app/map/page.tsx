import dynamic from 'next/dynamic';
import { getPhotos } from '@/lib/photos';

export const revalidate = 0;

const MapView = dynamic(() => import('@/components/MapView'), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full flex items-center justify-center bg-halloween-card rounded-xl">
      <div className="text-center">
        <div className="text-5xl mb-3 animate-bounce">🗺️</div>
        <p className="text-halloween-orange font-creepster text-xl">Loading map…</p>
      </div>
    </div>
  ),
});

export default async function MapPage() {
  const photos = await getPhotos();

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="mb-6">
        <h1 className="font-creepster text-4xl md:text-5xl text-white">
          Monster Sighting <span className="text-halloween-orange">Map</span>
        </h1>
        <p className="text-gray-400 mt-2">
          {photos.length > 0
            ? `${photos.length} monster sighting${photos.length === 1 ? '' : 's'} reported in the neighbourhood.`
            : 'No sightings yet. The monsters are still hiding…'}
        </p>
      </div>

      {/* Legend */}
      <div className="flex flex-wrap gap-2 mb-4">
        {Array.from(new Set(photos.map((p) => p.monsterType).filter(Boolean))).map(
          (type) => (
            <span
              key={type}
              className="text-xs bg-halloween-card border border-halloween-orange/30 rounded-full px-3 py-1 text-gray-300 capitalize"
            >
              {type?.replace(/-/g, ' ')}
            </span>
          )
        )}
        {photos.length === 0 && (
          <span className="text-xs text-gray-600 italic">No monsters pinned yet</span>
        )}
      </div>

      <div className="h-[70vh] min-h-[400px] rounded-xl overflow-hidden border border-white/10 shadow-purple">
        <MapView photos={photos} />
      </div>

      <p className="text-center text-xs text-gray-600 mt-3">
        Click a pin to view the sighting photo and details.
      </p>
    </div>
  );
}
