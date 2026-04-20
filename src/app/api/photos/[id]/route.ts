import { NextRequest, NextResponse } from 'next/server';
import { isAdminAuthorized, removePhoto } from '@/lib/photos';

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  const password = request.headers.get('x-admin-password');
  if (!isAdminAuthorized(password)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const deleted = await removePhoto(params.id);
  if (!deleted) {
    return NextResponse.json({ error: 'Photo not found' }, { status: 404 });
  }

  return NextResponse.json({ success: true });
}
