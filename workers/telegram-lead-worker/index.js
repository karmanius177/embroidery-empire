const ALLOWED_ORIGINS = new Set([
  'https://karmanius177.github.io',
  'https://www.imperia-vyshyvky.com.ua',
  'https://imperia-vyshyvky.com.ua',
  'http://localhost:5173',
  'http://127.0.0.1:4174',
]);

const MAX_FILE_BYTES = 15 * 1024 * 1024;

function corsHeaders(origin) {
  const allow = ALLOWED_ORIGINS.has(origin) ? origin : 'https://www.imperia-vyshyvky.com.ua';
  return {
    'Access-Control-Allow-Origin': allow,
    'Access-Control-Allow-Headers': 'Content-Type, Accept',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    Vary: 'Origin',
  };
}

function clip(value, max = 500) {
  const str = String(value ?? '').trim();
  return str ? str.slice(0, max) : '—';
}

export default {
  async fetch(request, env) {
    const origin = request.headers.get('Origin') ?? '';
    const headers = corsHeaders(origin);

    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers });
    }

    if (request.method !== 'POST' || !ALLOWED_ORIGINS.has(origin)) {
      return new Response(JSON.stringify({ ok: false, error: 'Forbidden' }), {
        status: 403,
        headers: { ...headers, 'Content-Type': 'application/json' },
      });
    }

    if (!env.TG_TOKEN || !env.TG_CHAT_ID) {
      return new Response(JSON.stringify({ ok: false, error: 'Worker secrets not configured' }), {
        status: 500,
        headers: { ...headers, 'Content-Type': 'application/json' },
      });
    }

    const contentType = request.headers.get('Content-Type') ?? '';
    let lead = null;
    let file = null;

    try {
      if (contentType.includes('multipart/form-data')) {
        const fd = await request.formData();
        lead = {
          referenceId: fd.get('referenceId'),
          phone: fd.get('phone'),
          service: fd.get('service'),
          comment: fd.get('comment'),
          locale: fd.get('locale'),
          sourceUrl: fd.get('sourceUrl'),
        };
        const maybeFile = fd.get('file');
        if (
          maybeFile &&
          typeof maybeFile === 'object' &&
          'arrayBuffer' in maybeFile &&
          maybeFile.size > 0
        ) {
          if (maybeFile.size > MAX_FILE_BYTES) {
            return new Response(JSON.stringify({ ok: false, error: 'File too large' }), {
              status: 413,
              headers: { ...headers, 'Content-Type': 'application/json' },
            });
          }
          file = maybeFile;
        }
      } else {
        lead = await request.json();
      }
    } catch {
      return new Response(JSON.stringify({ ok: false, error: 'Invalid payload' }), {
        status: 400,
        headers: { ...headers, 'Content-Type': 'application/json' },
      });
    }

    const phone = String(lead?.phone ?? '').trim();
    if (!/^\+\d{8,15}$/.test(phone)) {
      return new Response(JSON.stringify({ ok: false, error: 'Invalid phone' }), {
        status: 400,
        headers: { ...headers, 'Content-Type': 'application/json' },
      });
    }

    const lines = [
      `🧵 Нова заявка ${clip(lead.referenceId, 24)}`,
      `📞 Телефон: ${phone}`,
      `📌 Послуга: ${clip(lead.service, 120)}`,
      `💬 Коментар: ${clip(lead.comment, 500)}`,
      `🌐 Мова: ${clip(lead.locale, 10)}`,
    ];
    const text = lines.join('\n');

    let tgResp;
    if (file) {
      const tgForm = new FormData();
      tgForm.append('chat_id', String(env.TG_CHAT_ID));
      tgForm.append('caption', text.slice(0, 1024));
      tgForm.append('document', file, file.name || 'attachment');
      tgResp = await fetch(`https://api.telegram.org/bot${env.TG_TOKEN}/sendDocument`, {
        method: 'POST',
        body: tgForm,
      });
    } else {
      tgResp = await fetch(`https://api.telegram.org/bot${env.TG_TOKEN}/sendMessage`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          chat_id: env.TG_CHAT_ID,
          text,
        }),
      });
    }

    if (!tgResp.ok) {
      return new Response(JSON.stringify({ ok: false, error: 'Telegram delivery failed' }), {
        status: 502,
        headers: { ...headers, 'Content-Type': 'application/json' },
      });
    }

    return new Response(JSON.stringify({ ok: true }), {
      status: 200,
      headers: { ...headers, 'Content-Type': 'application/json' },
    });
  },
};
