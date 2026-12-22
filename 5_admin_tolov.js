/* CABANI: to'lov, chek, qidiruv, bildirishnoma. 4_admin_panel.js dan keyin ulanadi. */
(() => {
const L = (ru, uz, en) => ({ ru, uz, en }[state.lang] || ru);
const $ = id => document.getElementById(id);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const open = () => $('adminPanel')?.classList.contains('open');
const PAY = { unpaid: ['To‘lanmagan','Не оплачен','Unpaid'], receipt_sent: ['🧾 Chek tekshiruvda','🧾 Чек на проверке','🧾 Receipt to check'], paid: ['✅ To‘langan','✅ Оплачен','✅ Paid'], rejected: ['❌ Chek rad etildi','❌ Чек отклонён','❌ Rejected'], telegram: ['Telegram orqali kelishiladi','По договорённости','Arranged via Telegram'] };
const payText = s => { const x = PAY[s] || PAY.unpaid; return L(x[1], x[0], x[2]); };

/* --- To'lov sozlamalari (avval savePaymentSettings umuman yo'q edi) --- */
const FIELDS = { setPaymentMode: 'payment_mode', setPaymentCardNumber: 'payment_card_number', setPaymentCardHolder: 'payment_card_holder', setPaymentNote: 'payment_note' };
function fillPay() { for (const [id, k] of Object.entries(FIELDS)) if ($(id)) $(id).value = state.settings?.[k] || (k === 'payment_mode' ? 'telegram' : ''); }
window.savePaymentSettings = async () => {
  if (state.adminRole !== 'owner') return;
  const p = { id: 1 };
  for (const [id, k] of Object.entries(FIELDS)) p[k] = ($(id)?.value || '').trim();
  if (p.payment_mode === 'site_card' && (p.payment_card_number.replace(/\D/g, '').length < 16 || !p.payment_card_holder)) return showToast(L('Введите номер карты и владельца', 'Karta raqami va egasini to‘liq kiriting', 'Enter card number and holder'));
  const { error } = await db.from('site_settings').upsert([p]);
  if (error) return showToast('❌ ' + error.message);
  state.settings = { ...state.settings, ...p }; showToast(t('savedSuccess'));
};
const basePopulate = window.populateSettingsForm;
if (basePopulate) window.populateSettingsForm = function (...a) { const r = basePopulate.apply(this, a); fillPay(); return r; };

/* --- Telegramga to'liq ma'lumot (ruscha) --- */
function tgText(o) {
  const p = (state.allProducts || []).find(x => x.id === o.product_id);
  const photo = getExactColorPhotoUrl(p, o.color_id, o.color_name);
  const addr = o.customer_address || '';
  const map = addr.match(/https?:\/\/\S+/)?.[0] || (addr ? 'https://maps.google.com/?q=' + encodeURIComponent(addr) : '');
  return [`<b>Заказ CABANI SHOES</b>`, `${esc(o.product_name)} ${o.article ? `(${esc(o.article)})` : ''}`, `Размер/цвет: ${esc(o.selected_size)}`, `Кол-во: ${o.qty || 1}`, `Цена: ${formatPrice(o.price)}`, `ИТОГО: ${formatPrice((+o.price || 0) * (+o.qty || 1))}`, photo ? `Фото: ${esc(photo)}` : '', `Клиент: ${esc(o.customer_name)}`, `Тел: ${esc(o.customer_phone)}`, `Получение: ${o.delivery_method === 'pickup' ? 'Самовывоз' : 'Доставка'}`, `Адрес: ${esc(addr)}`, map ? `Карта: ${esc(map)}` : '', o.customer_note ? `Комментарий: ${esc(o.customer_note)}` : '', `Оплата: ${(PAY[o.payment_status] || PAY.unpaid)[1]}`].filter(Boolean).join('\n');
}

/* --- To'lov amallari --- */
async function setPayment(o, status) {
  let reason = '';
  if (status === 'rejected') { reason = prompt(L('Причина отказа:', 'Rad etish sababi:', 'Reason:')); if (!reason?.trim()) return; }
  else if (!confirm(L('Отметить как оплаченный?', 'To‘lov kelganini bank ilovasida tekshirdingizmi? "To‘landi" qilinsinmi?', 'Mark as paid?'))) return;
  const { error } = await db.rpc('admin_set_payment', { p_order_id: String(o.id), p_status: status, p_reason: reason });
  if (error) return showToast('❌ ' + error.message);
  if (o.device_id) await pushAutomatedChatNotice(o.device_id, 'admin', state.currentAdminName || 'CABANI SHOES', status === 'paid' ? '✅ To‘lovingiz tasdiqlandi / Оплата подтверждена' : `❌ Chek qabul qilinmadi / Чек отклонён: ${reason}`, null).catch(() => {});
  await loadAdminOrders();
}
function viewReceipt(url) {
  if (!/^https:\/\//.test(url)) return;
  if (/\.pdf(\?|$)/i.test(url)) return void window.open(url, '_blank', 'noopener');
  const d = document.createElement('div');
  d.style.cssText = 'position:fixed;inset:0;z-index:9999;background:#000d;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;padding:16px';
  d.innerHTML = `<img src="${esc(url)}" style="max-width:100%;max-height:82%;object-fit:contain"><a class="btn-mini" style="background:#fff" href="${esc(url)}?download" target="_blank" rel="noopener">⬇ ${L('Скачать', 'Yuklab olish', 'Download')}</a>`;
  d.onclick = e => { if (e.target.tagName !== 'A') d.remove(); };
  document.body.appendChild(d);
}

/* --- Kartochkalar, qidiruv, filtr --- */
function applyFilter() {
  const q = ($('ordQ')?.value || '').toLowerCase(), f = $('ordF')?.value || '';
  [...$('adminOrdersList').children].forEach((el, i) => { const o = state.orders?.[i]; if (!o) return;
    const text = `${o.product_name} ${o.article} ${o.customer_name} ${o.customer_phone}`.toLowerCase();
    el.style.display = text.includes(q) && (!f || o.status === f || o.payment_status === f) ? '' : 'none'; });
}
function decorate() {
  const m = $('adminOrdersList'); if (!m) return;
  if (!$('ordQ')) {
    m.insertAdjacentHTML('beforebegin', `<div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:8px"><input id="ordQ" class="form-input" style="flex:2;min-width:160px" placeholder="🔍 Ism, telefon, mahsulot"><select id="ordF" class="form-select" style="flex:1;min-width:140px"><option value="">Hammasi</option><option value="new">Yangi</option><option value="shipping">Yo‘lda</option><option value="sold">Sotilgan</option><option value="cancelled">Rad etilgan</option><option value="receipt_sent">Chek tekshiruvda</option><option value="paid">To‘langan</option></select></div>`);
    $('ordQ').oninput = $('ordF').onchange = applyFilter;
  }
  (state.orders || []).forEach((o, i) => {
    const card = m.children[i]; if (!card) return;
    const box = document.createElement('div'); box.className = 'ord-pay';
    const type = o.delivery_method === 'pickup' ? L('Самовывоз / наличные', 'Filialda (naqd)', 'In store (cash)') : o.payment_status === 'telegram' ? 'Telegram' : L('Карта', 'Karta', 'Card');
    box.innerHTML = `<span>💳 ${type} · <b>${payText(o.payment_status)}</b> · ${formatDateTimeFull(o.created_at)}</span>`;
    const add = (txt, fn, cls = '') => { const b = document.createElement('button'); b.type = 'button'; b.className = 'btn-mini ' + cls; b.textContent = txt; b.onclick = fn; box.appendChild(b); };
    if (o.receipt_url) add('🧾 Chek', () => viewReceipt(o.receipt_url));
    if (o.payment_status !== 'paid') add(L('Оплачен', 'To‘landi', 'Paid'), () => setPayment(o, 'paid'), 'success');
    if (o.payment_status === 'receipt_sent') add(L('Отклонить чек', 'Chekni rad etish', 'Reject receipt'), () => setPayment(o, 'rejected'), 'danger');
    if (o.payment_status === 'telegram') add('✈️ Telegramga', async () => { const { error } = await db.rpc('send_telegram_order', { p_text: tgText(o) }); showToast(error ? '❌ ' + error.message : '✅ Telegram'); });
    const tel = String(o.customer_phone || '').replace(/\D/g, '');
    if (tel) add(L('Написать клиенту', 'Mijozga yozish', 'Message client'), () => window.open('https://t.me/+' + tel, '_blank', 'noopener'));
    card.appendChild(box);
  });
  applyFilter();
}
const baseRender = window.renderAdminOrders;
window.renderAdminOrders = function () { baseRender(); decorate(); };

/* --- Ikki admin to'qnashuvi: qaror oldidan holatni qayta tekshirish --- */
const baseDecide = window.handleAdminOrderDecision;
let busy = false;
window.handleAdminOrderDecision = async (id, d) => {
  if (busy) return; busy = true;
  try {
    const before = state.orders.find(o => o.id === id)?.status;
    await loadAdminOrders();
    if (state.orders.find(o => o.id === id)?.status !== before) return showToast(L('Заказ уже изменён другим админом', 'Buyurtmani boshqa admin o‘zgartirgan, qayta tekshiring', 'Changed by another admin'));
    await baseDecide(id, d);
  } finally { busy = false; }
};

/* --- Yangi buyurtma signali (30 s polling) + 30 daqiqa harakatsizlikda chiqish --- */
let seen = null, last = Date.now();
['click', 'keydown', 'touchstart'].forEach(e => addEventListener(e, () => last = Date.now(), { passive: true }));
function beep() { try { const c = new AudioContext(), o = c.createOscillator(); o.connect(c.destination); o.frequency.value = 880; o.start(); o.stop(c.currentTime + .25); } catch (_) {} navigator.vibrate?.(200); }
setInterval(async () => {
  if (!open()) { seen = null; return; }
  if (Date.now() - last > 18e5) return logoutAdmin();
  if (busy || document.hidden) return;
  await loadAdminOrders();
  const ids = (state.orders || []).map(o => o.id + (o.receipt_url || ''));
  if (seen && ids.some(x => !seen.has(x))) { beep(); showToast(L('🔔 Новый заказ или чек', '🔔 Yangi buyurtma yoki chek', '🔔 New order or receipt')); }
  seen = new Set(ids);
}, 30000);
addEventListener('offline', () => open() && showToast(L('Нет интернета', '❌ Internet uzildi, o‘zgarishlar saqlanmaydi', 'Offline')));

/* --- Fayl hajmi cheklovi --- */
document.addEventListener('change', e => {
  const i = e.target; if (i.type !== 'file' || !open()) return;
  if ([...i.files].some(f => f.size > (f.type.startsWith('video') ? 50 : 15) * 1048576)) { e.stopImmediatePropagation(); i.value = ''; showToast('❌ Rasm 15 MB, video 50 MB dan oshmasin'); }
}, true);

document.head.insertAdjacentHTML('beforeend', `<style>.ord-pay{flex-basis:100%;width:100%;display:flex;flex-wrap:wrap;gap:6px;align-items:center;font-size:12px}@media(max-width:768px){#adminOrdersList .admin-item-row{flex-wrap:wrap}#adminOrdersList .admin-item-actions{width:100%;flex-direction:row;flex-wrap:wrap}#adminOrdersList .btn-mini{min-height:40px}}</style>`);
})();
