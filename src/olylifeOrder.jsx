import React, { useEffect, useState } from "react";
import { X, Check } from "lucide-react";

// Order request ("rendelési igény") for OlyLife devices. The form does not
// sell anything: it sends the request to /api/order, which e-mails the shop
// and a confirmation to the customer. The official order, payment and
// delivery happen in OlyLife's own system after personal contact.

const preorder = {
  "galaxy-g1-max": {
    hu: "Előjegyzés – rendelhető 2027. január 1-jétől.",
    en: "Pre-order – available to order from 1 January 2027.",
    de: "Vormerkung – bestellbar ab 1. Januar 2027.",
  },
  "sw-lite": {
    hu: "Előjegyzés – rendelhető 2027. március 1-jétől.",
    en: "Pre-order – available to order from 1 March 2027.",
    de: "Vormerkung – bestellbar ab 1. März 2027.",
  },
  "sw-max": {
    hu: "Előjegyzés – rendelhető 2027. március 1-jétől.",
    en: "Pre-order – available to order from 1 March 2027.",
    de: "Vormerkung – bestellbar ab 1. März 2027.",
  },
};

const T = {
  hu: {
    order: "Rendelési igény leadása", pre: "Előjegyzés leadása",
    titleOrder: "Rendelési igény", titlePre: "Előjegyzés",
    howTitle: "Hogyan működik a rendelés?",
    how: "Az űrlap elküldésével jelzed felénk, hogy szeretnéd megrendelni a készüléket. Ez még nem vásárlás, és nem jár fizetési kötelezettséggel. Az igényed beérkezése után személyesen felvesszük veled a kapcsolatot, és végigkísérünk a rendelés lépésein. A hivatalos megrendelés, a fizetés és a kiszállítás az OlyLife hivatalos rendszerén keresztül történik.",
    qty: "Darabszám", shipping: "Szállítás", free: "Ingyenes",
    contact: "Kapcsolati adatok",
    name: "Teljes név", nameHint: "Úgy add meg, ahogy a személyi igazolványodban szerepel.",
    email: "E-mail cím", phone: "Telefonszám",
    shipTitle: "Szállítási cím",
    country: "Ország", zip: "Irányítószám", city: "Város", address: "Cím (utca, házszám, emelet, ajtó)",
    same: "A számlázási cím megegyezik a szállítási címmel.",
    billTitle: "Számlázási adatok", billName: "Számlázási név",
    note: "Megjegyzés (nem kötelező)",
    consentA: "Elolvastam és elfogadom az ", consentLink: "Adatkezelési tájékoztatót", consentB: ".",
    submitOrder: "Rendelési igény elküldése", submitPre: "Előjegyzés elküldése",
    sending: "Küldés…",
    okTitle: "Köszönjük!",
    ok: "Megkaptuk az igényedet. A visszaigazolást elküldtük az e-mail címedre, és hamarosan személyesen felvesszük veled a kapcsolatot.",
    err: "Hiba történt a küldés során. Kérjük, próbáld újra, vagy írj nekünk: beauty@beautybyildy.com.",
    close: "Bezárás", required: "kötelező",
  },
  en: {
    order: "Submit an order request", pre: "Submit a pre-order",
    titleOrder: "Order request", titlePre: "Pre-order",
    howTitle: "How does ordering work?",
    how: "By sending this form you let us know that you would like to order the device. This is not yet a purchase and involves no obligation to pay. Once we receive your request, we will contact you personally and guide you through the ordering steps. The official order, payment and delivery take place through OlyLife's official system.",
    qty: "Quantity", shipping: "Shipping", free: "Free",
    contact: "Contact details",
    name: "Full name", nameHint: "Please enter it exactly as it appears on your ID card.",
    email: "E-mail address", phone: "Phone number",
    shipTitle: "Shipping address",
    country: "Country", zip: "Postcode", city: "City", address: "Address (street, number, floor, door)",
    same: "My billing address is the same as my shipping address.",
    billTitle: "Billing details", billName: "Billing name",
    note: "Note (optional)",
    consentA: "I have read and accept the ", consentLink: "Privacy Policy", consentB: ".",
    submitOrder: "Send order request", submitPre: "Send pre-order",
    sending: "Sending…",
    okTitle: "Thank you!",
    ok: "We have received your request. We have sent a confirmation to your e-mail address and will contact you personally soon.",
    err: "Something went wrong while sending. Please try again or write to us: beauty@beautybyildy.com.",
    close: "Close", required: "required",
  },
  de: {
    order: "Bestellanfrage senden", pre: "Vormerkung senden",
    titleOrder: "Bestellanfrage", titlePre: "Vormerkung",
    howTitle: "Wie funktioniert die Bestellung?",
    how: "Mit diesem Formular teilst du uns mit, dass du das Gerät bestellen möchtest. Das ist noch kein Kauf und mit keiner Zahlungsverpflichtung verbunden. Nach Eingang deiner Anfrage nehmen wir persönlich Kontakt mit dir auf und begleiten dich durch die Bestellschritte. Die offizielle Bestellung, die Zahlung und die Lieferung erfolgen über das offizielle System von OlyLife.",
    qty: "Stückzahl", shipping: "Versand", free: "Kostenlos",
    contact: "Kontaktdaten",
    name: "Vollständiger Name", nameHint: "Bitte genau so angeben, wie er in deinem Ausweis steht.",
    email: "E-Mail-Adresse", phone: "Telefonnummer",
    shipTitle: "Lieferadresse",
    country: "Land", zip: "Postleitzahl", city: "Stadt", address: "Adresse (Straße, Hausnummer, Stock, Tür)",
    same: "Die Rechnungsadresse ist mit der Lieferadresse identisch.",
    billTitle: "Rechnungsdaten", billName: "Rechnungsname",
    note: "Anmerkung (optional)",
    consentA: "Ich habe die ", consentLink: "Datenschutzerklärung", consentB: " gelesen und akzeptiere sie.",
    submitOrder: "Bestellanfrage absenden", submitPre: "Vormerkung absenden",
    sending: "Wird gesendet…",
    okTitle: "Vielen Dank!",
    ok: "Wir haben deine Anfrage erhalten. Eine Bestätigung haben wir an deine E-Mail-Adresse geschickt, und wir melden uns bald persönlich bei dir.",
    err: "Beim Senden ist ein Fehler aufgetreten. Bitte versuche es erneut oder schreib uns: beauty@beautybyildy.com.",
    close: "Schließen", required: "Pflichtfeld",
  },
};

const empty = { name: "", email: "", phone: "", country: "", zip: "", city: "", address: "", billingSame: true, billName: "", billCountry: "", billZip: "", billCity: "", billAddress: "", qty: 1, note: "", consent: false, website: "" };

export function OlyOrder({ slug, name, price, lang = "hu" }) {
  const t = T[lang] || T.hu;
  const pre = preorder[slug]?.[lang] || preorder[slug]?.hu || null;
  const [open, setOpen] = useState(false);
  const [f, setF] = useState(empty);
  const [state, setState] = useState("idle");
  const set = (k) => (e) => setF({ ...f, [k]: e.target.type === "checkbox" ? e.target.checked : e.target.value });

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [open]);

  async function submit(e) {
    e.preventDefault();
    setState("sending");
    try {
      const r = await fetch("/api/order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...f, slug, product: name, price: price || "", preorder: !!pre, lang }),
      });
      setState(r.ok ? "ok" : "error");
    } catch {
      setState("error");
    }
  }

  const field = (k, label, type = "text", opts = {}) => (
    <label className="olyOrdField">
      <span>{label}{opts.required !== false && <em aria-hidden="true"> *</em>}</span>
      <input type={type} value={f[k]} onChange={set(k)} required={opts.required !== false} autoComplete={opts.ac} />
      {opts.hint && <small>{opts.hint}</small>}
    </label>
  );

  return (
    <>
      <button type="button" className="olyOrdBtn" onClick={() => { setOpen(true); setState("idle"); }}>{pre ? t.pre : t.order}</button>
      {open && (
        <div className="olyOrdOverlay" onClick={(e) => e.target === e.currentTarget && setOpen(false)}>
          <div className="olyOrdModal" role="dialog" aria-modal="true" aria-label={pre ? t.titlePre : t.titleOrder}>
            <button type="button" className="olyOrdClose" onClick={() => setOpen(false)} aria-label={t.close}><X size={20} /></button>
            {state === "ok" ? (
              <div className="olyOrdDone">
                <Check size={34} />
                <h2>{t.okTitle}</h2>
                <p>{t.ok}</p>
                <button type="button" className="olyOrdBtn" onClick={() => { setOpen(false); setF(empty); }}>{t.close}</button>
              </div>
            ) : (
              <form onSubmit={submit}>
                <h2>{pre ? t.titlePre : t.titleOrder}</h2>
                <div className="olyOrdProduct">
                  <strong>{name}</strong>
                  {price && <span>{price}</span>}
                </div>
                {pre && <p className="olyOrdPre">{pre}</p>}
                <div className="olyOrdRow">
                  <label className="olyOrdField olyOrdQty"><span>{t.qty}</span>
                    <input type="number" min="1" max="20" value={f.qty} onChange={set("qty")} required />
                  </label>
                  <p className="olyOrdShip"><span>{t.shipping}</span><strong>{t.free}</strong></p>
                </div>
                <div className="olyOrdInfo"><h3>{t.howTitle}</h3><p>{t.how}</p></div>

                <h3>{t.contact}</h3>
                {field("name", t.name, "text", { hint: t.nameHint, ac: "name" })}
                <div className="olyOrdGrid">
                  {field("email", t.email, "email", { ac: "email" })}
                  {field("phone", t.phone, "tel", { ac: "tel" })}
                </div>

                <h3>{t.shipTitle}</h3>
                <div className="olyOrdGrid">
                  {field("country", t.country, "text", { ac: "country-name" })}
                  {field("zip", t.zip, "text", { ac: "postal-code" })}
                </div>
                {field("city", t.city, "text", { ac: "address-level2" })}
                {field("address", t.address, "text", { ac: "street-address" })}

                <label className="olyOrdCheck"><input type="checkbox" checked={f.billingSame} onChange={set("billingSame")} /> {t.same}</label>
                {!f.billingSame && <>
                  <h3>{t.billTitle}</h3>
                  {field("billName", t.billName)}
                  <div className="olyOrdGrid">
                    {field("billCountry", t.country)}
                    {field("billZip", t.zip)}
                  </div>
                  {field("billCity", t.city)}
                  {field("billAddress", t.address)}
                </>}

                <label className="olyOrdField"><span>{t.note}</span>
                  <textarea rows="3" value={f.note} onChange={set("note")} />
                </label>

                <input className="olyOrdHp" type="text" tabIndex="-1" autoComplete="off" value={f.website} onChange={set("website")} aria-hidden="true" />

                <label className="olyOrdCheck"><input type="checkbox" checked={f.consent} onChange={set("consent")} required /> <span>{t.consentA}<a href="#legal-privacy" target="_blank" rel="noopener">{t.consentLink}</a>{t.consentB}<em aria-hidden="true"> *</em></span></label>

                {state === "error" && <p className="olyOrdErr">{t.err}</p>}
                <button type="submit" className="olyOrdBtn olyOrdSubmit" disabled={state === "sending"}>{state === "sending" ? t.sending : (pre ? t.submitPre : t.submitOrder)}</button>
              </form>
            )}
          </div>
        </div>
      )}
    </>
  );
}
