# 3. Credentials and security

## Environment variables

Copy `.env.example` to `.env`. Fill in the values from the Meta app and WhatsApp API Setup panel.

- `META_GRAPH_API_VERSION`: use a currently supported Graph API version from Meta's documentation. Replace `vXX.X`; do not deploy the placeholder.
- `META_APP_ID`: Meta application ID.
- `META_APP_SECRET`: Meta app secret; server-side only.
- `WHATSAPP_ACCESS_TOKEN`: token with the required WhatsApp permissions.
- `WHATSAPP_PHONE_NUMBER_ID`: ID of the sending phone number.
- `WHATSAPP_BUSINESS_ACCOUNT_ID`: WABA ID.
- `WHATSAPP_WEBHOOK_VERIFY_TOKEN`: a long random value created by Oltana and entered in Meta's webhook configuration.

## Security rules

1. Never commit `.env`.
2. Never expose an access token or app secret in frontend JavaScript.
3. Never log authorization headers, tokens, app secrets, or full sensitive message content.
4. Validate `X-Hub-Signature-256` against the raw POST body using the Meta App Secret.
5. Use HTTPS in production.
6. Restrict system-user and employee permissions to least privilege.
7. Rotate credentials if exposed; revoke compromised tokens.
8. Add rate limiting, request size limits, monitoring, and abuse detection before public launch.
9. Protect customer phone numbers and message contents; define retention and deletion rules.
10. Keep a record of customer opt-in and opt-out requests.

## Webhook signature

Meta signs webhook POST bodies with the app secret. The backend must calculate HMAC-SHA256 over the exact raw request bytes and compare it with the `X-Hub-Signature-256` header using a timing-safe comparison. Do not parse and re-serialize the JSON before validating the signature.

## Token lifecycle

The temporary token shown in the dashboard is for setup/testing. For production, use the production token arrangement supported by the app and business. Token expiry and renewal behaviour depend on the selected token type and Meta's current platform rules.
