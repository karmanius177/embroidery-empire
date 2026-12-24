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
  fileName?: string;
  fileSize?: number;
  fileType?: string;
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
  file?: File | null,
): Promise<SubmissionResult> {
  const referenceId = `IV-${Date.now().toString(36).toUpperCase().slice(-6)}`;

  if (CUSTOM_ENDPOINT.trim().length > 0) {
    let body: BodyInit;
    const headers: Record<string, string> = { Accept: 'application/json' };

    if (file) {
      const formData = new FormData();
      formData.append('referenceId', referenceId);
      formData.append('submittedAt', payload.submittedAt);
      formData.append('locale', payload.locale);
      formData.append('phone', payload.phone);
      if (payload.comment) formData.append('comment', payload.comment);
      if (payload.service) formData.append('service', payload.service);
      formData.append('sourceUrl', payload.sourceUrl);
      formData.append('file', file, file.name);
      body = formData;
    } else {
      headers['Content-Type'] = 'application/json';
      body = JSON.stringify({ referenceId, ...payload });
    }

    const response = await fetch(CUSTOM_ENDPOINT, {
      method: 'POST',
      headers,
      signal: AbortSignal.timeout(15_000),
      body,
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
