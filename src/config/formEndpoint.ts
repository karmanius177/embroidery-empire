export type Locale = 'uk' | 'ru' | 'en';

/**
 * Feedback & Cost Calculation Form Delivery Configuration.
 *
 * When you are ready to connect Telegram, CRM, Make/Zapier, or your backend API:
 * 1. Create a `.env` file in the project root with:
 *    VITE_FORM_ENDPOINT="https://your-webhook-or-api-url.com/lead"
 * 2. Or set `CUSTOM_ENDPOINT` directly below.
 *
 * While empty, the form runs in local preview/staging mode: it validates all fields,
 * stores the lead locally for inspection, and shows the structured JSON payload ready
 * for integration.
 */
const CUSTOM_ENDPOINT = (import.meta.env.VITE_FORM_ENDPOINT as string | undefined) ?? '';

export interface EmbroideryLeadPayload {
  submittedAt: string;
  locale: Locale;
  phone: string;
  comment?: string;
  service?: string;
  sourceUrl: string;
}

export interface SubmissionResult {
  ok: boolean;
  mode: 'live' | 'preview';
  referenceId: string;
  payload: EmbroideryLeadPayload;
}

export async function submitEmbroideryLead(
  payload: EmbroideryLeadPayload,
): Promise<SubmissionResult> {
  const referenceId = `IV-${Date.now().toString(36).toUpperCase().slice(-6)}`;

  if (CUSTOM_ENDPOINT.trim().length > 0) {
    const response = await fetch(CUSTOM_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      signal: AbortSignal.timeout(10_000),
      body: JSON.stringify({
        referenceId,
        ...payload,
      }),
    });

    if (!response.ok) {
      throw new Error(`Endpoint responded with HTTP ${response.status}`);
    }

    return {
      ok: true,
      mode: 'live',
      referenceId,
      payload,
    };
  }

  // Staging / Preview mode until destination webhook is configured
  await new Promise((resolve) => setTimeout(resolve, 450));
  try {
    const key = 'imperia_vyshyvky_staged_leads';
    const existingRaw = localStorage.getItem(key);
    const existing: unknown[] = existingRaw ? (JSON.parse(existingRaw) as unknown[]) : [];
    existing.unshift({ referenceId, ...payload });
    localStorage.setItem(key, JSON.stringify(existing.slice(0, 20)));
  } catch {
    // Ignore storage quota errors in private browsing
  }

  return {
    ok: true,
    mode: 'preview',
    referenceId,
    payload,
  };
}
