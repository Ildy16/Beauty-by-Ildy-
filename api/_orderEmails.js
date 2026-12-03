// Builds the two e-mails sent for an OlyLife order request:
// 1) a notification to the shop (always Hungarian),
// 2) a confirmation to the customer (in the language they used).
// Files starting with "_" in /api are helpers, not public endpoints.

const esc = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

const LIMITS = { name: 120, email: 160, phone: 40, country: 80, zip: 20, city: 80, address: 200, billName: 120, billCountry: 80, billZip: 20, billCity: 80, billAddress: 200, note: 2000, product: 120, price: 40, slug: 60 };

// Returns { ok, data } or { ok:false, error }.
export function cleanOrder(body) {
  if (!body || typeof body !== "object") return { ok: false, error: "invalid" };
  const d = {};
  for (const [k, max] of Object.entries(LIMITS)) {
    const v = typeof body[k] === "string" ? body[k].replace(/[\r\n]+/g, k === "note" ? "\n" : " ").trim() : "";
    if (v.length > max) return { ok: false, error: "too_long" };
    d[k] = v;
  }
  d.qty = Math.min(20, Math.max(1, parseInt(body.qty, 10) || 1));
  d.billingSame = body.billingSame !== false;
  d.preorder = body.preorder === true;
  d.consent = body.consent === true;
  d.lang = ["hu", "en", "de"].includes(body.lang) ? body.lang : "hu";
  d.website = typeof body.website === "string" ? body.website : "";
  const need = ["name", "email", "phone", "country", "zip", "city", "address", "product"];
  if (!d.billingSame) need.push("billName", "billCountry", "billZip", "billCity", "billAddress");
  if (need.some((k) => !d[k]) || !d.consent) return { ok: false, error: "missing" };
  if (!/^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]{2,}$/.test(d.email)) return { ok: false, error: "email" };
  return { ok: true, data: d };
}

const wrap = (inner) => `<!doctype html><html><body style="margin:0;background:#f4efe6;padding:24px 12px;font-family:Arial,Helvetica,sans-serif;color:#13253b">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td align="center">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;background:#fbf8f2;border:1px solid #e3d7c2">
<tr><td style="padding:22px 28px;border-bottom:1px solid #e3d7c2;font-family:Georgia,serif;font-size:22px;letter-spacing:3px;color:#a58a58">BEAUTY BY ILDY</td></tr>
<tr><td style="padding:26px 28px;font-size:14px;line-height:1.7">${inner}</td></tr>
<tr><td style="padding:16px 28px;border-top:1px solid #e3d7c2;font-size:12px;color:#6b7480">Beauty by Ildy · <a href="https://www.beautybyildy.com" style="color:#6b7480">beautybyildy.com</a> · <a href="mailto:beauty@beautybyildy.com" style="color:#6b7480">beauty@beautybyildy.com</a></td></tr>
</table></td></tr></table></body></html>`;

const rows = (pairs) => `<table role="presentation" cellpadding="0" cellspacing="0" style="width:100%;border-collapse:collapse;margin:8px 0 18px">${pairs
  .map(([k, v]) => `<tr><td style="padding:7px 10px 7px 0;border-bottom:1px solid #e9e0d1;color:#6b7480;width:38%;vertical-align:top">${esc(k)}</td><td style="padding:7px 0;border-bottom:1px solid #e9e0d1;vertical-align:top;white-space:pre-wrap">${esc(v)}</td></tr>`)
  .join("")}</table>`;

const C = {
  hu: {
    subject: (d) => d.preorder ? "Megkaptuk az előjegyzésedet – Beauty by Ildy" : "Megkaptuk a rendelési igényedet – Beauty by Ildy",
    hello: (n) => `Kedves ${n}!`,
    thanks: (d) => d.preorder ? "Köszönjük az előjegyzésedet! Ezúton visszaigazoljuk, hogy megkaptuk." : "Köszönjük a rendelési igényedet! Ezúton visszaigazoljuk, hogy megkaptuk.",
    summary: "Az igényed adatai", product: "Készülék", qty: "Darabszám", price: "Ár", shipping: "Szállítás", free: "Ingyenes",
    nextTitle: "Mi történik ezután?",
    next: "Hamarosan személyesen felvesszük veled a kapcsolatot, és végigkísérünk a rendelés lépésein. A hivatalos megrendelés, a fizetés és a kiszállítás az OlyLife hivatalos rendszerén keresztül történik. Ez a visszaigazolás még nem vásárlás, és nem jár fizetési kötelezettséggel.",
    questions: "Ha kérdésed van, válaszolj erre az e-mailre, vagy írj nekünk: beauty@beautybyildy.com.",
    bye: "Szeretettel:<br>Beauty by Ildy",
  },
  en: {
    subject: (d) => d.preorder ? "We have received your pre-order – Beauty by Ildy" : "We have received your order request – Beauty by Ildy",
    hello: (n) => `Dear ${n},`,
    thanks: (d) => d.preorder ? "Thank you for your pre-order! This e-mail confirms that we have received it." : "Thank you for your order request! This e-mail confirms that we have received it.",
    summary: "Your request", product: "Device", qty: "Quantity", price: "Price", shipping: "Shipping", free: "Free",
    nextTitle: "What happens next?",
    next: "We will contact you personally soon and guide you through the ordering steps. The official order, payment and delivery take place through OlyLife's official system. This confirmation is not yet a purchase and involves no obligation to pay.",
    questions: "If you have any questions, simply reply to this e-mail or write to us at beauty@beautybyildy.com.",
    bye: "With warm regards,<br>Beauty by Ildy",
  },
  de: {
    subject: (d) => d.preorder ? "Wir haben deine Vormerkung erhalten – Beauty by Ildy" : "Wir haben deine Bestellanfrage erhalten – Beauty by Ildy",
    hello: (n) => `Hallo ${n},`,
    thanks: (d) => d.preorder ? "Vielen Dank für deine Vormerkung! Hiermit bestätigen wir, dass wir sie erhalten haben." : "Vielen Dank für deine Bestellanfrage! Hiermit bestätigen wir, dass wir sie erhalten haben.",
    summary: "Deine Anfrage", product: "Gerät", qty: "Stückzahl", price: "Preis", shipping: "Versand", free: "Kostenlos",
    nextTitle: "Wie geht es weiter?",
    next: "Wir melden uns bald persönlich bei dir und begleiten dich durch die Bestellschritte. Die offizielle Bestellung, die Zahlung und die Lieferung erfolgen über das offizielle System von OlyLife. Diese Bestätigung ist noch kein Kauf und mit keiner Zahlungsverpflichtung verbunden.",
    questions: "Bei Fragen antworte einfach auf diese E-Mail oder schreib uns an beauty@beautybyildy.com.",
    bye: "Herzliche Grüße<br>Beauty by Ildy",
  },
};

export function customerEmail(d) {
  const t = C[d.lang] || C.hu;
  const items = [[t.product, d.product], [t.qty, String(d.qty)]];
  if (d.price) items.push([t.price, d.price]);
  items.push([t.shipping, t.free]);
  const html = wrap(`<p style="margin:0 0 14px">${esc(t.hello(d.name))}</p>
<p style="margin:0 0 18px">${esc(t.thanks(d))}</p>
<p style="margin:0;font-size:11px;letter-spacing:2px;text-transform:uppercase;color:#a58a58">${esc(t.summary)}</p>
${rows(items)}
<p style="margin:0 0 6px;font-size:11px;letter-spacing:2px;text-transform:uppercase;color:#a58a58">${esc(t.nextTitle)}</p>
<p style="margin:0 0 18px">${esc(t.next)}</p>
<p style="margin:0 0 18px">${esc(t.questions)}</p>
<p style="margin:0">${t.bye}</p>`);
  const text = [t.hello(d.name), "", t.thanks(d), "", ...items.map(([k, v]) => `${k}: ${v}`), "", t.nextTitle, t.next, "", t.questions, "", t.bye.replace("<br>", "\n")].join("\n");
  return { subject: t.subject(d), html, text };
}

export function shopEmail(d) {
  const kind = d.preorder ? "Előjegyzés" : "Rendelési igény";
  const langName = { hu: "magyar", en: "angol", de: "német" }[d.lang];
  const order = [["Készülék", d.product], ["Darabszám", String(d.qty)], ["Ár", d.price || "–"], ["Típus", kind], ["Nyelv", langName]];
  const contact = [["Név (igazolvány szerint)", d.name], ["E-mail", d.email], ["Telefon", d.phone]];
  const ship = [["Ország", d.country], ["Irányítószám", d.zip], ["Város", d.city], ["Cím", d.address]];
  const bill = d.billingSame ? [["Számlázási cím", "Megegyezik a szállítási címmel"]] : [["Számlázási név", d.billName], ["Ország", d.billCountry], ["Irányítószám", d.billZip], ["Város", d.billCity], ["Cím", d.billAddress]];
  const h = (s) => `<p style="margin:0;font-size:11px;letter-spacing:2px;text-transform:uppercase;color:#a58a58">${s}</p>`;
  const html = wrap(`<p style="margin:0 0 16px;font-size:18px"><strong>Új ${kind.toLowerCase()} érkezett</strong></p>
${h("Rendelés")}${rows(order)}${h("Kapcsolat")}${rows(contact)}${h("Szállítási cím")}${rows(ship)}${h("Számlázás")}${rows(bill)}
${d.note ? h("Megjegyzés") + rows([["", d.note]]) : ""}
<p style="margin:0;color:#6b7480;font-size:12px">Az adatkezelési tájékoztatót a vevő elfogadta. Válaszhoz elég a „Válasz” gomb: a levél a vevő e-mail címére megy.</p>`);
  const text = [`Új ${kind.toLowerCase()} érkezett`, "", ...[...order, ...contact, ...ship, ...bill].map(([k, v]) => `${k}: ${v}`), d.note ? `\nMegjegyzés:\n${d.note}` : ""].join("\n");
  return { subject: `${kind}: ${d.product} × ${d.qty} – ${d.name}`, html, text };
}
