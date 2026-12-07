import { NextRequest } from 'next/server';
import { cookies } from 'next/headers';

export const ADMIN_COOKIE_NAME = 'family_admin_token';
const DEFAULT_ADMIN_KEY = 'admin123';

export function getAdminSecretKey(): string {
  return process.env.ADMIN_SECRET_KEY || DEFAULT_ADMIN_KEY;
}

export function verifyAdminToken(token: string | null | undefined): boolean {
  if (!token) return false;
  const secret = getAdminSecretKey();
  return token === `admin_auth_${secret}` || token === secret;
}

export function checkAdminAuth(req: NextRequest): boolean {
  const cookieToken = req.cookies.get(ADMIN_COOKIE_NAME)?.value;
  const headerToken = req.headers.get('Authorization')?.replace('Bearer ', '');
  return verifyAdminToken(cookieToken || headerToken);
}

export function isAuthenticatedAdmin(): boolean {
  try {
    const cookieStore = cookies();
    const token = cookieStore.get(ADMIN_COOKIE_NAME)?.value;
    return verifyAdminToken(token);
  } catch {
    return false;
  }
}
