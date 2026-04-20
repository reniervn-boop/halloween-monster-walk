import { NextRequest, NextResponse } from 'next/server';
import { v4 as uuidv4 } from 'uuid';
import path from 'path';
import fs from 'fs/promises';
import { addPhoto, getPhotos, isAdminAuthorized } from '@/lib/photos';

const UPLOADS_DIR = path.join(process.cwd(), 'public', 'uploads');
const MAX_FILE_SIZE = 8 * 1024 * 1024; // 8 MB
const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const monsterType = searchParams.get('monster');

  const photos = await getPhotos();
  const filtered = monsterType
    ? photos.filter((p) => p.monsterType === monsterType)
    : photos;

  return NextResponse.json(filtered);
}

export async function POST(request: NextRequest) {
  const password = request.headers.get('x-admin-password');
  if (!isAdminAuthorized(password)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  let formData: FormData;
  try {
    formData = await request.formData();
  } catch {
    return NextResponse.json({ error: 'Invalid form data' }, { status: 400 });
  }

  const file = formData.get('photo') as File | null;
  const title = (formData.get('title') as string | null)?.trim();
  const description = (formData.get('description') as string | null)?.trim() ?? '';
  const lat = parseFloat(formData.get('lat') as string);
  const lng = parseFloat(formData.get('lng') as string);
  const monsterType = (formData.get('monsterType') as string | null) || null;

  if (!file) return NextResponse.json({ error: 'No photo provided' }, { status: 400 });
  if (!title) return NextResponse.json({ error: 'Title is required' }, { status: 400 });
  if (isNaN(lat) || isNaN(lng))
    return NextResponse.json({ error: 'Valid coordinates are required' }, { status: 400 });
  if (!ALLOWED_TYPES.includes(file.type))
    return NextResponse.json({ error: 'Only JPEG, PNG, WebP, or GIF images allowed' }, { status: 400 });
  if (file.size > MAX_FILE_SIZE)
    return NextResponse.json({ error: 'File too large (max 8 MB)' }, { status: 400 });

  const ext = file.name.split('.').pop()?.toLowerCase() ?? 'jpg';
  const filename = `${uuidv4()}.${ext}`;

  await fs.mkdir(UPLOADS_DIR, { recursive: true });
  const bytes = await file.arrayBuffer();
  await fs.writeFile(path.join(UPLOADS_DIR, filename), Buffer.from(bytes));

  const photo = {
    id: uuidv4(),
    filename,
    originalName: file.name,
    title,
    description,
    lat,
    lng,
    monsterType,
    uploadedAt: new Date().toISOString(),
  };

  await addPhoto(photo);
  return NextResponse.json(photo, { status: 201 });
}
