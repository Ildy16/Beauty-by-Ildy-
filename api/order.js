// POST /api/order – receives an OlyLife order request from the site and
// sends two e-mails through the shop's own mailbox (Hostinger SMTP):
// one to the shop, one confirmation to the customer.
// Required environment variable (set in Vercel, never in code): SMTP_PASS.
import nodemailer from "nodemailer";
import { cleanOrder, customerEmail, shopEmail } from "./_orderEmails.js";

const SHOP = process.env.ORDER_TO || "beauty@beautybyildy.com";
const USER = process.env.SMTP_USER || "beauty@beautybyildy.com";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ ok: false });
  }
  let body = req.body;
  if (typeof body === "string") {
    try { body = JSON.parse(body); } catch { body = null; }
  }
  const r = cleanOrder(body);
  if (!r.ok) return res.status(400).json({ ok: false, error: r.error });
  const d = r.data;
  // Spam trap: real visitors never fill the hidden field. Pretend success.
  if (d.website) return res.status(200).json({ ok: true });

  if (!process.env.SMTP_PASS) return res.status(500).json({ ok: false, error: "not_configured" });

  const transport = nodemailer.createTransport({
    host: process.env.SMTP_HOST || "smtp.hostinger.com",
    port: Number(process.env.SMTP_PORT || 465),
    secure: true,
    auth: { user: USER, pass: process.env.SMTP_PASS },
  });

  try {
    const shop = shopEmail(d);
    await transport.sendMail({ from: `"Beauty by Ildy" <${USER}>`, to: SHOP, replyTo: { name: d.name, address: d.email }, subject: shop.subject, html: shop.html, text: shop.text });
    const cust = customerEmail(d);
    await transport.sendMail({ from: `"Beauty by Ildy" <${USER}>`, to: { name: d.name, address: d.email }, replyTo: SHOP, subject: cust.subject, html: cust.html, text: cust.text });
    return res.status(200).json({ ok: true });
  } catch (e) {
    console.error("order mail failed", e && e.code, e && e.message);
    return res.status(502).json({ ok: false, error: "send_failed" });
  }
}
