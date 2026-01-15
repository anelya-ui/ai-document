import { UserRole } from '@ai-sed/common';

export interface User {
  id: string;
  username: string;
  email: string;
  fullName: string;
  roles: UserRole[];
  department?: string;
  position?: string;
  phone?: string;
  active: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
}

export interface JWTPayload {
  sub: string;
  username: string;
  roles: UserRole[];
  iat: number;
  exp: number;
}
