/**
 * paypal.js — Live PayPal Checkout Integration
 *
 * HOW IT WORKS:
 * 1. PayPal JS SDK is loaded in index.html with your LIVE client-id.
 *    The client-id alone determines live vs sandbox — no extra flag needed.
 * 2. paypal.Buttons() renders the Smart Payment Buttons into #paypal-button-container.
 * 3. createOrder() sets up the payment amount and currency.
 * 4. onApprove() captures the payment once the buyer approves.
 * 5. Redirects to success.html or cancel.html accordingly.
 *
 * SETUP CHECKLIST:
 *  ✅ In index.html, replace YOUR_LIVE_CLIENT_ID with your PayPal Business REST App client-id
 *     → https://developer.paypal.com/dashboard/ → Apps & Credentials → switch to LIVE tab
 *  ✅ Update AMOUNT below to match your product price
 *  ✅ Update SUCCESS_URL and CANCEL_URL to your real domain URLs
 */

// ── Configuration ─────────────────────────────────────────────────────────────
const CONFIG = {
  AMOUNT:      "97.00",          // Must match what you display on the page
  CURRENCY:    "USD",            // Currency code — must match SDK URL param too
  DESCRIPTION: "Premium Access", // Shown in PayPal checkout summary
  SUCCESS_URL: "/success.html",  // Where to send buyer after successful payment
  CANCEL_URL:  "/cancel.html",   // Where to send buyer if they cancel
};
// ─────────────────────────────────────────────────────────────────────────────

const statusEl = document.getElementById("paypal-status");

function showStatus(message, type = "loading") {
  statusEl.textContent = message;
  statusEl.className = `status status--${type}`;
}

function clearStatus() {
  statusEl.className = "status";
  statusEl.textContent = "";
}

// Render PayPal Smart Buttons
paypal.Buttons({

  // ── Style ──────────────────────────────────────────────────────────────────
  style: {
    layout:  "vertical",
    color:   "gold",     // gold | blue | silver | white | black
    shape:   "rect",     // rect | pill
    label:   "pay",      // pay | checkout | buynow | paypal
    height:  50,
  },

  // ── Step 1: Create Order ───────────────────────────────────────────────────
  // Called when buyer clicks the PayPal button.
  // Returns an order ID that PayPal uses to track this transaction.
  createOrder: function(data, actions) {
    clearStatus();
    return actions.order.create({
      purchase_units: [{
        description: CONFIG.DESCRIPTION,
        amount: {
          currency_code: CONFIG.CURRENCY,
          value:         CONFIG.AMOUNT,
        },
      }],
      // Redirect behaviour after approval (before capture)
      application_context: {
        shipping_preference: "NO_SHIPPING", // Remove if you ship physical goods
      },
    });
  },

  // ── Step 2: Capture Payment ────────────────────────────────────────────────
  // Called after buyer approves on PayPal's side.
  // Captures the actual funds from the buyer's account.
  onApprove: function(data, actions) {
    showStatus("Processing your payment…", "loading");

    return actions.order.capture().then(function(orderData) {
      const transaction = orderData.purchase_units[0].payments.captures[0];

      console.log("✅ Payment captured:", transaction.id, "| Status:", transaction.status);

      // Optional: send transaction details to your backend here
      // e.g. fetch("/api/payment-success", { method: "POST", body: JSON.stringify(orderData) })

      showStatus("Payment successful! Redirecting…", "success");

      // Redirect to success page after a short delay
      setTimeout(function() {
        window.location.href = CONFIG.SUCCESS_URL
          + "?transaction_id=" + encodeURIComponent(transaction.id)
          + "&status=" + encodeURIComponent(transaction.status);
      }, 1200);
    });
  },

  // ── Cancel Handler ─────────────────────────────────────────────────────────
  // Called if the buyer closes the PayPal popup without completing payment.
  onCancel: function(data) {
    console.log("ℹ️ Payment cancelled by user:", data);
    showStatus("Payment cancelled. You can try again below.", "error");

    setTimeout(function() {
      window.location.href = CONFIG.CANCEL_URL;
    }, 2000);
  },

  // ── Error Handler ──────────────────────────────────────────────────────────
  // Called if something goes wrong during checkout (network issues, etc.)
  onError: function(err) {
    console.error("❌ PayPal error:", err);
    showStatus(
      "Something went wrong with the payment. Please try again or contact support.",
      "error"
    );
  },

}).render("#paypal-button-container");
