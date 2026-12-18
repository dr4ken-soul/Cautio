import { mapNames, type AccountCheckResponse } from './didit';

export type MonnifyToken = {
  accessToken: string;
  expiresAt: number;
};

type MonnifyAuthResponse = {
  requestSuccessful?: boolean;
  responseBody?: {
    accessToken?: string;
    expiresIn?: number;
  };
};

type MonnifyValidateResponse = {
  requestSuccessful?: boolean;
  responseBody?: {
    accountName?: string;
  };
};

let cached: MonnifyToken | null = null;

function baseUrl(): string {
  return (process.env.MONNIFY_BASE_URL || 'https://sandbox.monnify.com').replace(/\/$/, '');
}

export async function getMonnifyToken(
  fetchImpl: typeof fetch = fetch,
  force = false,
): Promise<string> {
  if (!force && cached && cached.expiresAt > Date.now() + 30_000) {
    return cached.accessToken;
  }
  const apiKey = process.env.MONNIFY_API_KEY;
  const secret = process.env.MONNIFY_SECRET_KEY;
  if (!apiKey || !secret) throw new Error('Monnify keys are not configured');
  const basic = Buffer.from(`${apiKey}:${secret}`).toString('base64');
  const response = await fetchImpl(`${baseUrl()}/api/v1/auth/login`, {
    method: 'POST',
    headers: { Authorization: `Basic ${basic}`, 'Content-Type': 'application/json' },
    cache: 'no-store',
  });
  if (!response.ok) throw new Error(`Monnify login failed (${response.status})`);
  const data = (await response.json()) as MonnifyAuthResponse;
  const accessToken = data.responseBody?.accessToken;
  if (!accessToken) throw new Error('Monnify login returned no token');
  cached = {
    accessToken,
    expiresAt: Date.now() + Math.max((data.responseBody?.expiresIn ?? 3600) * 1000, 60_000),
  };
  return accessToken;
}

async function validateOnce(
  accountNumber: string,
  bankCode: string,
  fetchImpl: typeof fetch,
): Promise<string | null> {
  const token = await getMonnifyToken(fetchImpl);
  const query = new URLSearchParams({ accountNumber, bankCode });
  const response = await fetchImpl(
    `${baseUrl()}/api/v2/disbursements/account/validate?${query.toString()}`,
    {
      headers: { Authorization: `Bearer ${token}` },
      cache: 'no-store',
    },
  );
  if (response.status === 401) {
    cached = null;
    const fresh = await getMonnifyToken(fetchImpl, true);
    const retry = await fetchImpl(
      `${baseUrl()}/api/v2/disbursements/account/validate?${query.toString()}`,
      { headers: { Authorization: `Bearer ${fresh}` }, cache: 'no-store' },
    );
    if (!retry.ok) throw new Error(`Monnify validate failed (${retry.status})`);
    const retryData = (await retry.json()) as MonnifyValidateResponse;
    return retryData.responseBody?.accountName ?? null;
  }
  if (!response.ok) throw new Error(`Monnify validate failed (${response.status})`);
  const data = (await response.json()) as MonnifyValidateResponse;
  return data.responseBody?.accountName ?? null;
}

export async function checkMonnifyAccount(
  recipientName: string,
  accountNumber: string,
  bankCode: string,
  fetchImpl: typeof fetch = fetch,
): Promise<AccountCheckResponse> {
  try {
    const accountName = await validateOnce(accountNumber, bankCode, fetchImpl);
    return mapNames(recipientName, accountName);
  } catch {
    return { result: 'cannot_verify', row: 'Could not run' };
  }
}

export function clearMonnifyTokenCache(): void {
  cached = null;
}
