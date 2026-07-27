import { jwtVerify, SignJWT } from 'jose';
import { cookies } from 'next/headers';
import { Role } from '@prisma/client';

export type UserPayload = {
  id: string;
  nik: string;
  role: Role;
  name: string;
};

const getJwtSecret = () => {
  const secret = process.env.JWT_SECRET;
  if (!secret) throw new Error('JWT_SECRET is not set');
  return new TextEncoder().encode(secret);
};

export const signToken = async (payload: UserPayload) => {
  const token = await new SignJWT(payload)
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime('1d')
    .sign(getJwtSecret());
  return token;
};

export const verifyToken = async (token: string) => {
  try {
    const { payload } = await jwtVerify(token, getJwtSecret());
    return payload as UserPayload;
  } catch (error) {
    return null;
  }
};

export const getSession = () => {
  const token = cookies().get('session')?.value;
  if (!token) return null;
  return verifyToken(token);
};
