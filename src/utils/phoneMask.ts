/**
 * Normalizes Ukrainian and international phone numbers without a destructive live mask.
 * Accepts: +380965084889, 380965084889, 80965084889, 0965084889, 965084889, or +48501234567.
 * Rejects invalid sequences like 0000000000 or too-short inputs.
 */
export function normalizePhone(raw: string): string | null {
  const s = raw.trim();
  const d = s.replace(/\D/g, '');
  const ua = d.match(/^(?:38|8)?(0[3-9]\d{8})$/);
  if (ua) return `+38${ua[1]}`;
  if (/^[3-9]\d{8}$/.test(d) && !s.startsWith('+')) return `+380${d}`;
  if (s.startsWith('+') && !d.startsWith('380') && /^[1-9]\d{7,14}$/.test(d)) return `+${d}`;
  return null;
}

export function initPhoneInput(input: HTMLInputElement, getMessage: () => string): void {
  const validate = (): void => {
    input.setCustomValidity(!input.value || normalizePhone(input.value) ? '' : getMessage());
  };
  input.addEventListener('input', validate);
  input.addEventListener('change', validate);
}
