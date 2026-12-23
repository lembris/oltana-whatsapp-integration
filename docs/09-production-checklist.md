# 9. Production deployment checklist

## Meta

- [ ] Oltana Business Portfolio created and accurate.
- [ ] Meta app associated with the correct portfolio.
- [ ] WhatsApp product configured.
- [ ] Production phone number registered and active.
- [ ] Display name and required business checks completed.
- [ ] Required permissions and app access approved.
- [ ] Production token configured and safely stored.
- [ ] Webhook callback verified and `messages` subscribed.
- [ ] Required templates approved.
- [ ] Pricing and messaging limits reviewed.

## Backend

- [ ] Deploy behind HTTPS.
- [ ] Replace `vXX.X` with a supported Graph API version.
- [ ] Set secrets in a managed secret store.
- [ ] Keep webhook signature validation enabled.
- [ ] Add persistent message/event storage.
- [ ] Add a queue and retry strategy with idempotency.
- [ ] Add rate limiting and request validation.
- [ ] Add monitoring, alerting, backups, and incident response.
- [ ] Configure log redaction and retention.
- [ ] Test token rotation and recovery.
- [ ] Document opt-in and opt-out handling.

## Multi-business readiness (Phase 2)

- [ ] Complete Meta Embedded Signup onboarding.
- [ ] Confirm Tech Provider / app review requirements.
- [ ] Implement tenant isolation and authorization tests.
- [ ] Encrypt tokens per tenant.
- [ ] Map webhook events to the correct tenant.
- [ ] Add tenant-specific billing/usage tracking.
- [ ] Add data export/deletion and support procedures.
- [ ] Complete security and privacy review.
