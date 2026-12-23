# 8. Testing the starter API

Start the backend:

```bash
cd backend
npm install
cp ../.env.example .env
# Edit .env and set real test credentials
npm run dev
```

Health check:

```bash
curl http://localhost:3000/health
```

Send a text message (replace the recipient with an allowed test number in international format, digits only):

```bash
curl -X POST http://localhost:3000/api/messages/text \
  -H "Content-Type: application/json" \
  -d '{"to":"2557XXXXXXXX","body":"Hello from Oltana WhatsApp API test."}'
```

The endpoint uses the Phone Number ID and access token configured on the server. Do not pass credentials from the client.

For local webhook testing, expose the local server through a secure HTTPS tunnel, then set the resulting URL in Meta. Do not use an untrusted public tunnel for production.

A successful send response means Meta accepted the API request. Use webhook status events to determine sent, delivered, read, or failed state.
