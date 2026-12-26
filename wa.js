// WhatsApp ordering (kept tiny on purpose: the main page loads only this file, not the 3D code)
/* ====== EDIT ME ====== */
export const WHATSAPP_NUMBER = '923145907015'; // e.g. '923001234567' (country code, no + or spaces)
export const PRODUCTS = { iconic: { short: 'Iconic' }, vento: { short: 'Vento' } };
export const PRODUCT = PRODUCTS.iconic;
/* ===================== */

export function waLinks(msg = "Hi Lyon Coco, I'd like to know more about your air fresheners.") {
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
  document.querySelectorAll('.wa').forEach(a => { a.href = a.dataset.msg ? `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(a.dataset.msg)}` : url; a.target = '_blank'; a.rel = 'noopener'; });
}

