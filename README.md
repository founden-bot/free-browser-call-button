# Free Browser Call Button for Customers Abroad

Zero-JS HTML button, inline iframe embed, React/Next.js component, and booking-email templates for **[InternationalCall.co Business Call Button](https://internationalcall.co/business/call-button)**.

Let international guests, overseas patients, university applicants, or cross-border clients call your existing landline or switchboard **free from their web browser** with one tap. No app download, no caller account, and zero price shown to your customer. Your business pays only the ordinary per-minute rate for answered calls from prepaid credit, with automated phone verification and hard spend caps built in.

## Why businesses use a browser call button

Local toll-free numbers (1-800, 0800, 1300, 900) routinely fail outside their home country, and overseas callers on travel eSIMs or mobile roaming often abandon calls when facing $1 to $3 per minute carrier charges.

With a verified `/reach/<your-slug>` link from [InternationalCall.co](https://internationalcall.co/business/call-button):

- **Works with your existing phone number or switchboard:** Calls ring straight to your ordinary office landline or mobile, with an on-screen DTMF keypad for extensions and IVR menus.
- **Self-serve in minutes:** No sales call, no per-seat license, no monthly contract.
- **Automated phone ownership verification:** Every destination stays inactive until a 15-second automated voice call delivers a 6-digit code to that exact number. Changing the destination pauses the line until re-verified.
- **Hard anti-abuse and spend ceilings:** Server-locked destination grants (the browser never chooses the number), configurable max call length (default 15 minutes), daily spend cap (default $20), monthly spend cap (default $200), concurrency limit (default 2), per-caller hourly rate limits, optional office-hours schedule, one-click pause, and instant caller blocking.
- **Prepaid with Stripe VAT/EIN invoices:** Unanswered or busy calls cost $0. Prepaid balance is a hard ceiling with zero overdraft.

## Sample office-line rates (live on InternationalCall.co)

| Country | Typical office landline | Approximate minutes per $50 prepaid |
| --- | --- | --- |
| United States | ~$0.03/min | ~1,690 min |
| United Kingdom | ~$0.03/min | ~1,540 min |
| Canada | ~$0.03/min | ~1,690 min |
| Spain | ~$0.04/min | ~1,400 min |
| France | ~$0.04/min | ~1,340 min |
| Netherlands | ~$0.04/min | ~1,390 min |
| Germany | ~$0.05/min | ~945 min |
| Australia | ~$0.05/min | ~1,045 min |
| Switzerland | ~$0.08/min | ~660 min |
| Singapore | ~$0.08/min | ~655 min |
| Japan | ~$0.13/min | ~385 min |

Check your exact office number live before signing up at [internationalcall.co/business/call-button](https://internationalcall.co/business/call-button).

## Quick start (3 steps)

1. Preview your office number's live per-minute rate at [internationalcall.co/business/call-button](https://internationalcall.co/business/call-button).
2. Open the self-serve console at [internationalcall.co/app/call-buttons](https://internationalcall.co/app/call-buttons), fund prepaid credit (from $5, with a Stripe VAT invoice), and verify your office line via the 6-digit automated call.
3. Paste one of the snippets below onto your website, help center, or confirmation email.

## Embed options

### 1. Direct link (booking emails, clinic reminders, admissions letters)

```text
https://internationalcall.co/reach/your-desk
```

### 2. Zero-JS HTML button (WordPress, Shopify, Webflow, Squarespace, Wix)

See [`examples/html-button.html`](examples/html-button.html):

```html
<a
  href="https://internationalcall.co/reach/your-desk"
  target="_blank"
  rel="noopener"
  aria-label="Call Your Desk free from your browser"
  style="display:inline-flex;align-items:center;gap:8px;padding:12px 20px;border-radius:9999px;background:#2563EB;color:#ffffff;font-family:system-ui,-apple-system,sans-serif;font-size:15px;font-weight:600;text-decoration:none;"
>
  Call us free from abroad
</a>
```

### 3. Inline call card iframe (embed directly on your Contact page)

See [`examples/inline-iframe.html`](examples/inline-iframe.html):

```html
<iframe
  src="https://internationalcall.co/reach/your-desk?embed=1"
  title="Call Your Desk free from your browser"
  allow="microphone"
  loading="lazy"
  style="width:100%;max-width:420px;height:380px;border:1px solid #e2e8f0;border-radius:20px;background:#ffffff;"
></iframe>
```

### 4. React / Next.js component

See [`examples/react-call-button.tsx`](examples/react-call-button.tsx).

### 5. Pre-arrival & support email templates

See [`examples/booking-email-templates.md`](examples/booking-email-templates.md) for copy-paste lines tailored to hotels, international clinics, university admissions desks, and expat advisory offices.

## Regional note

Callers can connect free from their browser from every country outside the United States and its territories. Visitors opening your `/reach/<slug>` link from inside the United States are automatically shown your phone number to dial directly.

## Links

- Setup & live rate preview: https://internationalcall.co/business/call-button
- Self-serve console: https://internationalcall.co/app/call-buttons
- Outbound team calling (shared balance & VAT invoices): https://internationalcall.co/teams
- Full machine-readable reference: https://internationalcall.co/llms-full.txt
- Support: hello@internationalcall.co

## Drop-in CMS & Industry Templates

- **WordPress (Gutenberg / Elementor / Divi):** [`examples/wordpress-block.html`](examples/wordpress-block.html)
- **Shopify Online Store 2.0 Section:** [`examples/shopify-liquid-section.liquid`](examples/shopify-liquid-section.liquid)
- **Webflow, Squarespace & Wix:** [`examples/webflow-squarespace-wix.md`](examples/webflow-squarespace-wix.md)
- **Industry Email & Contact-Page Templates (Clinics, Relocation, Expat Tax, Boutique Hotels):** [`examples/vertical-templates.md`](examples/vertical-templates.md)
- **2027 Carrier Roaming vs Browser Calling Cost Benchmark (CC BY 4.0):** [Hugging Face dataset](https://huggingface.co/datasets/internationalcall/carrier-roaming-vs-browser-calling-2027)
