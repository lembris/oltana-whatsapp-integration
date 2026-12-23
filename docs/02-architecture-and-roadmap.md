# 2. Architecture and roadmap

## Chosen direction: own use first, multi-business later

Oltana will first connect its own business number and validate the integration. The code should avoid assumptions that make future client onboarding impossible.

### Phase 1 — Oltana internal integration

- One Oltana WABA and one or more Oltana-controlled phone numbers.
- Secure server-side token configuration.
- Send text/template messages.
- Receive inbound messages and delivery/read status webhooks.
- Basic logs and manual operational support.

### Phase 2 — Multi-business platform

Use Meta Embedded Signup so each client business can connect its own Meta Business Portfolio, WABA, and phone number through an authorized onboarding flow.

Recommended components:

1. **Tenant service:** one tenant per customer business.
2. **Onboarding service:** Embedded Signup launch, callback handling, account/phone discovery, and onboarding state.
3. **Credential vault:** encrypted storage of each tenant's tokens and related identifiers.
4. **WhatsApp adapter:** sends messages using the selected tenant's credentials and phone number.
5. **Webhook ingress:** validates Meta signatures, identifies the relevant WABA/phone number, and routes events to the correct tenant.
6. **Message service:** templates, conversation records, delivery status, retry rules, and opt-out handling.
7. **Admin portal:** tenant setup, number status, templates, usage, and support tools.
8. **Queue and workers:** asynchronous sends and webhook processing.
9. **Audit and monitoring:** access logs, security events, delivery metrics, and operational alerts.

### Suggested future data model

- `tenants`: business/customer identity and status.
- `meta_connections`: tenant ID, WABA ID, connection status, encrypted token reference.
- `phone_numbers`: tenant ID, Meta phone-number ID, display number, status.
- `message_templates`: tenant ID, Meta template name, language, category, approval status.
- `messages`: tenant ID, phone-number ID, direction, recipient, Meta message ID, status, timestamps.
- `webhook_events`: event ID/hash, tenant ID, received time, processing state.
- `consent_records`: tenant ID, contact, consent source, purpose, timestamp, and opt-out state.

Do not store access tokens as plaintext in ordinary application tables. Prefer a secrets manager or envelope encryption with managed keys.

## Important multi-tenant boundary

Every operation must be scoped to a tenant and a phone number owned by that tenant. Never accept a client-supplied arbitrary Phone Number ID and combine it with a shared Oltana token. Resolve the tenant's authorized Meta connection on the server.

## Embedded Signup and provider requirements

Before offering a platform to external businesses, review Meta's current Tech Provider / Solution Partner requirements, Embedded Signup requirements, app review, business verification, permissions, and any required access verification. Do not assume that creating a basic Cloud API app automatically authorizes Oltana to onboard customers at scale.

Official reference: [WhatsApp Embedded Signup](https://developers.facebook.com/docs/whatsapp/embedded-signup/).
