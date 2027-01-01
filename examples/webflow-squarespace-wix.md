# CMS Integration Guide: Webflow, Squarespace, Wix, and WordPress

Add a free browser call button to any Contact, Booking, or Patient Coordination page in under two minutes with zero JavaScript SDK and zero changes to your existing phone system.

Setup and live per-minute rate calculator: https://internationalcall.co/business/call-button

## Before you embed

1. Open https://internationalcall.co/app/call-buttons and enter your office landline or reception number.
2. Fund prepaid credit (Stripe card checkout with VAT/EIN invoice; no monthly fee, unused credit valid 12 months).
3. Answer the automated 15-second verification call to confirm you own the line (supports switchboard extensions).
4. Set your hard safety limits (max call length, daily spend cap, monthly spend cap, simultaneous calls, optional office hours).
5. Copy your verified `https://internationalcall.co/reach/<your-slug>` address and paste it into any CMS below.

## Webflow

1. Open your Contact or Support page in Webflow Designer.
2. Drag an **Embed** (Code Embed) element next to your international phone number.
3. Paste either the zero-JS anchor button or the inline iframe with `allow="microphone"`:

```html
<iframe
  src="https://internationalcall.co/reach/your-desk?embed=1"
  title="Call Your Office free"
  allow="microphone"
  style="width:100%;max-width:440px;height:480px;border:1px solid #E2E8F0;border-radius:16px;"
  loading="lazy"
></iframe>
```

4. Publish your site. Visitors press once, grant browser microphone permission, and connect straight to your phone.

## Squarespace

1. Edit your Contact or Booking page and add a **Button Block** or **Code Block**.
2. For a **Button Block**, set the URL to `https://internationalcall.co/reach/your-desk`, label it `Call us free from your browser`, and enable **Open link in new tab**.
3. For an inline card, add a **Code Block** (HTML) and paste the `<iframe>` snippet above with `allow="microphone"`.

## Wix

1. In Wix Editor, click **Add Elements (+)** -> **Embed Code** -> **Embed HTML** (or add a regular **Button** linked to `https://internationalcall.co/reach/your-desk`).
2. Note: Wix wraps HTML Embed elements in a sandboxed iframe. For seamless microphone access across all mobile browsers on Wix, a direct **Button** opening `https://internationalcall.co/reach/your-desk` in a new tab is the most reliable option.

## WordPress (Gutenberg / Elementor / Divi)

See `examples/wordpress-block.html` for a ready-to-paste Custom HTML block, or drop `https://internationalcall.co/reach/your-desk` directly into any WordPress Button block.

## Security & Spend Control Guarantees

- **Destination locked server-side:** The caller's browser cannot change or spoof the phone number.
- **Hard prepaid ceiling:** Calls bill strictly from prepaid balance with configurable daily/monthly caps and zero overdraft.
- **Built-in abuse protection:** Proof-of-work caller challenge, per-visitor rate limits, cooldowns, optional office-hours schedule, one-click pause, and instant caller blocking.
