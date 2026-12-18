import { describe, expect, it, beforeEach } from 'vitest';
import { checkMonnifyAccount, clearMonnifyTokenCache } from '@/lib/monnify';

type Call = { url: string; init?: RequestInit };

function fakeFetch(name: string, loginStatus = 200, validateStatus = 200): typeof fetch {
  const calls: Call[] = [];
  const impl = (async (input: RequestInfo | URL, init?: RequestInit) => {
    const url = String(input);
    calls.push({ url, init });
    if (url.includes('/api/v1/auth/login')) {
      return new Response(
        JSON.stringify({
          requestSuccessful: true,
          responseBody: { accessToken: 'test-token', expiresIn: 3600 },
        }),
        { status: loginStatus },
      );
    }
    return new Response(
      JSON.stringify({
        requestSuccessful: validateStatus === 200,
        responseBody: validateStatus === 200 ? { accountName: name } : {},
      }),
      { status: validateStatus },
    );
  }) as typeof fetch;
  return impl;
}

beforeEach(() => {
  process.env.MONNIFY_API_KEY = 'test-api-key';
  process.env.MONNIFY_SECRET_KEY = 'test-secret';
  process.env.MONNIFY_BASE_URL = 'https://sandbox.monnify.com';
  clearMonnifyTokenCache();
});

describe('checkMonnifyAccount', () => {
  it('maps an exact name to Matched', async () => {
    const result = await checkMonnifyAccount('Adeola Bank', '0123456789', '058', fakeFetch('Adeola Bank'));
    expect(result).toEqual({ result: 'match', row: 'Matched' });
  });

  it('maps a partial name to Unclear', async () => {
    const result = await checkMonnifyAccount('Adeola Bank', '0123456789', '058', fakeFetch('Adeola O Bank'));
    expect(result).toEqual({ result: 'close_match', row: 'Unclear' });
  });

  it('maps a different name to Failed', async () => {
    const result = await checkMonnifyAccount('Adeola Bank', '0123456789', '058', fakeFetch('Chinedu Okeke'));
    expect(result).toEqual({ result: 'no_match', row: 'Failed' });
  });

  it('maps a failed call to Could not run', async () => {
    const result = await checkMonnifyAccount(
      'Adeola Bank',
      '0123456789',
      '058',
      fakeFetch('Adeola Bank', 200, 500),
    );
    expect(result).toMatchObject({ result: 'cannot_verify', row: 'Could not run' });
  });

  it('maps a missing name to Could not run', async () => {
    const result = await checkMonnifyAccount('Adeola Bank', '0123456789', '058', fakeFetch(''));
    expect(result).toMatchObject({ result: 'cannot_verify', row: 'Could not run' });
  });
});
