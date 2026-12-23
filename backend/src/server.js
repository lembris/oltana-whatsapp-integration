import 'dotenv/config';
import express from 'express';
import crypto from 'node:crypto';

const app = express();
const port = Number(process.env.PORT || 3000);

// Keep the raw body for Meta webhook signature validation.
app.use('/webhooks/whatsapp', express.raw({ type: 'application/json' }));
app.use(express.json({ limit: '1mb' }));

app.get('/health', (_req, res) => {
  res.json({ status: 'ok', service: 'oltana-whatsapp-integration' });
});

app.get('/webhooks/whatsapp', (req, res) => {
  const mode = req.query['hub.mode'];
  const token = req.query['hub.verify_token'];
  const challenge = req.query['hub.challenge'];

  if (
    mode === 'subscribe' &&
    token &&
    token === process.env.WHATSAPP_WEBHOOK_VERIFY_TOKEN
  ) {
    return res.status(200).send(challenge);
  }
  return res.sendStatus(403);
});

function validMetaSignature(rawBody, signatureHeader, appSecret) {
  if (!Buffer.isBuffer(rawBody) || !signatureHeader || !appSecret) return false;
  const expected = 'sha256=' + crypto
    .createHmac('sha256', appSecret)
    .update(rawBody)
    .digest('hex');

  const received = Buffer.from(signatureHeader);
  const calculated = Buffer.from(expected);
  return received.length === calculated.length &&
    crypto.timingSafeEqual(received, calculated);
}

app.post('/webhooks/whatsapp', (req, res) => {
  const valid = validMetaSignature(
    req.body,
    req.get('x-hub-signature-256'),
    process.env.META_APP_SECRET
  );

  if (!valid) return res.sendStatus(401);

  let payload;
  try {
    payload = JSON.parse(req.body.toString('utf8'));
  } catch {
    return res.sendStatus(400);
  }

  // TODO: persist and enqueue the event. Do not perform slow work here.
  // TODO: resolve the tenant using the WABA/phone-number metadata.
  console.log('Verified WhatsApp webhook received:', {
    object: payload?.object,
    entryCount: Array.isArray(payload?.entry) ? payload.entry.length : 0
  });

  return res.sendStatus(200);
});

app.post('/api/messages/text', async (req, res) => {
  const { to, body } = req.body ?? {};
  const token = process.env.WHATSAPP_ACCESS_TOKEN;
  const phoneNumberId = process.env.WHATSAPP_PHONE_NUMBER_ID;
  const version = process.env.META_GRAPH_API_VERSION;

  if (!to || !body || typeof to !== 'string' || typeof body !== 'string') {
    return res.status(400).json({ error: 'Provide "to" and "body" as strings.' });
  }
  if (!token || !phoneNumberId || !version || version === 'vXX.X') {
    return res.status(503).json({ error: 'WhatsApp API environment is not configured.' });
  }

  try {
    const response = await fetch(
      `https://graph.facebook.com/${version}/${phoneNumberId}/messages`,
      {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          messaging_product: 'whatsapp',
          recipient_type: 'individual',
          to,
          type: 'text',
          text: { preview_url: false, body }
        })
      }
    );

    const result = await response.json();
    if (!response.ok) {
      return res.status(response.status).json({
        error: 'Meta rejected the message request.',
        details: result
      });
    }
    return res.status(202).json({
      accepted: true,
      meta: result,
      note: 'Track delivery state through webhook status events.'
    });
  } catch {
    return res.status(502).json({ error: 'Could not reach Meta Graph API.' });
  }
});

app.listen(port, () => {
  console.log(`Oltana WhatsApp backend listening on port ${port}`);
});
