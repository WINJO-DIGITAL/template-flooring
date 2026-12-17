/**
 * /api/enquiry — Vercel Serverless Function (zero dependencies).
 *
 * Receives home-measure / quote requests from the calculator form and emails
 * them to the business with Resend (https://resend.com) using native fetch.
 *
 * Environment variables (set in Vercel → Project → Settings → Environment Variables):
 *   RESEND_API_KEY    Resend API key.
 *   ENQUIRY_TO_EMAIL  Inbox that receives enquiries (comma-separate for several).
 *   ENQUIRY_FROM_EMAIL Optional. Verified sender, e.g. "Website <enquiries@yourdomain.co.uk>".
 *                      Defaults to "Website Enquiries <onboarding@resend.dev>", which Resend
 *                      only delivers to the email address that owns the Resend account.
 *   BUSINESS_NAME     Optional. Name shown in the email subject. Defaults to the site brand.
 *
 * If RESEND_API_KEY or ENQUIRY_TO_EMAIL is missing, the function runs in demo mode:
 * it validates the request and returns HTTP 200 { ok: true, mode: "demo" } without sending.
 */

const MAX_LEN = 2000;

function clean(value, max) {
  if (value === undefined || value === null) return "";
  return String(value).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, "").trim().slice(0, max || 200);
}

function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, function (c) {
    return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
  });
}

function readBody(req) {
  if (req.body && typeof req.body === "object") return Promise.resolve(req.body);
  if (typeof req.body === "string") {
    try { return Promise.resolve(JSON.parse(req.body)); } catch (e) { return Promise.resolve(Object.fromEntries(new URLSearchParams(req.body))); }
  }
  return new Promise(function (resolve) {
    let raw = "";
    req.on("data", function (chunk) { raw += chunk; if (raw.length > 50000) req.destroy(); });
    req.on("end", function () {
      if (!raw) return resolve({});
      try { resolve(JSON.parse(raw)); } catch (e) {
        try { resolve(Object.fromEntries(new URLSearchParams(raw))); } catch (e2) { resolve({}); }
      }
    });
    req.on("error", function () { resolve({}); });
  });
}

function num(v) {
  const n = parseFloat(v);
  return isFinite(n) ? n : null;
}

module.exports = async (req, res) => {
  res.setHeader("Cache-Control", "no-store");

  if (req.method === "OPTIONS") {
    res.setHeader("Allow", "POST, OPTIONS");
    return res.status(204).end();
  }
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST, OPTIONS");
    return res.status(405).json({ ok: false, error: "Method not allowed. Please use POST." });
  }

  const body = await readBody(req);

  // Honeypot: bots fill hidden fields. Pretend success so they don't retry.
  if (clean(body._hp)) {
    return res.status(200).json({ ok: true, mode: "ignored" });
  }

  const lead = {
    name: clean(body.name, 120),
    phone: clean(body.phone, 40),
    postcode: clean(body.postcode, 12).toUpperCase(),
    preferredDay: clean(body.preferredDay, 120),
    notes: clean(body.notes, MAX_LEN),
    roomLength: num(body.roomLength),
    roomWidth: num(body.roomWidth),
    roomArea: num(body.roomArea),
    estimatedOrder: num(body.estimatedOrder),
    wastagePercent: num(body.wastagePercent),
    flooring: clean(body.flooring, 80),
    subfloor: clean(body.subfloor, 80),
    underfloorHeating: body.underfloorHeating === true || body.underfloorHeating === "true" || body.underfloorHeating === "Yes",
    page: clean(body.page, 300)
  };

  const errors = [];
  if (lead.name.length < 2) errors.push("Please enter your name.");
  const digits = lead.phone.replace(/\D/g, "");
  if (digits.length < 10 || digits.length > 15) errors.push("Please enter a valid phone number.");
  if (!/^[A-Z]{1,2}\d[A-Z\d]?\s*\d[A-Z]{2}$/.test(lead.postcode)) errors.push("Please enter a valid UK postcode.");
  if (errors.length) {
    return res.status(400).json({ ok: false, error: errors.join(" ") });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.ENQUIRY_TO_EMAIL;
  const business = process.env.BUSINESS_NAME || clean(body.business, 80) || "Website";

  if (!apiKey || !to) {
    return res.status(200).json({
      ok: true,
      mode: "demo",
      message: "Enquiry validated. Email is not configured yet, so nothing was sent. Set RESEND_API_KEY and ENQUIRY_TO_EMAIL to deliver enquiries."
    });
  }

  const m2 = (n) => (n === null ? "—" : n.toFixed(2) + " m²");
  const rows = [
    ["Name", lead.name],
    ["Phone", lead.phone],
    ["Postcode", lead.postcode],
    ["Preferred day", lead.preferredDay || "—"],
    ["Room size", lead.roomLength && lead.roomWidth ? lead.roomLength + " m × " + lead.roomWidth + " m" : "—"],
    ["Room area", m2(lead.roomArea)],
    ["Estimated to order" + (lead.wastagePercent !== null ? " (incl. " + lead.wastagePercent + "% wastage)" : ""), m2(lead.estimatedOrder)],
    ["Flooring", lead.flooring || "—"],
    ["Subfloor", lead.subfloor || "—"],
    ["Underfloor heating", lead.underfloorHeating ? "Yes" : "No"],
    ["Notes", lead.notes || "—"]
  ];

  const html = '<!DOCTYPE html><html><body style="margin:0;background:#FAF8F5;font-family:Arial,Helvetica,sans-serif;color:#231F1B;">' +
    '<div style="max-width:600px;margin:0 auto;padding:24px;">' +
    '<div style="background:#231F1B;color:#FAF8F5;padding:20px 24px;border-radius:12px 12px 0 0;">' +
    '<div style="font-size:12px;letter-spacing:2px;text-transform:uppercase;color:#D9A066;">New home measure request</div>' +
    '<div style="font-size:24px;margin-top:4px;">' + escapeHtml(business) + '</div></div>' +
    '<table style="width:100%;border-collapse:collapse;background:#fff;border:1px solid #E4DCD0;border-top:0;">' +
    rows.map(function (row) {
      return '<tr><td style="padding:10px 16px;border-bottom:1px solid #F1ECE4;color:#6B6259;width:42%;vertical-align:top;">' + escapeHtml(row[0]) +
        '</td><td style="padding:10px 16px;border-bottom:1px solid #F1ECE4;font-weight:bold;white-space:pre-wrap;">' + escapeHtml(row[1]) + '</td></tr>';
    }).join("") +
    '</table>' +
    '<p style="font-size:13px;color:#6B6259;margin-top:16px;">Call the customer back on <a href="tel:' + escapeHtml(lead.phone.replace(/[^\d+]/g, "")) + '" style="color:#7A4F22;">' + escapeHtml(lead.phone) + '</a>.' +
    (lead.page ? " Sent from " + escapeHtml(lead.page) : "") + '</p></div></body></html>';

  const text = rows.map(function (row) { return row[0] + ": " + row[1]; }).join("\n") + (lead.page ? "\n\nSent from " + lead.page : "");

  try {
    const r = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { "Authorization": "Bearer " + apiKey, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.ENQUIRY_FROM_EMAIL || "Website Enquiries <onboarding@resend.dev>",
        to: to.split(",").map(function (s) { return s.trim(); }).filter(Boolean),
        subject: "New home measure request from " + lead.name + " (" + lead.postcode + ") — " + business,
        html: html,
        text: text
      })
    });
    const data = await r.json().catch(function () { return {}; });
    if (!r.ok) {
      console.error("[enquiry] Resend error", r.status, data && data.message);
      return res.status(502).json({ ok: false, error: "We couldn't send your request just now." });
    }
    return res.status(200).json({ ok: true, mode: "sent", id: data.id });
  } catch (err) {
    console.error("[enquiry] send failed", err && err.message);
    return res.status(502).json({ ok: false, error: "We couldn't send your request just now." });
  }
};
