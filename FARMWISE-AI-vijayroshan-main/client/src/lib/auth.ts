let accessToken: string | null = null;
let refreshToken: string | null = null;

export function setTokens(access: string, refresh: string): void {
  accessToken=see .env file
  refreshToken=see .env file
}

export function getAccessToken(): string | null {
  return accessToken;
}

export function getRefreshToken(): string | null {
  return refreshToken;
}

export function clearTokens(): void {
  accessToken=see .env file
  refreshToken=see .env file
}

export function isAuthenticated(): boolean {
  return Boolean(accessToken);
}


