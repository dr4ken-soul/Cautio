export type VisionFields = {
  counterpartyName: string | null;
  bankName: string | null;
  accountNumber: string | null;
  accountNumberMasked: boolean;
  amount: string | null;
  currency: string | null;
  date: string | null;
  status: string | null;
  transactionNumber: string | null;
};

export const EXTRACTION_PROMPT = `Read this Nigerian bank-transfer alert, payment receipt or payment screenshot.
Return ONLY a JSON object with these keys:
counterpartyName, bankName, accountNumber, accountNumberMasked, amount, currency, date, status, transactionNumber.
Rules:
- If the image is not a bank-transfer alert, receipt or payment screenshot, return every value as null and set status to "not_a_payment".
- Use null for anything not visible. Do not guess.
- counterpartyName: the recipient/beneficiary/account name exactly as written. Look for labels like Recipient, Beneficiary, Account Name, Paid to, Transfer to, Credited to, Sender Details, or "Transfer from".
- accountNumber: the 10-digit account number, digits only, whenever 10 digits are visible. Copy it digit by digit and check each digit once more before answering. Never invent a digit.
- bankName: the bank exactly as written, including when it sits inline like "NAME | OPay | 814****207" or beside a logo.
- accountNumberMasked: true if any digit of the account number is hidden (for example with * or x), even when the bank name and name are readable.
- amount: the transferred amount as digits and a decimal point only, no commas or currency symbol.
- currency: the ISO code, usually NGN.
- status: the transaction status if shown ("successful", "pending", "failed"), or "not_a_payment".
- Do not include bank logos, colours or anything else.`;

type GroqResponse = {
  choices?: Array<{ message?: { content?: string } }>;
};

type CloudflareResponse = {
  result?: { response?: string };
};

export function parseModelJson(raw: string): VisionFields {
  const start = raw.indexOf('{');
  const end = raw.lastIndexOf('}');
  if (start < 0 || end <= start) throw new Error('No JSON in model response');
  const parsed = JSON.parse(raw.slice(start, end + 1)) as Record<string, unknown>;
  const str = (key: string): string | null => {
    const value = parsed[key];
    if (typeof value !== 'string') return null;
    const trimmed = value.trim();
    return trimmed && trimmed.toLowerCase() !== 'null' ? trimmed : null;
  };
  const accountNumber = str('accountNumber')?.replace(/\D/g, '') ?? null;
  const maskedFlag = parsed.accountNumberMasked;
  return {
    counterpartyName: str('counterpartyName'),
    bankName: str('bankName'),
    accountNumber: accountNumber && accountNumber.length === 10 ? accountNumber : null,
    accountNumberMasked:
      maskedFlag === true ||
      (typeof maskedFlag === 'string' && maskedFlag.toLowerCase() === 'true') ||
      Boolean(str('accountNumber') && /\D/.test(str('accountNumber') ?? '')),
    amount: str('amount')?.replace(/,/g, '') ?? null,
    currency: str('currency')?.toUpperCase() ?? null,
    date: str('date'),
    status: str('status'),
    transactionNumber: str('transactionNumber'),
  };
}

async function callGroq(imageDataUrl: string, fetchImpl: typeof fetch): Promise<string> {
  const key = process.env.GROQ_API_KEY;
  if (!key) throw new Error('GROQ_API_KEY is missing');
  const model = process.env.GROQ_VISION_MODEL || 'qwen/qwen3.8-27b';
  const response = await fetchImpl('https://api.groq.com/openai/v1/chat/completions', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${key}` },
    body: JSON.stringify({
      model,
      temperature: 0,
      response_format: { type: 'json_object' },
      messages: [
        {
          role: 'user',
          content: [
            { type: 'text', text: EXTRACTION_PROMPT },
            { type: 'image_url', image_url: { url: imageDataUrl } },
          ],
        },
      ],
    }),
    cache: 'no-store',
  });
  if (!response.ok) throw new Error(`Groq vision failed (${response.status})`);
  const data = (await response.json()) as GroqResponse;
  return data.choices?.[0]?.message?.content ?? '';
}

async function callCloudflare(imageBase64: string, fetchImpl: typeof fetch): Promise<string> {
  const account = process.env.CLOUDFLARE_ACCOUNT_ID;
  const token = process.env.CLOUDFLARE_API_TOKEN;
  if (!account || !token) throw new Error('Cloudflare credentials are missing');
  const binary = Uint8Array.from(atob(imageBase64), (char) => char.charCodeAt(0));
  const response = await fetchImpl(
    `https://api.cloudflare.com/client/v4/accounts/${account}/ai/run/@cf/meta/llama-3.2-11b-vision-instruct`,
    {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify({
        prompt: EXTRACTION_PROMPT,
        image: Array.from(binary),
      }),
      cache: 'no-store',
    },
  );
  if (!response.ok) throw new Error(`Cloudflare vision failed (${response.status})`);
  const data = (await response.json()) as CloudflareResponse;
  return data.result?.response ?? '';
}

export async function extractFromImage(
  imageBase64: string,
  mimeType: string,
  fetchImpl: typeof fetch = fetch,
): Promise<VisionFields> {
  const dataUrl = `data:${mimeType};base64,${imageBase64}`;
  if (process.env.GROQ_API_KEY) {
    try {
      return parseModelJson(await callGroq(dataUrl, fetchImpl));
    } catch (error) {
      if (!process.env.CLOUDFLARE_API_TOKEN) throw error;
    }
  }
  return parseModelJson(await callCloudflare(imageBase64, fetchImpl));
}

export async function extractFromPdfText(
  text: string,
  fetchImpl: typeof fetch = fetch,
): Promise<VisionFields> {
  const key = process.env.GROQ_API_KEY;
  if (!key) throw new Error('GROQ_API_KEY is missing for PDF extraction');
  const model = process.env.GROQ_VISION_MODEL || 'qwen/qwen3.8-27b';
  const response = await fetchImpl('https://api.groq.com/openai/v1/chat/completions', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${key}` },
    body: JSON.stringify({
      model,
      temperature: 0,
      response_format: { type: 'json_object' },
      messages: [
        {
          role: 'user',
          content: `${EXTRACTION_PROMPT}\n\nPDF text:\n${text.slice(0, 12000)}`,
        },
      ],
    }),
    cache: 'no-store',
  });
  if (!response.ok) throw new Error(`Groq PDF extraction failed (${response.status})`);
  const data = (await response.json()) as GroqResponse;
  return parseModelJson(data.choices?.[0]?.message?.content ?? '');
}
