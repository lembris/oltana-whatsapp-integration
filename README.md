# Oltana WhatsApp Integration

A staged WhatsApp Business Platform (Cloud API) integration for Oltana Softworks Limited.

> **Status:** This is a starter repository, not a completed production SaaS. Production multi-business onboarding, persistent storage, queueing, monitoring, tenant administration, and compliance workflows are future implementation tasks.

## Contents

- [Direction](#direction)
- [What this repository contains](#what-this-repository-contains)
- [Getting started](#getting-started)
- [Important implementation notes](#important-implementation-notes)
- [Documentation](#documentation)
- [Suggested Git workflow](#suggested-git-workflow)

## Direction

| Phase | Goal |
| --- | --- |
| **Phase 1** | Connect and operate Oltana's own WhatsApp Business number. |
| **Phase 2** | Extend the same foundation into a multi-business platform where client businesses onboard their own WhatsApp Business Accounts and phone numbers through Meta's Embedded Signup flow. |

The initial implementation is deliberately single-tenant at runtime, but its service boundaries and data model are designed to become multi-tenant. Do not share one phone number, WABA, or access token across unrelated client businesses.

## What this repository contains

- A practical Meta setup and onboarding guide.
- Environment-variable template (no real credentials).
- Node.js/Express starter API for sending messages and receiving webhooks.
- Notes for secure token storage, production readiness, and the future multi-tenant architecture.

```text
docs/           Meta onboarding, setup, security, testing, deployment, roadmap
backend/        Express starter API
.env.example    Environment-variable template
```

## Getting started

### Prerequisites

- A Meta account with access to Meta Business Suite and Meta for Developers.
- A Meta Business Portfolio for Oltana.
- A WhatsApp Business Account (WABA) and a phone number eligible for Cloud API.
- Node.js 20+ and npm.
- A publicly reachable HTTPS backend URL for production webhooks.

### Quick start

1. Follow the [Meta setup guide](docs/01-meta-setup.md).
2. Install the backend and create your `.env` file:

   ```bash
   cd backend
   npm install
   cp ../.env.example .env
   ```

3. Fill in `backend/.env` with the values from Meta.
4. Start the server:

   ```bash
   npm run dev
   ```

5. Configure the webhook callback URL as `https://YOUR_DOMAIN/webhooks/whatsapp`.
6. Test with the API examples in the [testing guide](docs/08-testing.md).

## Important implementation notes

### Credentials and security

- The temporary token shown in the Meta API Setup panel is for initial testing only.
- Use a system-user token or the appropriate production token arrangement for live workloads. Token duration and eligibility depend on Meta configuration.
- Never commit `.env`, access tokens, app secrets, or customer data.
- The webhook must validate Meta's `X-Hub-Signature-256` using the raw request body and the Meta App Secret. The starter includes this check.

### Delivery and policy

- A successful HTTP response from the send-message endpoint means Meta accepted the request; it does not prove delivery to the recipient. Track webhook status events.
- WhatsApp policy, template rules, pricing, permissions, and Meta UI labels can change. Check the official documentation before launch.

## Documentation

### Project guides

- [Meta and WhatsApp Business setup](docs/01-meta-setup.md)
- [Architecture and roadmap](docs/02-architecture-and-roadmap.md)
- [Credentials and security](docs/03-credentials-and-security.md)
- [Messaging rules and templates](docs/04-messaging-rules.md)
- [Testing the starter API](docs/08-testing.md)
- [Production deployment checklist](docs/09-production-checklist.md)

### Official references

- [Cloud API getting started](https://developers.facebook.com/docs/whatsapp/cloud-api/get-started)
- [Cloud API webhooks](https://developers.facebook.com/docs/whatsapp/cloud-api/webhooks)
- [Embedded Signup](https://developers.facebook.com/docs/whatsapp/embedded-signup/)
- [WhatsApp pricing](https://developers.facebook.com/docs/whatsapp/pricing/)
- [WhatsApp Business Platform policy](https://business.whatsapp.com/policy)
- [Meta Postman collection](https://www.postman.com/meta/whatsapp-business-platform/overview)
