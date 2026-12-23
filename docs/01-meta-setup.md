# 1. Meta and WhatsApp Business setup

This guide establishes Oltana's own WhatsApp Cloud API connection first. Meta may update labels and onboarding screens, so use the official links below if a screen differs.

## A. Create or confirm Oltana's Meta Business Portfolio

1. Sign in at [Meta Business Suite](https://business.facebook.com/).
2. Create or select the Business Portfolio for Oltana Softworks Limited.
3. Enter accurate business details and an email address that Oltana controls.
4. Add people with only the access they need.
5. Keep the portfolio's business information consistent with Oltana's official records.

Business verification may not be required for initial test-mode development, but Meta may require it for production access, higher limits, or particular features. Follow the status and requirements shown in Business Settings.

## B. Register as a Meta developer

1. Open [Meta for Developers](https://developers.facebook.com/).
2. Sign in and complete developer registration.
3. Open [My Apps](https://developers.facebook.com/apps/).
4. Create an app using the business-oriented app type offered by Meta.
5. Associate it with Oltana's Business Portfolio where prompted.
6. Record the App ID and keep the App Secret private.

## C. Add WhatsApp

1. Open the app dashboard.
2. Add the WhatsApp product/use case offered in the dashboard.
3. Open the WhatsApp API Setup or Getting Started panel.
4. Select or create the WhatsApp Business Account (WABA) as guided.
5. Start with Meta's test phone number and add an allowed recipient for testing.
6. Record the test Phone Number ID and WABA ID.

## D. Add Oltana's real phone number

Before registering a number, decide whether it must continue working in the WhatsApp Business mobile app. A number already registered with WhatsApp may require migration or an eligible coexistence flow. Do not delete or migrate an existing account until the implications have been checked.

1. Confirm the number can receive the verification method Meta offers.
2. Add the number in WhatsApp Manager / API Setup.
3. Complete phone verification.
4. Configure the display name and business profile as required.
5. Complete any requested business, display-name, or phone-number checks.

Use a number controlled by Oltana, not a staff member's personal number.

## E. Generate production credentials

For early testing, the temporary token in API Setup is sufficient. Do not use it as the production credential.

For production, configure a System User in Business Settings, assign the relevant app and WhatsApp assets, and generate a token with the permissions required by the app. Common permissions include:

- `whatsapp_business_messaging`
- `whatsapp_business_management`

The exact permissions, access level, review requirements, and token options depend on the app and Meta's current rules. Store the token in a secrets manager or protected server environment. Never place it in browser code, source control, screenshots, or logs.

## F. Set the webhook

1. Deploy the backend to a public HTTPS address.
2. Set the callback URL to `https://YOUR_DOMAIN/webhooks/whatsapp`.
3. Set the verify token to the same random secret configured as `WHATSAPP_WEBHOOK_VERIFY_TOKEN`.
4. Complete Meta's webhook verification.
5. Subscribe the WhatsApp product to the `messages` field.
6. Confirm that incoming messages and status events reach the backend.

The starter backend verifies the GET challenge and validates POST signatures. Keep signature validation enabled in production.

## G. Production checks

- Complete business verification if Meta requires it.
- Confirm the app is in the appropriate live mode and has the required access.
- Confirm the number and display name are approved/active.
- Create and submit message templates that are needed for business-initiated conversations.
- Add a privacy policy and other app information required by Meta.
- Test opt-in, opt-out, template use, and customer-service-window behaviour.
- Review current pricing and messaging limits.

## Official links

- [Get started with Cloud API](https://developers.facebook.com/docs/whatsapp/cloud-api/get-started)
- [Business verification](https://www.facebook.com/business/help/2058515294227817)
- [Cloud API webhooks](https://developers.facebook.com/docs/whatsapp/cloud-api/webhooks)
- [WhatsApp pricing](https://developers.facebook.com/docs/whatsapp/pricing/)
