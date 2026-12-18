const PRESSURE_PATTERNS = [
  /\burgent(?:ly)?\b/i,
  /\bsend (?:it |the money )?now\b/i,
  /\blast chance\b/i,
  /\bimmediately\b/i,
  /\bright now\b/i,
  /\bact fast\b/i,
  /\bdon'?t delay\b/i,
  /\bexpires? (?:soon|today|in \d+)\b/i,
  /\bbefore it'?s too late\b/i,
  /\bonly \d+ (?:minutes?|hours?) left\b/i,
  /\bhurry\b/i,
];

export function urgencyFor(text: string): 'none' | 'present' {
  return PRESSURE_PATTERNS.some((pattern) => pattern.test(text)) ? 'present' : 'none';
}
