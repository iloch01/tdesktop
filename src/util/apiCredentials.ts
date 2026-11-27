import { TELEGRAM_API_HASH, TELEGRAM_API_ID } from '../config';

export type ApiCredentials = {
  apiId: number;
  apiHash: string;
};

const STORAGE_KEY = 'tt-api-credentials';
const API_HASH_REGEX = /^[0-9a-f]{32}$/i;

// Build-time credentials win; builds made without them ask the user once and keep the answer locally
export function getApiCredentials(): ApiCredentials | undefined {
  if (TELEGRAM_API_ID && TELEGRAM_API_HASH) {
    return { apiId: TELEGRAM_API_ID, apiHash: TELEGRAM_API_HASH };
  }

  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return undefined;
    const parsed = JSON.parse(stored) as Partial<ApiCredentials>;
    return parsed.apiId && parsed.apiHash && validateApiCredentials(parsed.apiId, parsed.apiHash)
      ? { apiId: parsed.apiId, apiHash: parsed.apiHash }
      : undefined;
  } catch {
    return undefined;
  }
}

export function validateApiCredentials(apiId: number, apiHash: string) {
  return Number.isSafeInteger(apiId) && apiId > 0 && API_HASH_REGEX.test(apiHash);
}

export function saveApiCredentials(credentials: ApiCredentials) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(credentials));
}
