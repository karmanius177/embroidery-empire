/**
 * Formats raw digits, pasted numbers, or browser-autofilled phone strings
 * into a clean Ukrainian phone mask: +38 (0XX) XXX-XX-XX
 */
export function formatUaPhone(raw: string): string {
  let digits = raw.replace(/\D/g, '');
  if (!digits) return '';

  // Normalize common country-code prefixes from typing, paste, or browser autofill
  if (digits.startsWith('380')) {
    digits = digits.slice(2);
  } else if (digits.startsWith('38') && digits.length > 2) {
    digits = digits.slice(2);
  } else if (digits.startsWith('80') && digits.length >= 10) {
    digits = digits.slice(1);
  } else if (!digits.startsWith('0') && digits.length >= 1) {
    // Allow users to start directly with operator code like "96..." -> "096..."
    digits = `0${digits}`;
  }

  digits = digits.slice(0, 10);

  const p1 = digits.slice(0, 3);
  const p2 = digits.slice(3, 6);
  const p3 = digits.slice(6, 8);
  const p4 = digits.slice(8, 10);

  if (digits.length <= 3) return `+38 (${p1}`;
  if (digits.length <= 6) return `+38 (${p1}) ${p2}`;
  if (digits.length <= 8) return `+38 (${p1}) ${p2}-${p3}`;
  return `+38 (${p1}) ${p2}-${p3}-${p4}`;
}

export function initUaPhoneMask(input: HTMLInputElement): void {
  const applyMask = (): void => {
    const formatted = formatUaPhone(input.value);
    if (input.value !== formatted) {
      input.value = formatted;
    }
  };

  input.addEventListener('keydown', (e) => {
    if (e.key !== 'Backspace') return;
    const start = input.selectionStart;
    const end = input.selectionEnd;
    if (start === null || end === null || start !== end) return;

    // If user backspaces onto a mask separator, remove the preceding digit smoothly
    const prevChar = input.value[start - 1];
    if (prevChar && /[\s()+-]/.test(prevChar)) {
      e.preventDefault();
      const before = input.value.slice(0, start);
      const digitMatches = before.replace(/\D/g, '');
      // Keep "+38" prefix from getting stuck: if only country code remains, clear input
      const localDigits = digitMatches.startsWith('38') ? digitMatches.slice(2) : digitMatches;
      if (localDigits.length <= 1) {
        input.value = '';
      } else {
        input.value = formatUaPhone(localDigits.slice(0, -1));
      }
      input.dispatchEvent(new Event('input', { bubbles: true }));
    }
  });

  input.addEventListener('input', applyMask);
  // Normalize browser autofill / autocomplete insertions
  input.addEventListener('change', applyMask);
}
