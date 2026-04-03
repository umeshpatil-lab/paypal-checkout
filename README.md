# PayPal Live Checkout Integration

A clean, minimal landing page with live PayPal Smart Buttons — built with HTML, CSS, and vanilla JavaScript. No frameworks, no plugins, no unnecessary complexity.

![PHP](https://img.shields.io/badge/PHP-8.x-777BB4?style=flat&logo=php&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6-F7DF1E?style=flat&logo=javascript&logoColor=black)
![PayPal](https://img.shields.io/badge/PayPal-Live%20Integration-003087?style=flat&logo=paypal&logoColor=white)
![HTML5](https://img.shields.io/badge/HTML5-CSS3-E34F26?style=flat&logo=html5&logoColor=white)

---

## What This Project Does

A production-ready PayPal checkout page that:

- Renders PayPal Smart Buttons connected to a **live** PayPal Business account
- Handles the full payment flow — order creation, buyer approval, and fund capture
- Redirects to a success or cancel page depending on the outcome
- Displays a live character countdown and order summary to the buyer
- Works cleanly across desktop and mobile

---

## Why I Built This

A client had a PayPal integration stuck in sandbox mode despite being in production — a common issue caused by using a sandbox `client-id` in the live SDK. I built this as a clean, properly configured reference implementation demonstrating:

- How the PayPal JS SDK `client-id` determines live vs sandbox (no extra flag needed)
- Correct order creation and capture flow using `actions.order`
- Proper success, cancel, and error handling
- How to verify live mode via browser DevTools network requests

---

## Tech Stack

| Technology | Purpose |
|---|---|
| HTML5 + CSS3 | Landing page and checkout UI |
| Vanilla JavaScript (ES6) | PayPal SDK integration logic |
| PayPal JS SDK (latest) | Smart Buttons rendering and payment processing |
| Google Fonts | Typography (Playfair Display + DM Sans) |

---

## Project Structure

```
paypal-checkout/
├── index.html          ← Landing page with split-panel checkout UI
├── success.html        ← Post-payment confirmation page
├── cancel.html         ← Shown if buyer cancels during checkout
├── css/
│   └── style.css       ← All styling, CSS variables, responsive layout
└── js/
    └── paypal.js       ← PayPal integration — fully commented
```

---

## Payment Flow

```
User clicks PayPal button
        ↓
createOrder()  →  PayPal creates an order with your amount and currency
        ↓
Buyer logs into PayPal and approves the payment
        ↓
onApprove()  →  Captures funds from buyer's account
        ↓
Redirect to success.html with transaction ID in URL params
        ↓
onCancel() or onError()  →  Redirect to cancel.html with status message
```

---

## Setup

**Step 1 — Get your LIVE PayPal client-id**

1. Go to [developer.paypal.com](https://developer.paypal.com/dashboard/)
2. Navigate to Apps and Credentials
3. Switch to the **Live** tab (not Sandbox)
4. Create or select an app and copy the Client ID

**Step 2 — Add your client-id to index.html**

```html
<script src="https://www.paypal.com/sdk/js?client-id=YOUR_LIVE_CLIENT_ID&currency=USD"></script>
```

**Step 3 — Configure your product details in paypal.js**

```javascript
const CONFIG = {
  AMOUNT:      "97.00",
  CURRENCY:    "USD",
  DESCRIPTION: "Premium Access",
  SUCCESS_URL: "/success.html",
  CANCEL_URL:  "/cancel.html",
};
```

**Step 4 — Update page content in index.html**

Replace the product title, description, feature list, and brand name.

---

## Verifying Live Mode

Open browser DevTools → Network tab after clicking the PayPal button.
Confirm requests go to `api.paypal.com` — not `api.sandbox.paypal.com`.

---

## Key Implementation Notes

- The `client-id` alone determines live vs sandbox — no `data-environment` attribute needed
- `onApprove` captures funds — without calling `actions.order.capture()` the payment is only authorised, not collected
- `NO_SHIPPING` is set in `application_context` — remove this if you ship physical goods
- Transaction ID is passed to success.html via URL params for order tracking

---

## Skills Demonstrated

- PayPal JS SDK integration (live mode configuration)
- Clean separation of configuration from logic
- Proper async payment flow with error handling
- Production-ready UI with CSS variables, responsive layout, and subtle animations
- Debugging live vs sandbox environment issues

---

## About

Built by a full-stack PHP developer with 20+ years of experience in PHP, Laravel, CodeIgniter, ReactJS, and MySQL. Specialising in payment integrations, complex web applications, and clean, maintainable code.

[GitHub](https://github.com/umeshpatil-lab)
