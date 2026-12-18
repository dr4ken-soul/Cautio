import { rowForDidit, type AccountCheckResponse } from './didit';
import banks from '@/data/banks.json';

type Institution = { id?: string | number; code?: string; nip_code?: string; name?: string };

let institutionCache: Institution[] | null = null;

async function resolveNipCode(
  bankCode: string,
  apiKey: string,
  base: string,
  fetchImpl: typeof fetch,
): Promise<string> {
  const local = (banks as Array<{ code: string; name: string }>).find((b) => b.code === bankCode);
  if (institutionCache === null) {
    try {
      const response = await fetchImpl(`${base}/v3/bank/institutions/?country=NGA`, {
        headers: { 'x-api-key': apiKey },
        cache: 'no-store',
      });
      if (response.ok) {
        const data = (await response.json()) as { results?: Institution[] } | Institution[];
        const list = Array.isArray(data) ? data : (data.results ?? []);
        institutionCache = list;
      } else {
        institutionCache = [];
      }
    } catch {
      institutionCache = [];
    }
  }
  const match = institutionCache.find(
    (item) =>
      (local && item.name?.toUpperCase() === local.name.toUpperCase()) ||
      item.code === bankCode ||
      String(item.id) === bankCode,
  );
  const code = match?.nip_code ?? match?.code;
  // Didit needs the 6-digit NIP code; INTER is 9 digits, so fall back to the 3-digit code.
  return code && code.replace(/\D/g, '').length === 6 ? code : bankCode;
}

export async function checkDiditAccount(
  recipientName: string,
  accountNumber: string,
  bankCode: string,
  fetchImpl: typeof fetch = fetch,
): Promise<AccountCheckResponse> {
  const apiKey = process.env.DIDIT_API_KEY;
  if (!apiKey) {
    return { result: 'cannot_verify', row: 'Could not run', detail: 'DIDIT_API_KEY is missing' };
  }
  const base = (process.env.DIDIT_BASE_URL || 'https://verification.didit.me').replace(/\/$/, '');
  try {
    const nipCode = await resolveNipCode(bankCode, apiKey, base, fetchImpl);
    const response = await fetchImpl(`${base}/v3/bank/account-check/`, {
      method: 'POST',
      headers: { 'x-api-key': apiKey, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        country: 'NGA',
        account: { bank_code: nipCode, account_number: accountNumber },
        holder: { full_name: recipientName },
      }),
      cache: 'no-store',
    });
    if (!response.ok) {
      let apiDetail = '';
      try {
        const body = (await response.json()) as { detail?: unknown; code?: unknown; message?: unknown };
        apiDetail = String(body.detail ?? body.message ?? body.code ?? '').slice(0, 200);
      } catch {
        apiDetail = '';
      }
      return {
        result: 'cannot_verify',
        row: 'Could not run',
        detail: `Didit account check failed (${response.status})${apiDetail ? `: ${apiDetail}` : ''}`,
      };
    }
    const data = (await response.json()) as { result?: string; status?: string };
    const status = (data.result ?? data.status ?? '').toLowerCase();
    if (status === 'match' || status === 'matched' || status === 'approved') {
      return rowForDidit('match');
    }
    if (status === 'close_match' || status === 'partial_match') {
      return rowForDidit('close_match');
    }
    if (status === 'no_match' || status === 'not_match' || status === 'declined') {
      return rowForDidit('no_match');
    }
    return { ...rowForDidit('cannot_verify'), detail: `Didit returned "${status || 'no status'}"` };
  } catch (error) {
    return {
      result: 'cannot_verify',
      row: 'Could not run',
      detail: error instanceof Error ? error.message : 'Didit call failed',
    };
  }
}
