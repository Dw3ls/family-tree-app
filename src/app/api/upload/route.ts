import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';
import { checkAdminAuth } from '@/lib/auth';

export const dynamic = 'force-dynamic';

// POST /api/upload - Menyimpan berkas foto profil (Base64 di Cloud/Vercel, atau public/uploads/ di Lokal)
export async function POST(req: NextRequest) {
  try {
    if (!checkAdminAuth(req)) {
      return NextResponse.json(
        { success: false, message: 'Akses ditolak. Diperlukan sesi Admin terautentikasi.' },
        { status: 401 }
      );
    }

    const formData = await req.formData();
    const file = formData.get('file') as File | null;

    if (!file) {
      return NextResponse.json(
        { success: false, message: 'Berkas foto tidak ditemukan.' },
        { status: 400 }
      );
    }

    const validMimeTypes = ['image/jpeg', 'image/png', 'image/webp', 'image/gif', 'image/jpg'];
    if (!validMimeTypes.includes(file.type.toLowerCase())) {
      return NextResponse.json(
        { success: false, message: 'Format berkas tidak didukung. Harap unggah JPG, PNG, atau WEBP.' },
        { status: 400 }
      );
    }

    if (file.size > 5 * 1024 * 1024) {
      return NextResponse.json(
        { success: false, message: 'Ukuran foto maksimal adalah 5MB.' },
        { status: 400 }
      );
    }

    const buffer = Buffer.from(await file.arrayBuffer());
    const isCloudMode = Boolean(process.env.VERCEL || process.env.TURSO_DATABASE_URL);

    // Di lingkungan Cloud / Vercel, simpan sebagai Base64 Data URL agar foto permanen di Turso Cloud
    if (!isCloudMode) {
      try {
        const uploadsDir = path.resolve(process.cwd(), 'public', 'uploads');
        if (!fs.existsSync(uploadsDir)) {
          fs.mkdirSync(uploadsDir, { recursive: true });
        }

        const rawExt = file.name.split('.').pop() || 'jpg';
        const cleanExt = rawExt.toLowerCase().replace(/[^a-z0-9]/g, '');
        const fileName = `avatar-${Date.now()}-${Math.random().toString(36).substring(2, 8)}.${cleanExt}`;
        const filePath = path.resolve(uploadsDir, fileName);

        fs.writeFileSync(filePath, buffer);

        return NextResponse.json({
          success: true,
          photoUrl: `/uploads/${fileName}`,
          fileName,
          source: 'local_disk',
        });
      } catch {
        // Lanjut ke fallback Base64 jika disk read-only
      }
    }

    const mimeType = file.type || 'image/jpeg';
    const dataUrl = `data:${mimeType};base64,${buffer.toString('base64')}`;

    return NextResponse.json({
      success: true,
      photoUrl: dataUrl,
      fileName: file.name,
      source: 'cloud_base64',
    });
  } catch (error: any) {
    console.error('Error saat upload foto profil:', error);
    return NextResponse.json(
      { success: false, message: 'Gagal memproses berkas foto.' },
      { status: 500 }
    );
  }
}
