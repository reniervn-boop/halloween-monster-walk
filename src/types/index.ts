export interface Photo {
  id: string;
  filename: string;
  originalName: string;
  title: string;
  description: string;
  lat: number;
  lng: number;
  monsterType: string | null;
  uploadedAt: string;
}

export interface Monster {
  id: string;
  slug: string;
  name: string;
  origin: string;
  category: 'spirit' | 'shapeshifter' | 'undead' | 'alien' | 'humanoid' | 'demon' | 'mythical';
  dangerLevel: 1 | 2 | 3 | 4 | 5;
  description: string;
  abilities: string[];
  weaknesses: string[];
  howToHandle: string;
  emoji: string;
  accentColor: string;
}
