import banks from '@/data/banks.json';

export type Bank = { code: string; name: string };

export function matchBankCode(
  list: Bank[],
  bankName: string | null | undefined,
): string | null {
  if (!bankName) return null;
  const query = bankName.toUpperCase().replace(/\s+/g, ' ').trim();
  const exact = list.find((bank) => bank.name.toUpperCase() === query);
  if (exact) return exact.code;
  const contained = list.find(
    (bank) =>
      bank.name.toUpperCase().includes(query) || query.includes(bank.name.toUpperCase()),
  );
  return contained?.code ?? null;
}

export function bankNameForCode(code: string | null | undefined): string | null {
  if (!code) return null;
  return (banks as Bank[]).find((bank) => bank.code === code)?.name ?? null;
}
