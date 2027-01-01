/** Normalize an Indian mobile number without implying ownership or WhatsApp verification. */
export function normalizeIndianPhone(input: string): string | null {
  const trimmed = input.trim();
  if (!/^(?:\+?91[\s-]*)?[0-9][0-9\s-]*$/.test(trimmed)) return null;
  const digits = trimmed.replace(/\D/g, '');
  if (digits.length === 10) return digits;
  if (digits.length === 12 && digits.startsWith('91')) return digits.slice(2);
  return null;
}
