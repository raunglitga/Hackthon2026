import jwt, { Secret, SignOptions } from 'jsonwebtoken';

// Enforce secrets via environment; never use hardcoded defaults in production
const NODE_ENV = process.env.NODE_ENV || 'development';

// Use numeric seconds to satisfy jsonwebtoken v9 type expectations
const ACCESS_TOKEN_EXPIRES_IN: number = (() => {
  const val = process.env.JWT_EXPIRES_IN;
  if (!val) return 15 * 60; // 15 minutes
  const n = Number(val);
  return Number.isFinite(n) ? n : 15 * 60;
})();
const REFRESH_TOKEN_EXPIRES_IN: number = (() => {
  const val = process.env.JWT_REFRESH_EXPIRES_IN;
  if (!val) return 7 * 24 * 60 * 60; // 7 days
  const n = Number(val);
  return Number.isFinite(n) ? n : 7 * 24 * 60 * 60;
})();

const JWT_SECRET: Secret | undefined = process.env.JWT_SECRET as Secret | undefined;
const JWT_REFRESH_SECRET: Secret | undefined = process.env.JWT_REFRESH_SECRET as Secret | undefined;

if (NODE_ENV !== 'development') {
  if (!JWT_SECRET) {
    throw new Error('JWT_SECRET is required in production');
  }
  if (!JWT_REFRESH_SECRET) {
    throw new Error('JWT_REFRESH_SECRET is required in production');
  }
}

const defaultSignOptions: SignOptions = {
  algorithm: 'HS256',
};

export interface TokenPayload {
  userId: string;
  email: string;
  role: string;
}

export const generateAccessToken = (payload: TokenPayload): string => {
  const secret: Secret = (JWT_SECRET || 'dev-secret') as Secret;
  return jwt.sign(payload as object, secret, { ...defaultSignOptions, expiresIn: ACCESS_TOKEN_EXPIRES_IN });
};

export const generateRefreshToken = (payload: TokenPayload): string => {
  const secret: Secret = (JWT_REFRESH_SECRET || 'dev-refresh-secret') as Secret;
  return jwt.sign(payload as object, secret, { ...defaultSignOptions, expiresIn: REFRESH_TOKEN_EXPIRES_IN });
};

export const verifyAccessToken = (token: string): TokenPayload => {
  const secret: Secret = (JWT_SECRET || 'dev-secret') as Secret;
  return jwt.verify(token, secret) as TokenPayload;
};

export const verifyRefreshToken = (token: string): TokenPayload => {
  const secret: Secret = (JWT_REFRESH_SECRET || 'dev-refresh-secret') as Secret;
  return jwt.verify(token, secret) as TokenPayload;
};
