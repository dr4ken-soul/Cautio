import { rowForDidit, type AccountCheckResponse } from './didit';

export async function checkDiditAccount(
  recipientName: string,
  accountNumber: string,
  bankCode: string,
  fetchImpl: typeof fetch = fetch,
): Promise<AccountCheckResponse> {
  const apiKey = process.env.DIDIT_API_KEY;
  if (!apiKey) return { result: 'cannot_verify', row: 'Could not run' };
  const base = (process.env.DIDIT_BASE_URL || 'https://verification.didit.me').replace(/\/$/, '');
  try {
    const response = await fetchImpl(`${base}/v3/bank/account-check/`, {
      method: 'POST',
      headers: { 'x-api-key': apiKey, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        country: 'NGA',
        account: { bank_code: bankCode, account_number: accountNumber },
        holder: { full_name: recipientName },
      }),
      cache: 'no-store',
    });
    if (!response.ok) return { result: 'cannot_verify', row: 'Could not run' };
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
    return rowForDidit('cannot_verify');
  } catch {
    return { result: 'cannot_verify', row: 'Could not run' };
  }
}
