import fs from 'fs/promises';
import path from 'path';
import { Photo } from '@/types';

const DATA_FILE = path.join(process.cwd(), 'data', 'photos.json');
const UPLOADS_DIR = path.join(process.cwd(), 'public', 'uploads');

async function ensureDirs() {
  await fs.mkdir(path.dirname(DATA_FILE), { recursive: true });
  await fs.mkdir(UPLOADS_DIR, { recursive: true });
}

export async function getPhotos(): Promise<Photo[]> {
  try {
    await ensureDirs();
    const data = await fs.readFile(DATA_FILE, 'utf-8');
    return JSON.parse(data) as Photo[];
  } catch {
    return [];
  }
}

export async function addPhoto(photo: Photo): Promise<void> {
  await ensureDirs();
  const photos = await getPhotos();
  photos.push(photo);
  await fs.writeFile(DATA_FILE, JSON.stringify(photos, null, 2));
}

export async function removePhoto(id: string): Promise<Photo | null> {
  const photos = await getPhotos();
  const photo = photos.find((p) => p.id === id);
  if (!photo) return null;
  const remaining = photos.filter((p) => p.id !== id);
  await fs.writeFile(DATA_FILE, JSON.stringify(remaining, null, 2));
  try {
    await fs.unlink(path.join(UPLOADS_DIR, photo.filename));
  } catch {
    // file may already be gone
  }
  return photo;
}

export function isAdminAuthorized(password: string | null): boolean {
  return password === process.env.ADMIN_PASSWORD;
}
