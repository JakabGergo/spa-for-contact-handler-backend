export type JwtPayload = {
  sub: string;
  iat: number;
  exp: number;
  [key: string]: unknown;
};

export function parseJwt(token: string): JwtPayload | null {
  try {
    const base64Payload = token.split('.')[1];
    const payload = atob(base64Payload);
    return JSON.parse(payload);
  } catch (e) {
    console.error('Invalid token format', e);
    return null;
  }
}
