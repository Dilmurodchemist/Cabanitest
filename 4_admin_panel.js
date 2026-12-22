// ============================================================================
// CABANI SHOES — 4_admin_panel.js (v5 Clean Architecture — 1/5-QISM)
// Developed by Dilmurod Xamroqulov (@dilmurod_tm)
// ============================================================================

function admMsg(ru, uz, en) {
  return state.lang === 'uz' ? uz : state.lang === 'en' ? en : ru;
}

// Helper: Smart media upload (Cloudflare R2 via window.uploadMediaSmart -> Supabase Storage fallback)
async function uploadAdminMediaSmart(blob, path, contentType, extraMeta = {}) {
  if (typeof window.uploadMediaSmart === 'function') {
    const smartRes = await window.uploadMediaSmart(blob, path, contentType, extraMeta);
    if (typeof smartRes === 'string' && smartRes.trim()) return smartRes.trim();
    if (smartRes && typeof smartRes === 'object') {
      const smartUrl = smartRes.url || smartRes.publicUrl || smartRes.data?.publicUrl || '';
      if (smartUrl) return String(smartUrl).trim();
      if (smartRes.error) throw smartRes.error;
    }
  }
  const { error } = await db.storage.from(STORAGE_BUCKET).upload(path, blob, {
    contentType,
    cacheControl: '3600'
  });
  if (error) throw error;
  return db.storage.from(STORAGE_BUCKET).getPublicUrl(path).data.publicUrl;
}

// ================= 1. ADMIN PANEL LIFECYCLE, TABS & STATS =================
async function openAdminPanel() {
  if (!state.adminLoggedIn) { openAdminLoginModal(); return; }
  const isOwner = state.adminRole === 'owner';

  ['admTabBtnPending', 'admTabBtnAdmins', 'admTabBtnControl'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.style.display = isOwner ? 'inline-flex' : 'none';
  });

  document.getElementById('adminPanel')?.classList.add('open');
  document.body.classList.add('no-scroll');
  await fetchStorefrontData();

  const loaders = [loadAdminHistory()];
  if (typeof window.loadAdminOrders === 'function') loaders.push(window.loadAdminOrders());
  if (typeof window.loadStockMovements === 'function') loaders.push(window.loadStockMovements());
  if (typeof window.loadAdminChatThreads === 'function') loaders.push(window.loadAdminChatThreads(true));
  if (typeof window.loadAdminTryLooks === 'function') loaders.push(window.loadAdminTryLooks());
  if (isOwner) {
    if (typeof window.loadPendingChanges === 'function') loaders.push(window.loadPendingChanges());
    if (typeof window.loadManagedAdmins === 'function') loaders.push(window.loadManagedAdmins());
    if (typeof window.loadControlCenter === 'function') loaders.push(window.loadControlCenter());
  }
  await Promise.all(loaders);
  renderAllAdminViews();
  applyLanguageUI();
  if (typeof window.applyAdminDynamicLocale === 'function') window.applyAdminDynamicLocale();
}

async function closeAdminPanel() {
  document.getElementById('adminPanel')?.classList.remove('open');
  document.body.classList.remove('no-scroll');
  if (typeof window.stopAdminChatPolling === 'function') window.stopAdminChatPolling();
  await fetchStorefrontData();
  applySiteSettingsLinks();
  renderPromoBanner();
  renderHeroSlider();
  renderCategories();
  renderProducts();
  renderRecentlyViewed();
}

async function logoutAdmin() {
  await db.auth.signOut().catch(() => {});
  clearAdminState();
  await closeAdminPanel();
}

function switchAdminTab(tabName) {
  if ((tabName === 'pending' || tabName === 'admins' || tabName === 'control') && state.adminRole !== 'owner') return;
  document.querySelectorAll('.admin-tab-btn').forEach(b => b.classList.toggle('active', b.dataset.tab === tabName));
  document.querySelectorAll('.admin-tab-pane').forEach(p => p.classList.toggle('active', p.id === `adm-tab-${tabName}`));

  if (tabName === 'orders' && typeof window.loadAdminOrders === 'function') window.loadAdminOrders();
  if (tabName === 'discounts') loadAdminHistory();
  if (tabName === 'trash') renderAdminTrash();
  if (tabName === 'comments' && typeof window.loadAdminComments === 'function') window.loadAdminComments();
  if (tabName === 'pending' && typeof window.loadPendingChanges === 'function') window.loadPendingChanges();
  if (tabName === 'warehouse' && typeof window.refreshWarehouseData === 'function') window.refreshWarehouseData();
  if (tabName === 'admins' && typeof window.loadManagedAdmins === 'function') window.loadManagedAdmins();
  if (tabName === 'control' && typeof window.loadControlCenter === 'function') window.loadControlCenter();
  if (tabName === 'translations' && typeof window.renderGlossaryList === 'function') window.renderGlossaryList();
  if (tabName === 'looks' && typeof window.loadAdminTryLooks === 'function') window.loadAdminTryLooks();
  if (tabName === 'chat') {
    if (typeof window.loadAdminChatThreads === 'function') window.loadAdminChatThreads(false);
    if (typeof window.startAdminChatPolling === 'function') window.startAdminChatPolling();
  } else if (typeof window.stopAdminChatPolling === 'function') {
    window.stopAdminChatPolling();
  }
}

function renderAllAdminViews() {
  renderAdminStats();
  renderAdminProducts();
  renderAdminHistory();
  renderAdminTrash();
  populateAdminDropdowns();
  if (typeof window.renderAdminCategories === 'function') window.renderAdminCategories();
  if (typeof window.renderAdminBanners === 'function') window.renderAdminBanners();
  if (typeof window.renderAdminOrders === 'function') window.renderAdminOrders();
  if (typeof window.renderAdminCommentsControls === 'function') window.renderAdminCommentsControls();
  if (typeof window.populateSettingsForm === 'function') window.populateSettingsForm();
  if (typeof window.renderGlossaryList === 'function') window.renderGlossaryList();
  if (typeof window.renderAdminTryLooks === 'function') window.renderAdminTryLooks();
  if (typeof window.applyAdminDynamicLocale === 'function') window.applyAdminDynamicLocale();
}

function renderAdminStats() {
  const mount = document.getElementById('adminStatsGrid');
  if (!mount) return;
  const total = (state.allProducts || []).length;
  const discounted = (state.allProducts || []).filter(p => Number(p.discount_percent) > 0 || (p.old_price && Number(p.old_price) > Number(p.price))).length;
  const activeOrders = (state.orders || []).filter(o => o.status === 'new' || o.status === 'awaiting_payment');
  const activeGroupKeys = new Set(activeOrders.map(o => o.order_group_id || o.access_token || o.id));
  const newOrders = activeGroupKeys.size;
  const activeBans = (state.banners || []).length;
  const newLbl = admMsg('Новые', 'Yangi', 'New');
  mount.innerHTML = `
    <div class="stat-box"><div class="stat-label">${t('admTabProducts')}</div><div class="stat-val">${total}</div></div>
    <div class="stat-box"><div class="stat-label">${t('discounts')}</div><div class="stat-val">${discounted}</div></div>
    <div class="stat-box"><div class="stat-label">${t('admTabOrders')} (${newLbl})</div><div class="stat-val" style="color:var(--accent-gold);">${newOrders}</div></div>
    <div class="stat-box"><div class="stat-label">${t('admTabBanners')}</div><div class="stat-val">${activeBans}</div></div>`;
}

function populateAdminDropdowns() {
  const catOpts = `<option value="">— ${t('all')} —</option>` + (state.categories || []).map(c => `<option value="${c.id}">${escapeHtml(getLoc(c, 'name'))}</option>`).join('');
  ['bulkCatSelect', 'banTargetCat'].forEach(id => {
    const sel = document.getElementById(id);
    if (sel) { const prev = sel.value; sel.innerHTML = catOpts; if (prev) sel.value = prev; }
  });
  renderPfCategoriesPicker();
}

// ================= 2. ADMIN PRODUCTS LIST & 3-MODE TYPE SWITCH =================
function renderAdminProducts() {
  const mount = document.getElementById('adminProductsList');
  if (!mount) return;
  const q = (document.getElementById('admProdSearch')?.value || '').trim().toLowerCase();
  const list = (state.allProducts || []).filter(p => !q || `${p.name_ru || ''} ${p.name_uz || ''} ${p.name_en || ''} ${p.article || ''}`.toLowerCase().includes(q));
  if (!list.length) {
    mount.innerHTML = `<p class="form-hint" style="text-align:center;padding:20px;">${admMsg('Пусто', 'Bo‘sh', 'Empty')}</p>`;
    return;
  }
  const viewsTitle = admMsg('Просмотры товара', 'Ko‘rilganlar soni', 'Product views');

  mount.innerHTML = list.map(p => {
    const firstM = (Array.isArray(p.media) && p.media[0]) || null;
    const firstColImg = (!firstM && Array.isArray(p.colors)) ? (p.colors.find(c => c.gallery?.[0])?.gallery?.[0] || '') : '';
    const isAcc = isAccessoryProduct(p), unsized = isUnsizedAccessory(p), unit = getUnitLabel(p, state.lang);
    const thumb = firstM
      ? (firstM.type === 'video' ? '<div style="display:flex;align-items:center;justify-content:center;height:100%;background:#0B192C;color:#fff;">▶</div>' : `<img src="${escapeHtml(firstM.url)}" alt="" />`)
      : firstColImg ? `<img src="${escapeHtml(typeof firstColImg === 'string' ? firstColImg : firstColImg.url)}" alt="" />`
      : `<div style="display:flex;align-items:center;justify-content:center;height:100%;">${isAcc ? '👜' : '👟'}</div>`;

    const totQty = getProductTotalAvailable(p), dimTxt = getProductDimText(p);
    let metaSub = '';
    if (unsized) {
      metaSub = `👜 ${totQty !== null ? `${totQty} ${unit}` : admMsg('Аксессуар', 'Aksessuar', 'Accessory')}${dimTxt ? ` • 📐 ${escapeHtml(dimTxt)}` : ''}`;
    } else {
      const cleanSz = (p.sizes || []).filter(s => !isNoSizeToken(s));
      metaSub = cleanSz.length ? cleanSz.join(', ') : (totQty !== null ? `${totQty} ${unit}` : '—');
    }

    return `
      <div class="admin-item-row" style="opacity:${p.is_active === false ? '0.55' : '1'};">
        <div class="admin-item-thumb">${thumb}</div>
        <div class="admin-item-info">
          <div class="admin-item-title">${escapeHtml(getLoc(p, 'name'))} ${p.article ? `<span style="color:var(--text-muted);font-size:11.5px;">(${escapeHtml(p.article)})</span>` : ''}<span class="adm-views-pill" title="${viewsTitle}">👁 ${Number(p.views_count) || 0}</span></div>
          <div class="admin-item-sub"><strong>${formatPrice(p.price)}</strong>${p.discount_percent ? `<span style="color:var(--danger);font-weight:700;margin-left:5px;">-${p.discount_percent}%</span>` : ''} • ${metaSub}</div>
        </div>
        <div class="admin-item-actions">
          <button type="button" class="btn-mini" onclick="openProductFormModal('${p.id}')">✏️</button>
          <button type="button" class="btn-mini" onclick="toggleProductActive('${p.id}',${p.is_active === false})">${p.is_active === false ? '👁' : '🙈'}</button>
          <button type="button" class="btn-mini danger" onclick="deleteProduct('${p.id}')">🗑</button>
        </div>
      </div>`;
  }).join('');
}

function getPfProductType() {
  const v = (document.getElementById('pfProductType')?.value || 'shoes').trim();
  return (v === 'accessory' || v === 'accessory_sized') ? v : 'shoes';
}

function syncPfSectionFieldsVisibility() {
  const pt = getPfProductType(), isAcc = pt !== 'shoes', unsized = pt === 'accessory';
  const szChk = document.getElementById('pfShowSizeChart');
  const szWrap = szChk?.closest('.pf-vis-chip');
  if (szWrap) { szWrap.style.opacity = unsized ? '0.45' : '1'; szWrap.style.pointerEvents = unsized ? 'none' : ''; }
  if (unsized && szChk) szChk.checked = false;

  const setVis = (id, vis) => { const el = document.getElementById(id); if (el) el.style.display = vis ? '' : 'none'; };
  setVis('pfSizeStdGroup', !unsized && !!szChk?.checked);
  setVis('pfDimFieldsGroup', isAcc);
  setVis('pfMatFieldsGroup', !!document.getElementById('pfShowMaterial')?.checked);
  setVis('pfSoleFieldsGroup', !!document.getElementById('pfShowSole')?.checked);
  setVis('pfDelivFieldsGroup', !!document.getElementById('pfShowDelivery')?.checked);
  setVis('pfStoreFieldsGroup', !!document.getElementById('pfShowStore')?.checked);
}

function buildDefaultSizesForType(pt) {
  if (pt === 'accessory') return [{ size: ONE_SIZE_TOKEN, qty: 5, initial_qty: 5, sold_qty: 0, marketing_low_stock: false }];
  if (pt === 'accessory_sized') return ['110', '115', '120'].map(s => ({ size: s, qty: 5, initial_qty: 5, sold_qty: 0, marketing_low_stock: false }));
  return ['40', '41', '42'].map(s => ({ size: s, qty: 5, initial_qty: 5, sold_qty: 0, marketing_low_stock: false }));
}

function setPfProductType(type, keepToggles = false) {
  const pt = (type === 'accessory' || type === 'accessory_sized') ? type : 'shoes';
  const hidden = document.getElementById('pfProductType'); if (hidden) hidden.value = pt;
  document.querySelectorAll('#pfProductTypeSwitch button').forEach(b => b.classList.toggle('active', b.dataset.type === pt));

  if (!keepToggles) {
    const isShoes = pt === 'shoes';
    const setC = (id, v) => { const el = document.getElementById(id); if (el) el.checked = !!v; };
    setC('pfShowSizeChart', isShoes); setC('pfShowMaterial', true); setC('pfShowSole', isShoes); setC('pfShowDelivery', true); setC('pfShowStore', true);
  }

  (state.pfColors || []).forEach(col => {
    if (!Array.isArray(col.sizes)) col.sizes = [];
    if (pt === 'accessory') {
      const totQ = col.sizes.reduce((s, x) => s + Math.max(0, Number(x.qty ?? x.physical_qty ?? 0)), 0);
      const totI = col.sizes.reduce((s, x) => s + Math.max(0, Number(x.initial_qty ?? x.qty ?? 0)), 0);
      const totS = col.sizes.reduce((s, x) => s + Math.max(0, Number(x.sold_qty ?? 0)), 0);
      const qF = col.sizes.length ? totQ : 5;
      col.sizes = [{ variant_id: col.sizes[0]?.variant_id || null, size: ONE_SIZE_TOKEN, qty: qF, initial_qty: Math.max(qF, totI || qF), sold_qty: totS, marketing_low_stock: !!col.marketing_low_stock }];
    } else {
      const real = col.sizes.filter(s => !isNoSizeToken(s.size));
      col.sizes = real.length ? real : buildDefaultSizesForType(pt);
    }
  });

  const colLbl = document.getElementById('pfColorBuilderLabel');
  if (colLbl) {
    colLbl.textContent = pt === 'accessory'
      ? admMsg('🎨 Выберите цвет → Загрузите фото → Укажите количество (шт.)', '🎨 Rang tanlang → Rasm oling → Ombordagi sonini (dona) kiriting', '🎨 Select Color → Upload Photo → Set Quantity (pcs)')
      : t('pfColorBuilderLbl');
  }
  syncPfSectionFieldsVisibility();
  renderPfColorsList();
  renderPfSpecsPicker();
  renderPfLive3dPreview();
}

function renderPfCategoriesPicker() {
  const mount = document.getElementById('pfCategoriesPicker');
  if (!mount) return;
  if (!state.categories?.length) { mount.innerHTML = `<span class="form-hint">${admMsg('Сначала добавьте категорию', 'Avval kategoriya qo‘shing', 'Add a category first')}</span>`; return; }
  mount.innerHTML = state.categories.map(c => {
    const active = (state.pfCategoryIds || []).includes(c.id);
    return `<button type="button" class="cat-multi-chip ${active ? 'active' : ''}" onclick="togglePfCategory('${c.id}')">${active ? '✓ ' : ''}${escapeHtml(getLoc(c, 'name'))}</button>`;
  }).join('');
}

function togglePfCategory(catId) {
  const i = state.pfCategoryIds.indexOf(catId);
  if (i > -1) state.pfCategoryIds.splice(i, 1); else state.pfCategoryIds.push(catId);
  renderPfCategoriesPicker();
}

async function autoTranslateProduct() {
  showToast(admMsg('🌐 Перевод (RU ↔ UZ ↔ EN)...', '🌐 Tarjima qilinmoqda (RU ↔ UZ ↔ EN)...', '🌐 Translating (RU ↔ UZ ↔ EN)...'));
  const ok1 = await autoTranslateTriplet('pfNameRu', 'pfNameUz', 'pfNameEn');
  const ok2 = await autoTranslateTriplet('pfDescRu', 'pfDescUz', 'pfDescEn');
  renderPfLive3dPreview();
  showToast((ok1 || ok2) ? t('savedSuccess') : admMsg('Сначала введите название или описание', 'Avval nom yoki tavsif yozing', 'Enter a name or description first'));
}

async function autoTranslateExtraSections() {
  showToast(admMsg('🌐 Перевод разделов...', '🌐 Bo‘limlar tarjima qilinmoqda...', '🌐 Translating sections...'));
  await Promise.all([
    autoTranslateTriplet('pfDimRu', 'pfDimUz', 'pfDimEn'),
    autoTranslateTriplet('pfMatRu', 'pfMatUz', 'pfMatEn'),
    autoTranslateTriplet('pfSoleRu', 'pfSoleUz', 'pfSoleEn'),
    autoTranslateTriplet('pfDelivRu', 'pfDelivUz', 'pfDelivEn'),
    autoTranslateTriplet('pfStoreRu', 'pfStoreUz', 'pfStoreEn')
  ]);
  showToast(t('savedSuccess'));
}

// ================= 3. R2-AWARE MEDIA UPLOADER, PRICE SYNC, COLOR BUILDER & 3D PREVIEW =================
function syncDiscountFromPrices() {
  const pr = Number(document.getElementById('pfPrice')?.value) || 0, oldP = Number(document.getElementById('pfOldPrice')?.value) || 0;
  const el = document.getElementById('pfDiscountPct');
  if (el) el.value = (oldP > pr && pr > 0) ? Math.round((1 - pr / oldP) * 100) : 0;
  renderPfLive3dPreview();
}
function syncOldPriceFromPercent() {
  const pr = Number(document.getElementById('pfPrice')?.value) || 0, pct = Number(document.getElementById('pfDiscountPct')?.value) || 0;
  const el = document.getElementById('pfOldPrice');
  if (!el) return;
  if (pr > 0 && pct > 0 && pct < 95) el.value = Math.round((pr / (1 - pct / 100)) / 1000) * 1000;
  else if (pct === 0) el.value = '';
  renderPfLive3dPreview();
}

async function handleMediaFilesSelected(files) {
  if (!files?.length) return;
  const statusEl = document.getElementById('uploadStatusText'), saveBtn = document.getElementById('pfSaveBtn');
  state.isUploadingMedia = true; if (saveBtn) saveBtn.disabled = true;
  for (const file of Array.from(files)) {
    const isVideo = file.type.startsWith('video/');
    if (!isVideo && state.pfMediaList.filter(m => m.type === 'image').length >= 10) {
      showToast(admMsg('Максимум 10 фото', 'Maksimum 10 ta rasm', 'Maximum 10 photos')); break;
    }
    if (statusEl) statusEl.textContent = `⏳ ${file.name}...`;
    try {
      const blob = isVideo ? file : await compressImageFile(file);
      const ext = isVideo ? (file.name.split('.').pop() || 'mp4') : 'webp';
      const path = `products/${Date.now()}_${Math.random().toString(36).slice(2, 8)}.${ext}`;
      const mime = isVideo ? file.type : 'image/webp';
      const publicUrl = await uploadAdminMediaSmart(blob, path, mime, { folder: 'products', originalName: file.name, isVideo });
      state.pfMediaList.push({ type: isVideo ? 'video' : 'image', url: publicUrl });
      renderPfMediaPreview();
    } catch (err) { showToast('❌ ' + (err.message || 'Storage')); }
  }
  const inp = document.getElementById('pfMediaInput'); if (inp) inp.value = '';
  if (statusEl) statusEl.textContent = t('admUploadClick');
  state.isUploadingMedia = false; if (saveBtn) saveBtn.disabled = false;
}

function renderPfMediaPreview() {
  const wrap = document.getElementById('pfMediaPreview'); if (!wrap) return;
  wrap.innerHTML = (state.pfMediaList || []).map((m, i) => `
    <div class="media-prev-item">${m.type === 'video' ? `<video src="${escapeHtml(m.url)}" muted playsinline></video>` : `<img src="${escapeHtml(m.url)}" alt="" />`}
      <button type="button" class="media-prev-del" onclick="removePfMedia(${i})">✕</button>
      <div class="media-prev-order">${i > 0 ? `<button type="button" onclick="movePfMedia(${i},-1)">‹</button>` : ''}${i < state.pfMediaList.length - 1 ? `<button type="button" onclick="movePfMedia(${i},1)">›</button>` : ''}</div>
    </div>`).join('');
  renderPfLive3dPreview();
}
async function removePfMedia(idx) { const r = state.pfMediaList.splice(idx, 1); renderPfMediaPreview(); await deleteMediaFromStorage(r); }
function movePfMedia(idx, dir) { const tg = idx + dir; if (tg < 0 || tg >= state.pfMediaList.length) return; [state.pfMediaList[idx], state.pfMediaList[tg]] = [state.pfMediaList[tg], state.pfMediaList[idx]]; renderPfMediaPreview(); }

function buildPfColorPalette() {
  const el = document.getElementById('pfColorPalette'); if (!el) return;
  el.innerHTML = COLOR_PALETTE.map((c, i) => `<button type="button" class="color-swatch" style="background:${c.hex};" title="${escapeHtml(getColorName(c))}" onclick="addPfColor(${i})"></button>`).join('');
}
function scrollToColorPicker() { document.getElementById('pfColorPalette')?.scrollIntoView({ behavior: 'smooth', block: 'center' }); }
function addPfColor(idx) {
  const base = COLOR_PALETTE[idx]; if (!base) return;
  state.pfColors.push({ ...base, gallery: [], marketing_low_stock: false, in_stock: true, sizes: buildDefaultSizesForType(getPfProductType()) });
  renderPfColorsList();
}
function addCustomPfColor() {
  const hex = document.getElementById('pfCustomColorHex')?.value || '#4A5568', inp = document.getElementById('pfCustomColorName'), name = (inp?.value || '').trim();
  if (!name) { showToast(admMsg('Введите название цвета', 'Rang nomini yozing', 'Enter color name')); return; }
  state.pfColors.push({ hex, ru: name, uz: name, en: name, gallery: [], marketing_low_stock: false, in_stock: true, sizes: buildDefaultSizesForType(getPfProductType()) });
  inp.value = ''; renderPfColorsList();
}
function removePfColor(idx) { state.pfColors.splice(idx, 1); renderPfColorsList(); }

async function handleColorPhotoUpload(cIdx, files) {
  const col = state.pfColors[cIdx]; if (!col || !files?.length) return;
  showToast(admMsg('⏳ Загрузка фото цвета...', '⏳ Rang rasmi yuklanmoqda...', '⏳ Uploading color photo...'));
  for (const f of Array.from(files)) {
    try {
      const path = `products/col_${Date.now()}_${Math.random().toString(36).slice(2, 7)}.webp`;
      const blob = await compressImageFile(f);
      const publicUrl = await uploadAdminMediaSmart(blob, path, 'image/webp', { folder: 'products', originalName: f.name, isVideo: false });
      if (!Array.isArray(col.gallery)) col.gallery = [];
      col.gallery.push(publicUrl);
    } catch (e) { showToast('❌ ' + (e.message || 'Storage')); }
  }
  renderPfColorsList(); showToast(t('savedSuccess'));
}
async function removeColorGalleryPhoto(cIdx, pIdx) {
  const col = state.pfColors[cIdx]; if (!col?.gallery) return;
  const [rem] = col.gallery.splice(pIdx, 1); renderPfColorsList();
  if (rem) await deleteMediaFromStorage([{ url: typeof rem === 'string' ? rem : rem.url }]);
}
function toggleColorSizeChip(cIdx, szStr) {
  const col = state.pfColors[cIdx]; if (!col) return;
  if (!Array.isArray(col.sizes)) col.sizes = [];
  const i = col.sizes.findIndex(s => String(s.size) === String(szStr));
  if (i > -1) col.sizes.splice(i, 1);
  else { col.sizes.push({ size: String(szStr), qty: 5, initial_qty: 5, sold_qty: 0, marketing_low_stock: false }); col.sizes.sort((a, b) => Number(a.size) - Number(b.size)); }
  renderPfColorsList();
}
function addCustomSizeToColor(cIdx) {
  const inp = document.getElementById(`cb-custom-sz-${cIdx}`), val = (inp?.value || '').trim(), col = state.pfColors[cIdx];
  if (!val || !col) return;
  if (!Array.isArray(col.sizes)) col.sizes = [];
  if (!col.sizes.some(s => String(s.size) === val)) col.sizes.push({ size: val, qty: 5, initial_qty: 5, sold_qty: 0, marketing_low_stock: false });
  inp.value = ''; renderPfColorsList();
}
function stepColorSizeQty(cIdx, sIdx, d) {
  const it = state.pfColors[cIdx]?.sizes?.[sIdx]; if (!it) return;
  it.qty = Math.max(0, (Number(it.qty) || 0) + d); it.initial_qty = Math.max(Number(it.initial_qty) || 0, it.qty);
  renderPfColorsList();
}
function setColorSizeQty(cIdx, sIdx, val) {
  const it = state.pfColors[cIdx]?.sizes?.[sIdx]; if (!it) return;
  const n = parseInt(val, 10); it.qty = Math.max(0, isNaN(n) ? 0 : n); it.initial_qty = Math.max(Number(it.initial_qty) || 0, it.qty);
  renderPfLive3dPreview();
}
function toggleColorMarketingFlag(cIdx) { if (state.pfColors[cIdx]) { state.pfColors[cIdx].marketing_low_stock = !state.pfColors[cIdx].marketing_low_stock; renderPfColorsList(); } }
function toggleSizeMarketingFlag(cIdx, sIdx) { const it = state.pfColors[cIdx]?.sizes?.[sIdx]; if (it) { it.marketing_low_stock = !it.marketing_low_stock; renderPfColorsList(); } }

function renderPfColorsList() {
  const wrap = document.getElementById('pfColorsList'); if (!wrap) return;
  const pt = getPfProductType(), unit = getUnitLabel(pt, state.lang);
  if (!state.pfColors?.length) {
    wrap.innerHTML = `<div class="form-hint" style="padding:10px;border-radius:12px;background:var(--bg-surface-alt);">${admMsg('Цвет ещё не выбран. Нажмите на цвет выше, чтобы загрузить фото и указать остаток.', 'Hali rang tanlanmagan. Yuqoridagi ranglardan birini bosing.', 'No colors selected yet. Pick a color above.')}</div>`;
    renderPfLive3dPreview();
    return;
  }
  const photoHint = admMsg('1. Фото этого цвета (камера или галерея):', '1. Shu rang rasmlari (kamera yoki galereya):', '1. Photos of this color:');
  const lowOn = admMsg('Мало ON', 'Kam qoldi ON', 'Low ON'), lowOff = admMsg('Мало', 'Kam qoldi', 'Low');
  const addPhotoTxt = admMsg('+ Фото', '+ Rasm', '+ Photo');

  wrap.innerHTML = state.pfColors.map((c, cIdx) => {
    const gallery = Array.isArray(c.gallery) ? c.gallery : [];
    if (!Array.isArray(c.sizes) || !c.sizes.length) c.sizes = buildDefaultSizesForType(pt);
    const photosHtml = gallery.map((item, pIdx) => `<div class="cb-media-thumb"><img src="${escapeHtml(typeof item === 'string' ? item : item.url)}" alt="" /><button type="button" class="media-prev-del" onclick="removeColorGalleryPhoto(${cIdx},${pIdx})">✕</button></div>`).join('');

    let stockHtml = '';
    if (pt === 'accessory') {
      const s0 = c.sizes[0] || { size: ONE_SIZE_TOKEN, qty: 0 };
      stockHtml = `<div><div class="form-hint" style="margin-bottom:6px;">${admMsg(`2. Количество на складе (${unit}):`, `2. Ombordagi soni (${unit}):`, `2. Stock quantity (${unit}):`)}</div><div class="cb-acc-qty-row"><strong>📦 ${admMsg('Остаток', 'Jami qoldiq', 'Stock')} (${unit})</strong><div class="qty-stepper"><button type="button" class="qty-step-btn" onclick="stepColorSizeQty(${cIdx},0,-1)">−</button><input type="number" class="qty-step-input" min="0" value="${Number(s0.qty) || 0}" onchange="setColorSizeQty(${cIdx},0,this.value)" /><button type="button" class="qty-step-btn" onclick="stepColorSizeQty(${cIdx},0,1)">+</button></div></div></div>`;
    } else {
      const preset = pt === 'accessory_sized' ? ACC_SIZES_PRESET : ALL_SIZES;
      const selSet = new Set(c.sizes.map(s => String(s.size)));
      stockHtml = `<div><div class="form-hint" style="margin-bottom:5px;">${admMsg(`2. Выберите размеры и укажите количество (${unit}):`, `2. Razmerlarni tanlang va sonini (${unit}) kiriting:`, `2. Select sizes & quantities (${unit}):`)}</div>
        <div class="sizes-picker" style="margin-bottom:8px;">${preset.map(sz => `<button type="button" class="size-chip ${selSet.has(String(sz)) ? 'active' : ''}" style="padding:4px 8px;font-size:12px;min-width:36px;" onclick="toggleColorSizeChip(${cIdx},'${sz}')">${sz}</button>`).join('')}</div>
        <div style="display:flex;gap:6px;margin-bottom:8px;"><input type="text" id="cb-custom-sz-${cIdx}" class="form-input" style="padding:6px 10px;font-size:12px;max-width:170px;" placeholder="${admMsg('Другой размер...', 'Boshqa razmer...', 'Custom size...')}" /><button type="button" class="btn-mini" onclick="addCustomSizeToColor(${cIdx})">+ ${admMsg('Размер', 'Razmer', 'Size')}</button></div>
        <div class="cb-size-rows">${c.sizes.map((sItem, sIdx) => `<div class="cb-size-row"><div style="display:flex;align-items:center;gap:8px;"><strong style="min-width:34px;">${escapeHtml(sItem.size)}</strong><button type="button" class="btn-mini ${sItem.marketing_low_stock ? 'gold' : ''}" style="padding:3px 8px;font-size:11px;" onclick="toggleSizeMarketingFlag(${cIdx},${sIdx})">🔥 ${sItem.marketing_low_stock ? lowOn : lowOff}</button></div><div class="qty-stepper"><button type="button" class="qty-step-btn" onclick="stepColorSizeQty(${cIdx},${sIdx},-1)">−</button><input type="number" class="qty-step-input" min="0" value="${Number(sItem.qty) || 0}" onchange="setColorSizeQty(${cIdx},${sIdx},this.value)" /><button type="button" class="qty-step-btn" onclick="stepColorSizeQty(${cIdx},${sIdx},1)">+</button></div></div>`).join('')}</div></div>`;
    }

    return `<div class="color-builder-card"><div class="color-builder-head"><div style="display:flex;align-items:center;gap:8px;"><span class="color-swatch-inline" style="width:20px;height:20px;background:${escapeHtml(c.hex)};"></span><strong>${escapeHtml(getColorName(c))}</strong></div><div style="display:flex;gap:6px;"><button type="button" class="btn-mini ${c.marketing_low_stock ? 'gold' : ''}" onclick="toggleColorMarketingFlag(${cIdx})">🔥 ${c.marketing_low_stock ? lowOn : lowOff}</button><button type="button" class="btn-mini danger" onclick="removePfColor(${cIdx})">🗑</button></div></div><div><div class="form-hint" style="margin-bottom:5px;">${photoHint}</div><div class="cb-media-strip">${photosHtml}<label class="cb-add-photo-btn"><span style="font-size:18px;">📷</span><span>${addPhotoTxt}</span><input type="file" accept="image/*" multiple style="display:none;" onchange="handleColorPhotoUpload(${cIdx},this.files)" /></label></div></div>${stockHtml}</div>`;
  }).join('');

  renderPfLive3dPreview();
}

// V5 Admin Live 3D Showcase Preview (#pfLive3dPreviewCard)
let __pf3dPreviewActiveCol = -1;
function selectPf3dPreviewColor(idx) {
  __pf3dPreviewActiveCol = idx;
  renderPfLive3dPreview();
}

function renderPfLive3dPreview() {
  const card = document.getElementById('pfLive3dPreviewCard');
  if (!card) return;

  const pt = getPfProductType();
  const unit = getUnitLabel(pt, state.lang);
  const mediaList = Array.isArray(state.pfMediaList) ? state.pfMediaList : [];
  const colorsList = Array.isArray(state.pfColors) ? state.pfColors : [];
  const nameVal = (
    (state.lang === 'uz' ? document.getElementById('pfNameUz')?.value : state.lang === 'en' ? document.getElementById('pfNameEn')?.value : document.getElementById('pfNameRu')?.value)
    || document.getElementById('pfNameRu')?.value
    || document.getElementById('pfNameUz')?.value
    || document.getElementById('pfNameEn')?.value
    || ''
  ).trim();
  const priceVal = Number(document.getElementById('pfPrice')?.value) || 0;
  const oldPriceVal = Number(document.getElementById('pfOldPrice')?.value) || 0;
  const discPct = Number(document.getElementById('pfDiscountPct')?.value) || (oldPriceVal > priceVal && priceVal > 0 ? Math.round((1 - priceVal / oldPriceVal) * 100) : 0);

  if (__pf3dPreviewActiveCol >= colorsList.length) __pf3dPreviewActiveCol = -1;
  const activeColor = (__pf3dPreviewActiveCol >= 0) ? colorsList[__pf3dPreviewActiveCol] : null;
  const activeColImg = activeColor?.gallery?.[0]
    ? (typeof activeColor.gallery[0] === 'string' ? activeColor.gallery[0] : activeColor.gallery[0]?.url)
    : '';
  const firstGeneral = mediaList.find(m => m && m.url) || null;
  const firstAnyColorImg = colorsList.map(c => c.gallery?.[0]).find(Boolean);
  const mainUrl = activeColImg || (firstGeneral ? firstGeneral.url : (typeof firstAnyColorImg === 'string' ? firstAnyColorImg : firstAnyColorImg?.url || ''));
  const isMainVideo = !activeColImg && firstGeneral && firstGeneral.type === 'video';

  const headingTxt = admMsg('👁 Вот так увидит клиент (3D витрина)', '👁 Mijozga mana shunday ko‘rinadi (3D vitrina)', '👁 Customer Live 3D Preview');
  const emptyHint = admMsg('Загрузите главное фото или фото цвета, чтобы увидеть живой 3D-предпросмотр.', 'Jonli 3D ko‘rinishni ko‘rish uchun asosiy rasm yoki rang rasmini yuklang.', 'Upload a main or color photo to see the live 3D preview.');
  const totQty = colorsList.reduce((sum, c) => sum + (c.sizes || []).reduce((s, x) => s + Math.max(0, Number(x.qty) || 0), 0), 0);

  const stageHtml = mainUrl
    ? (isMainVideo
        ? `<video src="${escapeHtml(mainUrl)}" muted autoplay loop playsinline style="max-width:100%;max-height:220px;border-radius:14px;object-fit:contain;"></video>`
        : `<img src="${escapeHtml(mainUrl)}" alt="" style="max-width:100%;max-height:220px;object-fit:contain;filter:drop-shadow(0 18px 24px rgba(9,34,64,0.28));transition:transform .35s ease;" />`)
    : `<div style="padding:36px 16px;text-align:center;color:var(--text-muted);font-size:12.5px;">${pt === 'shoes' ? '👟' : '👜'}<div style="margin-top:6px;">${emptyHint}</div></div>`;

  const colorStripHtml = colorsList.length
    ? `<div style="display:flex;gap:8px;flex-wrap:wrap;justify-content:center;margin-top:10px;">
        ${colorsList.map((c, idx) => {
          const g0 = c.gallery?.[0];
          const gUrl = typeof g0 === 'string' ? g0 : (g0?.url || '');
          const isActive = idx === __pf3dPreviewActiveCol;
          const cQty = (c.sizes || []).reduce((s, x) => s + Math.max(0, Number(x.qty) || 0), 0);
          return `<button type="button" class="depth-color-item ${isActive ? 'active' : ''}" onclick="selectPf3dPreviewColor(${idx})" style="display:inline-flex;align-items:center;gap:6px;padding:5px 9px;border-radius:12px;border:1.5px solid ${isActive ? 'var(--accent-gold)' : 'var(--border-subtle)'};background:var(--bg-surface);cursor:pointer;">
            ${gUrl ? `<img src="${escapeHtml(gUrl)}" alt="" style="width:26px;height:26px;border-radius:7px;object-fit:cover;" />` : `<span class="color-swatch-inline" style="width:16px;height:16px;background:${escapeHtml(c.hex || '#111')};"></span>`}
            <span style="font-size:11.5px;font-weight:700;color:var(--text-primary);">${escapeHtml(getColorName(c))}</span>
            <span style="font-size:10.5px;color:${cQty > 0 ? 'var(--success)' : 'var(--danger)'};font-weight:700;">${cQty}</span>
          </button>`;
        }).join('')}
      </div>`
    : '';

  const generalThumbsCount = mediaList.length;
  const colorPhotosCount = colorsList.reduce((acc, c) => acc + (Array.isArray(c.gallery) ? c.gallery.length : 0), 0);

  card.innerHTML = `
    <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:8px;">
      <strong style="font-size:13px;">${headingTxt}</strong>
      <span class="admin-badge">3D • ${generalThumbsCount + colorPhotosCount} ${admMsg('фото', 'rasm', 'media')}${colorsList.length ? ` • ${totQty} ${unit}` : ''}</span>
    </div>
    <div class="detail-3d-stage" style="position:relative;min-height:200px;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:16px;border-radius:16px;background:radial-gradient(circle at 50% 35%, rgba(212,175,55,0.14), rgba(9,34,64,0.06) 70%);perspective:900px;overflow:hidden;">
      ${discPct > 0 ? `<span style="position:absolute;top:10px;left:10px;background:var(--danger);color:#fff;font-size:11px;font-weight:800;padding:3px 8px;border-radius:99px;z-index:2;">-${discPct}%</span>` : ''}
      <span style="position:absolute;top:10px;right:10px;background:rgba(9,34,64,0.75);color:#fff;font-size:10.5px;font-weight:700;padding:3px 8px;border-radius:99px;z-index:2;">${pt === 'shoes' ? '👟' : '👜'} ${pt === 'accessory' ? admMsg('Безразмерный', 'Razmersiz', 'One Size') : admMsg('С размерами', 'Razmerli', 'Sized')}</span>
      ${stageHtml}
    </div>
    ${colorStripHtml}
    <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-top:10px;padding-top:8px;border-top:1px dashed var(--border-subtle);">
      <div style="font-weight:700;font-size:13.5px;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${escapeHtml(nameVal || admMsg('Название модели...', 'Model nomi...', 'Model name...'))}</div>
      <div style="display:flex;align-items:center;gap:8px;">
        ${oldPriceVal > priceVal && priceVal > 0 ? `<span style="font-size:12px;color:var(--text-muted);text-decoration:line-through;">${formatPrice(oldPriceVal)}</span>` : ''}
        <strong style="font-size:14px;color:var(--accent-gold);">${priceVal > 0 ? formatPrice(priceVal) : '—'}</strong>
      </div>
    </div>`;
}

// ================= 4. SPECS PICKER & PRODUCT FORM OPEN / SAVE / DELETE =================
function renderPfSpecsPicker() {
  const mount = document.getElementById('pfSpecsPicker'), customMount = document.getElementById('pfCustomSpecsList');
  if (!mount) return;
  const clean = (state.pfSpecs || []).filter(s => !(s && s._cabani_meta === true));
  const catalog = getPfProductType() === 'shoes' ? SHOE_SPECS_CATALOG : CABANI_ACC_SPECS_CATALOG;
  const selKeys = clean.filter(s => s?.key).map(s => s.key);
  mount.innerHTML = catalog.map(sp => `<button type="button" class="spec-pick-btn ${selKeys.includes(sp.key) ? 'active' : ''}" onclick="toggleReadySpec('${sp.key}')">${SPEC_SVG_ICONS[sp.icon] || SPEC_SVG_ICONS.check}<span>${escapeHtml(sp[state.lang] || sp.ru)}</span></button>`).join('');
  if (customMount) {
    customMount.innerHTML = clean.filter(s => !s.key).map((sp, i) => {
      const lbl = typeof sp === 'string' ? sp : (sp[state.lang] || sp.ru || sp.uz || '');
      return `<span class="spec-chip">${SPEC_SVG_ICONS[sp.icon || detectAutoSpecIcon(lbl)] || SPEC_SVG_ICONS.check}<span>${escapeHtml(lbl)}</span><button type="button" style="margin-left:4px;color:var(--danger);font-weight:700;" onclick="removeCustomSpec(${i})">✕</button></span>`;
    }).join('');
  }
}
function toggleReadySpec(key) {
  const i = state.pfSpecs.findIndex(s => s?.key === key);
  if (i > -1) state.pfSpecs.splice(i, 1);
  else {
    const f = [...SHOE_SPECS_CATALOG, ...CABANI_ACC_SPECS_CATALOG].find(x => x.key === key);
    if (f) state.pfSpecs.push({ ...f });
  }
  renderPfSpecsPicker();
}
function addCustomPfSpec() {
  const inp = document.getElementById('pfCustomSpecInput'), v = (inp?.value || '').trim();
  if (!v) return;
  state.pfSpecs.push({ ru: v, uz: v, en: v, icon: detectAutoSpecIcon(v) });
  inp.value = ''; renderPfSpecsPicker();
}
function removeCustomSpec(cIdx) {
  let cnt = -1;
  const rIdx = state.pfSpecs.findIndex(s => { if (!s.key && !s._cabani_meta) cnt++; return !s.key && !s._cabani_meta && cnt === cIdx; });
  if (rIdx > -1) state.pfSpecs.splice(rIdx, 1);
  renderPfSpecsPicker();
}

function openProductFormModal(prodId = null) {
  syncVariantsFromProductsJson();
  populateAdminDropdowns();
  buildPfColorPalette();
  __pf3dPreviewActiveCol = -1;
  const p = prodId ? (state.allProducts || []).find(x => x.id === prodId) : null;
  const meta = p ? getProductMeta(p) : { product_type: 'shoes', show_size_chart: true, show_material: true, show_sole: true, show_delivery: true, show_store: true, dim_ru: '', dim_uz: '', dim_en: '' };
  const setV = (id, v) => { const el = document.getElementById(id); if (el) el.value = v ?? ''; };
  const setC = (id, v) => { const el = document.getElementById(id); if (el) el.checked = !!v; };

  setV('pfId', p?.id || '');
  const titleEl = document.getElementById('prodModalTitle'); if (titleEl) titleEl.textContent = p ? t('edit') : t('admAddProduct');
  setV('pfNameRu', p?.name_ru); setV('pfNameUz', p?.name_uz); setV('pfNameEn', p?.name_en);
  state.pfCategoryIds = p ? getProductCatIds(p) : []; renderPfCategoriesPicker();
  setV('pfArticle', p?.article); setV('pfCostPrice', p?.cost_price); setV('pfPrice', p?.price); setV('pfOldPrice', p?.old_price);
  setV('pfDiscountPct', p?.discount_percent || 0); setC('pfMarketing', p?.is_marketing_discount);
  setV('pfDescRu', p?.desc_ru); setV('pfDescUz', p?.desc_uz); setV('pfDescEn', p?.desc_en);
  setC('pfIsActive', p ? p.is_active !== false : true); setC('pfCommentsEnabled', p ? p.comments_enabled !== false : true);
  let mVal = p ? (p.low_stock_mode || (p.low_stock ? 'manual' : 'auto_countdown')) : 'auto_countdown';
  if (mVal === 'auto_10') mVal = 'auto_badge'; if (mVal === 'countdown_10') mVal = 'auto_countdown';
  setV('pfLowStockMode', mVal); setV('pfLowStockThreshold', p?.low_stock_threshold || 10);

  const ex = p?.extra_sections || {};
  setV('pfSizeStandard', p?.size_standard || 'TR');
  setV('pfDimRu', meta.dim_ru); setV('pfDimUz', meta.dim_uz); setV('pfDimEn', meta.dim_en);
  setV('pfMatRu', p?.material_ru || ex.material_ru); setV('pfMatUz', p?.material_uz || ex.material_uz); setV('pfMatEn', p?.material_en || ex.material_en);
  setV('pfSoleRu', p?.sole_ru || ex.sole_ru); setV('pfSoleUz', p?.sole_uz || ex.sole_uz); setV('pfSoleEn', p?.sole_en || ex.sole_en);
  setV('pfDelivRu', p?.delivery_ru || ex.delivery_ru); setV('pfDelivUz', p?.delivery_uz || ex.delivery_uz); setV('pfDelivEn', p?.delivery_en || ex.delivery_en);
  setV('pfStoreRu', p?.store_info_ru || ex.store_ru); setV('pfStoreUz', p?.store_info_uz || ex.store_uz); setV('pfStoreEn', p?.store_info_en || ex.store_en);
  setC('pfShowSizeChart', meta.show_size_chart); setC('pfShowMaterial', meta.show_material); setC('pfShowSole', meta.show_sole); setC('pfShowDelivery', meta.show_delivery); setC('pfShowStore', meta.show_store);

  state.pfMediaList = p?.media ? JSON.parse(JSON.stringify(p.media)) : [];
  state.pfSpecs = p ? getVisibleProductSpecs(p).map(x => ({ ...x })) : [];
  state.pfColors = p ? (Array.isArray(p.colors) ? JSON.parse(JSON.stringify(p.colors)) : []).map((c, idx) => ({
    id: c.id || ('col_' + p.id + '_' + idx), hex: c.hex || '#111111', ru: c.ru || c.name || 'Цвет', uz: c.uz || c.ru || 'Rang', en: c.en || c.ru || 'Color',
    gallery: Array.isArray(c.gallery) ? [...c.gallery] : [], marketing_low_stock: !!c.marketing_low_stock, in_stock: c.in_stock !== false,
    sizes: (Array.isArray(c.sizes) && c.sizes.length) ? c.sizes.map(s => ({ variant_id: s.variant_id || null, size: String(s.size), qty: Math.max(0, Number(s.qty ?? s.physical_qty ?? 0)), initial_qty: Math.max(0, Number(s.initial_qty ?? s.qty ?? 0)), sold_qty: Math.max(0, Number(s.sold_qty ?? 0)), marketing_low_stock: !!s.marketing_low_stock }))
      : (p.sizes || []).map(sz => ({ size: String(sz), qty: c.in_stock === false ? 0 : 5, initial_qty: 5, sold_qty: 0, marketing_low_stock: false }))
  })) : [];

  setPfProductType(meta.product_type, true);
  renderPfMediaPreview();
  renderPfLive3dPreview();
  document.getElementById('productFormModal')?.classList.add('open');
}
function closeProductFormModal() { document.getElementById('productFormModal')?.classList.remove('open'); }

async function syncProductColorsAndVariantsToDb(productId, colorBlocks, costPrice, sellPrice) {
  if (!productId || !Array.isArray(colorBlocks)) return;
  const { data: exCols } = await db.from('product_colors').select('*').eq('product_id', productId);
  const existingCols = exCols || [], keptCols = new Set();
  for (const cb of colorBlocks) {
    const sizesArr = Array.isArray(cb.sizes) ? cb.sizes : [], totQ = sizesArr.reduce((s, x) => s + (Number(x.qty) || 0), 0);
    const colPayload = { product_id: productId, name_ru: cb.ru || 'Цвет', name_uz: cb.uz || cb.ru || 'Rang', name_en: cb.en || cb.ru || 'Color', hex_code: cb.hex || '#111111', gallery: cb.gallery || [], marketing_low_stock: !!cb.marketing_low_stock, is_active: sizesArr.length ? totQ > 0 : cb.in_stock !== false };
    let savedColId = cb.id && existingCols.some(x => x.id === cb.id) ? cb.id : null;
    if (savedColId) await db.from('product_colors').update(colPayload).eq('id', savedColId);
    else { const { data } = await db.from('product_colors').insert([colPayload]).select().single(); if (data) savedColId = data.id; }
    if (!savedColId) continue;
    keptCols.add(savedColId);

    const { data: exVars } = await db.from('product_variants').select('*').eq('product_id', productId).eq('color_id', savedColId);
    const existingVars = exVars || [], keptVars = new Set();
    for (const sz of sizesArr) {
      const q = Math.max(0, Number(sz.qty) || 0);
      const prev = existingVars.find(v => (sz.variant_id && v.id === sz.variant_id) || String(v.size) === String(sz.size));
      if (prev) {
        const delta = q - (Number(prev.physical_qty) || 0);
        await db.from('product_variants').update({ size: String(sz.size), physical_qty: q, initial_qty: delta > 0 ? (Number(prev.initial_qty) || 0) + delta : (Number(prev.initial_qty) || q), marketing_low_stock: !!sz.marketing_low_stock }).eq('id', prev.id);
        keptVars.add(prev.id);
      } else {
        const { data: iv } = await db.from('product_variants').insert([{ product_id: productId, color_id: savedColId, size: String(sz.size), initial_qty: q, physical_qty: q, reserved_qty: 0, sold_qty: 0, marketing_low_stock: !!sz.marketing_low_stock }]).select().single();
        if (iv) keptVars.add(iv.id);
      }
    }
    for (const ov of existingVars) if (!keptVars.has(ov.id)) await db.from('product_variants').delete().eq('id', ov.id);
  }
  for (const oc of existingCols) if (!keptCols.has(oc.id)) await db.from('product_colors').delete().eq('id', oc.id);
}

async function saveProductFromForm() {
  if (state.isUploadingMedia) return;
  const pt = getPfProductType();
  document.querySelectorAll('#pfColorsList .color-builder-card').forEach((card, cIdx) => {
    if (pt === 'accessory') {
      const inp = card.querySelector('.cb-acc-qty-row .qty-step-input');
      if (inp && state.pfColors[cIdx]) {
        const q = Math.max(0, parseInt(inp.value, 10) || 0);
        if (!state.pfColors[cIdx].sizes?.length) state.pfColors[cIdx].sizes = [{ size: ONE_SIZE_TOKEN, qty: q, initial_qty: q, sold_qty: 0 }];
        else { state.pfColors[cIdx].sizes[0].size = ONE_SIZE_TOKEN; state.pfColors[cIdx].sizes[0].qty = q; }
      }
    } else {
      card.querySelectorAll('.cb-size-row .qty-step-input').forEach((inp, sIdx) => {
        if (state.pfColors[cIdx]?.sizes?.[sIdx]) state.pfColors[cIdx].sizes[sIdx].qty = Math.max(0, parseInt(inp.value, 10) || 0);
      });
    }
  });

  const id = (document.getElementById('pfId')?.value || '').trim();
  const nameRu = (document.getElementById('pfNameRu')?.value || '').trim();
  const nameUz = (document.getElementById('pfNameUz')?.value || '').trim() || nameRu;
  const nameEn = (document.getElementById('pfNameEn')?.value || '').trim() || nameRu;
  const costPrice = Number(document.getElementById('pfCostPrice')?.value) || 0;
  const price = Number(document.getElementById('pfPrice')?.value);
  const oldPriceVal = Number(document.getElementById('pfOldPrice')?.value) || null;
  const discPct = Number(document.getElementById('pfDiscountPct')?.value) || 0;
  const isMarketing = !!document.getElementById('pfMarketing')?.checked;

  if (!nameRu || !price) { showToast(admMsg('Введите название и цену', 'Nom va narxni kiriting', 'Enter name and price')); return; }
  const prevProd = id ? (state.allProducts || []).find(x => x.id === id) : null;
  if (state.adminRole !== 'owner') {
    const isRealDisc = (discPct > 0 && !isMarketing) || (oldPriceVal && oldPriceVal > price && !isMarketing);
    if (isRealDisc || (prevProd && price < Number(prevProd.price))) {
      showToast(admMsg('⛔ Реальная скидка доступна только Главному админу', '⛔ Haqiqiy chegirma faqat Bosh admin uchun', '⛔ Real discounts are Owner-only'));
      return;
    }
  }

  const metaObj = {
    _cabani_meta: true, product_type: pt,
    show_size_chart: pt === 'accessory' ? false : !!document.getElementById('pfShowSizeChart')?.checked,
    show_material: !!document.getElementById('pfShowMaterial')?.checked,
    show_sole: !!document.getElementById('pfShowSole')?.checked,
    show_delivery: !!document.getElementById('pfShowDelivery')?.checked,
    show_store: !!document.getElementById('pfShowStore')?.checked,
    dim_ru: (document.getElementById('pfDimRu')?.value || '').trim(),
    dim_uz: (document.getElementById('pfDimUz')?.value || '').trim(),
    dim_en: (document.getElementById('pfDimEn')?.value || '').trim()
  };

  const availSizesSet = new Set();
  state.pfColors.forEach(c => (c.sizes || []).forEach(s => { if ((Number(s.qty) || 0) > 0) availSizesSet.add(isNoSizeToken(s.size) ? ONE_SIZE_TOKEN : (Number(s.size) || s.size)); }));
  let generalMedia = [...(state.pfMediaList || [])];
  if (!generalMedia.length) state.pfColors.forEach(c => { if (c.gallery?.[0]) generalMedia.push({ type: 'image', url: typeof c.gallery[0] === 'string' ? c.gallery[0] : c.gallery[0].url }); });

  const fullColors = state.pfColors.map((c, idx) => {
    const cleanSz = (c.sizes || []).map(s => { const q = Math.max(0, Number(s.qty) || 0); return { variant_id: s.variant_id || null, size: String(s.size), qty: q, initial_qty: Math.max(q, Number(s.initial_qty) || q), sold_qty: Math.max(0, Number(s.sold_qty) || 0), marketing_low_stock: !!s.marketing_low_stock }; });
    return { id: c.id || ('col_' + (id || 'new') + '_' + idx), hex: c.hex || '#111111', ru: c.ru || 'Цвет', uz: c.uz || c.ru || 'Rang', en: c.en || c.ru || 'Color', gallery: c.gallery || [], marketing_low_stock: !!c.marketing_low_stock, in_stock: cleanSz.reduce((s, x) => s + x.qty, 0) > 0, sizes: cleanSz };
  });

  const lowMode = document.getElementById('pfLowStockMode')?.value || 'auto_countdown';
  const payload = {
    name_ru: nameRu, name_uz: nameUz, name_en: nameEn,
    category_id: state.pfCategoryIds[0] || null, category_ids: state.pfCategoryIds || [],
    comments_enabled: !!document.getElementById('pfCommentsEnabled')?.checked,
    article: (document.getElementById('pfArticle')?.value || '').trim() || null,
    cost_price: costPrice, price, old_price: oldPriceVal, discount_percent: discPct, is_marketing_discount: isMarketing,
    sizes: [...availSizesSet], colors: fullColors, specs: [...(state.pfSpecs || []).filter(s => !(s && s._cabani_meta)), metaObj],
    low_stock_mode: lowMode, low_stock_threshold: Math.max(1, Number(document.getElementById('pfLowStockThreshold')?.value) || 10),
    low_stock: lowMode === 'manual',
    desc_ru: (document.getElementById('pfDescRu')?.value || '').trim(), desc_uz: (document.getElementById('pfDescUz')?.value || '').trim(), desc_en: (document.getElementById('pfDescEn')?.value || '').trim(),
    is_active: !!document.getElementById('pfIsActive')?.checked, media: generalMedia
  };

  const extraData = {
    size_standard: document.getElementById('pfSizeStandard')?.value || 'TR',
    material_ru: (document.getElementById('pfMatRu')?.value || '').trim() || null, material_uz: (document.getElementById('pfMatUz')?.value || '').trim() || null, material_en: (document.getElementById('pfMatEn')?.value || '').trim() || null,
    sole_ru: (document.getElementById('pfSoleRu')?.value || '').trim() || null, sole_uz: (document.getElementById('pfSoleUz')?.value || '').trim() || null, sole_en: (document.getElementById('pfSoleEn')?.value || '').trim() || null,
    delivery_ru: (document.getElementById('pfDelivRu')?.value || '').trim() || null, delivery_uz: (document.getElementById('pfDelivUz')?.value || '').trim() || null, delivery_en: (document.getElementById('pfDelivEn')?.value || '').trim() || null,
    store_info_ru: (document.getElementById('pfStoreRu')?.value || '').trim() || null, store_info_uz: (document.getElementById('pfStoreUz')?.value || '').trim() || null, store_info_en: (document.getElementById('pfStoreEn')?.value || '').trim() || null
  };

  const btn = document.getElementById('pfSaveBtn'); if (btn) btn.disabled = true;
  try {
    let savedId = id, savedRow = null;
    if (id) {
      const { error } = await db.from('products').update(payload).eq('id', id);
      if (error) throw error;
      if (prevProd && (Number(prevProd.price) !== price || Number(prevProd.discount_percent || 0) !== discPct)) {
        await db.from('price_history').insert([{ product_id: id, product_name: nameRu, old_price: prevProd.price, new_price: price, old_discount: prevProd.discount_percent || 0, new_discount: discPct, admin_name: state.currentAdminName, note: isMarketing ? 'Marketing' : 'Edit' }]).then(() => {}, () => {});
      }
    } else {
      const { data, error } = await db.from('products').insert([payload]).select().single();
      if (error) throw error;
      savedId = data.id; savedRow = data;
      await db.from('price_history').insert([{ product_id: data.id, product_name: nameRu, old_price: oldPriceVal || price, new_price: price, old_discount: 0, new_discount: discPct, admin_name: state.currentAdminName, note: 'New' }]).then(() => {}, () => {});
    }
    if (savedId) {
      await db.from('products').update(extraData).eq('id', savedId).then(() => {}, () => {});
      await syncProductColorsAndVariantsToDb(savedId, fullColors, costPrice, price).catch(() => {});
    }
    if (typeof window.logAdminAudit === 'function') {
      await window.logAdminAudit(id ? 'update_product' : 'create_product', 'products', savedId || '', `${id ? '✏️' : '🆕'} ${nameRu} (${price.toLocaleString('ru-RU')})`, prevProd || null, savedRow || payload);
    }
    closeProductFormModal();
    await fetchStorefrontData(); await loadAdminHistory(); renderAllAdminViews();
    if (typeof window.renderWarehouseAll === 'function') window.renderWarehouseAll();
    showToast(t('savedSuccess'));
  } catch (err) { showToast('❌ ' + (err.message || err)); } finally { if (btn) btn.disabled = false; }
}

async function toggleProductActive(id, newActive) {
  await db.from('products').update({ is_active: newActive }).eq('id', id);
  await fetchStorefrontData(); renderAdminProducts(); renderAdminStats();
}

async function deleteProduct(id) {
  const p = (state.allProducts || []).find(x => x.id === id); if (!p) return;
  if (state.adminRole !== 'owner') {
    if (!confirm(admMsg('Отправить запрос Главному админу на удаление товара?', 'O‘chirish uchun Bosh adminga so‘rov yuborasizmi?', 'Send delete request to Owner?'))) return;
    if (typeof window.submitPendingApproval === 'function') await window.submitPendingApproval('delete_product', 'products', id, `🗑 ${p.name_ru || p.name_uz}`, { id });
    return;
  }
  if (!confirm(admMsg('Удалить товар навсегда?', 'Mahsulotni o‘chirasizmi?', 'Delete this product?'))) return;
  if (typeof window.logAdminAudit === 'function') await window.logAdminAudit('delete_product', 'products', id, `🗑 ${p.name_ru || p.name_uz}`, p, null);
  const mediaRem = [...(p.media || [])];
  (p.colors || []).forEach(c => (c.gallery || []).forEach(g => mediaRem.push(typeof g === 'string' ? { url: g } : g)));
  await deleteMediaFromStorage(mediaRem);
  await db.from('products').delete().eq('id', id);
  await fetchStorefrontData(); renderAllAdminViews();
  if (typeof window.renderWarehouseAll === 'function') window.renderWarehouseAll();
  showToast(t('deletedSuccess'));
}

function purgeExpiredTrash(clearAll = false) {
  const now = Date.now();
  state.trash = clearAll ? [] : (state.trash || []).filter(i => (now - Number(i.deleted_at || 0)) < NINETY_DAYS_MS);
  localStorage.setItem('cabani_trash_90d', JSON.stringify(state.trash));
  if (clearAll) { renderAdminTrash(); showToast(t('deletedSuccess')); }
}
function renderAdminTrash() {
  const m = document.getElementById('adminTrashList'); if (!m) return;
  m.innerHTML = !state.trash?.length ? `<p class="form-hint" style="text-align:center;padding:18px;">${admMsg('Корзина пуста', 'Bo‘sh', 'Empty')}</p>`
    : state.trash.map(i => `<div class="admin-item-row"><div class="admin-item-info"><div class="admin-item-title">${escapeHtml(i.name)}</div><div class="admin-item-sub">💰 ${formatPrice(i.price)} • 🗑 ${formatDateTimeFull(i.deleted_at)}</div></div></div>`).join('');
}

// ============================================================================
// CABANI SHOES — 4_admin_panel.js (v5 Clean Architecture — 2/5-QISM)
// ============================================================================

// ================= 5. BULK DISCOUNTS & PRICE HISTORY =================
async function executeBulkDiscountInternal(catId, pct, mode, skipConfirm = false) {
  window.__lastBulkSnapshot = null;
  const targets = catId ? (state.allProducts || []).filter(p => getProductCatIds(p).includes(catId)) : [...(state.allProducts || [])];
  if (!targets.length) { showToast(admMsg('Нет товаров', 'Mahsulot yo‘q', 'No products')); return false; }
  if (mode !== 'clear' && (pct <= 0 || pct >= 95)) { showToast(admMsg('Укажите процент от 1 до 90', '1 dan 90 gacha foiz kiriting', 'Enter 1–90%')); return false; }

  const plan = targets.map(p => {
    const pr = Number(p.price) || 0, oldP = p.old_price ? Number(p.old_price) : null;
    let np = pr, no = oldP, nd = 0, isM = false, note = '';
    if (mode === 'clear') { if (oldP && oldP > pr && !p.is_marketing_discount) np = oldP; no = null; note = 'Clear'; }
    else if (mode === 'marketing') { no = Math.round((pr / (1 - pct / 100)) / 1000) * 1000; nd = pct; isM = true; note = `Marketing -${pct}%`; }
    else { const base = oldP || pr; no = base; np = Math.round((base * (1 - pct / 100)) / 1000) * 1000; nd = pct; note = `Sale -${pct}%`; }
    return { p, newPrice: np, newOld: no, newDisc: nd, isMarketing: isM, note };
  });

  if (!skipConfirm && !confirm(admMsg(`Применить к ${plan.length} товарам?`, `${plan.length} ta mahsulotga qo‘llansinmi?`, `Apply to ${plan.length} items?`))) return false;
  window.__lastBulkSnapshot = plan.map(x => ({ id: x.p.id, price: x.p.price, old_price: x.p.old_price ?? null, discount_percent: x.p.discount_percent || 0, is_marketing_discount: !!x.p.is_marketing_discount }));

  for (const x of plan) {
    const { error } = await db.from('products').update({ price: x.newPrice, old_price: x.newOld, discount_percent: x.newDisc, is_marketing_discount: x.isMarketing }).eq('id', x.p.id);
    if (!error) await db.from('price_history').insert([{ product_id: x.p.id, product_name: x.p.name_ru, old_price: x.p.price, new_price: x.newPrice, old_discount: x.p.discount_percent || 0, new_discount: x.newDisc, admin_name: state.currentAdminName, note: x.note }]).then(() => {}, () => {});
  }
  await fetchStorefrontData(); await loadAdminHistory(); renderAllAdminViews(); showToast(t('savedSuccess'));
  return true;
}

async function applyBulkDiscount() {
  const catId = document.getElementById('bulkCatSelect')?.value || '', pct = Number(document.getElementById('bulkPercentInput')?.value) || 0, mode = document.getElementById('bulkModeSelect')?.value || 'real';
  if (state.adminRole !== 'owner') {
    if (mode === 'real') { showToast(admMsg('⛔ Только Главный админ', '⛔ Faqat Bosh admin uchun', '⛔ Owner only')); return false; }
    if (typeof window.submitPendingApproval === 'function') await window.submitPendingApproval('bulk_discount', 'products', catId || null, `🏷 Bulk (${mode}, ${pct}%)`, { cat_id: catId || null, percent: pct, mode });
    return false;
  }
  if (!(await executeBulkDiscountInternal(catId, pct, mode, false))) return false;
  if (typeof window.logAdminAudit === 'function') await window.logAdminAudit('bulk_discount', 'products', catId || null, `🏷 Bulk (${mode}, ${pct}%)`, { items: window.__lastBulkSnapshot || [] }, { catId, pct, mode });
  return true;
}

async function loadAdminHistory() {
  const { data } = await db.from('price_history').select('*').order('changed_at', { ascending: false }).limit(60);
  if (data) state.priceHistory = data;
  renderAdminHistory();
}

function renderAdminHistory() {
  const tbody = document.getElementById('adminHistoryBody'); if (!tbody) return;
  if (!state.priceHistory?.length) { tbody.innerHTML = '<tr><td colspan="6" style="text-align:center;color:var(--text-muted);padding:18px;">—</td></tr>'; return; }
  tbody.innerHTML = state.priceHistory.map(h => `
    <tr>
      <td style="white-space:nowrap;color:var(--text-muted);">${formatDateTimeFull(h.changed_at)}</td>
      <td><strong>${escapeHtml(h.product_name || '—')}</strong></td>
      <td style="white-space:nowrap;">${Number(h.old_price || 0).toLocaleString('ru-RU')} → <strong>${Number(h.new_price || 0).toLocaleString('ru-RU')}</strong></td>
      <td>${h.old_discount || 0}% → <strong>${h.new_discount || 0}%</strong></td>
      <td><span class="admin-badge">${escapeHtml(h.admin_name || 'Admin')}</span></td>
      <td style="color:var(--text-secondary);">${escapeHtml(h.note || '')}</td>
    </tr>`).join('');
}

// ================= 6. CATEGORIES (CRUD, REORDER, AUTO-TRANSLATE & DISCOUNT FILTER) =================
async function autoTranslateCategory() {
  showToast(admMsg('🌐 Перевод...', '🌐 Tarjima qilinmoqda...', '🌐 Translating...'));
  const ok = await autoTranslateTriplet('catNameRu', 'catNameUz', 'catNameEn');
  showToast(ok ? t('savedSuccess') : admMsg('Сначала введите название', 'Avval nom yozing', 'Enter a name first'));
}

function getDiscountMinPercent() {
  const v = parseInt(state.settings?.discounts_min_percent, 10);
  return (Number.isFinite(v) && v >= 1 && v <= 99) ? v : 1;
}

function getAdminProdDiscountPct(p) {
  if (!p || !p.old_price || Number(p.old_price) <= Number(p.price)) return 0;
  return Number(p.discount_percent) || Math.round(((Number(p.old_price) - Number(p.price)) / Number(p.old_price)) * 100);
}

function pickDiscountMinPreset(pct) {
  const inp = document.getElementById('catDiscMinInput');
  if (inp) inp.value = String(pct);
  document.querySelectorAll('#catDiscPresetRow .btn-mini').forEach(b => {
    b.classList.toggle('gold', Number(b.dataset.pct) === Number(pct));
  });
  updateDiscountMinMatchPreview(pct);
}

function updateDiscountMinMatchPreview(val) {
  const el = document.getElementById('catDiscMatchCount');
  if (!el) return;
  const pct = Math.max(1, Math.min(99, parseInt(val, 10) || 1));
  const cnt = (state.allProducts || []).filter(p => p.is_active !== false && getAdminProdDiscountPct(p) >= pct).length;
  el.textContent = admMsg(
    `Подходит товаров: ${cnt}`,
    `Mos mahsulotlar: ${cnt} ta`,
    `Matching items: ${cnt}`
  );
}

async function saveDiscountMinPercent() {
  const raw = parseInt(document.getElementById('catDiscMinInput')?.value, 10);
  const pct = (Number.isFinite(raw) && raw >= 1 && raw <= 99) ? raw : 1;
  const prevPct = getDiscountMinPercent();
  if (state.adminRole !== 'owner') {
    if (typeof window.submitPendingApproval === 'function') {
      await window.submitPendingApproval('set_discount_min_percent', 'site_settings', null, `🔥 Скидки ≥ ${pct}%`, { discounts_min_percent: pct });
    }
    return;
  }
  const { error } = await db.from('site_settings').upsert([{ id: 1, discounts_min_percent: pct }]);
  if (error) { showToast('❌ ' + (error.message || error)); return; }
  state.settings.discounts_min_percent = pct;
  if (typeof window.logAdminAudit === 'function') {
    await window.logAdminAudit('set_discount_min_percent', 'site_settings', '1', `🔥 Скидки ≥ ${pct}%`, { discounts_min_percent: prevPct }, { discounts_min_percent: pct });
  }
  renderAdminCategories();
  renderCategories();
  renderProducts();
  showToast(t('savedSuccess'));
}

function renderAdminCategories() {
  const mount = document.getElementById('adminCategoriesList'); if (!mount) return;
  const curMin = getDiscountMinPercent();
  const matchCnt = (state.allProducts || []).filter(p => p.is_active !== false && getAdminProdDiscountPct(p) >= curMin).length;
  const presets = [1, 10, 20, 30, 40, 50];
  const discCardHtml = `
    <div class="admin-item-row" style="flex-direction:column;align-items:stretch;gap:10px;border:1.5px solid var(--accent-gold);background:var(--accent-gold-soft);">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
        <div class="admin-item-title">${admMsg('🔥 Раздел «Скидки» — минимальный процент', '🔥 «Chegirmalar» bo‘limi — minimal foiz', '🔥 "Sale" Section — Minimum Discount %')}</div>
        <span class="admin-badge" style="background:var(--accent-gold);color:#fff;">≥ ${curMin}%</span>
      </div>
      <div class="form-hint" style="margin:0;">${admMsg(
        'В разделе «🔥 Скидки» будут показаны только товары со скидкой от указанного процента и выше. Остальные скидки останутся в «Все товары» и своих категориях.',
        '«🔥 Chegirmalar» bo‘limida faqat tanlangan foiz va undan baland chegirmali mahsulotlar chiqadi. Qolganlari «Barchasi» va o‘z kategoriyasida ko‘rinaveradi.',
        'Only items with this discount % or higher appear in "🔥 Sale". Lower discounts remain in "All Items" and their categories.'
      )}</div>
      <div id="catDiscPresetRow" style="display:flex;flex-wrap:wrap;gap:6px;">
        ${presets.map(p => `<button type="button" class="btn-mini ${curMin === p ? 'gold' : ''}" data-pct="${p}" onclick="pickDiscountMinPreset(${p})">${p === 1 ? admMsg('Все (1%+)', 'Hammasi (1%+)', 'All (1%+)') : `${p}%+`}</button>`).join('')}
      </div>
      <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
        <input type="number" id="catDiscMinInput" class="form-input" min="1" max="99" value="${curMin}" style="width:92px;padding:7px 10px;" oninput="updateDiscountMinMatchPreview(this.value)" />
        <span style="font-size:13px;font-weight:700;">% ${admMsg('и выше', 'va yuqori', 'and above')}</span>
        <button type="button" class="btn-primary" style="padding:8px 14px;font-size:13px;" onclick="saveDiscountMinPercent()">💾 ${t('save')}</button>
        <span id="catDiscMatchCount" class="form-hint" style="margin:0;">${admMsg(`Подходит товаров: ${matchCnt}`, `Mos mahsulotlar: ${matchCnt} ta`, `Matching items: ${matchCnt}`)}</span>
      </div>
    </div>`;

  if (!state.categories?.length) {
    mount.innerHTML = discCardHtml + `<p class="form-hint" style="text-align:center;padding:16px;">${admMsg('Пусто', 'Bo‘sh', 'Empty')}</p>`;
    return;
  }
  mount.innerHTML = discCardHtml + state.categories.map((c, idx) => `
    <div class="admin-item-row">
      <div class="admin-item-info">
        <div class="admin-item-title">${escapeHtml(c.name_ru)} / ${escapeHtml(c.name_uz)} / ${escapeHtml(c.name_en || '')}</div>
        <div class="admin-item-sub">#${c.sort_order}</div>
      </div>
      <div class="admin-item-actions">
        ${idx > 0 ? `<button type="button" class="btn-mini" onclick="moveCategory(${idx},-1)">⬆️</button>` : ''}
        ${idx < state.categories.length - 1 ? `<button type="button" class="btn-mini" onclick="moveCategory(${idx},1)">⬇️</button>` : ''}
        <button type="button" class="btn-mini" onclick="editCategory('${c.id}')">✏️</button>
        <button type="button" class="btn-mini danger" onclick="deleteCategory('${c.id}')">🗑</button>
      </div>
    </div>`).join('');
}

async function moveCategory(idx, dir) {
  const tg = idx + dir; if (tg < 0 || tg >= state.categories.length) return;
  const a = state.categories[idx], b = state.categories[tg], orderA = a.sort_order || idx + 1, orderB = b.sort_order || tg + 1;
  if (state.adminRole !== 'owner') {
    if (typeof window.submitPendingApproval === 'function') await window.submitPendingApproval('reorder_category', 'categories', a.id, `↕️ ${a.name_ru} ↔ ${b.name_ru}`, { idA: a.id, orderA, idB: b.id, orderB });
    return;
  }
  await Promise.all([db.from('categories').update({ sort_order: orderB }).eq('id', a.id), db.from('categories').update({ sort_order: orderA }).eq('id', b.id)]);
  if (typeof window.logAdminAudit === 'function') await window.logAdminAudit('reorder_category', 'categories', a.id, `↕️ ${a.name_ru} ↔ ${b.name_ru}`, { idA: a.id, orderA, idB: b.id, orderB }, null);
  await fetchStorefrontData(); renderAllAdminViews();
}

function editCategory(id) {
  const c = (state.categories || []).find(x => x.id === id); if (!c) return;
  const setV = (i, v) => { const el = document.getElementById(i); if (el) el.value = v; };
  setV('editCatId', c.id); setV('catNameRu', c.name_ru || ''); setV('catNameUz', c.name_uz || ''); setV('catNameEn', c.name_en || ''); setV('catSortOrder', c.sort_order || 1);
}
function resetCategoryForm() {
  const setV = (i, v) => { const el = document.getElementById(i); if (el) el.value = v; };
  setV('editCatId', ''); setV('catNameRu', ''); setV('catNameUz', ''); setV('catNameEn', ''); setV('catSortOrder', (state.categories || []).length + 1);
}

async function saveCategory() {
  const id = (document.getElementById('editCatId')?.value || '').trim();
  const name_ru = (document.getElementById('catNameRu')?.value || '').trim();
  const name_uz = (document.getElementById('catNameUz')?.value || '').trim() || name_ru;
  const name_en = (document.getElementById('catNameEn')?.value || '').trim() || name_ru;
  const sort_order = parseInt(document.getElementById('catSortOrder')?.value, 10) || 1;
  if (!name_ru) return;
  const payload = { name_ru, name_uz, name_en, sort_order };
  if (state.adminRole !== 'owner') {
    if (typeof window.submitPendingApproval === 'function') await window.submitPendingApproval(id ? 'update_category' : 'create_category', 'categories', id || null, `📂 ${name_ru}`, payload);
    resetCategoryForm(); return;
  }
  const prev = id ? (state.categories || []).find(c => c.id === id) : null;
  if (id) await db.from('categories').update(payload).eq('id', id);
  else await db.from('categories').insert([payload]);
  if (typeof window.logAdminAudit === 'function') await window.logAdminAudit(id ? 'update_category' : 'create_category', 'categories', id || null, `📂 ${name_ru}`, prev, payload);
  resetCategoryForm(); await fetchStorefrontData(); renderAllAdminViews(); showToast(t('savedSuccess'));
}

async function deleteCategory(id) {
  const c = (state.categories || []).find(x => x.id === id); if (!c) return;
  if (state.adminRole !== 'owner') {
    if (typeof window.submitPendingApproval === 'function') await window.submitPendingApproval('delete_category', 'categories', id, `🗑 ${c.name_ru}`, { id });
    return;
  }
  if (!confirm(admMsg('Удалить категорию?', 'Kategoriyani o‘chirasizmi?', 'Delete category?'))) return;
  if (typeof window.logAdminAudit === 'function') await window.logAdminAudit('delete_category', 'categories', id, `🗑 ${c.name_ru}`, c, null);
  await db.from('categories').delete().eq('id', id);
  await fetchStorefrontData(); renderAllAdminViews(); showToast(t('deletedSuccess'));
}

// ================= 7. BANNERS (R2-AWARE HD/GIF/VIDEO, 10 EFFECTS & LIVE PREVIEW) =================
let isSavingBannerLock = false;

async function autoTranslateBanner() {
  showToast(admMsg('🌐 Перевод...', '🌐 Tarjima qilinmoqda...', '🌐 Translating...'));
  const ok = await autoTranslateTriplet('banTextRu', 'banTextUz', 'banTextEn');
  showToast(ok ? t('savedSuccess') : admMsg('Сначала введите текст', 'Avval matn yozing', 'Enter text first'));
}

function getCurrentBannerUrl() {
  const v = (document.getElementById('banImageUrl')?.value || '').trim();
  if (v) return v;
  const el = document.querySelector('#banLivePreviewBox [data-banner-url], #banLivePreviewBox img, #banLivePreviewBox video');
  return el ? (el.getAttribute('data-banner-url') || el.getAttribute('src') || '').trim() : '';
}

function pickBannerColor(hex) {
  const inp = document.getElementById('banBgColor'); if (inp) inp.value = hex;
  document.querySelectorAll('#bannerColorSwatches .color-swatch').forEach(el => el.classList.toggle('active', el.dataset.color === hex));
}

async function handleBannerImageSelected(file) {
  if (!file) return;
  const status = document.getElementById('banUploadStatus');
  if (status) status.textContent = admMsg('⏳ Загрузка в оригинальном качестве...', '⏳ Original sifatda yuklanmoqda...', '⏳ Uploading original quality...');
  try {
    const prevUrl = getCurrentBannerUrl(), fmt = await detectRealMediaFormat(file);
    const path = `banners/${Date.now()}_${Math.random().toString(36).slice(2, 8)}.${fmt.ext}`;
    const rawBlob = new Blob([file], { type: fmt.mime });
    const url = await uploadAdminMediaSmart(rawBlob, path, fmt.mime, {
      folder: 'banners',
      originalName: file.name,
      isVideo: String(fmt.mime || '').startsWith('video/')
    });
    if (prevUrl) await deleteMediaFromStorage([{ url: prevUrl }]);
    const urlInp = document.getElementById('banImageUrl'); if (urlInp) urlInp.value = url;
    updateBannerLivePreview();
    showToast(admMsg(`✅ Баннер (${fmt.ext.toUpperCase()}) загружен! Нажмите «Сохранить».`, `✅ Banner (${fmt.ext.toUpperCase()}) yuklandi! «Saqlash» ni bosing.`, `✅ Banner (${fmt.ext.toUpperCase()}) uploaded! Click Save.`));
  } catch (err) {
    showToast('❌ ' + (err.message || 'Storage'));
  } finally {
    if (status) status.textContent = t('admBanUploadStatus');
    const inp = document.getElementById('banImageInput'); if (inp) inp.value = '';
  }
}

async function removeBannerImage() {
  const url = getCurrentBannerUrl();
  if (url) await deleteMediaFromStorage([{ url }]);
  const urlInp = document.getElementById('banImageUrl'); if (urlInp) urlInp.value = '';
  updateBannerLivePreview();
}

function updateBannerLivePreview() {
  const box = document.getElementById('banLivePreviewBox'); if (!box) return;
  const url = (document.getElementById('banImageUrl')?.value || '').trim();
  if (!url) { box.classList.remove('show'); box.innerHTML = ''; return; }
  const tpl = document.getElementById('banTemplateStyle')?.value || 'hero_overlay';
  const eff = document.getElementById('banEffectSelect')?.value || 'none';
  const txt = (state.lang === 'uz' ? (document.getElementById('banTextUz')?.value || document.getElementById('banTextRu')?.value) : (document.getElementById('banTextRu')?.value || document.getElementById('banTextUz')?.value) || '').trim();
  box.classList.add('show');
  box.innerHTML = `<div class="hero-slide ${txt ? 'tpl-' + escapeHtml(tpl) : ''} eff-${escapeHtml(eff)}" style="position:relative;">${renderSmartBannerMedia(url, txt)}${buildBannerEffectHtml(eff)}${txt ? `<div class="hero-caption" style="z-index:4;"><h3>${escapeHtml(txt)}</h3></div>` : ''}<button type="button" class="media-prev-del" style="top:10px;right:10px;width:28px;height:28px;font-size:14px;z-index:10;" onclick="removeBannerImage()">✕</button></div>`;
}

function renderAdminBanners() {
  const mount = document.getElementById('adminBannersList'); if (!mount) return;
  const autoTgl = document.getElementById('admBannerAutoplayToggle');
  if (autoTgl) autoTgl.checked = state.settings.banner_autoplay !== false;
  if (!state.allBanners?.length) {
    mount.innerHTML = `<p class="form-hint" style="text-align:center;padding:16px;">${admMsg('Нет объявлений', 'E’lonlar yo‘q', 'No banners')}</p>`;
    return;
  }
  mount.innerHTML = state.allBanners.map(b => {
    const thumbHtml = b.image_url
      ? `<div class="admin-item-thumb" style="width:96px;height:54px;background:#092240;display:flex;align-items:center;justify-content:center;">${renderSmartBannerMedia(b.image_url, '', 'width:100%;height:100%;object-fit:contain;')}</div>`
      : `<div style="width:18px;height:18px;border-radius:50%;background:${escapeHtml(b.bg_color || '#0B192C')};flex-shrink:0;"></div>`;
    const titleTxt = (getLoc(b, 'text') || '').trim() || (b.image_url ? admMsg('🎬 GIF / Фото-баннер', '🎬 GIF / Rasmli Banner', '🎬 Media Banner') : '—');
    return `
      <div class="admin-item-row" style="opacity:${b.is_active ? '1' : '0.55'};">
        ${thumbHtml}
        <div class="admin-item-info"><div class="admin-item-title">${escapeHtml(titleTxt)}</div><div class="admin-item-sub">${b.image_url ? `✨ ${escapeHtml(b.effect_type || 'none')}` : ''} ${b.only_discounts ? '• 🔥' : ''}</div></div>
        <div class="admin-item-actions">
          <button type="button" class="btn-mini" onclick="editBanner('${b.id}')">✏️</button>
          <button type="button" class="btn-mini" onclick="toggleBannerActive('${b.id}',${!b.is_active})">${b.is_active ? '🙈' : '👁'}</button>
          <button type="button" class="btn-mini danger" onclick="deleteBanner('${b.id}')">🗑</button>
        </div>
      </div>`;
  }).join('');
}

function editBanner(id) {
  const b = (state.allBanners || []).find(x => x.id === id); if (!b) return;
  const setV = (i, v) => { const el = document.getElementById(i); if (el) el.value = v; };
  setV('editBannerId', b.id); setV('banImageUrl', b.image_url || ''); setV('banTemplateStyle', b.template_style || 'hero_overlay');
  setV('banModeSelect', b.banner_mode || 'compact'); setV('banEffectSelect', b.effect_type || 'none');
  setV('banTextRu', b.text_ru || ''); setV('banTextUz', b.text_uz || ''); setV('banTextEn', b.text_en || ''); setV('banTargetCat', b.target_category_id || '');
  const d = document.getElementById('banOnlyDisc'); if (d) d.checked = !!b.only_discounts;
  const a = document.getElementById('banIsActive'); if (a) a.checked = b.is_active !== false;
  pickBannerColor(b.bg_color || '#0B192C'); updateBannerLivePreview();
}
function resetBannerForm() {
  ['editBannerId', 'banImageUrl', 'banTextRu', 'banTextUz', 'banTextEn', 'banTargetCat'].forEach(i => { const el = document.getElementById(i); if (el) el.value = ''; });
  const d = document.getElementById('banOnlyDisc'); if (d) d.checked = false;
  const a = document.getElementById('banIsActive'); if (a) a.checked = true;
  pickBannerColor('#0B192C'); updateBannerLivePreview();
}

async function saveBanner() {
  if (isSavingBannerLock) return;
  const id = (document.getElementById('editBannerId')?.value || '').trim(), image_url = getCurrentBannerUrl() || null;
  const rawRu = (document.getElementById('banTextRu')?.value || '').trim(), rawUz = (document.getElementById('banTextUz')?.value || '').trim(), rawEn = (document.getElementById('banTextEn')?.value || '').trim();
  const anyText = rawRu || rawUz || rawEn || '';
  if (!image_url && !anyText) { showToast(admMsg('Загрузите медиа или введите текст!', 'Rasm/GIF yuklang yoki matn yozing!', 'Upload media or enter text!')); return; }

  isSavingBannerLock = true;
  const payload = {
    text_ru: rawRu || anyText, text_uz: rawUz || anyText, text_en: rawEn || anyText, image_url,
    template_style: document.getElementById('banTemplateStyle')?.value || 'hero_overlay',
    banner_mode: document.getElementById('banModeSelect')?.value || 'compact',
    effect_type: document.getElementById('banEffectSelect')?.value || 'none',
    target_category_id: document.getElementById('banTargetCat')?.value || null,
    only_discounts: !!document.getElementById('banOnlyDisc')?.checked,
    bg_color: document.getElementById('banBgColor')?.value || '#0B192C',
    is_active: document.getElementById('banIsActive') ? document.getElementById('banIsActive').checked : true
  };
  try {
    if (state.adminRole !== 'owner' && typeof window.submitPendingApproval === 'function') {
      if (await window.submitPendingApproval(id ? 'update_banner' : 'create_banner', 'banners', id || null, `📢 ${anyText || 'Media'}`, payload)) resetBannerForm();
      return;
    }
    const prev = id ? (state.allBanners || []).find(b => b.id === id) : null;
    const res = id ? await db.from('banners').update(payload).eq('id', id).select() : await db.from('banners').insert([payload]).select();
    if (res.error) throw res.error;
    if (typeof window.logAdminAudit === 'function') await window.logAdminAudit(id ? 'update_banner' : 'create_banner', 'banners', id || null, `📢 ${anyText || 'Banner'}`, prev, payload);
    resetBannerForm(); await fetchStorefrontData(); renderAdminBanners(); renderPromoBanner(); renderHeroSlider(); showToast(t('savedSuccess'));
  } catch (err) { showToast('❌ ' + (err.message || err)); } finally { isSavingBannerLock = false; }
}

async function toggleBannerActive(id, active) {
  if (state.adminRole !== 'owner') {
    if (typeof window.submitPendingApproval === 'function') await window.submitPendingApproval('toggle_banner', 'banners', id, `📢 Toggle banner`, { id, is_active: active });
    return;
  }
  await db.from('banners').update({ is_active: active }).eq('id', id);
  await fetchStorefrontData(); renderAllAdminViews();
}

async function deleteBanner(id) {
  const b = (state.allBanners || []).find(x => x.id === id);
  if (state.adminRole !== 'owner') {
    if (typeof window.submitPendingApproval === 'function') await window.submitPendingApproval('delete_banner', 'banners', id, `🗑 Banner`, { id });
    return;
  }
  if (!confirm(admMsg('Удалить объявление?', 'E’lonni o‘chirasizmi?', 'Delete banner?'))) return;
  if (typeof window.logAdminAudit === 'function') await window.logAdminAudit('delete_banner', 'banners', id, `🗑 ${b?.text_ru || 'Banner'}`, b, null);
  if (b?.image_url) await deleteMediaFromStorage([{ url: b.image_url }]);
  await db.from('banners').delete().eq('id', id);
  await fetchStorefrontData(); renderAllAdminViews(); showToast(t('deletedSuccess'));
}

async function toggleBannerAutoplay(enabled) {
  if (state.adminRole !== 'owner') {
    const el = document.getElementById('admBannerAutoplayToggle'); if (el) el.checked = !enabled;
    if (typeof window.submitPendingApproval === 'function') await window.submitPendingApproval('toggle_banner_autoplay', 'site_settings', null, '🔄 Banner autoplay', { banner_autoplay: enabled });
    return;
  }
  await db.from('site_settings').upsert([{ id: 1, banner_autoplay: enabled }]);
  state.settings.banner_autoplay = enabled;
  showToast(t('savedSuccess'));
}

function scanAndHealBrokenBanners() {
  document.querySelectorAll('#heroTrack img, #adminBannersList .admin-item-thumb img, #banLivePreviewBox img').forEach(img => {
    if (img.complete && img.naturalWidth === 0 && img.getAttribute('src')) healBannerElement(img, img.getAttribute('src'));
  });
}

// ================= 8. ATOMIC INVENTORY ENGINE (SHOES + ACCESSORIES) =================
function formatOrderSpecClean(rawSpec, colorName, prodObj) {
  const parts = String(rawSpec || '').split('|').map(x => x.trim()).filter(Boolean);
  const cleanSz = formatSizeDisplay(parts[0] || '', prodObj);
  const colPart = colorName || parts[1] || '';
  if (cleanSz && colPart) return `${cleanSz} | ${colPart}`;
  return cleanSz || colPart || '—';
}

async function applyInventoryDeltaToProduct(productId, colorHint, sizeHint, deltaQty, moveType, unitPriceVal, noteText) {
  const p = (state.allProducts || []).find(x => x.id === productId);
  if (!p) return { ok: false, error: admMsg('Товар не найден', 'Mahsulot topilmadi', 'Product not found') };

  const unsized = isUnsizedAccessory(p);
  const szTarget = String(sizeHint || '').split('|')[0].trim();
  const colTarget = String(colorHint || (String(sizeHint || '').split('|')[1] || '')).trim().toLowerCase();

  const cols = (Array.isArray(p.colors) && p.colors.length)
    ? JSON.parse(JSON.stringify(p.colors))
    : [{ id: 'col_' + p.id + '_0', hex: '#111111', ru: 'Основной', uz: 'Asosiy', en: 'Default', in_stock: true, sizes: unsized ? [{ size: ONE_SIZE_TOKEN, qty: 5, initial_qty: 5, sold_qty: 0 }] : (p.sizes || [40, 41, 42, 43]).map(s => ({ size: String(s), qty: 5, initial_qty: 5, sold_qty: 0 })) }];

  let mCol = colTarget ? cols.find((c, idx) => String(c.id || ('col_' + p.id + '_' + idx)).toLowerCase() === colTarget || [c.ru, c.uz, c.en, c.name].some(n => n && String(n).trim().toLowerCase() === colTarget)) : null;
  if (!mCol) mCol = cols[0];
  if (!Array.isArray(mCol.sizes) || !mCol.sizes.length) {
    mCol.sizes = unsized ? [{ size: ONE_SIZE_TOKEN, qty: 5, initial_qty: 5, sold_qty: 0 }] : (p.sizes || [40, 41, 42, 43]).map(s => ({ size: String(s), qty: 5, initial_qty: 5, sold_qty: 0 }));
  }

  let mSz = null;
  if (unsized || isNoSizeToken(szTarget)) mSz = mCol.sizes.find(s => isNoSizeToken(s.size)) || mCol.sizes[0];
  else {
    mSz = mCol.sizes.find(s => String(s.size).trim() === szTarget);
    if (!mSz && szTarget) { mSz = { size: szTarget, qty: deltaQty < 0 ? Math.abs(deltaQty) : 0, initial_qty: deltaQty < 0 ? Math.abs(deltaQty) : 0, sold_qty: 0 }; mCol.sizes.push(mSz); }
    else if (!mSz) mSz = mCol.sizes[0];
  }

  const prevQty = Math.max(0, Number(mSz.qty ?? mSz.physical_qty ?? 0));
  if (deltaQty < 0 && moveType !== 'undo_restock' && prevQty < Math.abs(deltaQty)) {
    return {
      ok: false,
      error: admMsg(
        `Недостаточно товара на складе! Доступно: ${prevQty}, запрошено: ${Math.abs(deltaQty)}`,
        `Omborda yetarli mahsulot yo‘q! Mavjud: ${prevQty}, so‘ralgan: ${Math.abs(deltaQty)}`,
        `Not enough stock! Available: ${prevQty}, requested: ${Math.abs(deltaQty)}`
      )
    };
  }
  const nextQty = Math.max(0, prevQty + deltaQty);
  mSz.qty = nextQty;
  if (deltaQty > 0 && (moveType === 'restock' || moveType === 'initial')) mSz.initial_qty = Math.max(nextQty, (Number(mSz.initial_qty) || prevQty) + deltaQty);
  else if (deltaQty > 0 && (moveType === 'order_cancel_return' || moveType === 'undo_sale')) mSz.sold_qty = Math.max(0, (Number(mSz.sold_qty) || 0) - deltaQty);
  else if (deltaQty < 0 && moveType !== 'undo_restock') mSz.sold_qty = Math.max(0, (Number(mSz.sold_qty) || 0) + Math.abs(deltaQty));

  const availSet = new Set();
  cols.forEach(c => {
    const sum = (c.sizes || []).reduce((acc, s) => { const q = Math.max(0, Number(s.qty ?? s.physical_qty ?? 0)); if (q > 0) availSet.add(isNoSizeToken(s.size) ? String(s.size) : (Number(s.size) || s.size)); return acc + q; }, 0);
    c.in_stock = sum > 0;
  });

  const { error: prodErr } = await db.from('products').update({ colors: cols, sizes: availSet.size ? [...availSet] : (p.sizes || []) }).eq('id', p.id);
  if (prodErr) return { ok: false, error: prodErr.message };

  try {
    const dbVar = (state.productVariants || []).find(v => v.product_id === p.id && (!mCol.id || v.color_id === mCol.id) && (unsized ? isNoSizeToken(v.size) : String(v.size) === String(mSz.size)));
    if (dbVar && /^[0-9a-f-]{36}$/i.test(String(dbVar.id))) {
      await db.from('product_variants').update({ physical_qty: nextQty, initial_qty: mSz.initial_qty || nextQty, sold_qty: mSz.sold_qty || 0 }).eq('id', dbVar.id);
    }
  } catch (_) {}

  const unitCost = Number(p.cost_price) || 0, unitSell = Number(unitPriceVal) || Number(p.price) || 0;
  const totalProfit = (deltaQty < 0 && moveType !== 'undo_restock') ? ((unitSell - unitCost) * Math.abs(deltaQty)) : 0;
  const colNameLabel = mCol.ru || mCol.uz || mCol.name || '';
  const logSz = unsized ? '' : String(mSz.size || '');

  try {
    await db.from('stock_movements').insert([{
      product_id: p.id, product_name: p.name_ru || p.name_uz || 'CABANI', color_name: colNameLabel, size: logSz,
      change_qty: deltaQty, movement_type: (moveType === 'order_cancel_return' || moveType.startsWith('undo_')) ? 'adjustment' : moveType,
      unit_cost: unitCost, unit_price: unitSell, profit: totalProfit, admin_name: state.currentAdminName || 'Admin', note: noteText || ''
    }]);
  } catch (_) {}

  return { ok: true, prevQty, nextQty, size: logSz, colorId: mCol.id || '', colorName: colNameLabel, unitCost, unitSell, totalProfit };
}

// ============================================================================
// CABANI SHOES — 4_admin_panel.js (v5 Clean Architecture — 3/5-QISM)
// ============================================================================

// ================= 9. GROUPED ORDERS, RECEIPT VIEWER, CUSTOMER HISTORY & AUTO-CHAT =================
function getOrderChatNoticeTemplates(langCode) {
  return {
    ru: {
      confirmed: (title, spec, sum) => `✅ Ваш заказ подтверждён!\n👟 Модель: ${title}${spec ? ` (${spec})` : ''}\n💰 Сумма: ${sum} сум.\nСпасибо за покупку в CABANI SHOES!`,
      shipping: (title, spec, note) => `🚚 Ваш заказ отправлен (в пути)!\n👟 Модель: ${title}${spec ? ` (${spec})` : ''}${note ? `\n📝 Примечание: ${note}` : ''}`,
      rejected: (title, spec, reason) => `❌ К сожалению, ваш заказ отклонён.\n👟 Модель: ${title}${spec ? ` (${spec})` : ''}\n📝 Причина: ${reason || 'Не указана'}`,
      reverted: (title, spec) => `🔄 Статус вашего заказа по модели «${title}${spec ? ` (${spec})` : ''}» обновлён администратором.`
    },
    uz: {
      confirmed: (title, spec, sum) => `✅ Buyurtmangiz tasdiqlandi!\n👟 Model: ${title}${spec ? ` (${spec})` : ''}\n💰 Summa: ${sum} so‘m.\nXaridingiz uchun rahmat!`,
      shipping: (title, spec, note) => `🚚 Buyurtmangiz yo‘lga chiqdi!\n👟 Model: ${title}${spec ? ` (${spec})` : ''}${note ? `\n📝 Izoh: ${note}` : ''}`,
      rejected: (title, spec, reason) => `❌ Afsuski, buyurtmangiz rad etildi.\n👟 Model: ${title}${spec ? ` (${spec})` : ''}\n📝 Sabab: ${reason || 'Ko‘rsatilmagan'}`,
      reverted: (title, spec) => `🔄 «${title}${spec ? ` (${spec})` : ''}» bo‘yicha buyurtmangiz holati admin tomonidan yangilandi.`
    },
    en: {
      confirmed: (title, spec, sum) => `✅ Your order has been confirmed!\n👟 Model: ${title}${spec ? ` (${spec})` : ''}\n💰 Total: ${sum} UZS.\nThank you for shopping with CABANI SHOES!`,
      shipping: (title, spec, note) => `🚚 Your order is on the way!\n👟 Model: ${title}${spec ? ` (${spec})` : ''}${note ? `\n📝 Note: ${note}` : ''}`,
      rejected: (title, spec, reason) => `❌ Unfortunately, your order was declined.\n👟 Model: ${title}${spec ? ` (${spec})` : ''}\n📝 Reason: ${reason || 'Not specified'}`,
      reverted: (title, spec) => `🔄 Your order status for "${title}${spec ? ` (${spec})` : ''}" was updated by admin.`
    }
  }[langCode || 'ru'] || {};
}

function escAttrJs(str) {
  return String(str ?? '')
    .replace(/\\/g, '\\\\')
    .replace(/'/g, "\\'")
    .replace(/"/g, '&quot;')
    .replace(/\r?\n/g, ' ');
}

function getOrderGroupKey(o) {
  if (o.order_group_id) return `grp:${o.order_group_id}`;
  if (o.access_token) return `tok:${o.access_token}`;
  return `single:${o.id}`;
}

function groupOrdersForAdmin(ordersList) {
  const map = new Map();
  (ordersList || []).forEach(o => {
    const key = getOrderGroupKey(o);
    if (!map.has(key)) {
      map.set(key, {
        key,
        isMulti: false,
        groupId: o.order_group_id || o.access_token || o.id,
        items: [],
        created_at: o.created_at,
        customer_name: o.customer_name || '',
        customer_phone: o.customer_phone || '',
        customer_address: o.customer_address || '',
        customer_note: o.customer_note || '',
        device_id: o.device_id || '',
        receipt_url: o.receipt_url || '',
        payment_method: o.payment_method || '',
        payment_status: o.payment_status || '',
        source: o.source || 'online',
        status: o.status || 'new',
        confirmed_by: o.confirmed_by || '',
        admin_note: o.admin_note || '',
        reviewed_at: o.reviewed_at || '',
        totalQty: 0,
        totalSum: 0,
        totalProfit: 0
      });
    }
    const g = map.get(key);
    g.items.push(o);
    const q = Math.max(1, Number(o.qty) || 1);
    const pr = Number(o.price) || 0;
    g.totalQty += q;
    g.totalSum += pr * q;
    g.totalProfit += Number(o.profit) || 0;
    if (!g.customer_name && o.customer_name) g.customer_name = o.customer_name;
    if (!g.customer_phone && o.customer_phone) g.customer_phone = o.customer_phone;
    if (!g.customer_address && o.customer_address) g.customer_address = o.customer_address;
    if (!g.customer_note && o.customer_note) g.customer_note = o.customer_note;
    if (!g.device_id && o.device_id) g.device_id = o.device_id;
    if (!g.receipt_url && o.receipt_url) g.receipt_url = o.receipt_url;
    if (!g.payment_method && o.payment_method) g.payment_method = o.payment_method;
    if (!g.payment_status && o.payment_status) g.payment_status = o.payment_status;
    if (!g.confirmed_by && o.confirmed_by) g.confirmed_by = o.confirmed_by;
    if (!g.admin_note && o.admin_note) g.admin_note = o.admin_note;
    if (!g.reviewed_at && o.reviewed_at) g.reviewed_at = o.reviewed_at;
    if (o.created_at && new Date(o.created_at) > new Date(g.created_at || 0)) g.created_at = o.created_at;
  });

  const groups = Array.from(map.values()).map(g => {
    g.isMulti = g.items.length > 1;
    const statuses = new Set(g.items.map(i => i.status || 'new'));
    if (statuses.size === 1) {
      g.status = [...statuses][0];
    } else if (statuses.has('awaiting_payment')) {
      g.status = 'awaiting_payment';
    } else if (statuses.has('new')) {
      g.status = 'new';
    } else if (statuses.has('shipping')) {
      g.status = 'shipping';
    } else if (statuses.has('sold')) {
      g.status = 'sold';
    } else if (statuses.has('contacted')) {
      g.status = 'contacted';
    } else {
      g.status = 'cancelled';
    }
    if (!g.payment_status) {
      if (g.status === 'sold') g.payment_status = 'paid';
      else if (g.status === 'cancelled') g.payment_status = 'rejected';
      else if (g.receipt_url) g.payment_status = 'pending_review';
      else if (g.status === 'awaiting_payment') g.payment_status = 'unpaid';
    }
    return g;
  });

  groups.sort((a, b) => new Date(b.created_at || 0) - new Date(a.created_at || 0));
  return groups;
}

function getOrderStatusLabels(lang) {
  return {
    ru: {
      empty: 'Пока нет заказов',
      confirm: '✅ Подтвердить',
      ship: '🚚 В пути',
      reject: '❌ Отклонить',
      noteBtn: '📝 Прим.',
      receiptBtn: '🧾 Чек',
      chatBtn: '💬 Чат',
      historyBtn: '📜 История',
      by: 'Админ',
      reason: 'Комментарий / Причина',
      bundleBadge: 'Комплект',
      totalLbl: 'Итого',
      noStockWarn: 'Со склада ещё не списано',
      st: {
        awaiting_payment: '⏳ Ожидает оплаты',
        new: '🟡 Новый',
        contacted: '🔵 Связались',
        shipping: '🚚 В пути',
        sold: '🟢 Подтверждён',
        cancelled: '🔴 Отклонён'
      },
      paySt: {
        unpaid: 'Не оплачен',
        pending_review: 'Чек на проверке',
        paid: 'Оплачено',
        rejected: 'Оплата отклонена'
      }
    },
    uz: {
      empty: 'Hali buyurtmalar yo‘q',
      confirm: '✅ Tasdiqlash',
      ship: '🚚 Yo‘lda',
      reject: '❌ Rad etish',
      noteBtn: '📝 Izoh',
      receiptBtn: '🧾 Chekni ko‘rish',
      chatBtn: '💬 Mijoz chatiga',
      historyBtn: '📜 Mijoz tarixi',
      by: 'Admin',
      reason: 'Izoh / Sabab',
      bundleBadge: 'To‘plam',
      totalLbl: 'Jami',
      noStockWarn: 'Ombordan hali ayrilmagan',
      st: {
        awaiting_payment: '⏳ To‘lov kutilmoqda',
        new: '🟡 Yangi',
        contacted: '🔵 Bog‘lanildi',
        shipping: '🚚 Yo‘lda',
        sold: '🟢 Tasdiqlandi',
        cancelled: '🔴 Rad etildi'
      },
      paySt: {
        unpaid: 'To‘lanmagan',
        pending_review: 'Chek tekshirilmoqda',
        paid: 'To‘langan',
        rejected: 'To‘lov rad etildi'
      }
    },
    en: {
      empty: 'No orders yet',
      confirm: '✅ Confirm',
      ship: '🚚 In Transit',
      reject: '❌ Reject',
      noteBtn: '📝 Note',
      receiptBtn: '🧾 Receipt',
      chatBtn: '💬 Chat',
      historyBtn: '📜 History',
      by: 'Admin',
      reason: 'Note / Reason',
      bundleBadge: 'Bundle',
      totalLbl: 'Total',
      noStockWarn: 'Not deducted from stock yet',
      st: {
        awaiting_payment: '⏳ Awaiting Payment',
        new: '🟡 New',
        contacted: '🔵 Contacted',
        shipping: '🚚 In Transit',
        sold: '🟢 Confirmed',
        cancelled: '🔴 Rejected'
      },
      paySt: {
        unpaid: 'Unpaid',
        pending_review: 'Receipt in Review',
        paid: 'Paid',
        rejected: 'Payment Rejected'
      }
    }
  }[lang || 'ru'];
}

async function loadAdminOrders() {
  try {
    const rpcRes = await db.rpc('admin_list_orders');
    if (!rpcRes.error && Array.isArray(rpcRes.data)) state.orders = rpcRes.data;
    else {
      const tbl = await db.from('orders').select('*').order('created_at', { ascending: false }).limit(180);
      if (Array.isArray(tbl.data)) state.orders = tbl.data;
    }
  } catch (_) {}
  const badge = document.getElementById('ordersNewCountBadge');
  if (badge) {
    const activeOrders = (state.orders || []).filter(o => o.status === 'new' || o.status === 'awaiting_payment');
    const cnt = new Set(activeOrders.map(getOrderGroupKey)).size;
    badge.textContent = cnt;
    badge.style.display = cnt > 0 ? 'inline-block' : 'none';
  }
  renderAdminOrders();
  renderAdminStats();
}

function renderAdminOrders() {
  const mount = document.getElementById('adminOrdersList'); if (!mount) return;
  const l = state.lang || 'ru', isOwner = state.adminRole === 'owner';
  const O = getOrderStatusLabels(l);
  const groups = groupOrdersForAdmin(state.orders || []);

  if (!groups.length) {
    mount.innerHTML = `<p class="form-hint" style="text-align:center;padding:18px;">${O.empty}</p>`;
    return;
  }

  mount.innerHTML = groups.map(g => {
    const borderStyle = g.status === 'sold'
      ? 'border-color:rgba(30,126,83,0.45);'
      : g.status === 'cancelled'
        ? 'border-color:rgba(201,59,59,0.45);'
        : g.status === 'awaiting_payment'
          ? 'border-color:rgba(212,175,55,0.65);'
          : '';

    const payBadgeColor = g.payment_status === 'paid'
      ? 'background:rgba(30,126,83,0.14);color:var(--success);'
      : g.payment_status === 'rejected'
        ? 'background:rgba(201,59,59,0.14);color:var(--danger);'
        : g.payment_status === 'pending_review'
          ? 'background:rgba(212,175,55,0.18);color:var(--accent-gold);'
          : 'background:var(--bg-surface-alt);color:var(--text-secondary);';

    const itemsHtml = g.items.map(o => {
      const p = (state.allProducts || []).find(x => x.id === o.product_id);
      const isAcc = p ? isAccessoryProduct(p) : isNoSizeToken(String(o.selected_size || '').split('|')[0]);
      const unit = getUnitLabel(p || (isAcc ? 'accessory' : 'shoes'), l);
      const colName = (o.color_name || String(o.selected_size || '').split('|')[1] || '').trim();
      const thumbUrl = getExactColorPhotoUrl(p, o.color_id, colName);
      const pTitle = p ? (getLoc(p, 'name') || o.product_name) : (o.product_name || '—');
      const cleanSpec = formatOrderSpecClean(o.selected_size, o.color_name, p);
      const qty = Math.max(1, Number(o.qty) || 1);
      return `
        <div class="admin-order-group-item" style="display:flex;align-items:center;gap:10px;padding:7px 0;border-bottom:1px dashed var(--border-subtle);">
          <div class="admin-item-thumb" style="width:48px;height:48px;flex-shrink:0;">${thumbUrl ? `<img src="${escapeHtml(thumbUrl)}" alt="" />` : `<div style="display:flex;align-items:center;justify-content:center;height:100%;">${isAcc ? '👜' : '👟'}</div>`}</div>
          <div class="admin-item-info" style="flex:1;min-width:0;">
            <div class="admin-item-title" style="font-size:13px;">${escapeHtml(pTitle)} ${o.article ? `<span style="color:var(--text-muted);font-size:11px;">(${escapeHtml(o.article)})</span>` : ''}</div>
            <div class="admin-item-sub">${isAcc ? '🎨' : '📏🎨'} ${escapeHtml(cleanSpec)} (<strong>${qty} ${unit}</strong>) • 💰 <strong>${formatPrice(o.price)}</strong>${isOwner && o.status === 'sold' ? ` • <strong style="color:var(--success);">+${Number(o.profit || 0).toLocaleString('ru-RU')}</strong>` : ''}</div>
          </div>
          ${g.isMulti ? `<div style="font-size:11px;font-weight:700;white-space:nowrap;">${O.st[o.status] || o.status}</div>` : ''}
        </div>`;
    }).join('');

    const receiptTitle = `${g.customer_name || admMsg('Клиент', 'Mijoz', 'Customer')} • ${formatPrice(g.totalSum)}`;
    const primaryOrderId = g.items[0]?.id || '';
    const hasSold = g.items.some(i => i.status === 'sold');
    const allSold = g.items.every(i => i.status === 'sold');
    const allCancelled = g.items.every(i => i.status === 'cancelled');
    const allShipping = g.items.every(i => i.status === 'shipping');
    const shortCode = String(g.groupId || primaryOrderId).slice(0, 8).toUpperCase();

    return `
      <div class="admin-order-group-card admin-item-row" style="flex-direction:column;align-items:stretch;gap:8px;${borderStyle}">
        <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;flex-wrap:wrap;padding-bottom:6px;border-bottom:1px solid var(--border-subtle);">
          <div style="display:flex;flex-direction:column;gap:3px;min-width:0;flex:1;">
            <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
              <strong style="font-size:13.5px;">#${escapeHtml(shortCode)}</strong>
              ${g.isMulti ? `<span class="admin-badge" style="background:var(--accent-gold);color:#fff;">📦 ${O.bundleBadge} (${g.items.length})</span>` : ''}
              <span style="font-size:12px;font-weight:700;">${O.st[g.status] || g.status}</span>
              ${g.payment_status ? `<span class="admin-badge" style="${payBadgeColor}">💳 ${O.paySt[g.payment_status] || escapeHtml(g.payment_status)}</span>` : ''}
              ${g.source === 'offline' ? `<span class="admin-badge">🏪 Offline</span>` : ''}
            </div>
            ${(g.customer_name || g.customer_phone || g.customer_address) ? `<div style="font-size:12.5px;font-weight:600;color:var(--accent-gold);display:flex;flex-wrap:wrap;gap:8px;">${g.customer_name ? `<span>👤 ${escapeHtml(g.customer_name)}</span>` : ''}${g.customer_phone ? `<span>📞 <a href="tel:${escapeHtml(g.customer_phone)}">${escapeHtml(g.customer_phone)}</a></span>` : ''}${g.customer_address ? `<span>📍 ${escapeHtml(g.customer_address)}</span>` : ''}</div>` : ''}
            ${g.customer_note ? `<div style="font-size:11.5px;color:var(--text-secondary);">💬 ${escapeHtml(g.customer_note)}</div>` : ''}
            ${g.status === 'awaiting_payment' ? `<div style="font-size:11px;color:var(--warning);font-weight:600;">ℹ️ ${O.noStockWarn}</div>` : ''}
          </div>
          <div style="text-align:right;white-space:nowrap;">
            <div style="font-size:14px;font-weight:800;color:var(--text-primary);">${O.totalLbl}: ${formatPrice(g.totalSum)}</div>
            ${isOwner && hasSold ? `<div style="font-size:11.5px;font-weight:700;color:var(--success);">+${Number(g.totalProfit || 0).toLocaleString('ru-RU')} ${t('currency')}</div>` : ''}
            <div style="font-size:10.5px;color:var(--text-muted);">🕒 ${formatDateTimeFull(g.created_at)}</div>
          </div>
        </div>

        <div class="admin-order-group-items" style="display:flex;flex-direction:column;">
          ${itemsHtml}
        </div>

        <div class="admin-item-actions" style="flex-wrap:wrap;justify-content:flex-start;gap:6px;padding-top:4px;">
          ${g.receipt_url ? `<button type="button" class="btn-mini gold" onclick="openAdminReceiptModal('${escAttrJs(g.receipt_url)}','${escAttrJs(receiptTitle)}')">${O.receiptBtn}</button>` : ''}
          ${g.device_id ? `<button type="button" class="btn-mini" onclick="openOrderCustomerChat('${escAttrJs(g.device_id)}')">${O.chatBtn}</button>` : ''}
          ${(g.customer_phone || g.device_id) ? `<button type="button" class="btn-mini" onclick="openAdminCustHistoryModal('${escAttrJs(g.customer_phone)}','${escAttrJs(g.device_id)}','${escAttrJs(g.customer_name)}')">${O.historyBtn}</button>` : ''}
          ${!allSold ? `<button type="button" class="btn-mini success" onclick="handleAdminOrderGroupDecision('${escAttrJs(g.key)}','sold')">${O.confirm}</button>` : ''}
          ${!allShipping && !allSold ? `<button type="button" class="btn-mini" onclick="handleAdminOrderGroupDecision('${escAttrJs(g.key)}','shipping')">${O.ship}</button>` : ''}
          ${!allCancelled ? `<button type="button" class="btn-mini danger" onclick="handleAdminOrderGroupDecision('${escAttrJs(g.key)}','cancelled')">${O.reject}</button>` : ''}
          <button type="button" class="btn-mini" onclick="handleAdminOrderGroupDecision('${escAttrJs(g.key)}','note_only')">${O.noteBtn}</button>
          <button type="button" class="btn-mini danger" onclick="${g.isMulti ? `deleteOrderGroup('${escAttrJs(g.key)}')` : `deleteOrder('${escAttrJs(primaryOrderId)}')`}">🗑</button>
        </div>

        ${(g.confirmed_by || g.admin_note) ? `<div class="order-audit-footer">${g.confirmed_by ? `<div>👤 <strong>${O.by}:</strong> ${escapeHtml(g.confirmed_by)} ${g.reviewed_at ? `(${formatDateTimeFull(g.reviewed_at)})` : ''}</div>` : ''}${g.admin_note ? `<div style="color:${g.status === 'cancelled' ? 'var(--danger)' : 'var(--text-primary)'};">📝 <strong>${O.reason}:</strong> ${escapeHtml(g.admin_note)}</div>` : ''}</div>` : ''}
      </div>`;
  }).join('');
}

async function openOrderCustomerChat(deviceId) {
  if (!deviceId) return;
  switchAdminTab('chat');
  if (typeof window.loadAdminChatThreads === 'function') await window.loadAdminChatThreads(true);
  if (typeof window.openAdminChatThread === 'function') await window.openAdminChatThread(deviceId);
}

// Receipt viewer modal (#admReceiptModal, #admReceiptTitle, #admReceiptBody)
function openAdminReceiptModal(url, title = '') {
  const modal = document.getElementById('admReceiptModal');
  const titleEl = document.getElementById('admReceiptTitle');
  const bodyEl = document.getElementById('admReceiptBody');
  if (!modal || !bodyEl || !url) return;

  if (titleEl) titleEl.textContent = title ? `🧾 ${title}` : admMsg('🧾 Чек оплаты', '🧾 To‘lov cheki', '🧾 Payment Receipt');
  const safeUrl = escapeHtml(url);
  const cleanPath = String(url).split('?')[0].toLowerCase();
  const isPdf = cleanPath.endsWith('.pdf') || String(url).toLowerCase().includes('application/pdf');
  const openOrigLbl = admMsg('↗ Открыть оригинал в новой вкладке', '↗ Aslini yangi oynada ochish', '↗ Open original in new tab');

  if (isPdf) {
    bodyEl.innerHTML = `
      <div style="display:flex;flex-direction:column;gap:10px;width:100%;">
        <iframe src="${safeUrl}" style="width:100%;height:65vh;border:1px solid var(--border-subtle);border-radius:12px;background:#fff;"></iframe>
        <a href="${safeUrl}" target="_blank" rel="noopener" class="btn-primary" style="text-align:center;text-decoration:none;">${openOrigLbl}</a>
      </div>`;
  } else {
    bodyEl.innerHTML = `
      <div style="display:flex;flex-direction:column;align-items:center;gap:10px;width:100%;">
        <a href="${safeUrl}" target="_blank" rel="noopener" style="display:block;max-width:100%;text-align:center;">
          <img src="${safeUrl}" alt="Receipt" style="max-width:100%;max-height:70vh;object-fit:contain;border-radius:12px;box-shadow:0 8px 28px rgba(0,0,0,0.22);background:#fff;" />
        </a>
        <a href="${safeUrl}" target="_blank" rel="noopener" class="btn-mini gold" style="text-decoration:none;padding:8px 14px;">${openOrigLbl}</a>
      </div>`;
  }
  modal.classList.add('open');
}
function closeAdminReceiptModal() {
  document.getElementById('admReceiptModal')?.classList.remove('open');
}

// Customer history modal (#admCustHistoryModal, #admCustHistoryTitle, #admCustHistoryBody)
async function openAdminCustHistoryModal(phone, deviceId, name = '') {
  const modal = document.getElementById('admCustHistoryModal');
  const titleEl = document.getElementById('admCustHistoryTitle');
  const bodyEl = document.getElementById('admCustHistoryBody');
  if (!modal || !bodyEl) return;

  const displayName = name || phone || admMsg('Клиент', 'Mijoz', 'Customer');
  if (titleEl) titleEl.textContent = `📜 ${admMsg('История клиента', 'Mijoz tarixi', 'Customer History')}: ${displayName}`;
  bodyEl.innerHTML = `<p class="form-hint" style="text-align:center;padding:24px;">⏳ ${admMsg('Загрузка...', 'Yuklanmoqda...', 'Loading...')}</p>`;
  modal.classList.add('open');

  let rows = [];
  try {
    const rpcRes = await db.rpc('admin_get_customer_history', {
      p_phone: phone || null,
      p_device_id: deviceId || null
    });
    if (!rpcRes.error && Array.isArray(rpcRes.data)) {
      rows = rpcRes.data;
    } else {
      throw new Error(rpcRes.error?.message || 'RPC fallback');
    }
  } catch (_) {
    const cleanPh = String(phone || '').replace(/\D/g, '');
    try {
      let queryRows = [];
      if (deviceId) {
        const r1 = await db.from('orders').select('*').eq('device_id', deviceId).order('created_at', { ascending: false }).limit(100);
        if (Array.isArray(r1.data)) queryRows.push(...r1.data);
      }
      if (cleanPh.length >= 7) {
        const r2 = await db.from('orders').select('*').ilike('customer_phone', `%${cleanPh.slice(-9)}%`).order('created_at', { ascending: false }).limit(100);
        if (Array.isArray(r2.data)) queryRows.push(...r2.data);
      }
      const dedup = new Map();
      queryRows.forEach(r => dedup.set(r.id, r));
      rows = Array.from(dedup.values()).sort((a, b) => new Date(b.created_at || 0) - new Date(a.created_at || 0));
    } catch (_) {
      rows = (state.orders || []).filter(o =>
        (deviceId && o.device_id === deviceId) ||
        (cleanPh.length >= 7 && String(o.customer_phone || '').replace(/\D/g, '').includes(cleanPh.slice(-9)))
      );
    }
  }

  const O = getOrderStatusLabels(state.lang);
  if (!rows.length) {
    bodyEl.innerHTML = `<p class="form-hint" style="text-align:center;padding:24px;">${admMsg('Предыдущих заказов не найдено', 'Oldingi buyurtmalar topilmadi', 'No previous orders found')}</p>`;
    return;
  }

  const soldSum = rows.filter(r => r.status === 'sold').reduce((s, r) => s + (Number(r.price) || 0) * Math.max(1, Number(r.qty) || 1), 0);
  const soldCnt = rows.filter(r => r.status === 'sold').length;
  const hiddenTag = admMsg('Скрыт клиентом', 'Mijoz yashirgan', 'Hidden by customer');

  bodyEl.innerHTML = `
    <div style="display:flex;gap:10px;flex-wrap:wrap;margin-bottom:12px;">
      <div class="stat-box" style="flex:1;min-width:130px;padding:10px;">
        <div class="stat-label">${admMsg('Всего позиций', 'Jami buyurtmalar', 'Total Items')}</div>
        <div class="stat-val" style="font-size:18px;">${rows.length}</div>
      </div>
      <div class="stat-box" style="flex:1;min-width:130px;padding:10px;">
        <div class="stat-label">${admMsg('Выкуплено', 'Tasdiqlangan', 'Confirmed')}</div>
        <div class="stat-val" style="font-size:18px;color:var(--success);">${soldCnt}</div>
      </div>
      <div class="stat-box" style="flex:1;min-width:150px;padding:10px;">
        <div class="stat-label">${admMsg('Сумма выкупа', 'Jami xarid', 'Total Spent')}</div>
        <div class="stat-val" style="font-size:16px;color:var(--accent-gold);">${formatPrice(soldSum)}</div>
      </div>
    </div>
    <div style="display:flex;flex-direction:column;gap:8px;max-height:52vh;overflow-y:auto;">
      ${rows.map(r => {
        const p = (state.allProducts || []).find(x => x.id === r.product_id);
        const qty = Math.max(1, Number(r.qty) || 1);
        const cleanSpec = formatOrderSpecClean(r.selected_size, r.color_name, p);
        const isHidden = r.customer_hidden === true || r.hidden_by_customer === true;
        return `
          <div class="admin-item-row" style="padding:10px;">
            <div class="admin-item-info">
              <div class="admin-item-title" style="font-size:13px;">
                ${escapeHtml(r.product_name || 'CABANI')}
                ${isHidden ? `<span class="admin-badge" style="background:rgba(201,59,59,0.12);color:var(--danger);font-size:10px;">👁‍🗨 ${hiddenTag}</span>` : ''}
              </div>
              <div class="admin-item-sub">
                ${escapeHtml(cleanSpec)} × <strong>${qty}</strong> • 💰 <strong>${formatPrice((Number(r.price) || 0) * qty)}</strong> • 🕒 ${formatDateTimeFull(r.created_at)}
              </div>
              <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-top:3px;">
                <span style="font-size:11.5px;font-weight:700;">${O.st[r.status] || escapeHtml(r.status || '—')}</span>
                ${r.receipt_url ? `<button type="button" class="btn-mini gold" style="padding:2px 8px;font-size:11px;" onclick="openAdminReceiptModal('${escAttrJs(r.receipt_url)}','${escAttrJs(r.product_name || '')}')">${O.receiptBtn}</button>` : ''}
                ${r.admin_note ? `<span style="font-size:11px;color:var(--text-secondary);">📝 ${escapeHtml(r.admin_note)}</span>` : ''}
              </div>
            </div>
          </div>`;
      }).join('')}
    </div>`;
}
function closeAdminCustHistoryModal() {
  document.getElementById('admCustHistoryModal')?.classList.remove('open');
}

// Helper: update a single order row in DB (RPC first, direct table fallback)
async function persistSingleOrderUpdate(orderId, nextStatus, unitPrice, calcProfit, adminName, adminNote, nextPaymentStatus) {
  let updated = false;
  try {
    const r = await db.rpc('admin_decide_order', {
      p_order_id: orderId,
      p_status: nextStatus,
      p_price: unitPrice,
      p_profit: calcProfit,
      p_admin_name: adminName,
      p_admin_note: adminNote
    });
    if (!r.error) updated = true;
  } catch (_) {}

  const patchObj = {
    status: nextStatus,
    price: unitPrice,
    profit: calcProfit,
    confirmed_by: adminName,
    admin_note: adminNote,
    reviewed_at: new Date().toISOString()
  };
  if (nextPaymentStatus) patchObj.payment_status = nextPaymentStatus;

  if (!updated) {
    const updRes = await db.from('orders').update(patchObj).eq('id', orderId);
    if (!updRes.error) updated = true;
  } else if (nextPaymentStatus) {
    await db.from('orders').update({ payment_status: nextPaymentStatus }).eq('id', orderId).then(() => {}, () => {});
  }
  return updated;
}

// Group-level order decision (handles single & multi-item bundles atomically)
async function handleAdminOrderGroupDecision(groupKey, decision) {
  const groups = groupOrdersForAdmin(state.orders || []);
  const grp = groups.find(g => g.key === groupKey);
  if (!grp || !grp.items.length) return;
  if (!grp.isMulti) {
    return handleAdminOrderDecision(grp.items[0].id, decision);
  }

  let adminNote = grp.admin_note || '';
  const nextStatus = decision === 'note_only' ? grp.status : decision;

  if (decision === 'sold') {
    const okConfirm = confirm(admMsg(
      `✅ Подтвердить весь комплект (${grp.items.length} поз., ${grp.totalQty} ед.) на сумму ${formatPrice(grp.totalSum)}?\nВсе товары будут списаны со склада.`,
      `✅ Butun to‘plamni (${grp.items.length} xil, ${grp.totalQty} dona) ${formatPrice(grp.totalSum)} summaga tasdiqlaysizmi?\nBarcha mahsulotlar ombordan ayriladi.`,
      `✅ Confirm entire bundle (${grp.items.length} items, ${grp.totalQty} pcs) for ${formatPrice(grp.totalSum)}?\nAll items will be deducted from stock.`
    ));
    if (!okConfirm) return;
  } else if (decision === 'cancelled') {
    const r = prompt(admMsg('Укажите причину отказа:', 'Rad etish sababini yozing:', 'Enter rejection reason:'), adminNote);
    if (r === null) return;
    adminNote = r.trim() || '—';
  } else if (decision === 'shipping') {
    const n = prompt(admMsg('Комментарий по доставке:', 'Yetkazib berish izohi:', 'Delivery note:'), adminNote || admMsg('Заказ в пути', 'Buyurtma yo‘lda', 'On the way'));
    if (n === null) return;
    adminNote = n.trim();
  } else if (decision === 'note_only') {
    const n = prompt(admMsg('Комментарий админа:', 'Admin izohi:', 'Admin note:'), adminNote);
    if (n === null) return;
    adminNote = n.trim();
  }

  const adminName = state.currentAdminName || 'Admin';
  const nextPayStatus = nextStatus === 'sold' ? 'paid' : nextStatus === 'cancelled' ? 'rejected' : grp.payment_status || '';
  const deductedItems = [];
  const returnedItems = [];

  // Phase 1: atomic inventory mutation ONLY when entering/leaving 'sold' (never on awaiting_payment!)
  if (nextStatus === 'sold') {
    for (const ord of grp.items) {
      if (ord.status === 'sold') continue;
      const p = (state.allProducts || []).find(x => x.id === ord.product_id);
      if (!p) continue;
      const qty = Math.max(1, Number(ord.qty) || 1);
      const unitPrice = Number(ord.price || 0);
      const inv = await applyInventoryDeltaToProduct(p.id, ord.color_name || ord.color_id, ord.selected_size, -qty, 'online_sale', unitPrice, `Bundle confirmed (${ord.customer_name || ''})`);
      if (!inv.ok) {
        // Roll back previously deducted items in this bundle
        for (const d of deductedItems) {
          await applyInventoryDeltaToProduct(d.pid, d.col, d.size, d.qty, 'order_cancel_return', d.price, 'Auto-rollback: bundle stock failed');
        }
        showToast(`❌ ${p.name_ru || p.name_uz}: ${inv.error}`);
        return;
      }
      deductedItems.push({ pid: p.id, col: ord.color_name || ord.color_id, size: ord.selected_size, qty, price: unitPrice });
    }
  } else if (decision !== 'note_only') {
    for (const ord of grp.items) {
      if (ord.status !== 'sold') continue;
      const p = (state.allProducts || []).find(x => x.id === ord.product_id);
      if (!p) continue;
      const qty = Math.max(1, Number(ord.qty) || 1);
      const unitPrice = Number(ord.price || 0);
      const inv = await applyInventoryDeltaToProduct(p.id, ord.color_name || ord.color_id, ord.selected_size, qty, 'order_cancel_return', unitPrice, 'Bundle reverted — returned to stock');
      if (inv.ok) returnedItems.push({ pid: p.id, col: ord.color_name || ord.color_id, size: ord.selected_size, qty, price: unitPrice });
    }
  }

  // Phase 2: persist every item in group
  let allUpdated = true;
  for (const ord of grp.items) {
    const p = (state.allProducts || []).find(x => x.id === ord.product_id);
    const qty = Math.max(1, Number(ord.qty) || 1);
    const unitPrice = Number(ord.price || 0);
    const targetStatus = decision === 'note_only' ? (ord.status || 'new') : nextStatus;
    const calcProfit = targetStatus === 'sold' ? ((unitPrice - (Number(p?.cost_price) || 0)) * qty) : 0;
    const ok = await persistSingleOrderUpdate(ord.id, targetStatus, unitPrice, calcProfit, adminName, adminNote, nextPayStatus);
    if (!ok) allUpdated = false;
  }

  if (!allUpdated) {
    for (const d of deductedItems) {
      await applyInventoryDeltaToProduct(d.pid, d.col, d.size, d.qty, 'order_cancel_return', d.price, 'Auto-rollback: bundle DB update failed');
    }
    for (const r of returnedItems) {
      await applyInventoryDeltaToProduct(r.pid, r.col, r.size, -r.qty, 'online_sale', r.price, 'Auto-rollback: bundle revert DB update failed');
    }
    showToast(admMsg('❌ Ошибка обновления комплекта, склад восстановлен', '❌ To‘plam yangilanmadi, ombor qaytarildi', '❌ Bundle update failed, stock rolled back'));
    return;
  }

  const decRu = nextStatus === 'sold' ? '✅ ПОДТВЕРДИЛ КОМПЛЕКТ' : nextStatus === 'shipping' ? '🚚 КОМПЛЕКТ В ПУТИ' : nextStatus === 'cancelled' ? '❌ ОТКЛОНИЛ КОМПЛЕКТ' : '📝 ПРИМЕЧАНИЕ';
  if (typeof window.logAdminAudit === 'function') {
    await window.logAdminAudit(
      'order_decision',
      'orders',
      grp.items[0].id,
      `${decRu} (${grp.items.length}): ${grp.customer_name || 'Клиент'} — ${grp.totalSum.toLocaleString('ru-RU')}`,
      { prev_status: grp.status, item_ids: grp.items.map(i => i.id) },
      { status: nextStatus, admin_note: adminNote, payment_status: nextPayStatus }
    );
  }

  const lines = grp.items.map(i => `• ${escapeHtml(i.product_name || 'CABANI')} × ${Math.max(1, Number(i.qty) || 1)}`).join('\n');
  db.rpc('send_telegram_order', {
    p_text: `🔔 <b>Контроль комплектов:</b>\n👤 <b>Админ:</b> ${escapeHtml(adminName)}\n📌 <b>Действие:</b> ${decRu}\n${lines}\n💰 <b>Сумма:</b> ${grp.totalSum.toLocaleString('ru-RU')} сум${adminNote ? `\n📝 ${escapeHtml(adminNote)}` : ''}`
  }).then(() => {}, () => {});

  if (grp.device_id && decision !== 'note_only' && nextStatus !== grp.status) {
    try {
      const { data: th } = await db.from('chat_threads').select('customer_lang').eq('device_id', grp.device_id).maybeSingle();
      const T = getOrderChatNoticeTemplates(th?.customer_lang || 'ru');
      const bundleTitle = `${admMsg('Комплект', 'To‘plam', 'Bundle')} (${grp.items.length})`;
      const sumStr = grp.totalSum.toLocaleString('ru-RU');
      const autoMsg = nextStatus === 'sold'
        ? T.confirmed(bundleTitle, '', sumStr)
        : nextStatus === 'shipping'
          ? T.shipping(bundleTitle, '', adminNote)
          : nextStatus === 'cancelled'
            ? T.rejected(bundleTitle, '', adminNote)
            : '';
      if (autoMsg) await pushAutomatedChatNotice(grp.device_id, 'admin', adminName || 'CABANI SHOES', autoMsg, null);
    } catch (_) {}
  }

  await fetchStorefrontData();
  await Promise.all([loadAdminOrders(), loadStockMovements()]);
  renderAllAdminViews();
  if (typeof window.renderWarehouseAll === 'function') window.renderWarehouseAll();
  renderProducts();
  if (state.adminRole === 'owner' && typeof window.loadControlCenter === 'function') window.loadControlCenter();
  showToast(t('savedSuccess'));
}

async function handleAdminOrderDecision(orderId, decision) {
  const ord = (state.orders || []).find(o => o.id === orderId); if (!ord) return;
  const qty = Math.max(1, Number(ord.qty) || 1), p = (state.allProducts || []).find(x => x.id === ord.product_id);
  const isAcc = p ? isAccessoryProduct(p) : isNoSizeToken(String(ord.selected_size || '').split('|')[0]);
  const unitLoc = getUnitLabel(p || (isAcc ? 'accessory' : 'shoes'), state.lang);
  const unitRu = getUnitLabel(p || (isAcc ? 'accessory' : 'shoes'), 'ru');

  let adminNote = ord.admin_note || '', unitPrice = Number(ord.price || 0);
  const nextStatus = decision === 'note_only' ? (ord.status || 'new') : decision;

  if (decision === 'sold') {
    const pr = prompt(admMsg(`✅ Подтверждение заказа (${qty} ${unitLoc})\nПодтвердите цену за 1 ${isAcc ? 'шт.' : 'пару'}:`, `✅ Buyurtmani tasdiqlash (${qty} ${unitLoc})\n1 ${unitLoc} narxini tasdiqlang:`, `✅ Confirm order (${qty} ${unitLoc})\nConfirm price per 1 ${isAcc ? 'pc' : 'pair'}:`), String(unitPrice));
    if (pr === null) return;
    unitPrice = Number(String(pr).replace(/[^0-9.]/g, '')) || unitPrice;
  } else if (decision === 'cancelled') {
    const r = prompt(admMsg('Укажите причину отказа:', 'Rad etish sababini yozing:', 'Enter rejection reason:'), adminNote);
    if (r === null) return; adminNote = r.trim() || '—';
  } else if (decision === 'shipping') {
    const n = prompt(admMsg('Комментарий по доставке:', 'Yetkazib berish izohi:', 'Delivery note:'), adminNote || admMsg('Заказ в пути', 'Buyurtma yo‘lda', 'On the way'));
    if (n === null) return; adminNote = n.trim();
  } else if (decision === 'note_only') {
    const n = prompt(admMsg('Комментарий админа:', 'Admin izohi:', 'Admin note:'), adminNote);
    if (n === null) return; adminNote = n.trim();
  }

  const adminName = state.currentAdminName || 'Admin', prevStatus = ord.status, wasSold = prevStatus === 'sold';
  const calcProfit = nextStatus === 'sold' ? ((unitPrice - (Number(p?.cost_price) || 0)) * qty) : 0;
  const nextPayStatus = nextStatus === 'sold' ? 'paid' : nextStatus === 'cancelled' ? 'rejected' : (ord.payment_status || '');

  // Never deduct on awaiting_payment — only when transitioning into 'sold'
  if (!wasSold && nextStatus === 'sold' && p) {
    const inv = await applyInventoryDeltaToProduct(p.id, ord.color_name || ord.color_id, ord.selected_size, -qty, 'online_sale', unitPrice, `Order confirmed (${ord.customer_name || ''})`);
    if (!inv.ok) { showToast('❌ ' + inv.error); return; }
  }
  if (wasSold && nextStatus !== 'sold' && p) {
    await applyInventoryDeltaToProduct(p.id, ord.color_name || ord.color_id, ord.selected_size, qty, 'order_cancel_return', unitPrice, 'Order reverted — returned to stock');
  }

  const updated = await persistSingleOrderUpdate(orderId, nextStatus, unitPrice, calcProfit, adminName, adminNote, nextPayStatus);
  if (!updated) {
    if (!wasSold && nextStatus === 'sold' && p) {
      await applyInventoryDeltaToProduct(p.id, ord.color_name || ord.color_id, ord.selected_size, qty, 'order_cancel_return', unitPrice, 'Auto-rollback: order update failed');
    } else if (wasSold && nextStatus !== 'sold' && p) {
      await applyInventoryDeltaToProduct(p.id, ord.color_name || ord.color_id, ord.selected_size, -qty, 'online_sale', unitPrice, 'Auto-rollback: order revert failed');
    }
    showToast(admMsg('❌ Ошибка обновления заказа, склад возвращён в исходное состояние', '❌ Buyurtma yangilanmadi, ombor asl holiga qaytarildi', '❌ Order update failed, stock rolled back'));
    return;
  }

  const cleanSpec = formatOrderSpecClean(ord.selected_size, ord.color_name, p);
  const decRu = nextStatus === 'sold' ? '✅ ПОДТВЕРДИЛ' : nextStatus === 'shipping' ? '🚚 В ПУТИ' : nextStatus === 'cancelled' ? '❌ ОТКЛОНИЛ' : '📝 ПРИМЕЧАНИЕ';
  if (typeof window.logAdminAudit === 'function') {
    await window.logAdminAudit('order_decision', 'orders', orderId, `${decRu}: ${ord.product_name}${cleanSpec !== '—' ? ` (${cleanSpec})` : ''} × ${qty} ${unitRu} — ${(unitPrice * qty).toLocaleString('ru-RU')}`, { prev_status: prevStatus, prev_price: ord.price }, { status: nextStatus, price: unitPrice, profit: calcProfit, admin_note: adminNote, payment_status: nextPayStatus });
  }
  db.rpc('send_telegram_order', { p_text: `🔔 <b>Контроль заказов:</b>\n👤 <b>Админ:</b> ${escapeHtml(adminName)}\n📌 <b>Действие:</b> ${decRu}\n👟 <b>Товар:</b> ${escapeHtml(ord.product_name)} (${escapeHtml(cleanSpec)})\n💰 <b>Сумма:</b> ${(unitPrice * qty).toLocaleString('ru-RU')} сум${adminNote ? `\n📝 ${escapeHtml(adminNote)}` : ''}` }).then(() => {}, () => {});

  if (ord.device_id && decision !== 'note_only' && nextStatus !== prevStatus) {
    try {
      const { data: th } = await db.from('chat_threads').select('customer_lang').eq('device_id', ord.device_id).maybeSingle();
      const T = getOrderChatNoticeTemplates(th?.customer_lang || 'ru');
      const sumStr = (unitPrice * qty).toLocaleString('ru-RU'), specForChat = cleanSpec === '—' ? '' : cleanSpec;
      const autoMsg = nextStatus === 'sold' ? T.confirmed(ord.product_name, specForChat, sumStr) : nextStatus === 'shipping' ? T.shipping(ord.product_name, specForChat, adminNote) : nextStatus === 'cancelled' ? T.rejected(ord.product_name, specForChat, adminNote) : '';
      if (autoMsg) await pushAutomatedChatNotice(ord.device_id, 'admin', adminName || 'CABANI SHOES', autoMsg, null);
    } catch (_) {}
  }

  await fetchStorefrontData();
  await Promise.all([loadAdminOrders(), loadStockMovements()]);
  renderAllAdminViews(); if (typeof window.renderWarehouseAll === 'function') window.renderWarehouseAll(); renderProducts();
  if (state.adminRole === 'owner' && typeof window.loadControlCenter === 'function') window.loadControlCenter();
  showToast(t('savedSuccess'));
}

async function deleteOrder(id) {
  if (!confirm(admMsg('Удалить запись о заказе?', 'Buyurtma yozuvini o‘chirasizmi?', 'Delete this order record?'))) return;
  await db.from('orders').delete().eq('id', id);
  await loadAdminOrders(); showToast(t('deletedSuccess'));
}

async function deleteOrderGroup(groupKey) {
  const groups = groupOrdersForAdmin(state.orders || []);
  const grp = groups.find(g => g.key === groupKey);
  if (!grp || !grp.items.length) return;
  if (!confirm(admMsg(`Удалить весь комплект (${grp.items.length} поз.)?`, `Butun to‘plamni (${grp.items.length} xil) o‘chirasizmi?`, `Delete entire bundle (${grp.items.length} items)?`))) return;
  const ids = grp.items.map(i => i.id);
  await db.from('orders').delete().in('id', ids);
  await loadAdminOrders(); showToast(t('deletedSuccess'));
}

// ============================================================================
// CABANI SHOES — 4_admin_panel.js (v5 Clean Architecture — 4/5-QISM)
// ============================================================================

// ================= 10. WAREHOUSE ANALYTICS, TOOLBAR & MOVEMENTS =================
function toggleWhExpand(key) { state.whExpand[key] = !state.whExpand[key]; renderWarehouseAll(); }
function setWhPeriod(p) { state.whConfig.period = p; localStorage.setItem('cabani_wh_config', JSON.stringify(state.whConfig)); renderWarehouseAll(); }
function toggleWhRulesBox() { document.getElementById('whOwnerRulesBox')?.classList.toggle('open'); }

function saveWhOwnerRules() {
  state.whConfig.lowStockLimit = Math.max(1, parseInt(document.getElementById('whRuleLowLim')?.value, 10) || 5);
  state.whConfig.fastDays = Math.max(1, parseInt(document.getElementById('whRuleFastDays')?.value, 10) || 7);
  state.whConfig.fastMinSold = Math.max(1, parseInt(document.getElementById('whRuleFastMin')?.value, 10) || 3);
  state.whConfig.slowDays = Math.max(1, parseInt(document.getElementById('whRuleSlowDays')?.value, 10) || 14);
  state.whConfig.slowMaxSold = Math.max(0, parseInt(document.getElementById('whRuleSlowMax')?.value, 10) || 0);
  localStorage.setItem('cabani_wh_config', JSON.stringify(state.whConfig));
  document.getElementById('whOwnerRulesBox')?.classList.remove('open');
  renderWarehouseAll();
  showToast(t('savedSuccess'));
}

async function refreshWarehouseData() {
  await Promise.all([fetchStorefrontData(), loadAdminOrders(), loadStockMovements()]);
  renderWarehouseAll();
}

async function loadStockMovements() {
  try {
    const { data } = await db.from('stock_movements').select('*').order('created_at', { ascending: false }).limit(60);
    state.stockMovements = data || [];
  } catch (_) {}
  renderStockMovements();
}

function injectWarehouseToolbarUI() {
  const bar = document.getElementById('whPeriodAndRulesWrap'); if (!bar) return;
  const isOwner = state.adminRole === 'owner', cfg = state.whConfig;
  const L = {
    pWeek: admMsg('📅 За неделю (7 дн.)', '📅 Haftalik (7 kun)', '📅 Weekly (7d)'),
    pMonth: admMsg('📆 За месяц (30 дн.)', '📆 Oylik (30 kun)', '📆 Monthly (30d)'),
    pAll: admMsg('♾ За всё время', '♾ Umumiy (Barchasi)', '♾ All Time'),
    rulesBtn: admMsg('⚙️ Настроить критерии склада', '⚙️ Ombor mezonlarini sozlash', '⚙️ Warehouse Rules'),
    lowLim: admMsg('Лимит «Осталось мало» (< шт.)', '«Kam qolganlar» limiti (< ta)', 'Low Stock Limit (< qty)'),
    fastDays: admMsg('Период «Быстро продаются» (дн.)', '«Tez ketadigan» davri (kun)', 'Fast Period (days)'),
    fastMin: admMsg('Мин. продаж за период', 'Kamida nechta sotilgan', 'Min Sold in Period'),
    slowDays: admMsg('Период «Медленно продаются» (дн.)', '«Sekin ketadigan» davri (kun)', 'Slow Period (days)'),
    slowMax: admMsg('Макс. продаж за период', 'Ko‘pi bilan nechta sotilgan', 'Max Sold in Period'),
    saveRules: admMsg('💾 Сохранить критерии', '💾 Mezonlarni saqlash', '💾 Save Rules')
  };
  const wasOpen = document.getElementById('whOwnerRulesBox')?.classList.contains('open');
  bar.innerHTML = `
    <div class="wh-toolbar-bar">
      <div class="wh-period-pills">
        <button type="button" class="wh-period-btn ${cfg.period === 'week' ? 'active' : ''}" onclick="setWhPeriod('week')">${L.pWeek}</button>
        <button type="button" class="wh-period-btn ${cfg.period === 'month' ? 'active' : ''}" onclick="setWhPeriod('month')">${L.pMonth}</button>
        <button type="button" class="wh-period-btn ${cfg.period === 'all' ? 'active' : ''}" onclick="setWhPeriod('all')">${L.pAll}</button>
      </div>
      ${isOwner ? `<button type="button" class="btn-mini gold" onclick="toggleWhRulesBox()">${L.rulesBtn}</button>` : ''}
    </div>
    ${isOwner ? `
    <div id="whOwnerRulesBox" class="wh-rules-box ${wasOpen ? 'open' : ''}">
      <div class="form-group"><label class="form-label">${L.lowLim}</label><input type="number" id="whRuleLowLim" class="form-input" min="1" max="50" value="${cfg.lowStockLimit}" /></div>
      <div class="form-group"><label class="form-label">${L.fastDays}</label><input type="number" id="whRuleFastDays" class="form-input" min="1" max="365" value="${cfg.fastDays}" /></div>
      <div class="form-group"><label class="form-label">${L.fastMin}</label><input type="number" id="whRuleFastMin" class="form-input" min="1" max="100" value="${cfg.fastMinSold}" /></div>
      <div class="form-group"><label class="form-label">${L.slowDays}</label><input type="number" id="whRuleSlowDays" class="form-input" min="1" max="365" value="${cfg.slowDays}" /></div>
      <div class="form-group"><label class="form-label">${L.slowMax}</label><input type="number" id="whRuleSlowMax" class="form-input" min="0" max="100" value="${cfg.slowMaxSold}" /></div>
      <div class="form-group" style="justify-content:flex-end;"><button type="button" class="btn-primary" onclick="saveWhOwnerRules()">${L.saveRules}</button></div>
    </div>` : ''}`;
}

function renderWarehouseAll() {
  syncVariantsFromProductsJson();
  injectWarehouseToolbarUI();
  const isOwner = state.adminRole === 'owner', vars = state.productVariants || [], prods = state.allProducts || [];
  const cfg = state.whConfig, l = state.lang || 'ru', cur = t('currency'), nowMs = Date.now();

  let totalStock = 0, totalStockCost = 0;
  vars.forEach(v => {
    const p = prods.find(x => x.id === v.product_id), q = Math.max(0, Number(v.physical_qty) || 0);
    totalStock += q; totalStockCost += q * (Number(p?.cost_price) || 0);
  });

  const periodMs = cfg.period === 'week' ? 7 * 86400000 : cfg.period === 'month' ? 30 * 86400000 : null;
  const soldOrders = (state.orders || []).filter(o => o.status === 'sold' && (!periodMs || (nowMs - new Date(o.created_at).getTime()) <= periodMs));
  let periodSold = 0, periodRev = 0, periodProf = 0;
  soldOrders.forEach(o => { const q = Math.max(1, Number(o.qty || 1)); periodSold += q; periodRev += Number(o.price || 0) * q; periodProf += Number(o.profit || 0); });
  if (!periodMs) { const vs = vars.reduce((s, v) => s + Math.max(0, Number(v.sold_qty) || 0), 0); if (vs > periodSold) periodSold = vs; }

  const lowLim = Number(cfg.lowStockLimit) || 5;
  const pTag = cfg.period === 'week' ? admMsg('(7 дн.)', '(7 kun)', '(7d)') : cfg.period === 'month' ? admMsg('(30 дн.)', '(30 kun)', '(30d)') : '';
  const unitAll = admMsg('ед.', 'dona', 'pcs');
  const outAll = vars.filter(v => (Number(v.physical_qty) || 0) <= 0);
  const lowAll = vars.filter(v => (Number(v.physical_qty) || 0) > 0 && (Number(v.physical_qty) || 0) < lowLim).sort((a, b) => (Number(a.physical_qty) || 0) - (Number(b.physical_qty) || 0));

  const statsMount = document.getElementById('warehouseStatsGrid');
  if (statsMount) {
    statsMount.innerHTML = `
      <div class="stat-box"><div class="stat-label">${admMsg('📦 Остаток на складе', '📦 Omborda qoldiq', '📦 In Stock')}</div><div class="stat-val">${totalStock} ${unitAll}</div>${isOwner ? `<div style="font-size:11px;color:var(--text-muted);margin-top:2px;">${admMsg('Себестоимость', 'Tannarx', 'Cost')}: ${totalStockCost.toLocaleString('ru-RU')} ${cur}</div>` : ''}</div>
      <div class="stat-box"><div class="stat-label">${admMsg('🛍 Продано', '🛍 Sotilgan', '🛍 Sold')} ${pTag}</div><div class="stat-val" style="color:var(--accent-gold);">${periodSold} ${unitAll}</div></div>
      <div class="stat-box"><div class="stat-label">${admMsg('💰 Выручка', '💰 Tushum', '💰 Revenue')} ${pTag}</div><div class="stat-val" style="font-size:16px;">${periodRev.toLocaleString('ru-RU')} ${cur}</div></div>
      ${isOwner
        ? `<div class="stat-box"><div class="stat-label">${admMsg('📈 Чистая прибыль', '📈 Sof foyda', '📈 Net Profit')} ${pTag}</div><div class="stat-val" style="font-size:16px;color:var(--success);">+${periodProf.toLocaleString('ru-RU')} ${cur}</div></div>`
        : `<div class="stat-box"><div class="stat-label">${admMsg('🔴 Закончились', '🔴 Tugaganlar', '🔴 Out of Stock')}</div><div class="stat-val" style="color:var(--danger);">${outAll.length}</div></div>`}`;
  }

  const perfCard = document.getElementById('whAdminPerfCard'), perfList = document.getElementById('whAdminPerfList');
  if (perfCard && perfList) {
    perfCard.style.display = isOwner ? 'flex' : 'none';
    if (isOwner) {
      const byAdmin = {};
      soldOrders.forEach(o => {
        const who = o.confirmed_by || 'Admin';
        if (!byAdmin[who]) byAdmin[who] = { online: 0, offline: 0, qty: 0, rev: 0, prof: 0 };
        const q = Math.max(1, Number(o.qty || 1));
        if (o.source === 'offline') byAdmin[who].offline += q; else byAdmin[who].online += q;
        byAdmin[who].qty += q; byAdmin[who].rev += Number(o.price || 0) * q; byAdmin[who].prof += Number(o.profit || 0);
      });
      const entries = Object.entries(byAdmin).sort((a, b) => b[1].rev - a[1].rev);
      perfList.innerHTML = !entries.length
        ? `<p class="form-hint" style="text-align:center;padding:10px;">${admMsg('Пока нет подтверждённых продаж', 'Hali tasdiqlangan sotuvlar yo‘q', 'No confirmed sales yet')}</p>`
        : entries.map(([name, st]) => `<div class="wh-mini-row"><div><strong>👤 ${escapeHtml(name)}</strong><div style="font-size:11.5px;color:var(--text-secondary);">🌐 ${admMsg('Онлайн', 'Onlayn', 'Online')}: <strong>${st.online}</strong> • 🏪 ${admMsg('Офлайн', 'Oflayn', 'Offline')}: <strong>${st.offline}</strong> • ${admMsg('Всего', 'Jami', 'Total')}: <strong>${st.qty}</strong></div></div><div style="text-align:right;"><div style="font-weight:700;">${st.rev.toLocaleString('ru-RU')} ${cur}</div><div style="font-size:11.5px;color:var(--success);font-weight:700;">+${st.prof.toLocaleString('ru-RU')} ${cur}</div></div></div>`).join('');
    }
  }

  const outCntEl = document.getElementById('whOutCount'); if (outCntEl) outCntEl.textContent = outAll.length;
  const restockLbl = admMsg('+ Приход', '+ Kirim', '+ Restock');
  const leftLbl = admMsg('осталось', 'qoldi', 'left');
  const soldLbl = admMsg('продано', 'sotilgan', 'sold');
  const showAllBtn = (k, n) => `<button type="button" class="btn-mini" style="align-self:center;margin-top:4px;" onclick="toggleWhExpand('${k}')">${state.whExpand[k] ? admMsg('▲ Свернуть (Топ 5)', '▲ Top 5 ni ko‘rsatish', '▲ Top 5') : admMsg(`📋 Показать все (${n}) ▼`, `📋 Barchasini ko‘rish (${n}) ▼`, `📋 Show All (${n}) ▼`)}</button>`;

  const renderVarRow = (v, isOut) => {
    const p = prods.find(x => x.id === v.product_id), c = (state.productColors || []).find(x => x.id === v.color_id);
    const img = c?.gallery?.[0] || p?.media?.[0]?.url || '', pName = getLoc(p, 'name') || '—', cName = getColorName(c) || '';
    const cleanSz = formatSizeDisplay(v.size, p);
    const lblClean = `${pName} ${cName}${cleanSz ? ' ' + cleanSz : ''}`.trim().replace(/'/g, "\\'");
    return `<div class="wh-mini-row"><div style="display:flex;align-items:center;gap:8px;min-width:0;">${img ? `<img src="${escapeHtml(typeof img === 'string' ? img : img.url)}" style="width:36px;height:36px;border-radius:8px;object-fit:cover;flex-shrink:0;" alt="" />` : ''}<div style="min-width:0;"><div style="font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${escapeHtml(pName)}</div><div style="font-size:11.5px;color:var(--text-secondary);display:flex;align-items:center;gap:5px;"><span class="color-swatch-inline" style="width:11px;height:11px;background:${escapeHtml(c?.hex_code || '#111')};"></span><span>${escapeHtml(cName)}${cleanSz ? ` • <strong>${escapeHtml(cleanSz)}</strong>` : ''}</span><span style="color:${isOut ? 'var(--danger)' : 'var(--warning)'};font-weight:700;">${isOut ? '(0)' : `• ${v.physical_qty} ${leftLbl}`}</span></div></div></div><button type="button" class="btn-mini gold" onclick="promptWarehouseRestock('${v.id}','${escapeHtml(lblClean)}')">${restockLbl}</button></div>`;
  };

  const outMount = document.getElementById('whOutOfStockList');
  if (outMount) outMount.innerHTML = !outAll.length ? `<p class="form-hint" style="text-align:center;padding:12px;">${admMsg('Закончившихся позиций нет ✅', 'Tugagan pozitsiyalar yo‘q ✅', 'No out-of-stock items ✅')}</p>` : (state.whExpand.out ? outAll : outAll.slice(0, 5)).map(v => renderVarRow(v, true)).join('') + (outAll.length > 5 ? showAllBtn('out', outAll.length) : '');

  const lowMount = document.getElementById('whLowStockList');
  if (lowMount) lowMount.innerHTML = !lowAll.length ? `<p class="form-hint" style="text-align:center;padding:12px;">${admMsg('Товаров с малым остатком нет ✅', 'Kam qolgan tovarlar yo‘q ✅', 'No low-stock items ✅')}</p>` : (state.whExpand.low ? lowAll : lowAll.slice(0, 5)).map(v => renderVarRow(v, false)).join('') + (lowAll.length > 5 ? showAllBtn('low', lowAll.length) : '');

  const fastWin = (Number(cfg.fastDays) || 7) * 86400000, slowWin = (Number(cfg.slowDays) || 14) * 86400000;
  const prodPerf = prods.map(p => {
    const pv = vars.filter(v => v.product_id === p.id);
    const stock = pv.reduce((s, v) => s + Math.max(0, Number(v.physical_qty) || 0), 0);
    const vSold = pv.reduce((s, v) => s + Math.max(0, Number(v.sold_qty) || 0), 0);
    const ordP = (state.orders || []).filter(o => o.status === 'sold' && o.product_id === p.id);
    const fS = ordP.filter(o => (nowMs - new Date(o.created_at).getTime()) <= fastWin).reduce((s, o) => s + Math.max(1, Number(o.qty || 1)), 0);
    const sS = ordP.filter(o => (nowMs - new Date(o.created_at).getTime()) <= slowWin).reduce((s, o) => s + Math.max(1, Number(o.qty || 1)), 0);
    return { p, stock, fastSold: Math.max(fS, vSold), slowSold: Math.max(sS, vSold) };
  });

  const fastAll = prodPerf.filter(x => x.fastSold >= (Number(cfg.fastMinSold) || 3)).sort((a, b) => b.fastSold - a.fastSold);
  const fastMount = document.getElementById('whFastMovingList');
  if (fastMount) fastMount.innerHTML = !fastAll.length ? `<p class="form-hint" style="text-align:center;padding:12px;">${admMsg('Нет товаров по этому критерию', 'Ushbu mezon bo‘yicha tovarlar yo‘q', 'No matching items')}</p>` : (state.whExpand.fast ? fastAll : fastAll.slice(0, 5)).map((it, i) => `<div class="wh-mini-row" style="cursor:pointer;" onclick="toggleWhProductExpand('${it.p.id}')"><span style="font-weight:600;">${i + 1}. ${escapeHtml(getLoc(it.p, 'name'))}</span><span class="badge-count show" style="position:static;background:var(--success);">${it.fastSold} ${soldLbl}</span></div>`).join('') + (fastAll.length > 5 ? showAllBtn('fast', fastAll.length) : '');

  const slowAll = prodPerf.filter(x => x.stock > 0 && x.slowSold <= Number(cfg.slowMaxSold ?? 0)).sort((a, b) => a.slowSold - b.slowSold || b.stock - a.stock);
  const slowMount = document.getElementById('whSlowMovingList');
  if (slowMount) slowMount.innerHTML = !slowAll.length ? `<p class="form-hint" style="text-align:center;padding:12px;">${admMsg('Медленных товаров нет ✅', 'Sekin ketadigan tovarlar yo‘q ✅', 'No slow-moving items ✅')}</p>` : (state.whExpand.slow ? slowAll : slowAll.slice(0, 5)).map((it, i) => `<div class="wh-mini-row" style="cursor:pointer;" onclick="toggleWhProductExpand('${it.p.id}')"><span style="font-weight:600;">${i + 1}. ${escapeHtml(getLoc(it.p, 'name'))}</span><span style="font-size:11.5px;color:var(--text-muted);">${it.slowSold} ${soldLbl} • ${it.stock} ${leftLbl}</span></div>`).join('') + (slowAll.length > 5 ? showAllBtn('slow', slowAll.length) : '');

  renderWarehouseProducts();
  renderStockMovements();
}

function renderWarehouseProducts() {
  const mount = document.getElementById('warehouseProductsList'); if (!mount) return;
  const q = (document.getElementById('whSearchInput')?.value || '').trim().toLowerCase();
  const isOwner = state.adminRole === 'owner', l = state.lang || 'ru', cur = t('currency');
  const W = {
    notFound: admMsg('Товары не найдены', 'Mahsulot topilmadi', 'No products found'),
    noCol: admMsg('Не указаны цвета и остатки.', 'Rang va qoldiqlar kiritilmagan.', 'No colors/stock set.'),
    inL: admMsg('Приход', 'Kirim', 'In'), leftL: admMsg('Остаток', 'Qoldiq', 'Left'), soldL: admMsg('Продано', 'Sotilgan', 'Sold'), profL: admMsg('Прибыль', 'Foyda', 'Profit'),
    sizeL: admMsg('Размер', 'Razmer', 'Size'), stockL: admMsg('📦 Остаток', '📦 Omborda', '📦 Stock'),
    restock: admMsg('+ Приход', '+ Kirim', '+ Restock'), sell1: admMsg('−1 Продано', '−1 Sotildi', '−1 Sold'),
    open: admMsg('▼ Подробнее', '▼ Ichiga kirish', '▼ Details'), close: admMsg('▲ Свернуть', '▲ Yopish', '▲ Collapse'),
    cost: admMsg('Себестоимость', 'Tannarx', 'Cost'), sellP: admMsg('Цена', 'Narx', 'Price'), uProf: admMsg('Прибыль с 1', '1 donadan foyda', 'Unit Profit')
  };

  const list = (state.allProducts || []).filter(p => !q || `${p.name_ru || ''} ${p.name_uz || ''} ${p.name_en || ''} ${p.article || ''}`.toLowerCase().includes(q));
  if (!list.length) { mount.innerHTML = `<p class="form-hint" style="text-align:center;padding:16px;">${W.notFound}</p>`; return; }

  mount.innerHTML = list.map(p => {
    const pCols = (state.productColors || []).filter(c => c.product_id === p.id), pVars = (state.productVariants || []).filter(v => v.product_id === p.id);
    const totInit = pVars.reduce((s, v) => s + (Number(v.initial_qty) || 0), 0), totStock = pVars.reduce((s, v) => s + (Number(v.physical_qty) || 0), 0), totSold = pVars.reduce((s, v) => s + (Number(v.sold_qty) || 0), 0);
    const unitProf = (Number(p.price) || 0) - (Number(p.cost_price) || 0), estProf = totSold * unitProf, isOpen = state.expandedWhProductId === p.id;
    const thumb = getExactColorPhotoUrl(p, null, null), title = getLoc(p, 'name'), unit = getUnitLabel(p, l);

    const colsHtml = !pCols.length ? `<p class="form-hint">${W.noCol}</p>` : pCols.map(c => {
      const cVars = pVars.filter(v => v.color_id === c.id).sort((a, b) => Number(a.size) - Number(b.size));
      const cImg = c.gallery?.[0] ? (typeof c.gallery[0] === 'string' ? c.gallery[0] : c.gallery[0].url) : '', colTitle = getColorName(c);
      return `<div class="wh-color-group"><div style="display:flex;align-items:center;gap:8px;justify-content:space-between;flex-wrap:wrap;"><div style="display:flex;align-items:center;gap:8px;">${cImg ? `<img src="${escapeHtml(cImg)}" style="width:36px;height:36px;border-radius:8px;object-fit:cover;" alt="" />` : ''}<span class="color-swatch-inline" style="background:${escapeHtml(c.hex_code || '#111')};"></span><strong>${escapeHtml(colTitle)}</strong></div><span style="font-size:12px;color:var(--text-secondary);">${W.leftL}: <strong>${cVars.reduce((s, v) => s + (Number(v.physical_qty) || 0), 0)} ${unit}</strong></span></div>
        <div style="display:flex;flex-direction:column;gap:6px;">${cVars.map(v => {
          const qNow = Number(v.physical_qty) || 0, qCol = qNow <= 0 ? 'var(--danger)' : (qNow < (state.whConfig.lowStockLimit || 5) ? 'var(--warning)' : 'var(--success)');
          const cleanSz = formatSizeDisplay(v.size, p), lbl = `${title} ${colTitle}${cleanSz ? ' ' + cleanSz : ''}`.trim().replace(/'/g, "\\'");
          return `<div class="wh-mini-row" style="background:var(--bg-surface);"><div><strong>${cleanSz ? `${W.sizeL} ${escapeHtml(cleanSz)}` : W.stockL}</strong><span style="margin-left:8px;font-size:11.5px;color:var(--text-muted);">${W.inL}: ${v.initial_qty || 0}</span><span style="margin-left:8px;font-size:12px;font-weight:700;color:${qCol};">${W.leftL}: ${qNow} ${unit}</span><span style="margin-left:8px;font-size:11.5px;color:var(--text-secondary);">${W.soldL}: ${v.sold_qty || 0}</span></div><div style="display:flex;gap:5px;"><button type="button" class="btn-mini gold" onclick="promptWarehouseRestock('${v.id}','${escapeHtml(lbl)}')">${W.restock}</button><button type="button" class="btn-mini danger" ${qNow <= 0 ? 'disabled style="opacity:0.4;"' : ''} onclick="promptOfflineSale('${v.id}',${Number(p.price || 0)},'${escapeHtml(lbl)}')">${W.sell1}</button></div></div>`;
        }).join('')}</div></div>`;
    }).join('');

    return `<div class="wh-prod-card"><div class="wh-prod-header" onclick="toggleWhProductExpand('${p.id}')"><div style="display:flex;align-items:center;gap:10px;min-width:200px;flex:1;">${thumb ? `<img src="${escapeHtml(thumb)}" style="width:46px;height:46px;border-radius:10px;object-fit:cover;flex-shrink:0;" alt="" />` : ''}<div><div style="font-weight:700;font-size:14px;">${escapeHtml(title)} ${p.article ? `<span style="color:var(--text-muted);font-size:11px;">(${escapeHtml(p.article)})</span>` : ''}</div><div style="font-size:12px;color:var(--text-secondary);">${W.inL}: <strong>${totInit}</strong> • ${W.leftL}: <strong style="color:${totStock <= 0 ? 'var(--danger)' : 'var(--success)'};">${totStock} ${unit}</strong> • ${W.soldL}: <strong>${totSold}</strong>${isOwner ? ` • ${W.profL}: <strong style="color:var(--success);">+${estProf.toLocaleString('ru-RU')} ${cur}</strong>` : ''}</div></div></div><span class="btn-mini">${isOpen ? W.close : W.open}</span></div><div class="wh-prod-details ${isOpen ? 'open' : ''}">${isOwner ? `<div style="font-size:12px;color:var(--text-secondary);padding:6px 10px;border-radius:9px;background:var(--accent-gold-soft);">💰 ${W.cost}: <strong>${Number(p.cost_price || 0).toLocaleString('ru-RU')} ${cur}</strong> • ${W.sellP}: <strong>${Number(p.price || 0).toLocaleString('ru-RU')} ${cur}</strong> • ${W.uProf}: <strong style="color:var(--success);">+${unitProf.toLocaleString('ru-RU')} ${cur}</strong></div>` : ''}${colsHtml}</div></div>`;
  }).join('');
}
function toggleWhProductExpand(pid) { state.expandedWhProductId = state.expandedWhProductId === pid ? null : pid; renderWarehouseProducts(); }

function renderStockMovements() {
  const tbody = document.getElementById('whMovementsBody'); if (!tbody) return;
  const isOwner = state.adminRole === 'owner', cur = t('currency');
  const M = {
    empty: admMsg('Пока нет складских операций', 'Hali harakatlar yo‘q', 'No stock movements yet'),
    restock: admMsg('📥 Приход', '📥 Kirim', '📥 Restock'), initial: admMsg('🆕 Начальный', '🆕 Boshlang‘ich', '🆕 Initial'),
    offline: admMsg('🏪 Офлайн продажа', '🏪 Oflayn sotuv', '🏪 Offline Sale'), online: admMsg('🌐 Онлайн заказ', '🌐 Onlayn zakaz', '🌐 Online Order'),
    ret: admMsg('↩️ Коррекция', '↩️ Qaytarish', '↩️ Adjustment')
  };
  if (!state.stockMovements?.length) { tbody.innerHTML = `<tr><td colspan="5" style="text-align:center;color:var(--text-muted);padding:16px;">${M.empty}</td></tr>`; return; }
  tbody.innerHTML = state.stockMovements.map(m => {
    const sign = m.change_qty > 0 ? `+${m.change_qty}` : `${m.change_qty}`;
    const typeLbl = m.movement_type === 'restock' ? M.restock : m.movement_type === 'initial' ? M.initial : m.movement_type === 'offline_sale' ? M.offline : m.movement_type === 'online_sale' ? M.online : M.ret;
    const priceInfo = (m.movement_type === 'offline_sale' || m.movement_type === 'online_sale') ? `${Number(m.unit_price || 0).toLocaleString('ru-RU')} ${cur}${isOwner ? ` (<span style="color:var(--success);">+${Number(m.profit || 0).toLocaleString('ru-RU')}</span>)` : ''}` : '—';
    const pm = (state.allProducts || []).find(x => x.id === m.product_id), cleanSz = isNoSizeToken(m.size) ? '' : String(m.size || '');
    return `<tr><td style="white-space:nowrap;color:var(--text-muted);">${formatDateTimeFull(m.created_at)}</td><td><strong>${escapeHtml(pm ? getLoc(pm, 'name') : (m.product_name || '—'))}</strong><br><span style="font-size:11px;color:var(--text-secondary);">${escapeHtml(m.color_name || '')}${cleanSz ? ` • ${escapeHtml(cleanSz)}` : ''}</span></td><td><span style="font-weight:700;color:${m.change_qty > 0 ? 'var(--success)' : 'var(--danger)'};">${sign}</span> • ${typeLbl}</td><td style="white-space:nowrap;">${priceInfo}</td><td><span class="admin-badge">${escapeHtml(m.admin_name || 'Admin')}</span></td></tr>`;
  }).join('');
}

// ================= 11. QUICK RESTOCK, OFFLINE SALE & VISUAL MODAL =================
async function promptWarehouseRestock(variantId, label) {
  syncVariantsFromProductsJson();
  const v = (state.productVariants || []).find(x => x.id === variantId); if (!v) return;
  const qtyStr = prompt(admMsg(`📦 Приход на склад (${label}):`, `📦 Omborga kirim (${label}):`, `📦 Restock (${label}):`), '5');
  if (qtyStr === null) return;
  const addQty = parseInt(qtyStr, 10); if (!addQty || addQty <= 0) return;

  const colObj = (state.productColors || []).find(c => c.id === v.color_id);
  const colName = colObj ? (colObj.name_ru || colObj.name_uz) : '';
  const res = await applyInventoryDeltaToProduct(v.product_id, colName || v.color_id, v.size, addQty, 'restock', null, 'Quick restock');
  if (!res.ok) { showToast('❌ ' + res.error); return; }

  if (typeof window.logAdminAudit === 'function') {
    await window.logAdminAudit('restock', 'products', v.product_id, `📥 ${label} (+${addQty})`,
      { product_id: v.product_id, color_id: res.colorId, color_name: res.colorName, size: v.size, qty: addQty, prev_qty: res.prevQty },
      { new_qty: res.nextQty, qty: addQty });
  }
  await fetchStorefrontData(); await loadStockMovements(); renderWarehouseAll(); renderAdminProducts(); renderProducts();
  showToast(t('savedSuccess'));
}

async function promptOfflineSale(variantId, defaultPrice, label) {
  syncVariantsFromProductsJson();
  const v = (state.productVariants || []).find(x => x.id === variantId); if (!v) return;
  const prStr = prompt(admMsg(`🏪 Офлайн продажа (${label}):`, `🏪 Oflayn sotuv (${label}):`, `🏪 Offline sale (${label}):`), String(defaultPrice || 0));
  if (prStr === null) return;
  const salePrice = Number(String(prStr).replace(/[^0-9.]/g, '')) || defaultPrice;
  const p = (state.allProducts || []).find(x => x.id === v.product_id);
  const colObj = (state.productColors || []).find(c => c.id === v.color_id);
  const colName = colObj ? (colObj.name_ru || colObj.name_uz) : '';

  const res = await applyInventoryDeltaToProduct(v.product_id, colName || v.color_id, v.size, -1, 'offline_sale', salePrice, 'Offline store sale');
  if (!res.ok) { showToast('❌ ' + res.error); return; }

  let createdOrdId = null;
  const { data: ordRow, error: ordErr } = await db.from('orders').insert([{
    product_id: v.product_id, product_name: p ? (p.name_ru || p.name_uz) : 'CABANI', article: p?.article || '',
    selected_size: res.size ? (colName ? `${res.size} | ${colName}` : res.size) : (colName || ONE_SIZE_TOKEN),
    color_name: colName, qty: 1, price: salePrice, profit: res.totalProfit, status: 'sold', source: 'offline',
    confirmed_by: state.currentAdminName || 'Admin', reviewed_at: new Date().toISOString()
  }]).select('id').single();
  if (ordErr) {
    await applyInventoryDeltaToProduct(v.product_id, colName || v.color_id, v.size, 1, 'undo_sale', salePrice, 'Auto-rollback: offline order insert failed');
    showToast('❌ ' + (ordErr.message || admMsg('Ошибка записи продажи, склад восстановлен', 'Sotuv yozilmadi, ombor qaytarildi', 'Sale log failed, stock restored')));
    return;
  }
  if (ordRow?.id) createdOrdId = ordRow.id;

  if (typeof window.logAdminAudit === 'function') {
    await window.logAdminAudit('offline_sale', 'products', v.product_id, `🏪 ${label} (1) — ${salePrice.toLocaleString('ru-RU')}`,
      { product_id: v.product_id, color_id: res.colorId, color_name: res.colorName, size: v.size, qty: 1, prev_qty: res.prevQty, order_id: createdOrdId },
      { new_qty: res.nextQty, price: salePrice, profit: res.totalProfit });
  }
  await fetchStorefrontData(); await Promise.all([loadAdminOrders(), loadStockMovements()]); renderWarehouseAll(); renderAdminProducts(); renderProducts();
  showToast(t('savedSuccess'));
}

function openQuickWarehouseModal(mode) {
  if (!state.allProducts?.length) { showToast(admMsg('Сначала добавьте товар', 'Avval mahsulot qo‘shing', 'Add a product first')); return; }
  const isSale = mode === 'offline_sale';
  const setV = (id, v) => { const el = document.getElementById(id); if (el) el.value = v; };
  setV('qwhMode', mode); setV('qwhQtyInput', isSale ? '1' : '10'); setV('qwhNoteInput', ''); setV('qwhProdSearchInp', '');
  const titleEl = document.getElementById('quickWhTitle'); if (titleEl) titleEl.textContent = isSale ? t('whOfflineSaleBtn') : t('whQuickRestockBtn');
  const priceGrp = document.getElementById('qwhPriceGroup'); if (priceGrp) priceGrp.style.display = isSale ? 'flex' : 'none';
  const pSel = document.getElementById('qwhProductSelect');
  if (pSel) pSel.innerHTML = state.allProducts.map(p => `<option value="${p.id}">${escapeHtml(getLoc(p, 'name'))}</option>`).join('');
  onQwhProductChange();
  renderQwhProdVisualList('');
  document.getElementById('quickWhModal')?.classList.add('open');
}
function closeQuickWarehouseModal() { document.getElementById('quickWhModal')?.classList.remove('open'); }

function renderQwhProdVisualList(query = '') {
  const listDiv = document.getElementById('qwhProdVisualPicker'), prodSel = document.getElementById('qwhProductSelect');
  if (!listDiv || !prodSel) return;
  const q = String(query || '').trim().toLowerCase(), curPid = prodSel.value;
  const filtered = (state.allProducts || []).filter(p => !q || `${p.name_ru || ''} ${p.name_uz || ''} ${p.name_en || ''} ${p.article || ''}`.toLowerCase().includes(q));
  listDiv.innerHTML = filtered.map(p => {
    const img = getExactColorPhotoUrl(p, null, null);
    return `<button type="button" class="qwh-prod-item ${p.id === curPid ? 'active' : ''}" onclick="selectQwhVisualProduct('${p.id}')">${img ? `<img src="${escapeHtml(img)}" alt="" />` : '<div style="width:42px;height:42px;border-radius:8px;background:var(--bg-surface-alt);display:grid;place-items:center;">👟</div>'}<div style="min-width:0;flex:1;"><div style="font-size:13px;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${escapeHtml(getLoc(p, 'name'))}</div><div style="font-size:11.5px;color:var(--text-secondary);">${p.article ? `Art: ${escapeHtml(p.article)} • ` : ''}<strong style="color:var(--accent-gold);">${formatPrice(p.price)}</strong></div></div></button>`;
  }).join('');
}
function selectQwhVisualProduct(pid) { const s = document.getElementById('qwhProductSelect'); if (s) { s.value = pid; onQwhProductChange(); renderQwhProdVisualList(document.getElementById('qwhProdSearchInp')?.value || ''); } }
function selectQwhVisualColor(v) { const s = document.getElementById('qwhColorSelect'); if (s) { s.value = v; onQwhColorChange(); } }

function onQwhProductChange() {
  const pid = document.getElementById('qwhProductSelect')?.value, p = (state.allProducts || []).find(x => x.id === pid);
  if (!p) return;
  const prInp = document.getElementById('qwhPriceInput'); if (prInp) prInp.value = Number(p.price || 0);
  syncVariantsFromProductsJson();
  const cSel = document.getElementById('qwhColorSelect'), dbCols = (state.productColors || []).filter(c => c.product_id === pid);
  const opts = dbCols.length ? dbCols.map(c => ({ val: `id:${c.id}`, label: getColorName(c) })) : [{ val: 'default', label: admMsg('Основной', 'Asosiy', 'Default') }];
  if (cSel) cSel.innerHTML = opts.map(o => `<option value="${escapeHtml(o.val)}">${escapeHtml(o.label)}</option>`).join('');
  onQwhColorChange();
}

function onQwhColorChange() {
  const pid = document.getElementById('qwhProductSelect')?.value, colVal = document.getElementById('qwhColorSelect')?.value || '';
  const p = (state.allProducts || []).find(x => x.id === pid), sSel = document.getElementById('qwhSizeSelect'), szGrp = document.getElementById('qwhSizeGroup');
  if (!p || !sSel) return;
  const unsized = isUnsizedAccessory(p), unit = getUnitLabel(p, state.lang);
  const qLbl = document.getElementById('qwhQtyLabel');
  if (qLbl) qLbl.textContent = admMsg(`🔢 Количество (${unit})`, `🔢 Miqdori (${unit})`, `🔢 Quantity (${unit})`);

  const colId = colVal.startsWith('id:') ? colVal.slice(3) : null;
  if (unsized) {
    if (szGrp) szGrp.style.display = 'none';
    const st = getAccessoryColorStock(p, colId);
    sSel.innerHTML = `<option value="${ONE_SIZE_TOKEN}">${st ?? 0} ${unit}</option>`;
    sSel.value = ONE_SIZE_TOKEN;
  } else {
    if (szGrp) szGrp.style.display = '';
    const exVars = colId ? (state.productVariants || []).filter(v => v.product_id === pid && v.color_id === colId) : [];
    const sMap = new Map(); exVars.forEach(v => sMap.set(String(v.size), Number(v.physical_qty) || 0));
    const preset = isAccessoryProduct(p) ? ACC_SIZES_PRESET : ALL_SIZES.map(String);
    const allSz = [...new Set([...exVars.map(v => String(v.size)).filter(s => !isNoSizeToken(s)), ...preset])].sort((a, b) => Number(a) - Number(b));
    sSel.innerHTML = allSz.map(sz => `<option value="${escapeHtml(sz)}">${escapeHtml(sz)} ${sMap.has(sz) ? `(${sMap.get(sz)})` : ''}</option>`).join('');
  }
  renderQwhColorPillsAndPreview();
}

function renderQwhColorPillsAndPreview() {
  const pid = document.getElementById('qwhProductSelect')?.value, colSel = document.getElementById('qwhColorSelect'), szSel = document.getElementById('qwhSizeSelect');
  const pillsDiv = document.getElementById('qwhColorVisualPills'), prevCard = document.getElementById('qwhVisualPreviewCard');
  const p = (state.allProducts || []).find(x => x.id === pid); if (!p || !colSel) return;
  const dbCols = (state.productColors || []).filter(c => c.product_id === pid);
  const meta = dbCols.length ? dbCols.map(c => ({ val: `id:${c.id}`, label: getColorName(c), hex: c.hex_code || '#111', img: c.gallery?.[0] || '' })) : [{ val: 'default', label: admMsg('Основной', 'Asosiy', 'Default'), hex: '#111', img: '' }];
  const active = meta.find(c => c.val === colSel.value) || meta[0];
  if (pillsDiv) pillsDiv.innerHTML = meta.map(c => `<button type="button" class="qwh-color-pill ${c.val === active?.val ? 'active' : ''}" onclick="selectQwhVisualColor('${escapeHtml(c.val)}')"><span class="color-swatch-inline" style="width:12px;height:12px;background:${escapeHtml(c.hex)};"></span><span>${escapeHtml(c.label)}</span></button>`).join('');
  if (prevCard) {
    const rawP = active?.img || p.media?.[0]?.url || '', img = typeof rawP === 'string' ? rawP : (rawP?.url || '');
    const szTxt = isUnsizedAccessory(p) ? `📦 ${szSel?.selectedOptions?.[0]?.textContent || ''}` : `📏 ${szSel?.selectedOptions?.[0]?.textContent || ''}`;
    prevCard.innerHTML = `${img ? `<img src="${escapeHtml(img)}" alt="" />` : '<div style="width:66px;height:66px;border-radius:12px;background:var(--bg-surface);display:grid;place-items:center;font-size:26px;">👟</div>'}<div style="min-width:0;flex:1;"><div style="font-size:13.5px;font-weight:700;">${escapeHtml(getLoc(p, 'name'))}</div><div style="font-size:12px;color:var(--text-secondary);"><strong>${escapeHtml(active?.label || '')}</strong> • ${escapeHtml(szTxt)}</div><div style="font-size:12.5px;font-weight:700;color:var(--accent-gold);">${formatPrice(p.price)}</div></div>`;
  }
}

async function submitQuickWarehouseAction() {
  const mode = document.getElementById('qwhMode')?.value || 'offline_sale';
  const pid = document.getElementById('qwhProductSelect')?.value, sizeStr = document.getElementById('qwhSizeSelect')?.value || '';
  const qty = Math.max(1, parseInt(document.getElementById('qwhQtyInput')?.value, 10) || 1);
  const salePrice = Number(document.getElementById('qwhPriceInput')?.value) || 0, note = (document.getElementById('qwhNoteInput')?.value || '').trim();
  const p = (state.allProducts || []).find(x => x.id === pid);
  if (!p || !sizeStr) return;
  if (mode === 'offline_sale' && salePrice <= 0) { showToast(admMsg('Укажите цену продажи', 'Sotuv narxini kiriting', 'Enter sale price')); return; }

  const colVal = document.getElementById('qwhColorSelect')?.value || '';
  const colHint = colVal.startsWith('id:') ? colVal.slice(3) : (document.getElementById('qwhColorSelect')?.selectedOptions?.[0]?.textContent || '');
  const btn = document.getElementById('qwhSubmitBtn'); if (btn) btn.disabled = true;
  try {
    const res = await applyInventoryDeltaToProduct(pid, colHint, sizeStr, mode === 'offline_sale' ? -qty : qty, mode, mode === 'offline_sale' ? salePrice : null, note || mode);
    if (!res.ok) { showToast('❌ ' + res.error); return; }

    let createdOrdId = null;
    if (mode === 'offline_sale') {
      const { data: ordRow, error: ordErr } = await db.from('orders').insert([{
        product_id: pid, product_name: p.name_ru || p.name_uz || 'CABANI', article: p.article || '',
        selected_size: res.size ? (res.colorName ? `${res.size} | ${res.colorName}` : res.size) : (res.colorName || ONE_SIZE_TOKEN),
        color_name: res.colorName, qty, price: salePrice, profit: res.totalProfit, status: 'sold', source: 'offline',
        confirmed_by: state.currentAdminName || 'Admin', admin_note: note, reviewed_at: new Date().toISOString()
      }]).select('id').single();
      if (ordErr) {
        await applyInventoryDeltaToProduct(pid, colHint, sizeStr, qty, 'undo_sale', salePrice, 'Auto-rollback: offline order insert failed');
        showToast('❌ ' + (ordErr.message || admMsg('Ошибка записи продажи, склад восстановлен', 'Sotuv yozilmadi, ombor qaytarildi', 'Sale log failed, stock restored')));
        return;
      }
      if (ordRow?.id) createdOrdId = ordRow.id;
    }

    if (typeof window.logAdminAudit === 'function') {
      const summary = mode === 'offline_sale'
        ? `🏪 ${p.name_ru || p.name_uz} (${res.colorName}${res.size ? ', ' + res.size : ''}) × ${qty} — ${(salePrice * qty).toLocaleString('ru-RU')}`
        : `📥 ${p.name_ru || p.name_uz} (${res.colorName}${res.size ? ', ' + res.size : ''}) +${qty}`;
      await window.logAdminAudit(mode, 'products', pid, summary,
        { product_id: pid, color_id: res.colorId, color_name: res.colorName, size: sizeStr, qty, prev_qty: res.prevQty, order_id: createdOrdId },
        { new_qty: res.nextQty, qty, price: salePrice });
    }
    closeQuickWarehouseModal();
    await fetchStorefrontData(); await Promise.all([loadAdminOrders(), loadStockMovements()]);
    renderWarehouseAll(); renderAdminProducts(); renderProducts();
    showToast(t('savedSuccess'));
  } finally { if (btn) btn.disabled = false; }
}

// ================= 12. EXCEL / CSV EXPORTS =================
function csvCell(val) { const s = val == null ? '' : String(val); return /[",\n\r;]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s; }
function triggerCsv(filename, headers, rows) {
  const blob = new Blob(['\uFEFF' + [headers.map(csvCell).join(','), ...rows.map(r => r.map(csvCell).join(','))].join('\r\n')], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob), a = document.createElement('a');
  a.href = url; a.download = filename; document.body.appendChild(a); a.click(); document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
function todayStamp() { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; }

async function exportWarehouseCsv() {
  if (!state.allProducts.length) await fetchStorefrontData();
  syncVariantsFromProductsJson();
  const isOwner = state.adminRole === 'owner', l = state.lang || 'ru';
  const headers = [admMsg('Товар', 'Mahsulot', 'Product'), admMsg('Тип', 'Turi', 'Type'), admMsg('Артикул', 'Artikul', 'Article'), admMsg('Цвет', 'Rang', 'Color'), admMsg('Размер', 'Razmer', 'Size'), admMsg('Ед.', 'Birlik', 'Unit'), admMsg('Остаток', 'Qoldiq', 'Stock'), admMsg('Продано', 'Sotilgan', 'Sold'), admMsg('Себестоимость', 'Tannarx', 'Cost'), admMsg('Цена', 'Narx', 'Price')];
  const rows = [];
  state.allProducts.forEach(p => {
    const pName = getLoc(p, 'name'), typeL = isAccessoryProduct(p) ? admMsg('Аксессуар', 'Aksessuar', 'Accessory') : admMsg('Обувь', 'Oyoq kiyim', 'Footwear');
    const unit = getUnitLabel(p, l), cost = isOwner ? (Number(p.cost_price) || 0) : '', sell = Number(p.price) || 0;
    const pVars = (state.productVariants || []).filter(v => v.product_id === p.id);
    pVars.forEach(v => {
      const c = (state.productColors || []).find(x => x.id === v.color_id);
      rows.push([pName, typeL, p.article || '', getColorName(c), formatSizeDisplay(v.size, p) || '—', unit, Number(v.physical_qty) || 0, Number(v.sold_qty) || 0, cost, sell]);
    });
  });
  if (!rows.length) { showToast(admMsg('Нет данных для экспорта', 'Eksport uchun ma’lumot yo‘q', 'No data to export')); return; }
  triggerCsv(`cabani-warehouse-${todayStamp()}.csv`, headers, rows);
  showToast(t('savedSuccess'));
}

async function exportOrdersCsv() {
  if (!state.orders.length) await loadAdminOrders();
  const isOwner = state.adminRole === 'owner', l = state.lang || 'ru';
  const headers = [admMsg('Дата и время', 'Sana va vaqt', 'Date & Time'), admMsg('Товар', 'Mahsulot', 'Product'), admMsg('Артикул', 'Artikul', 'Article'), admMsg('Цвет / Размер', 'Rang / Razmer', 'Spec'), admMsg('Кол-во', 'Miqdor', 'Qty'), admMsg('Ед.', 'Birlik', 'Unit'), admMsg('Цена', 'Narx', 'Price'), admMsg('Сумма', 'Jami', 'Total'), admMsg('Прибыль', 'Foyda', 'Profit'), admMsg('Источник', 'Manba', 'Source'), admMsg('Статус', 'Holat', 'Status'), admMsg('Оплата', 'To‘lov', 'Payment'), admMsg('Админ', 'Admin', 'Admin')];
  const rows = state.orders.map(o => {
    const p = (state.allProducts || []).find(x => x.id === o.product_id), qty = Math.max(1, Number(o.qty) || 1), price = Number(o.price) || 0;
    const unit = getUnitLabel(p || (isNoSizeToken(String(o.selected_size || '').split('|')[0]) ? 'accessory' : 'shoes'), l);
    return [formatDateTimeFull(o.created_at), o.product_name || '—', o.article || '', formatOrderSpecClean(o.selected_size, o.color_name, p), qty, unit, price, price * qty, isOwner ? (Number(o.profit) || 0) : '', o.source === 'offline' ? 'Offline' : 'Online', o.status || '', o.payment_status || '', o.confirmed_by || ''];
  });
  if (!rows.length) { showToast(admMsg('Список заказов пуст', 'Buyurtmalar bo‘sh', 'No orders')); return; }
  triggerCsv(`cabani-orders-${todayStamp()}.csv`, headers, rows);
  showToast(t('savedSuccess'));
}

// ================= 13. ADMIN CHAT (100% DB-RPC, NO LOCALSTORAGE) & PURCHASE OFFERS =================
function startAdminChatPolling() {
  registerV31Interval('adminChatPoll', () => {
    if (document.getElementById('adm-tab-chat')?.classList.contains('active')) {
      loadAdminChatThreads(true);
      if (state.adminActiveThreadId) loadAdminChatMessages(state.adminActiveThreadId);
    }
  }, 4500);
}
function stopAdminChatPolling() {
  if (ActiveTimers.adminChatPoll) { clearInterval(ActiveTimers.adminChatPoll); delete ActiveTimers.adminChatPoll; }
}

async function loadAdminChatThreads(silent = false) {
  const { data } = await db.from('chat_threads').select('*').order('updated_at', { ascending: false }).limit(80);
  state.adminChatThreads = (data || []).filter(th => th.admin_hidden !== true);

  const totalUnread = state.adminChatThreads.reduce((s, x) => s + (Number(x.unread_by_admin) || 0), 0);
  const badge = document.getElementById('adminChatUnreadBadge');
  if (badge) { badge.textContent = totalUnread; badge.style.display = totalUnread > 0 ? 'inline-block' : 'none'; }

  const listEl = document.getElementById('admChatThreadsList'); if (!listEl) return;
  if (!state.adminChatThreads.length) {
    listEl.innerHTML = `<p class="form-hint" style="padding:12px;">${admMsg('Пока нет активных чатов', 'Hali faol chatlar yo‘q', 'No active chats yet')}</p>`;
    return;
  }
  const defName = admMsg('Клиент', 'Mijoz', 'Customer');
  const delTitle = admMsg('Очистить чат у админов', 'Chatni adminlardan tozalash', 'Clear chat for admins');

  listEl.innerHTML = state.adminChatThreads.map(th => {
    const active = state.adminActiveThreadId === th.device_id;
    const safeName = escapeHtml(th.customer_name || defName).replace(/'/g, "\\'");
    return `
      <div class="adm-thread-item ${active ? 'active' : ''}" onclick="openAdminChatThread('${escapeHtml(th.device_id)}')">
        <div style="min-width:0;flex:1;">
          <div style="font-size:13px;font-weight:700;">👤 ${escapeHtml(th.customer_name || defName)} <span style="font-size:10.5px;color:var(--text-muted);">(${(th.customer_lang || 'ru').toUpperCase()})</span></div>
          <div style="font-size:11.5px;color:var(--text-secondary);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${escapeHtml(th.last_message || '—')}</div>
        </div>
        <div style="display:flex;align-items:center;gap:8px;flex-shrink:0;">
          ${th.unread_by_admin > 0 ? `<span style="background:var(--danger);color:#fff;padding:1px 6px;border-radius:99px;font-size:11px;font-weight:700;">${th.unread_by_admin}</span>` : ''}
          <span style="font-size:10.5px;color:var(--text-muted);">${formatDateTimeFull(th.updated_at)}</span>
          <button type="button" class="btn-mini danger" style="padding:5px 9px;" title="${delTitle}" onclick="event.stopPropagation();clearSingleChatForAdmin('${escapeHtml(th.device_id)}','${safeName}')">🗑</button>
        </div>
      </div>`;
  }).join('');

  if (!silent && !state.adminActiveThreadId && state.adminChatThreads.length > 0) openAdminChatThread(state.adminChatThreads[0].device_id);
}

async function loadAdminChatMessages(deviceId) {
  if (!deviceId) return;
  const { data } = await db.from('chat_messages').select('*').eq('device_id', deviceId).order('created_at', { ascending: true });
  state.adminActiveChatMsgs = data || [];
  const th = (state.adminChatThreads || []).find(x => x.device_id === deviceId);
  await renderCustomerChatMessages(document.getElementById('admChatMessagesBox'), state.adminActiveChatMsgs, 'admin', th?.admin_cleared_at || null);
}

async function openAdminChatThread(deviceId) {
  state.adminActiveThreadId = deviceId;
  const th = (state.adminChatThreads || []).find(x => x.device_id === deviceId), hdr = document.getElementById('admChatActiveHeader');
  if (hdr && th) {
    const cleanPh = String(th.customer_phone || '').replace(/\D/g, '');
    const custOrds = (state.orders || []).filter(o => o.device_id === deviceId || (cleanPh.length >= 9 && String(o.customer_phone || '').replace(/\D/g, '') === cleanPh));
    const addr = th.customer_address || custOrds.find(o => o.customer_address)?.customer_address || '';
    hdr.innerHTML = `<div class="adm-chat-profile-bar"><div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:6px;"><span>👤 <strong>${escapeHtml(th.customer_name || admMsg('Клиент', 'Mijoz', 'Customer'))}</strong> ${th.customer_phone ? `• 📞 <a href="tel:${escapeHtml(th.customer_phone)}">${escapeHtml(th.customer_phone)}</a>` : ''}</span><span class="admin-badge">🌐 ${(th.customer_lang || 'ru').toUpperCase()} • 🛍 ${admMsg('Заказов', 'Buyurtmalari', 'Orders')}: ${custOrds.length}</span></div>${addr ? `<div style="color:var(--text-primary);">📍 <strong>${escapeHtml(addr)}</strong></div>` : ''}</div>`;
  }
  await db.from('chat_threads').update({ unread_by_admin: 0 }).eq('device_id', deviceId).then(() => {}, () => {});
  await loadAdminChatMessages(deviceId);
  await loadAdminChatThreads(true);
  startAdminChatPolling();
}

async function sendAdminChatReply() {
  if (!state.adminActiveThreadId) return;
  const inp = document.getElementById('admChatReplyInput'), txt = (inp?.value || '').trim();
  if (!txt) return;
  inp.value = '';
  await pushAutomatedChatNotice(state.adminActiveThreadId, 'admin', state.currentAdminName || 'Admin', txt, null);
  await loadAdminChatMessages(state.adminActiveThreadId);
  await loadAdminChatThreads(true);
}

async function clearSingleChatForAdmin(deviceId, custName) {
  if (!deviceId) return;
  if (!confirm(admMsg(`Очистить чат с «${custName}» из списка админов? (У клиента история сохранится)`, `«${custName}» chatini admin ro‘yxatidan tozalaysizmi? (Mijozda saqlanib qoladi)`, `Clear chat with "${custName}" for admins? (Customer keeps their history)`))) return;
  const { error } = await db.rpc('admin_clear_chat_thread', { p_device_id: deviceId });
  if (error) await db.from('chat_threads').update({ admin_hidden: true, admin_cleared_at: new Date().toISOString(), unread_by_admin: 0 }).eq('device_id', deviceId);
  if (state.adminActiveThreadId === deviceId) {
    state.adminActiveThreadId = null;
    const b = document.getElementById('admChatMessagesBox'); if (b) b.innerHTML = '';
    const h = document.getElementById('admChatActiveHeader'); if (h) h.innerHTML = '—';
  }
  await loadAdminChatThreads(false);
  showToast(t('deletedSuccess'));
}

async function clearAllChatsForAdmin() {
  if (!state.adminChatThreads?.length) return;
  if (!confirm(admMsg('Очистить все чаты из списка админов? (У клиентов история сохранится)', 'Barcha chatlarni admin ro‘yxatidan tozalaysizmi? (Mijozlarda saqlanib qoladi)', 'Clear all chats for admins? (Customers keep their history)'))) return;
  const { error } = await db.rpc('admin_clear_all_chat_threads');
  if (error) await db.from('chat_threads').update({ admin_hidden: true, admin_cleared_at: new Date().toISOString(), unread_by_admin: 0 }).neq('device_id', '');
  state.adminActiveThreadId = null;
  const b = document.getElementById('admChatMessagesBox'); if (b) b.innerHTML = '';
  const h = document.getElementById('admChatActiveHeader'); if (h) h.innerHTML = '—';
  await loadAdminChatThreads(true);
  showToast(t('deletedSuccess'));
}

function sendAdminPurchaseOffer() {
  if (!state.adminActiveThreadId) { showToast(admMsg('Сначала выберите чат клиента!', 'Avval mijoz chatini tanlang!', 'Select a customer chat first!')); return; }
  if (!state.allProducts?.length) return;
  const prodSel = document.getElementById('admOfferProdSel');
  if (prodSel) prodSel.innerHTML = state.allProducts.map(p => `<option value="${p.id}">${escapeHtml(getLoc(p, 'name'))} ${p.article ? `(${escapeHtml(p.article)})` : ''}</option>`).join('');
  const lastCard = [...(state.adminActiveChatMsgs || [])].reverse().find(m => m.product_card?.productId || m.product_card?.id);
  if (lastCard && prodSel) { const pid = lastCard.product_card.productId || lastCard.product_card.id; if (state.allProducts.some(x => x.id === pid)) prodSel.value = pid; }
  const qInp = document.getElementById('admOfferQtyInp'); if (qInp) qInp.value = '1';
  const tInp = document.getElementById('admOfferTextInp');
  if (tInp) tInp.value = admMsg('Эта модель в наличии! Оформим заказ?', 'Ushbu model mavjud! Xaridni tasdiqlaysizmi?', 'This model is available! Would you like to order?');
  onAdmOfferProdChange();
  document.getElementById('admOfferPickerModal')?.classList.add('open');
}
function closeAdminOfferModal() { document.getElementById('admOfferPickerModal')?.classList.remove('open'); }

function onAdmOfferProdChange() {
  const pid = document.getElementById('admOfferProdSel')?.value, p = (state.allProducts || []).find(x => x.id === pid);
  if (!p) return;
  const prInp = document.getElementById('admOfferPriceInp'); if (prInp) prInp.value = Number(p.price) || 0;
  const prLbl = document.getElementById('admOfferPriceLabel');
  if (prLbl) prLbl.textContent = isAccessoryProduct(p) ? admMsg('💰 Цена за 1 шт. (сум)', '💰 1 dona narxi (so‘m)', '💰 Price per pc (UZS)') : admMsg('💰 Цена за 1 пару (сум)', '💰 1 juft narxi (so‘m)', '💰 Price per pair (UZS)');
  const cols = getProductColorsFor(p), cSel = document.getElementById('admOfferColSel');
  if (cSel) cSel.innerHTML = cols.length ? cols.map(c => `<option value="${escapeHtml(c.id || '')}">${escapeHtml(getColorName(c))}</option>`).join('') : '<option value="">—</option>';
  onAdmOfferColChange();
}

function onAdmOfferColChange() {
  const pid = document.getElementById('admOfferProdSel')?.value, colId = document.getElementById('admOfferColSel')?.value || '';
  const p = (state.allProducts || []).find(x => x.id === pid), szGrp = document.getElementById('admOfferSizeGroup'), szSel = document.getElementById('admOfferSizeSel');
  if (!p || !szSel) return;
  if (isUnsizedAccessory(p)) {
    if (szGrp) szGrp.style.display = 'none';
    szSel.innerHTML = `<option value="${ONE_SIZE_TOKEN}">—</option>`; szSel.value = ONE_SIZE_TOKEN;
  } else {
    if (szGrp) szGrp.style.display = '';
    const vars = getVariantsFor(pid, colId || null);
    const szList = vars.length ? vars.map(v => String(v.size)) : (p.sizes?.length ? p.sizes.map(String) : (isAccessoryProduct(p) ? ACC_SIZES_PRESET : ALL_SIZES.map(String)));
    szSel.innerHTML = [...new Set(szList.filter(s => !isNoSizeToken(s)))].sort((a, b) => Number(a) - Number(b)).map(s => `<option value="${escapeHtml(s)}">${escapeHtml(s)}</option>`).join('');
  }
}

async function confirmSendAdminOffer() {
  const tid = state.adminActiveThreadId, pid = document.getElementById('admOfferProdSel')?.value, p = (state.allProducts || []).find(x => x.id === pid);
  if (!tid || !p) return;
  const unsized = isUnsizedAccessory(p), colId = document.getElementById('admOfferColSel')?.value || null;
  const colName = document.getElementById('admOfferColSel')?.selectedOptions?.[0]?.textContent || '';
  const offerCard = {
    type: 'purchase_offer', productType: getProductMeta(p).product_type, status: 'pending',
    id: p.id, productId: p.id, title: p.name_ru || p.name_uz || 'CABANI', title_uz: p.name_uz || p.name_ru || 'CABANI',
    article: p.article || '', colorId: colId, color: colName === '—' ? '' : colName,
    size: unsized ? '' : formatSizeDisplay(document.getElementById('admOfferSizeSel')?.value || '', p),
    qty: Math.max(1, parseInt(document.getElementById('admOfferQtyInp')?.value, 10) || 1),
    price: Number(document.getElementById('admOfferPriceInp')?.value) || Number(p.price) || 0,
    photo: getExactColorPhotoUrl(p, colId, colName)
  };
  await pushAutomatedChatNotice(tid, 'admin', state.currentAdminName || 'Admin', (document.getElementById('admOfferTextInp')?.value || '').trim() || '🛍 Offer', offerCard);
  closeAdminOfferModal(); await loadAdminChatMessages(tid); await loadAdminChatThreads(true); showToast(t('savedSuccess'));
}

// ============================================================================
// CABANI SHOES — 4_admin_panel.js (v5 Clean Architecture — 5/5-QISM / YAKUNIY)
// ============================================================================

// ================= 14. COMMENTS MODERATION =================
function renderAdminCommentsControls() {
  const glob = document.getElementById('admGlobalCommentsToggle'); if (glob) glob.checked = state.settings.comments_enabled !== false;
  const catM = document.getElementById('admCatCommentsList'); if (!catM) return;
  catM.innerHTML = (state.categories || []).map(c => `<button type="button" class="btn-mini ${c.comments_enabled !== false ? 'success' : 'danger'}" onclick="toggleCategoryComments('${c.id}',${c.comments_enabled === false})">${c.comments_enabled !== false ? '💬' : '🚫'} ${escapeHtml(getLoc(c, 'name'))}</button>`).join('');
}
async function toggleGlobalComments(en) {
  if (state.adminRole !== 'owner') { const el = document.getElementById('admGlobalCommentsToggle'); if (el) el.checked = !en; await submitPendingApproval('toggle_global_comments', 'site_settings', null, '💬 Global reviews', { comments_enabled: en }); return; }
  await db.from('site_settings').upsert([{ id: 1, comments_enabled: en }]); state.settings.comments_enabled = en; showToast(t('savedSuccess'));
}
async function toggleCategoryComments(catId, en) {
  if (state.adminRole !== 'owner') { await submitPendingApproval('toggle_category_comments', 'categories', catId, '💬 Category reviews', { id: catId, comments_enabled: en }); return; }
  await db.from('categories').update({ comments_enabled: en }).eq('id', catId); await fetchStorefrontData(); renderAdminCommentsControls(); showToast(t('savedSuccess'));
}
async function loadAdminComments() {
  renderAdminCommentsControls();
  const { data } = await db.from('product_comments').select('*').order('created_at', { ascending: false }).limit(100);
  state.adminComments = data || []; renderAdminComments();
}
function renderAdminComments() {
  const m = document.getElementById('adminCommentsList'); if (!m) return;
  const q = (document.getElementById('admCmtSearch')?.value || '').trim().toLowerCase();
  const list = (state.adminComments || []).filter(c => !q || `${c.author_name} ${c.product_name || ''} ${c.comment_text}`.toLowerCase().includes(q));
  if (!list.length) { m.innerHTML = `<p class="form-hint" style="text-align:center;padding:18px;">${admMsg('Пока нет отзывов', 'Hali izohlar yo‘q', 'No reviews yet')}</p>`; return; }
  m.innerHTML = list.map(c => `<div class="admin-item-row">${c.image_url ? `<div class="admin-item-thumb"><a href="${escapeHtml(c.image_url)}" target="_blank"><img src="${escapeHtml(c.image_url)}" alt="" /></a></div>` : ''}<div class="admin-item-info"><div class="admin-item-title">${escapeHtml(c.author_name)} <span style="color:var(--accent-gold);font-size:11.5px;">• ${escapeHtml(c.product_name || '')}</span></div><div class="admin-item-sub" id="adm-cmt-txt-${c.id}">${escapeHtml(c.comment_text)}</div><div style="font-size:11px;color:var(--text-muted);">${formatDateTimeFull(c.created_at)}</div></div><div class="admin-item-actions"><button type="button" class="btn-mini" onclick="editCommentItem('${c.id}',true)">✏️</button><button type="button" class="btn-mini danger" onclick="deleteCommentItem('${c.id}','${escapeHtml(c.image_url || '')}',true)">🗑</button></div></div>`).join('');
}

// ================= 15. OWNER CONTROL CENTER (DB-RPC DELETE + EXACT STOCK UNDO) =================
async function logAdminAudit(actionType, targetTable, targetId, summary, beforeData = null, afterData = null) {
  try {
    const r = await db.rpc('log_admin_action', {
      p_admin_id: state.adminUser?.id ? String(state.adminUser.id) : '', p_admin_name: state.currentAdminName || 'Admin',
      p_admin_role: state.adminRole || 'manager', p_action_type: actionType, p_target_table: targetTable || '',
      p_target_id: targetId ? String(targetId) : '', p_summary: summary || actionType, p_before: beforeData, p_after: afterData
    });
    if (r.error) await db.from('admin_audit_logs').insert([{ admin_id: state.adminUser?.id || null, admin_name: state.currentAdminName || 'Admin', admin_role: state.adminRole || 'manager', action_type: actionType, target_table: targetTable, target_id: targetId ? String(targetId) : null, summary, before_data: beforeData, after_data: afterData }]).then(() => {}, () => {});
  } catch (_) {}
}

function updateControlBadge() {
  const badge = document.getElementById('controlNotifBadge'); if (!badge) return;
  const dayAgo = Date.now() - 86400000;
  const cnt = (state.auditLogs || []).filter(l => new Date(l.created_at).getTime() > dayAgo && !l.is_reverted).length;
  badge.textContent = cnt;
  badge.style.display = cnt > 0 ? 'inline-block' : 'none';
}

async function loadControlCenter() {
  if (state.adminRole !== 'owner') return;
  let logs = [];
  try {
    const r = await db.rpc('owner_list_audit_logs');
    if (!r.error && Array.isArray(r.data)) logs = r.data;
    else { const tbl = await db.from('admin_audit_logs').select('*').order('created_at', { ascending: false }).limit(150); if (Array.isArray(tbl.data)) logs = tbl.data; }
  } catch (_) {}
  state.auditLogs = logs;
  await Promise.all([loadAdminOrders(), loadStockMovements()]);
  updateControlBadge();

  const fSel = document.getElementById('ctrlFilterAdmin');
  if (fSel) {
    const cur = fSel.value, names = [...new Set(logs.map(l => l.admin_name).filter(Boolean))];
    fSel.innerHTML = `<option value="">${t('ctrlAllAdmins')}</option>` + names.map(n => `<option value="${escapeHtml(n)}">${escapeHtml(n)}</option>`).join('');
    fSel.value = cur;
  }
  renderControlScorecards(); renderControlAuditLogs();
}

function renderControlScorecards() {
  const mount = document.getElementById('ctrlAdminScorecards'); if (!mount) return;
  const map = {}, ensure = (n) => { const k = n || 'Admin'; if (!map[k]) map[k] = { onQ: 0, onR: 0, offQ: 0, offR: 0, prof: 0, added: 0, restocks: 0 }; return map[k]; };
  (state.orders || []).filter(o => o.status === 'sold').forEach(o => {
    const st = ensure(o.confirmed_by), q = Math.max(1, Number(o.qty || 1)), r = Number(o.price || 0) * q;
    if (o.source === 'offline') { st.offQ += q; st.offR += r; } else { st.onQ += q; st.onR += r; }
    st.prof += Number(o.profit || 0);
  });
  (state.auditLogs || []).filter(l => !l.is_reverted).forEach(l => {
    const st = ensure(l.admin_name);
    if (l.action_type === 'create_product') st.added++;
    if (l.action_type === 'restock') st.restocks++;
  });
  const entries = Object.entries(map), cur = t('currency');
  if (!entries.length) { mount.innerHTML = `<p class="form-hint" style="text-align:center;padding:12px;">${admMsg('Активность админов пока не зафиксирована', 'Hali admin faoliyati qayd etilmagan', 'No admin activity yet')}</p>`; return; }
  mount.innerHTML = entries.map(([name, st]) => `<div class="admin-item-row"><div class="admin-item-info"><div class="admin-item-title">👤 ${escapeHtml(name)}</div><div class="admin-item-sub">🌐 ${admMsg('Онлайн', 'Onlayn', 'Online')}: <strong>${st.onQ}</strong> (${st.onR.toLocaleString('ru-RU')} ${cur}) • 🏪 ${admMsg('Офлайн', 'Oflayn', 'Offline')}: <strong>${st.offQ}</strong> (${st.offR.toLocaleString('ru-RU')} ${cur})</div><div class="admin-item-sub">👟 ${admMsg('Добавлено', 'Qo‘shgan', 'Added')}: <strong>${st.added}</strong> • 📥 ${admMsg('Приходов', 'Kirimlar', 'Restocks')}: <strong>${st.restocks}</strong> • 📈 ${admMsg('Прибыль', 'Sof foyda', 'Profit')}: <strong style="color:var(--success);">+${st.prof.toLocaleString('ru-RU')} ${cur}</strong></div></div></div>`).join('');
}

function getFilteredAuditLogs() {
  const fA = document.getElementById('ctrlFilterAdmin')?.value || '', fT = document.getElementById('ctrlFilterType')?.value || '';
  return (state.auditLogs || []).filter(l => {
    if (fA && l.admin_name !== fA) return false;
    if (fT === 'product' && !['create_product', 'update_product', 'delete_product'].includes(l.action_type)) return false;
    if (fT === 'stock' && !['offline_sale', 'restock', 'order_status', 'order_decision'].includes(l.action_type)) return false;
    if (fT === 'other' && ['create_product', 'update_product', 'delete_product', 'offline_sale', 'restock', 'order_status', 'order_decision'].includes(l.action_type)) return false;
    return true;
  });
}

function renderControlAuditLogs() {
  const mount = document.getElementById('ctrlAuditLogsList'); if (!mount) return;
  const list = getFilteredAuditLogs();
  if (!list.length) { mount.innerHTML = `<p class="form-hint" style="text-align:center;padding:16px;">${admMsg('История пуста', 'Tarix bo‘sh', 'History is empty')}</p>`; return; }
  const undoLbl = admMsg('↩️ Вернуть как было', '↩️ Asl holiga qaytarish', '↩️ Undo');
  const revTag = admMsg('↩️ Отменено', '↩️ Qaytarilgan', '↩️ Reverted');
  const revertable = ['create_product', 'update_product', 'delete_product', 'offline_sale', 'restock', 'order_status', 'order_decision', 'update_category', 'delete_category', 'update_banner', 'delete_banner', 'bulk_discount'];
  mount.innerHTML = list.map(l => `
    <div class="admin-item-row" style="opacity:${l.is_reverted ? '0.55' : '1'};">
      <div class="admin-item-info">
        <div class="admin-item-title">${escapeHtml(l.summary || l.action_type)} ${l.is_reverted ? `<span class="admin-badge" style="background:var(--danger-soft);color:var(--danger);">${revTag}</span>` : ''}</div>
        <div class="admin-item-sub">👤 <strong>${escapeHtml(l.admin_name || 'Admin')}</strong> (${l.admin_role === 'owner' ? admMsg('Главный админ', 'Bosh admin', 'Owner') : admMsg('Помощник', 'Yordamchi', 'Assistant')}) • 🕒 ${formatDateTimeFull(l.created_at)}</div>
      </div>
      <div class="admin-item-actions">
        ${!l.is_reverted && revertable.includes(l.action_type) ? `<button type="button" class="btn-mini danger" onclick="revertAuditAction('${l.id}')">${undoLbl}</button>` : ''}
        <button type="button" class="btn-mini" onclick="deleteSingleAuditLog('${l.id}')">🗑</button>
      </div>
    </div>`).join('');
}

async function deleteSingleAuditLog(logId) {
  if (state.adminRole !== 'owner' || !logId) return;
  if (!confirm(admMsg('Удалить эту запись из базы?', 'Ushbu yozuvni bazadan o‘chirasizmi?', 'Delete this log from database?'))) return;
  const { error } = await db.rpc('owner_delete_audit_logs', { p_ids: [String(logId)] });
  if (error) await db.from('admin_audit_logs').delete().eq('id', logId);
  state.auditLogs = (state.auditLogs || []).filter(l => String(l.id) !== String(logId));
  updateControlBadge(); renderControlAuditLogs(); showToast(t('deletedSuccess'));
}

async function clearControlAuditLogs(filteredOnly = false) {
  if (state.adminRole !== 'owner') return;
  const targets = filteredOnly ? getFilteredAuditLogs() : [...(state.auditLogs || [])];
  if (!targets.length) return;
  if (!confirm(admMsg(`Удалить записи (${targets.length}) навсегда из базы?`, `${targets.length} ta yozuvni bazadan butunlay o‘chirasizmi?`, `Permanently delete ${targets.length} logs from database?`))) return;
  const ids = targets.map(x => String(x.id));
  const { error } = await db.rpc('owner_delete_audit_logs', { p_ids: filteredOnly ? ids : null });
  if (error) await db.from('admin_audit_logs').delete().in('id', ids);
  const idSet = new Set(ids);
  state.auditLogs = filteredOnly ? (state.auditLogs || []).filter(l => !idSet.has(String(l.id))) : [];
  updateControlBadge(); renderControlAuditLogs(); showToast(t('deletedSuccess'));
}

async function revertAuditAction(logId) {
  if (state.adminRole !== 'owner') return;
  const log = (state.auditLogs || []).find(x => String(x.id) === String(logId));
  if (!log) return;
  if (!confirm(admMsg('Отменить это действие в 1 клик?', 'Ushbu harakatni 1 klikda asl holiga qaytarmoqchimisiz?', 'Revert this action in 1 click?'))) return;

  if ((log.action_type === 'offline_sale' || log.action_type === 'restock') && log.before_data) {
    const bd = log.before_data, pid = bd.product_id || log.target_id, qty = Math.max(1, Number(bd.qty || log.after_data?.qty || 1));
    const delta = log.action_type === 'offline_sale' ? qty : -qty;
    const inv = await applyInventoryDeltaToProduct(pid, bd.color_id || bd.color_name, bd.size, delta, log.action_type === 'offline_sale' ? 'undo_sale' : 'undo_restock', null, 'Owner Undo');
    if (!inv.ok) { showToast('❌ ' + inv.error); return; }
    if (log.action_type === 'offline_sale' && bd.order_id) await db.from('orders').delete().eq('id', bd.order_id).then(() => {}, () => {});
    await db.from('admin_audit_logs').update({ is_reverted: true }).eq('id', logId);
    await fetchStorefrontData(); await Promise.all([loadAdminOrders(), loadStockMovements(), loadControlCenter()]);
    renderAllAdminViews(); renderWarehouseAll(); renderProducts(); showToast(t('savedSuccess')); return;
  }

  if ((log.action_type === 'order_decision' || log.action_type === 'order_status') && log.target_id) {
    const prevSt = log.before_data?.prev_status || 'new';
    const itemIds = Array.isArray(log.before_data?.item_ids) && log.before_data.item_ids.length ? log.before_data.item_ids : [log.target_id];
    for (const oid of itemIds) {
      const ord = (state.orders || []).find(o => String(o.id) === String(oid));
      const prevPr = Number(log.before_data?.prev_price) || Number(ord?.price) || 0;
      if (((ord && ord.status === 'sold') || log.after_data?.status === 'sold') && prevSt !== 'sold' && ord) {
        await applyInventoryDeltaToProduct(ord.product_id, ord.color_name || ord.color_id, ord.selected_size, Math.max(1, Number(ord.qty) || 1), 'order_cancel_return', prevPr, 'Owner order revert');
      }
      const nextPay = prevSt === 'sold' ? 'paid' : prevSt === 'cancelled' ? 'rejected' : 'unpaid';
      await persistSingleOrderUpdate(oid, prevSt, prevPr, 0, state.currentAdminName || 'Owner', 'Reverted', nextPay);
    }
    await db.from('admin_audit_logs').update({ is_reverted: true }).eq('id', logId);
    const firstOrd = (state.orders || []).find(o => String(o.id) === String(itemIds[0]));
    if (firstOrd?.device_id) {
      const { data: th } = await db.from('chat_threads').select('customer_lang').eq('device_id', firstOrd.device_id).maybeSingle();
      const T = getOrderChatNoticeTemplates(th?.customer_lang || 'ru');
      await pushAutomatedChatNotice(firstOrd.device_id, 'admin', state.currentAdminName || 'CABANI SHOES', T.reverted(firstOrd.product_name || 'CABANI', formatOrderSpecClean(firstOrd.selected_size, firstOrd.color_name, null)), null);
    }
    await fetchStorefrontData(); await Promise.all([loadAdminOrders(), loadStockMovements(), loadControlCenter()]);
    renderAllAdminViews(); renderWarehouseAll(); renderProducts(); showToast(t('savedSuccess')); return;
  }

  if (log.action_type === 'bulk_discount') {
    const items = log.before_data?.items;
    if (!Array.isArray(items) || !items.length) { showToast('❌ No snapshot'); return; }
    for (const it of items) await db.from('products').update({ price: it.price, old_price: it.old_price, discount_percent: it.discount_percent, is_marketing_discount: it.is_marketing_discount }).eq('id', it.id);
    await db.from('admin_audit_logs').update({ is_reverted: true }).eq('id', logId);
    await fetchStorefrontData(); await loadControlCenter(); renderAllAdminViews(); showToast(t('savedSuccess')); return;
  }

  const { data, error } = await db.rpc('owner_revert_audit_log', { p_log_id: logId });
  if (error || (data && !data.ok)) { showToast('❌ ' + (error?.message || data?.error || 'Revert')); return; }
  await fetchStorefrontData(); await loadControlCenter(); renderAllAdminViews(); showToast(t('savedSuccess'));
}

// ================= 16. PENDING APPROVALS & ADMINS MANAGEMENT =================
async function submitPendingApproval(actionType, targetTable, targetId, summary, payload) {
  const { error } = await db.from('pending_changes').insert([{ action_type: actionType, target_table: targetTable, target_id: targetId || null, title_summary: summary, payload, submitted_by: state.adminUser?.id || null, submitted_by_name: state.currentAdminName || 'Admin', status: 'pending' }]);
  if (error) { showToast('❌ ' + error.message); return false; }
  showToast(admMsg('⏳ Отправлено Главному админу на подтверждение!', '⏳ Bosh Admin tasdiqlashiga yuborildi!', '⏳ Sent to Owner for approval!'));
  return true;
}

async function loadPendingChanges() {
  if (state.adminRole !== 'owner') return;
  const { data } = await db.from('pending_changes').select('*').eq('status', 'pending').order('created_at', { ascending: false });
  state.pendingChanges = data || [];
  const badge = document.getElementById('pendingCountBadge');
  if (badge) { badge.textContent = state.pendingChanges.length; badge.style.display = state.pendingChanges.length > 0 ? 'inline-block' : 'none'; }
  renderPendingChanges();
}

function renderPendingChanges() {
  const mount = document.getElementById('adminPendingList'); if (!mount) return;
  if (!state.pendingChanges?.length) { mount.innerHTML = `<p class="form-hint" style="text-align:center;padding:18px;">${admMsg('Нет ожидающих подтверждения изменений ✅', 'Tasdiqlash kutayotgan o‘zgarishlar yo‘q ✅', 'No pending approvals ✅')}</p>`; return; }
  mount.innerHTML = state.pendingChanges.map(item => `<div class="admin-item-row"><div class="admin-item-info"><div class="admin-item-title">${escapeHtml(item.title_summary)}</div><div class="admin-item-sub">👤 ${escapeHtml(item.submitted_by_name || 'Manager')} • 🕒 ${formatDateTimeFull(item.created_at)}</div></div><div class="admin-item-actions"><button type="button" class="btn-mini success" onclick="reviewPendingChange('${item.id}','approved')">✅ ${admMsg('Подтвердить', 'Tasdiqlash', 'Approve')}</button><button type="button" class="btn-mini danger" onclick="reviewPendingChange('${item.id}','rejected')">❌ ${admMsg('Отклонить', 'Rad etish', 'Reject')}</button></div></div>`).join('');
}

async function reviewPendingChange(id, decision) {
  if (state.adminRole !== 'owner') return;
  const item = (state.pendingChanges || []).find(x => x.id === id); if (!item) return;
  try {
    if (decision === 'approved') {
      const p = item.payload || {}, act = item.action_type;
      if (act === 'create_category') await db.from('categories').insert([p]);
      else if (act === 'update_category') await db.from('categories').update(p).eq('id', item.target_id);
      else if (act === 'delete_category') await db.from('categories').delete().eq('id', item.target_id);
      else if (act === 'reorder_category') await Promise.all([db.from('categories').update({ sort_order: p.orderB }).eq('id', p.idA), db.from('categories').update({ sort_order: p.orderA }).eq('id', p.idB)]);
      else if (act === 'create_banner') await db.from('banners').insert([p]);
      else if (act === 'update_banner') await db.from('banners').update(p).eq('id', item.target_id);
      else if (act === 'toggle_banner') await db.from('banners').update({ is_active: p.is_active }).eq('id', item.target_id);
      else if (act === 'delete_banner') await db.from('banners').delete().eq('id', item.target_id);
      else if (act === 'toggle_banner_autoplay') await db.from('site_settings').upsert([{ id: 1, banner_autoplay: p.banner_autoplay }]);
      else if (act === 'toggle_global_comments') await db.from('site_settings').upsert([{ id: 1, comments_enabled: p.comments_enabled }]);
      else if (act === 'toggle_category_comments') await db.from('categories').update({ comments_enabled: p.comments_enabled }).eq('id', item.target_id);
      else if (act === 'set_discount_min_percent') await db.from('site_settings').upsert([{ id: 1, discounts_min_percent: p.discounts_min_percent }]);
      else if (act === 'delete_product') await db.from('products').delete().eq('id', item.target_id);
      else if (act === 'bulk_discount') await executeBulkDiscountInternal(p.cat_id || '', Number(p.percent) || 0, p.mode || 'marketing', true);
    }
    await db.from('pending_changes').update({ status: decision, reviewed_by: state.adminUser?.id || null, reviewed_at: new Date().toISOString() }).eq('id', id);
    await fetchStorefrontData(); await loadPendingChanges(); renderAllAdminViews(); showToast(t('savedSuccess'));
  } catch (e) { showToast('❌ ' + (e.message || e)); }
}

function formatAdminIdent(a) { const em = String(a.email || '').trim().toLowerCase(); return (em && !em.endsWith('@cabani.local')) ? em : (a.login_name || em.replace(/@cabani\.local$/i, '')); }

async function loadManagedAdmins() {
  if (state.adminRole !== 'owner') return;
  const map = new Map();
  try { const r = await db.rpc('owner_list_admins'); if (!r.error && Array.isArray(r.data)) r.data.forEach(x => map.set(String(x.user_id), x)); } catch (_) {}
  try { const r2 = await db.from('admin_users').select('*').order('created_at', { ascending: true }); if (!r2.error && Array.isArray(r2.data)) r2.data.forEach(x => map.set(String(x.user_id), { ...(map.get(String(x.user_id)) || {}), ...x })); } catch (_) {}
  state.managedAdmins = Array.from(map.values());
  renderManagedAdmins();
}

function renderManagedAdmins() {
  const mount = document.getElementById('managedAdminsList'), badge = document.getElementById('adminsTotalBadge');
  if (!mount) return;
  const actCnt = state.managedAdmins.filter(a => a.is_active === true).length;
  if (badge) badge.textContent = admMsg(`Всего: ${state.managedAdmins.length} (Активных: ${actCnt})`, `Jami: ${state.managedAdmins.length} (Faol: ${actCnt})`, `Total: ${state.managedAdmins.length} (Active: ${actCnt})`);
  if (!state.managedAdmins.length) { mount.innerHTML = `<p class="form-hint" style="text-align:center;padding:16px;">—</p>`; return; }
  mount.innerHTML = state.managedAdmins.map(a => {
    const ident = formatAdminIdent(a), isSelf = state.adminUser?.id === a.user_id, active = a.is_active === true;
    const roleL = a.role === 'owner' ? admMsg('Главный админ', 'Bosh admin', 'Owner') : admMsg('Помощник', 'Yordamchi', 'Assistant');
    return `<div class="admin-item-row" style="opacity:${active ? '1' : '0.55'};"><div class="admin-item-info"><div class="admin-item-title">${a.role === 'owner' ? '👑' : '🛡'} ${escapeHtml(a.full_name || ident)} <span class="admin-badge">${roleL}</span> ${isSelf ? `<span class="admin-badge" style="background:var(--success-soft);color:var(--success);">${admMsg('Вы', 'Siz', 'You')}</span>` : ''}</div><div class="admin-item-sub">🔑 <code>${escapeHtml(ident)}</code></div></div><div class="admin-item-actions"><button type="button" class="btn-mini" onclick="editManagedAdmin('${a.user_id}')">✏️</button>${!isSelf ? `<button type="button" class="btn-mini ${active ? '' : 'success'}" onclick="toggleManagedAdminActive('${a.user_id}',${!active})">${active ? admMsg('⏸ Блокировать', '⏸ Bloklash', '⏸ Block') : admMsg('▶️ Включить', '▶️ Yoqish', '▶️ Enable')}</button><button type="button" class="btn-mini danger" onclick="deleteManagedAdmin('${a.user_id}','${escapeHtml(ident)}')">🗑</button>` : ''}</div></div>`;
  }).join('');
}

function generateAdminCredentials() {
  const l = document.getElementById('admFormLogin'), p = document.getElementById('admFormPassword');
  if (l && !l.value.trim()) l.value = `admin_${Math.floor(100 + Math.random() * 900)}`;
  const ch = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789';
  let pwd = 'Cab#'; for (let i = 0; i < 6; i++) pwd += ch[Math.floor(Math.random() * ch.length)];
  if (p) p.value = pwd; showToast(t('savedSuccess'));
}
async function copyAdminCredentials() {
  const txt = `CABANI Admin\nLogin: ${document.getElementById('admFormLogin')?.value || ''}\nPassword: ${document.getElementById('admFormPassword')?.value || ''}`;
  try { await navigator.clipboard.writeText(txt); showToast('📋 Copied!'); } catch (_) { showToast(txt); }
}
function editManagedAdmin(uid) {
  const a = state.managedAdmins.find(x => x.user_id === uid); if (!a) return;
  const setV = (i, v) => { const el = document.getElementById(i); if (el) el.value = v; };
  setV('admFormFullName', a.full_name || ''); setV('admFormRole', a.role || 'manager'); setV('admFormLogin', formatAdminIdent(a)); setV('admFormPassword', '');
  const c = document.getElementById('admFormIsActive'); if (c) c.checked = a.is_active === true;
}
function resetAdminManageForm() { ['admFormFullName', 'admFormLogin', 'admFormPassword'].forEach(i => { const el = document.getElementById(i); if (el) el.value = ''; }); const r = document.getElementById('admFormRole'); if (r) r.value = 'manager'; const c = document.getElementById('admFormIsActive'); if (c) c.checked = true; }
async function toggleManagedAdminActive(uid, next) {
  const a = state.managedAdmins.find(x => x.user_id === uid); if (!a) return;
  const { data, error } = await db.rpc('owner_upsert_admin', { p_login: formatAdminIdent(a), p_password: null, p_full_name: a.full_name || formatAdminIdent(a), p_role: a.role || 'manager', p_is_active: next });
  if (error || data?.ok === false) { showToast('❌ ' + (error?.message || data?.error)); return; }
  await loadManagedAdmins(); showToast(t('savedSuccess'));
}
async function saveManagedAdmin() {
  if (state.adminRole !== 'owner') return;
  const fullName = (document.getElementById('admFormFullName')?.value || '').trim(), role = document.getElementById('admFormRole')?.value === 'owner' ? 'owner' : 'manager';
  const rawIdent = (document.getElementById('admFormLogin')?.value || '').trim().toLowerCase(), pass = (document.getElementById('admFormPassword')?.value || '').trim();
  const isAct = !!document.getElementById('admFormIsActive')?.checked;
  if (!rawIdent) { showToast(admMsg('Введите логин или Email', 'Login yoki Email kiriting', 'Enter login or email')); return; }
  const { data, error } = await db.rpc('owner_upsert_admin', { p_login: rawIdent, p_password: pass || null, p_full_name: fullName || rawIdent.split('@')[0], p_role: role, p_is_active: isAct });
  if (error || data?.ok === false) { showToast('❌ ' + (error?.message || data?.error)); return; }
  resetAdminManageForm(); await loadManagedAdmins(); showToast(t('savedSuccess'));
}
async function deleteManagedAdmin(uid, lbl) {
  if (state.adminRole !== 'owner' || state.adminUser?.id === uid) return;
  if (!confirm(admMsg(`Удалить админа «${lbl}» навсегда?`, `«${lbl}» adminni butunlay o‘chirasizmi?`, `Delete admin "${lbl}" permanently?`))) return;
  const { data, error } = await db.rpc('owner_delete_admin', { p_user_id: uid });
  if (error || data?.ok === false) { showToast('❌ ' + (error?.message || data?.error)); return; }
  await loadManagedAdmins(); showToast(t('deletedSuccess'));
}

// ================= 17. OWNER DESIGN STUDIO, R2, PAYMENT SETTINGS & DYNAMIC LOCALE =================
function lPickAdm(obj) { return obj[state.lang] || obj.ru || obj.uz || obj.en || ''; }
function renderOwnerDesignCard() {
  const card = document.getElementById('ownerDesignSettingsCard'); if (!card) return;
  if (state.adminRole !== 'owner') { card.style.display = 'none'; return; }
  card.style.display = 'flex';
  const tpl = DESIGN_TEMPLATES.find(x => x.id === dState.draftDesign) || DESIGN_TEMPLATES[0];
  const isLightH = HEADER_PRESETS.find(h => h.hex.toUpperCase() === String(dState.draftHeader || '').toUpperCase())?.tone === 'light';
  const accHex = (dState.draftAccent && dState.draftAccent !== 'auto') ? dState.draftAccent : tpl.prevAcc;
  const radPx = RADIUS_PRESETS.find(r => r.id === dState.draftRadius)?.px || '14px';
  const logoSrc = document.querySelector('.site-header .brand-logo-img')?.getAttribute('src') || '';

  card.innerHTML = `
    <div class="admin-card-head"><h3>${admMsg('🎨 Дизайн бренда и Шапка', '🎨 Brend dizayni va Logo qatori', '🎨 Brand Design Studio')}</h3><span class="admin-badge">👑 OWNER</span></div>
    <div class="form-group"><label class="form-label">${admMsg('1. Шаблон дизайна (5)', '1. Dizayn shabloni (5 ta)', '1. Design Template (5)')}</label>
      <div class="owner-tpl-grid">${DESIGN_TEMPLATES.map(x => `<button type="button" class="owner-tpl-card ${dState.draftDesign === x.id ? 'active' : ''}" onclick="ownerPickDesignDraft('${x.id}')"><div class="owner-tpl-preview"><div class="owner-tpl-prev-hdr" style="background:${x.prevHdr};"></div><div class="owner-tpl-prev-body" style="background:${x.prevBody};"><span class="owner-tpl-prev-chip" style="background:${x.prevAcc};"></span></div></div><div style="font-size:13px;font-weight:700;">${x.icon} ${escapeHtml(lPickAdm(x.name))}</div><div style="font-size:11px;color:var(--text-secondary);">${escapeHtml(lPickAdm(x.desc))}</div></button>`).join('')}</div></div>
    <div class="form-group"><label class="form-label">${admMsg('2. Фон шапки (Header)', '2. Logo qatori foni', '2. Header Background')}</label>
      <div class="owner-hdr-grid">${HEADER_PRESETS.map(h => `<button type="button" class="owner-hdr-btn ${dState.draftHeader.toUpperCase() === h.hex.toUpperCase() ? 'active' : ''}" onclick="ownerPickHeaderDraft('${h.hex}')"><span class="owner-hdr-swatch" style="background:${h.hex};"></span><span>${escapeHtml(lPickAdm(h.label))}</span></button>`).join('')}</div></div>
    <div class="form-group"><label class="form-label">${admMsg('3. Акцентный цвет', '3. Asosiy aksent rangi', '3. Accent Color')}</label>
      <div class="owner-hdr-grid">${ACCENT_PRESETS.map(a => `<button type="button" class="owner-hdr-btn ${dState.draftAccent.toLowerCase() === a.val.toLowerCase() ? 'active' : ''}" onclick="ownerPickAccentDraft('${a.val}')"><span class="owner-hdr-swatch" style="background:${a.hex};"></span><span>${escapeHtml(lPickAdm(a.label))}</span></button>`).join('')}</div></div>
    <div class="form-group"><label class="form-label">${admMsg('4. Стиль углов карточек', '4. Kartochka burchaklari', '4. Card Corner Style')}</label>
      <div class="owner-hdr-grid">${RADIUS_PRESETS.map(r => `<button type="button" class="owner-hdr-btn ${dState.draftRadius === r.id ? 'active' : ''}" onclick="ownerPickRadiusDraft('${r.id}')">${escapeHtml(lPickAdm(r.label))} (${r.px})</button>`).join('')}</div></div>
    <div class="owner-live-preview-wrap"><div class="owner-live-hdr-preview" style="background:${dState.draftHeader};color:${isLightH ? '#092240' : '#FFF'};"><span>☰</span>${logoSrc ? `<img src="${logoSrc}" style="filter:${isLightH ? 'none' : 'brightness(0) invert(1)'};" />` : '<strong>CABANI</strong>'}<span>🔍</span></div><div class="owner-live-body-preview" style="background:${tpl.prevBody};"><div class="owner-live-card-sample" style="background:${tpl.isDark ? '#151B27' : '#FFF'};border-radius:${radPx};color:${tpl.isDark ? '#FFF' : '#141923'};"><span style="font-size:9.5px;font-weight:700;color:${accHex};">CABANI</span><strong>Oxford Premium</strong></div></div></div>
    <button type="button" id="ownerSaveDesignBtn" class="btn-primary" onclick="saveOwnerDesignDefaults()">${admMsg('💾 Сохранить стандартом магазина', '💾 Do‘kon standarti qilib saqlash', '💾 Save as Store Default')}</button>`;
}
function ownerPickDesignDraft(id) { const tpl = DESIGN_TEMPLATES.find(x => x.id === id) || DESIGN_TEMPLATES[0]; dState.draftDesign = tpl.id; dState.draftHeader = tpl.defaultHeader; applyBrandDesign(dState.draftDesign, dState.draftHeader, dState.draftAccent, dState.draftRadius, false); renderOwnerDesignCard(); }
function ownerPickHeaderDraft(hex) { dState.draftHeader = hex; applyBrandDesign(dState.draftDesign, dState.draftHeader, dState.draftAccent, dState.draftRadius, false); renderOwnerDesignCard(); }
function ownerPickAccentDraft(val) { dState.draftAccent = val; applyBrandDesign(dState.draftDesign, dState.draftHeader, dState.draftAccent, dState.draftRadius, false); renderOwnerDesignCard(); }
function ownerPickRadiusDraft(rad) { dState.draftRadius = rad; applyBrandDesign(dState.draftDesign, dState.draftHeader, dState.draftAccent, dState.draftRadius, false); renderOwnerDesignCard(); }

async function saveOwnerDesignDefaults() {
  if (state.adminRole !== 'owner') return;
  const tpl = DESIGN_TEMPLATES.find(x => x.id === dState.draftDesign) || DESIGN_TEMPLATES[0];
  const defTheme = tpl.isDark ? 'dark' : 'light';
  const { error } = await db.from('site_settings').upsert([{ id: 1, design_template: tpl.id, header_bg: dState.draftHeader, accent_color: dState.draftAccent, card_radius: dState.draftRadius, default_theme: defTheme }]);
  if (error) { showToast('❌ ' + error.message); return; }
  Object.assign(state.settings, { design_template: tpl.id, header_bg: dState.draftHeader, accent_color: dState.draftAccent, card_radius: dState.draftRadius, default_theme: defTheme });
  localStorage.removeItem('cabani_design_template'); localStorage.removeItem('cabani_header_bg');
  applyBrandDesign(tpl.id, dState.draftHeader, dState.draftAccent, dState.draftRadius, false);
  showToast(t('savedSuccess'));
}

function populateSettingsForm() {
  const isOwner = state.adminRole === 'owner';
  const ownerWrap = document.getElementById('ownerSettingsWrap'); if (ownerWrap) ownerWrap.style.display = isOwner ? 'flex' : 'none';
  const r2Card = document.getElementById('ownerR2SettingsCard'); if (r2Card) r2Card.style.display = isOwner ? '' : 'none';
  const payCard = document.getElementById('ownerPaymentSettingsCard'); if (payCard) payCard.style.display = isOwner ? '' : 'none';
  if (!isOwner) return;

  const setV = (i, v) => { const el = document.getElementById(i); if (el) el.value = v ?? ''; };
  setV('setAdminTg', state.settings.admin_telegram || 'cabanishoesuz');
  setV('setChannelTg', state.settings.channel_telegram || 'https://t.me/cabanishoesuz');
  setV('setInstagram', state.settings.instagram_url || 'https://instagram.com/cabanishoes.uz');
  setV('setDefaultTheme', state.settings.default_theme || 'light');
  setV('setWhatsapp', state.settings.whatsapp_url || '');

  // V5 Cloudflare R2 Settings (#ownerR2SettingsCard)
  setV('setR2WorkerUrl', state.settings.r2_worker_url || '');

  // V5 Payment Settings (#ownerPaymentSettingsCard)
  setV('setPaymentMode', state.settings.payment_mode === 'site_card' ? 'site_card' : 'telegram');
  setV('setPaymentCardNumber', state.settings.payment_card_number || '');
  setV('setPaymentCardHolder', state.settings.payment_card_holder || '');
  setV('setPaymentNote', state.settings.payment_note || '');

  Object.assign(dState, { draftDesign: state.settings.design_template || 'signature', draftHeader: state.settings.header_bg || '#092240', draftAccent: state.settings.accent_color || 'auto', draftRadius: state.settings.card_radius || 'classic' });
  renderOwnerDesignCard();
}

async function saveSiteSettings() {
  if (state.adminRole !== 'owner') return;
  const payload = { id: 1, admin_telegram: (document.getElementById('setAdminTg')?.value || '').replace(/^@+/, '').trim() || 'cabanishoesuz', channel_telegram: (document.getElementById('setChannelTg')?.value || '').trim(), instagram_url: (document.getElementById('setInstagram')?.value || '').trim(), default_theme: document.getElementById('setDefaultTheme')?.value || 'light', whatsapp_url: (document.getElementById('setWhatsapp')?.value || '').trim() || null };
  const { error } = await db.from('site_settings').upsert([payload]);
  if (error) { showToast('❌ ' + error.message); return; }
  state.settings = { ...state.settings, ...payload }; applySiteSettingsLinks(); showToast(t('savedSuccess'));
}

// V5 Cloudflare R2 Worker URL Settings (Owner only)
async function saveR2Settings() {
  if (state.adminRole !== 'owner') {
    showToast(admMsg('⛔ Только для Главного админа', '⛔ Faqat Bosh admin uchun', '⛔ Owner only'));
    return;
  }
  const workerUrl = (document.getElementById('setR2WorkerUrl')?.value || '').trim().replace(/\/+$/, '');
  if (workerUrl && !/^https?:\/\//i.test(workerUrl)) {
    showToast(admMsg('URL должен начинаться с https://', 'URL https:// bilan boshlanishi kerak', 'URL must start with https://'));
    return;
  }
  const payload = { id: 1, r2_worker_url: workerUrl || null };
  const { error } = await db.from('site_settings').upsert([payload]);
  if (error) { showToast('❌ ' + (error.message || error)); return; }
  state.settings.r2_worker_url = workerUrl || null;
  if (typeof window.logAdminAudit === 'function') {
    await window.logAdminAudit('update_r2_settings', 'site_settings', '1', `☁️ R2 Worker: ${workerUrl ? 'configured' : 'cleared'}`, null, payload);
  }
  showToast(t('savedSuccess'));
}

// V5 Payment Settings (Owner only)
async function savePaymentSettings() {
  if (state.adminRole !== 'owner') {
    showToast(admMsg('⛔ Только для Главного админа', '⛔ Faqat Bosh admin uchun', '⛔ Owner only'));
    return;
  }
  const modeRaw = (document.getElementById('setPaymentMode')?.value || 'telegram').trim();
  const payment_mode = modeRaw === 'site_card' ? 'site_card' : 'telegram';
  const payment_card_number = (document.getElementById('setPaymentCardNumber')?.value || '').trim() || null;
  const payment_card_holder = (document.getElementById('setPaymentCardHolder')?.value || '').trim() || null;
  const payment_note = (document.getElementById('setPaymentNote')?.value || '').trim() || null;

  if (payment_mode === 'site_card' && !payment_card_number) {
    showToast(admMsg('Укажите номер карты для оплаты на сайте', 'Saytda to‘lov uchun karta raqamini kiriting', 'Enter card number for site payment'));
    return;
  }

  const payload = { id: 1, payment_mode, payment_card_number, payment_card_holder, payment_note };
  const { error } = await db.from('site_settings').upsert([payload]);
  if (error) { showToast('❌ ' + (error.message || error)); return; }
  state.settings = { ...state.settings, ...payload };
  if (typeof window.logAdminAudit === 'function') {
    await window.logAdminAudit('update_payment_settings', 'site_settings', '1', `💳 Payment mode: ${payment_mode}`, null, payload);
  }
  showToast(t('savedSuccess'));
}

async function saveBotSecrets() {
  if (state.adminRole !== 'owner') return;
  const tok = (document.getElementById('setBotToken')?.value || '').trim(), cid = (document.getElementById('setChatId')?.value || '').trim();
  if (!tok || !cid) { showToast(admMsg('Введите Bot Token и Chat ID', 'Bot Token va Chat ID kiriting', 'Enter Bot Token and Chat ID')); return; }
  const { error } = await db.from('private_secrets').upsert([{ key_name: 'tg_bot_token', key_value: tok }, { key_name: 'tg_chat_id', key_value: cid }], { onConflict: 'key_name' });
  if (error) { showToast('❌ ' + error.message); return; }
  document.getElementById('setBotToken').value = ''; showToast(t('savedSuccess'));
}

async function testTelegramBot() {
  if (state.adminRole !== 'owner') return;
  const { data, error } = await db.rpc('send_telegram_order', { p_text: '✅ <b>CABANI SHOES:</b> Telegram Bot connected!' });
  showToast((!error && data?.ok) ? t('savedSuccess') : ('⚠️ ' + (error?.message || data?.error || 'Bot error')));
}

function applyAdminDynamicLocale() {
  const isOwner = state.adminRole === 'owner';
  const cleanName = String(state.currentAdminName || 'Admin').replace(/\((Главный админ|Bosh admin|Owner)\)/gi, '').trim();
  const roleTag = isOwner ? admMsg('👑 ГЛАВНЫЙ АДМИН', '👑 BOSH ADMIN', '👑 OWNER ADMIN') : admMsg('🛡 ПОМОЩНИК', '🛡 YORDAMCHI', '🛡 ASSISTANT');
  const whoBadge = document.getElementById('adminWhoBadge'); if (whoBadge && state.adminLoggedIn) whoBadge.textContent = `${roleTag} • ${cleanName}`;
  const profBadge = document.getElementById('myProfileRoleBadge'); if (profBadge) profBadge.textContent = roleTag;

  const bulkSel = document.getElementById('bulkModeSelect'), realOpt = bulkSel?.querySelector('option[value="real"]');
  if (realOpt) {
    realOpt.disabled = !isOwner;
    realOpt.textContent = isOwner ? t('admModeReal') : admMsg('🔒 Реальная скидка (Только Главный админ)', '🔒 Haqiqiy chegirma (Faqat Bosh admin)', '🔒 Real Discount (Owner only)');
    if (!isOwner && bulkSel.value === 'real') bulkSel.value = 'marketing';
  }

  const profDetails = document.getElementById('myProfileDetails');
  if (profDetails && state.adminUser) {
    const loginShort = (state.adminUser.email || '').replace('@cabani.local', '');
    profDetails.innerHTML = `<div><strong>${admMsg('Имя', 'Ism', 'Name')}:</strong> ${escapeHtml(cleanName)}</div><div><strong>${admMsg('Логин', 'Login', 'Login')}:</strong> <code>${escapeHtml(loginShort)}</code></div><div><strong>${admMsg('Права', 'Huquq', 'Permissions')}:</strong> ${isOwner ? admMsg('Полное управление + Подтверждение', 'To‘liq boshqaruv + Tasdiqlash', 'Full Management + Approvals') : admMsg('Добавление товаров и заказов', 'Mahsulot va buyurtmalar bilan ishlash', 'Manage products & orders')}</div>`;
  }
}

// ================= 18. CUSTOM TRANSLATION GLOSSARY (RU / UZ / EN) =================
if (window.I18N) {
  Object.assign(window.I18N.ru, {
    admTabTranslations: 'Переводы',
    admTrTitle: '🌐 Словарь переводов (RU / UZ / EN)',
    admTrPreviewBtn: '🔍 Проверить перевод',
    admTrHint: 'Введите слово или фразу на русском (или узбекском), нажмите «Проверить перевод» — поля RU / UZ / EN заполнятся. Если перевод не нравится, исправьте вручную и нажмите «Сохранить». Ваш вариант всегда имеет приоритет №1.',
    admTrListTitle: '📋 Мои сохранённые переводы',
    admTrSearchPh: 'Поиск по моим словам...'
  });
  Object.assign(window.I18N.uz, {
    admTabTranslations: 'Tarjimalar',
    admTrTitle: '🌐 Tarjima lug‘ati (RU / UZ / EN)',
    admTrPreviewBtn: '🔍 Tarjimasini ko‘rish',
    admTrHint: 'Biror so‘z yoki iborani ruscha (yoki o‘zbekcha) yozib «Tarjimasini ko‘rish» tugmasini bosing — RU / UZ / EN maydonlari to‘ldiriladi. Yoqmasa qo‘lda to‘g‘rilab «Saqlash» ni bosing. Siz kiritgan variant har doim 1-o‘rinda ishlaydi.',
    admTrListTitle: '📋 Mening saqlangan tarjimalarim',
    admTrSearchPh: 'Saqlangan so‘zlar ichidan qidirish...'
  });
  Object.assign(window.I18N.en, {
    admTabTranslations: 'Translations',
    admTrTitle: '🌐 Translation Glossary (RU / UZ / EN)',
    admTrPreviewBtn: '🔍 Preview Translation',
    admTrHint: 'Enter a word or phrase in Russian (or Uzbek) and click "Preview Translation" to auto-fill RU / UZ / EN. Edit manually if needed and click Save. Your entries always take #1 priority.',
    admTrListTitle: '📋 My Saved Translations',
    admTrSearchPh: 'Search my saved terms...'
  });
}

function getCustomGlossaryList() {
  let raw = state.settings?.translation_glossary;
  if (typeof raw === 'string') {
    try { raw = JSON.parse(raw); } catch (_) { raw = []; }
  }
  return Array.isArray(raw) ? raw.filter(it => it && typeof it === 'object') : [];
}

function updateGlossaryBadge() {
  const cnt = getCustomGlossaryList().length;
  const tabBadge = document.getElementById('trGlossaryCountBadge');
  if (tabBadge) { tabBadge.textContent = cnt; tabBadge.style.display = cnt > 0 ? 'inline-block' : 'none'; }
  const totalBadge = document.getElementById('trTotalBadge');
  if (totalBadge) totalBadge.textContent = cnt;
}

async function previewGlossaryTranslation() {
  const ruEl = document.getElementById('trInputRu');
  const uzEl = document.getElementById('trInputUz');
  const enEl = document.getElementById('trInputEn');
  if (!ruEl || !uzEl || !enEl) return;
  if (!ruEl.value.trim() && !uzEl.value.trim() && !enEl.value.trim()) {
    showToast(admMsg('Сначала введите слово или фразу', 'Avval so‘z yoki ibora yozing', 'Enter a word or phrase first'));
    return;
  }
  showToast(admMsg('🌐 Перевод (RU ↔ UZ ↔ EN)...', '🌐 Tarjima qilinmoqda (RU ↔ UZ ↔ EN)...', '🌐 Translating (RU ↔ UZ ↔ EN)...'));
  const ok = await autoTranslateTriplet('trInputRu', 'trInputUz', 'trInputEn');
  showToast(ok ? admMsg('✅ Готово! Проверьте и при необходимости исправьте.', '✅ Tayyor! Tekshirib, kerak bo‘lsa tahrirlang.', '✅ Done! Review and edit if needed.') : admMsg('Ошибка перевода', 'Tarjima xatosi', 'Translation error'));
}

function resetGlossaryForm() {
  const idxEl = document.getElementById('trEditIndex'); if (idxEl) idxEl.value = '-1';
  ['trInputRu', 'trInputUz', 'trInputEn'].forEach(id => { const el = document.getElementById(id); if (el) el.value = ''; });
}

function editGlossaryItem(idx) {
  const list = getCustomGlossaryList();
  const item = list[idx];
  if (!item) return;
  const setV = (id, v) => { const el = document.getElementById(id); if (el) el.value = v ?? ''; };
  setV('trEditIndex', String(idx));
  setV('trInputRu', item.ru || '');
  setV('trInputUz', item.uz || '');
  setV('trInputEn', item.en || '');
  document.getElementById('trInputRu')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

async function saveGlossaryItem() {
  const idx = parseInt(document.getElementById('trEditIndex')?.value ?? '-1', 10);
  const ru = (document.getElementById('trInputRu')?.value || '').trim();
  const uz = (document.getElementById('trInputUz')?.value || '').trim();
  const en = (document.getElementById('trInputEn')?.value || '').trim();

  if (!ru || !uz) {
    showToast(admMsg('Заполните хотя бы Русский (RU) и O‘zbekcha (UZ)', 'Kamida Ruscha (RU) va O‘zbekcha (UZ) maydonlarini to‘ldiring', 'Fill at least Russian (RU) and Uzbek (UZ)'));
    return;
  }

  const list = getCustomGlossaryList().map(x => ({ ru: x.ru || '', uz: x.uz || '', en: x.en || '' }));
  const entry = { ru, uz, en };

  if (idx >= 0 && idx < list.length) {
    list[idx] = entry;
  } else {
    const dupIdx = list.findIndex(x => x.ru.toLowerCase() === ru.toLowerCase());
    if (dupIdx >= 0) list[dupIdx] = entry;
    else list.unshift(entry);
  }

  const btn = document.getElementById('trSaveBtn');
  if (btn) btn.disabled = true;
  try {
    const { error } = await db.from('site_settings').upsert([{ id: 1, translation_glossary: list }]);
    if (error) throw error;
    state.settings.translation_glossary = list;
    try { localStorage.removeItem('cabani_tr_cache_v5'); } catch (_) {}
    resetGlossaryForm();
    renderGlossaryList();
    showToast(t('savedSuccess'));
  } catch (err) {
    showToast('❌ ' + (err.message || err));
  } finally {
    if (btn) btn.disabled = false;
  }
}

async function deleteGlossaryItem(idx) {
  const list = getCustomGlossaryList().map(x => ({ ru: x.ru || '', uz: x.uz || '', en: x.en || '' }));
  const item = list[idx];
  if (!item) return;
  if (!confirm(admMsg(`Удалить перевод «${item.ru} → ${item.uz}»?`, `«${item.ru} → ${item.uz}» tarjimasini o‘chirasizmi?`, `Delete "${item.ru} → ${item.uz}"?`))) return;

  list.splice(idx, 1);
  try {
    const { error } = await db.from('site_settings').upsert([{ id: 1, translation_glossary: list }]);
    if (error) throw error;
    state.settings.translation_glossary = list;
    try { localStorage.removeItem('cabani_tr_cache_v5'); } catch (_) {}
    if (parseInt(document.getElementById('trEditIndex')?.value ?? '-1', 10) === idx) resetGlossaryForm();
    renderGlossaryList();
    showToast(t('deletedSuccess'));
  } catch (err) {
    showToast('❌ ' + (err.message || err));
  }
}

function renderGlossaryList() {
  updateGlossaryBadge();
  const mount = document.getElementById('adminGlossaryList');
  if (!mount) return;
  const q = (document.getElementById('trSearchInput')?.value || '').trim().toLowerCase();
  const list = getCustomGlossaryList();
  const indexed = list.map((item, idx) => ({ item, idx })).filter(({ item }) =>
    !q || `${item.ru || ''} ${item.uz || ''} ${item.en || ''}`.toLowerCase().includes(q)
  );

  if (!indexed.length) {
    mount.innerHTML = `<p class="form-hint" style="text-align:center;padding:18px;">${admMsg('Пока нет добавленных слов. Встроенный словарь (~300 слов) работает автоматически.', 'Hali qo‘lda qo‘shilgan so‘zlar yo‘q. Ichki tayyor lug‘at (~300 so‘z) avtomatik ishlamoqda.', 'No custom words added yet. Built-in glossary (~300 terms) is active.')}</p>`;
    return;
  }

  mount.innerHTML = indexed.map(({ item, idx }) => `
    <div class="admin-item-row">
      <div class="admin-item-info">
        <div class="admin-item-title">🇷🇺 ${escapeHtml(item.ru || '—')} &nbsp;→&nbsp; 🇺🇿 ${escapeHtml(item.uz || '—')}</div>
        ${item.en ? `<div class="admin-item-sub">🇬🇧 ${escapeHtml(item.en)}</div>` : ''}
      </div>
      <div class="admin-item-actions">
        <button type="button" class="btn-mini" onclick="editGlossaryItem(${idx})">✏️</button>
        <button type="button" class="btn-mini danger" onclick="deleteGlossaryItem(${idx})">🗑</button>
      </div>
    </div>`).join('');
}

// ================= 19. V5 «TRY THE LOOK» ADMIN MANAGEMENT =================
const TRY_LOOK_ROLES = [
  { key: 'shoes', ru: '👟 Обувь', uz: '👟 Oyoq kiyim', en: '👟 Shoes' },
  { key: 'belt', ru: '🪢 Ремень', uz: '🪢 Kamar', en: '🪢 Belt' },
  { key: 'bag', ru: '👜 Сумка', uz: '👜 Sumka', en: '👜 Bag' },
  { key: 'wallet', ru: '👛 Кошелёк', uz: '👛 Hamyon', en: '👛 Wallet' },
  { key: 'perfume', ru: '🧴 Парфюм', uz: '🧴 Atir', en: '🧴 Perfume' },
  { key: 'clothing', ru: '🧥 Одежда', uz: '🧥 Kiyim', en: '🧥 Clothing' }
];

function getTryLookRoleLabel(roleKey) {
  const f = TRY_LOOK_ROLES.find(r => r.key === roleKey) || TRY_LOOK_ROLES[0];
  return f[state.lang] || f.ru;
}

async function saveTryLookSettings() {
  const enabled = !!document.getElementById('admTryLookEnabledToggle')?.checked;
  const rawDisc = Number(document.getElementById('admBundleDiscountInput')?.value);
  const bundle_discount_percent = Number.isFinite(rawDisc) ? Math.max(0, Math.min(80, Math.round(rawDisc))) : 0;

  if (state.adminRole !== 'owner') {
    showToast(admMsg('⛔ Настройки образов доступны только Главному админу', '⛔ Obraz sozlamalari faqat Bosh admin uchun', '⛔ Look settings are Owner-only'));
    return;
  }
  const payload = { id: 1, try_look_enabled: enabled, bundle_discount_percent };
  const { error } = await db.from('site_settings').upsert([payload]);
  if (error) { showToast('❌ ' + (error.message || error)); return; }
  state.settings.try_look_enabled = enabled;
  state.settings.bundle_discount_percent = bundle_discount_percent;
  if (typeof window.logAdminAudit === 'function') {
    await window.logAdminAudit('update_try_look_settings', 'site_settings', '1', `👔 Try the Look: ${enabled ? 'ON' : 'OFF'} (-${bundle_discount_percent}%)`, null, payload);
  }
  showToast(t('savedSuccess'));
}

async function loadAdminTryLooks() {
  const enTgl = document.getElementById('admTryLookEnabledToggle');
  if (enTgl) enTgl.checked = state.settings?.try_look_enabled !== false;
  const discInp = document.getElementById('admBundleDiscountInput');
  if (discInp) discInp.value = String(Number(state.settings?.bundle_discount_percent) || 0);

  const catEl = document.getElementById('tlFormCategory');
  if (catEl && catEl.tagName === 'SELECT') {
    const prev = catEl.value;
    catEl.innerHTML = `<option value="">— ${t('all')} —</option>` +
      (state.categories || []).map(c => `<option value="${c.id}">${escapeHtml(getLoc(c, 'name'))}</option>`).join('');
    if (prev) catEl.value = prev;
  }

  try {
    const { data, error } = await db.from('try_looks').select('*').order('sort_order', { ascending: true }).order('created_at', { ascending: false });
    if (!error && Array.isArray(data)) state.adminTryLooks = data;
    else if (!Array.isArray(state.adminTryLooks)) state.adminTryLooks = [];
  } catch (_) {
    if (!Array.isArray(state.adminTryLooks)) state.adminTryLooks = [];
  }

  const builder = document.getElementById('tlSlotItemsBuilder');
  if (builder && !builder.children.length) {
    addTryLookSlotRow({ role: 'shoes', product_id: '' });
    addTryLookSlotRow({ role: 'belt', product_id: '' });
  }
  renderAdminTryLooks();
}

function addTryLookSlotRow(preset = null) {
  const builder = document.getElementById('tlSlotItemsBuilder');
  if (!builder) return;
  const roleVal = (preset && typeof preset === 'object' && preset.role) ? String(preset.role) : 'shoes';
  const prodVal = (preset && typeof preset === 'object' && preset.product_id) ? String(preset.product_id) : '';

  const row = document.createElement('div');
  row.className = 'tl-slot-row';
  row.style.cssText = 'display:flex;gap:8px;align-items:center;flex-wrap:wrap;padding:8px;border-radius:10px;background:var(--bg-surface-alt);border:1px solid var(--border-subtle);';

  const roleOpts = TRY_LOOK_ROLES.map(r =>
    `<option value="${r.key}" ${r.key === roleVal ? 'selected' : ''}>${escapeHtml(r[state.lang] || r.ru)}</option>`
  ).join('');
  const prodOpts = `<option value="">— ${admMsg('Выберите товар', 'Mahsulot tanlang', 'Select product')} —</option>` +
    (state.allProducts || []).map(p =>
      `<option value="${escapeHtml(p.id)}" ${String(p.id) === prodVal ? 'selected' : ''}>${escapeHtml(getLoc(p, 'name'))}${p.article ? ` (${escapeHtml(p.article)})` : ''} — ${formatPrice(p.price)}</option>`
    ).join('');

  row.innerHTML = `
    <select class="form-select tl-slot-role" style="flex:0 0 155px;min-width:130px;">${roleOpts}</select>
    <select class="form-select tl-slot-product" style="flex:1;min-width:190px;">${prodOpts}</select>
    <button type="button" class="btn-mini danger" onclick="this.closest('.tl-slot-row')?.remove()">✕</button>
  `;
  builder.appendChild(row);
}

function resetTryLookAdminForm() {
  const setV = (id, v) => { const el = document.getElementById(id); if (el) el.value = v; };
  setV('tlFormId', '');
  setV('tlFormTitleRu', '');
  setV('tlFormTitleUz', '');
  setV('tlFormTitleEn', '');
  setV('tlFormGender', 'men');
  setV('tlFormCategory', '');
  setV('tlFormSortOrder', String(((state.adminTryLooks || []).length) + 1));
  const actEl = document.getElementById('tlFormIsActive');
  if (actEl) actEl.checked = true;

  const builder = document.getElementById('tlSlotItemsBuilder');
  if (builder) {
    builder.innerHTML = '';
    addTryLookSlotRow({ role: 'shoes', product_id: '' });
    addTryLookSlotRow({ role: 'belt', product_id: '' });
  }
}

function editTryLook(id) {
  const look = (state.adminTryLooks || []).find(x => String(x.id) === String(id));
  if (!look) return;
  const setV = (elId, v) => { const el = document.getElementById(elId); if (el) el.value = v ?? ''; };
  setV('tlFormId', look.id || '');
  setV('tlFormTitleRu', look.title_ru || '');
  setV('tlFormTitleUz', look.title_uz || '');
  setV('tlFormTitleEn', look.title_en || '');
  setV('tlFormGender', look.gender || 'men');
  setV('tlFormCategory', look.category || look.category_id || '');
  setV('tlFormSortOrder', String(look.sort_order ?? 1));
  const actEl = document.getElementById('tlFormIsActive');
  if (actEl) actEl.checked = look.is_active !== false;

  const builder = document.getElementById('tlSlotItemsBuilder');
  if (builder) {
    builder.innerHTML = '';
    let parsedItems = look.items;
    if (typeof parsedItems === 'string') {
      try { parsedItems = JSON.parse(parsedItems); } catch (_) { parsedItems = []; }
    }
    if (Array.isArray(parsedItems) && parsedItems.length) {
      parsedItems.forEach(it => addTryLookSlotRow(it));
    } else {
      addTryLookSlotRow({ role: 'shoes', product_id: '' });
    }
  }
  document.getElementById('tlFormTitleRu')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

async function saveTryLookFromAdmin() {
  const id = (document.getElementById('tlFormId')?.value || '').trim();
  const title_ru = (document.getElementById('tlFormTitleRu')?.value || '').trim();
  const title_uz = (document.getElementById('tlFormTitleUz')?.value || '').trim() || title_ru;
  const title_en = (document.getElementById('tlFormTitleEn')?.value || '').trim() || title_ru;
  const gRaw = (document.getElementById('tlFormGender')?.value || 'men').trim();
  const gender = ['men', 'women', 'unisex'].includes(gRaw) ? gRaw : 'men';
  const category = (document.getElementById('tlFormCategory')?.value || '').trim() || null;
  const sort_order = parseInt(document.getElementById('tlFormSortOrder')?.value, 10) || 1;
  const is_active = document.getElementById('tlFormIsActive') ? !!document.getElementById('tlFormIsActive').checked : true;

  if (!title_ru) {
    showToast(admMsg('Введите название образа (RU)', 'Obraz nomini (RU) kiriting', 'Enter look title (RU)'));
    return;
  }

  const allowedRoles = new Set(TRY_LOOK_ROLES.map(r => r.key));
  const items = [];
  document.querySelectorAll('#tlSlotItemsBuilder .tl-slot-row').forEach(row => {
    const roleRaw = (row.querySelector('.tl-slot-role')?.value || 'shoes').trim();
    const role = allowedRoles.has(roleRaw) ? roleRaw : 'shoes';
    const product_id = (row.querySelector('.tl-slot-product')?.value || '').trim();
    if (product_id) items.push({ role, product_id });
  });

  if (!items.length) {
    showToast(admMsg('Добавьте хотя бы 1 товар в образ', 'Obrazga kamida 1 ta mahsulot tanlang', 'Select at least 1 product for the look'));
    return;
  }

  const payload = { title_ru, title_uz, title_en, gender, category, sort_order, is_active, items };
  try {
    let savedId = id;
    if (id) {
      const { error } = await db.from('try_looks').update(payload).eq('id', id);
      if (error) throw error;
    } else {
      const { data, error } = await db.from('try_looks').insert([payload]).select('id').single();
      if (error) throw error;
      savedId = data?.id || '';
    }
    if (typeof window.logAdminAudit === 'function') {
      await window.logAdminAudit(id ? 'update_try_look' : 'create_try_look', 'try_looks', savedId, `👔 ${title_ru} (${items.length})`, null, payload);
    }
    resetTryLookAdminForm();
    await loadAdminTryLooks();
    if (typeof window.fetchStorefrontData === 'function') await fetchStorefrontData().catch(() => {});
    showToast(t('savedSuccess'));
  } catch (err) {
    showToast('❌ ' + (err.message || err));
  }
}

async function deleteTryLook(id) {
  const look = (state.adminTryLooks || []).find(x => String(x.id) === String(id));
  if (!look) return;
  if (!confirm(admMsg(`Удалить образ «${look.title_ru || look.title_uz}»?`, `«${look.title_uz || look.title_ru}» obrazini o‘chirasizmi?`, `Delete look "${look.title_en || look.title_ru}"?`))) return;
  try {
    const { error } = await db.from('try_looks').delete().eq('id', id);
    if (error) throw error;
    if (typeof window.logAdminAudit === 'function') {
      await window.logAdminAudit('delete_try_look', 'try_looks', id, `🗑 ${look.title_ru || look.title_uz}`, look, null);
    }
    await loadAdminTryLooks();
    if (typeof window.fetchStorefrontData === 'function') await fetchStorefrontData().catch(() => {});
    showToast(t('deletedSuccess'));
  } catch (err) {
    showToast('❌ ' + (err.message || err));
  }
}

function renderAdminTryLooks() {
  const mount = document.getElementById('adminTryLooksList');
  if (!mount) return;
  const list = Array.isArray(state.adminTryLooks) ? state.adminTryLooks : [];
  const enTgl = document.getElementById('admTryLookEnabledToggle');
  if (enTgl) enTgl.checked = state.settings?.try_look_enabled !== false;
  const discInp = document.getElementById('admBundleDiscountInput');
  if (discInp) discInp.value = String(Number(state.settings?.bundle_discount_percent) || 0);

  if (!list.length) {
    mount.innerHTML = `<p class="form-hint" style="text-align:center;padding:18px;">${admMsg('Образов пока нет. Создайте первый комплект выше.', 'Hali obrazlar yo‘q. Yuqorida birinchi to‘plamni yarating.', 'No looks yet. Create the first bundle above.')}</p>`;
    return;
  }

  const genderMap = {
    men: admMsg('👨 Мужской', '👨 Erkaklar', '👨 Men'),
    women: admMsg('👩 Женский', '👩 Ayollar', '👩 Women'),
    unisex: admMsg('✨ Унисекс', '✨ Uniseks', '✨ Unisex')
  };
  const bundleDisc = Number(state.settings?.bundle_discount_percent) || 0;

  mount.innerHTML = list.map(look => {
    let items = look.items;
    if (typeof items === 'string') {
      try { items = JSON.parse(items); } catch (_) { items = []; }
    }
    if (!Array.isArray(items)) items = [];

    const title = state.lang === 'uz'
      ? (look.title_uz || look.title_ru || look.title_en || '—')
      : state.lang === 'en'
        ? (look.title_en || look.title_ru || look.title_uz || '—')
        : (look.title_ru || look.title_uz || look.title_en || '—');

    let lookSum = 0;
    const thumbsHtml = items.map(it => {
      const p = (state.allProducts || []).find(x => String(x.id) === String(it.product_id));
      if (p) lookSum += Number(p.price) || 0;
      const img = p ? getExactColorPhotoUrl(p, null, null) : '';
      return `<div style="display:inline-flex;align-items:center;gap:4px;padding:3px 7px;border-radius:8px;background:var(--bg-surface-alt);font-size:11px;">
        ${img ? `<img src="${escapeHtml(img)}" alt="" style="width:20px;height:20px;border-radius:5px;object-fit:cover;" />` : ''}
        <span>${escapeHtml(getTryLookRoleLabel(it.role))}${p ? `: ${escapeHtml(getLoc(p, 'name'))}` : ''}</span>
      </div>`;
    }).join('');

    const discSum = bundleDisc > 0 ? Math.round((lookSum * (1 - bundleDisc / 100)) / 1000) * 1000 : lookSum;

    return `
      <div class="admin-item-row" style="flex-direction:column;align-items:stretch;gap:8px;opacity:${look.is_active !== false ? '1' : '0.55'};">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
          <div class="admin-item-info">
            <div class="admin-item-title">👔 ${escapeHtml(title)} <span class="admin-badge">#${look.sort_order ?? 1}</span> <span class="admin-badge">${genderMap[look.gender] || genderMap.men}</span></div>
            <div class="admin-item-sub">
              ${items.length} ${admMsg('товар(ов)', 'ta mahsulot', 'items')} •
              ${bundleDisc > 0 && lookSum > 0
                ? `<span style="text-decoration:line-through;color:var(--text-muted);">${formatPrice(lookSum)}</span> <strong style="color:var(--accent-gold);">${formatPrice(discSum)}</strong> <span style="color:var(--danger);font-weight:700;">(-${bundleDisc}%)</span>`
                : `<strong>${formatPrice(lookSum)}</strong>`}
            </div>
          </div>
          <div class="admin-item-actions">
            <button type="button" class="btn-mini" onclick="editTryLook('${escapeHtml(look.id)}')">✏️</button>
            <button type="button" class="btn-mini danger" onclick="deleteTryLook('${escapeHtml(look.id)}')">🗑</button>
          </div>
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:6px;">${thumbsHtml}</div>
      </div>`;
  }).join('');
}

registerV31Interval('bannerHealScan', scanAndHealBrokenBanners, 1500);

Object.assign(window, {
  uploadAdminMediaSmart,
  openAdminPanel, closeAdminPanel, logoutAdmin, switchAdminTab, renderAllAdminViews, renderAdminStats, populateAdminDropdowns,
  renderAdminProducts, getPfProductType, setPfProductType, syncPfSectionFieldsVisibility, renderPfCategoriesPicker, togglePfCategory,
  autoTranslateProduct, autoTranslateExtraSections, syncDiscountFromPrices, syncOldPriceFromPercent,
  handleMediaFilesSelected, renderPfMediaPreview, removePfMedia, movePfMedia,
  buildPfColorPalette, scrollToColorPicker, addPfColor, addCustomPfColor, removePfColor, handleColorPhotoUpload, removeColorGalleryPhoto,
  toggleColorSizeChip, addCustomSizeToColor, stepColorSizeQty, setColorSizeQty, toggleColorMarketingFlag, toggleSizeMarketingFlag, renderPfColorsList,
  selectPf3dPreviewColor, renderPfLive3dPreview,
  renderPfSpecsPicker, toggleReadySpec, addCustomPfSpec, removeCustomSpec,
  openProductFormModal, closeProductFormModal, saveProductFromForm, toggleProductActive, deleteProduct, purgeExpiredTrash, renderAdminTrash,
  applyBulkDiscount, loadAdminHistory, renderAdminHistory,
  autoTranslateCategory, getDiscountMinPercent, pickDiscountMinPreset, updateDiscountMinMatchPreview, saveDiscountMinPercent, renderAdminCategories, moveCategory, editCategory, resetCategoryForm, saveCategory, deleteCategory,
  autoTranslateBanner, pickBannerColor, handleBannerImageSelected, removeBannerImage, updateBannerLivePreview, renderAdminBanners, editBanner, resetBannerForm, saveBanner, toggleBannerActive, deleteBanner, toggleBannerAutoplay,
  getOrderGroupKey, groupOrdersForAdmin, loadAdminOrders, renderAdminOrders, openOrderCustomerChat, openAdminReceiptModal, closeAdminReceiptModal, openAdminCustHistoryModal, closeAdminCustHistoryModal, handleAdminOrderGroupDecision, handleAdminOrderDecision, deleteOrder, deleteOrderGroup,
  toggleWhExpand, setWhPeriod, toggleWhRulesBox, saveWhOwnerRules, refreshWarehouseData, loadStockMovements, renderWarehouseAll, renderWarehouseProducts, toggleWhProductExpand, renderStockMovements,
  promptWarehouseRestock, promptOfflineSale, openQuickWarehouseModal, closeQuickWarehouseModal, renderQwhProdVisualList, selectQwhVisualProduct, selectQwhVisualColor, onQwhProductChange, onQwhColorChange, renderQwhColorPillsAndPreview, submitQuickWarehouseAction,
  exportWarehouseCsv, exportOrdersCsv,
  startAdminChatPolling, stopAdminChatPolling, loadAdminChatThreads, openAdminChatThread, sendAdminChatReply, clearSingleChatForAdmin, clearAllChatsForAdmin,
  sendAdminPurchaseOffer, closeAdminOfferModal, onAdmOfferProdChange, onAdmOfferColChange, confirmSendAdminOffer,
  renderAdminCommentsControls, toggleGlobalComments, toggleCategoryComments, loadAdminComments, renderAdminComments,
  logAdminAudit, loadControlCenter, renderControlScorecards, renderControlAuditLogs, deleteSingleAuditLog, clearControlAuditLogs, revertAuditAction,
  submitPendingApproval, loadPendingChanges, renderPendingChanges, reviewPendingChange,
  loadManagedAdmins, renderManagedAdmins, generateAdminCredentials, copyAdminCredentials, editManagedAdmin, resetAdminManageForm, toggleManagedAdminActive, saveManagedAdmin, deleteManagedAdmin,
  renderOwnerDesignCard, ownerPickDesignDraft, ownerPickHeaderDraft, ownerPickAccentDraft, ownerPickRadiusDraft, saveOwnerDesignDefaults,
  populateSettingsForm, saveSiteSettings, saveR2Settings, savePaymentSettings, saveBotSecrets, testTelegramBot, applyAdminDynamicLocale,
  previewGlossaryTranslation, saveGlossaryItem, resetGlossaryForm, editGlossaryItem, deleteGlossaryItem, renderGlossaryList, updateGlossaryBadge,
  saveTryLookSettings, loadAdminTryLooks, renderAdminTryLooks, addTryLookSlotRow, saveTryLookFromAdmin, editTryLook, deleteTryLook, resetTryLookAdminForm
});

// ================= V5 AUDIT FIX PATCH (4_admin_panel.js) =================
async function uploadAdminMediaSmart(blob, path, contentType, extraMeta = {}) {
  if (typeof window.uploadMediaSmart === 'function') {
    const folder = (extraMeta && extraMeta.folder) ? extraMeta.folder : (String(path || '').split('/')[0] || 'media');
    const smartRes = await window.uploadMediaSmart(blob, folder, contentType);
    if (typeof smartRes === 'string' && smartRes.trim()) return smartRes.trim();
    if (smartRes && typeof smartRes === 'object') {
      const smartUrl = smartRes.url || smartRes.publicUrl || smartRes.data?.publicUrl || '';
      if (smartUrl) return String(smartUrl).trim();
      if (smartRes.error) throw smartRes.error;
    }
  }
  const { error } = await db.storage.from(STORAGE_BUCKET).upload(path, blob, { contentType, cacheControl: '3600' });
  if (error) throw error;
  return db.storage.from(STORAGE_BUCKET).getPublicUrl(path).data.publicUrl;
}

async function saveTryLookFromAdmin() {
  const id = (document.getElementById('tlFormId')?.value || '').trim();
  const title_ru = (document.getElementById('tlFormTitleRu')?.value || '').trim();
  const title_uz = (document.getElementById('tlFormTitleUz')?.value || '').trim() || title_ru;
  const title_en = (document.getElementById('tlFormTitleEn')?.value || '').trim() || title_ru;
  const gRaw = (document.getElementById('tlFormGender')?.value || 'men').trim();
  const gender = ['men', 'women', 'unisex'].includes(gRaw) ? gRaw : 'men';
  const category_id = (document.getElementById('tlFormCategory')?.value || '').trim() || null;
  const sort_order = parseInt(document.getElementById('tlFormSortOrder')?.value, 10) || 1;
  const is_active = document.getElementById('tlFormIsActive') ? !!document.getElementById('tlFormIsActive').checked : true;

  if (!title_ru) {
    showToast(admMsg('Введите название образа (RU)', 'Obraz nomini (RU) kiriting', 'Enter look title (RU)'));
    return;
  }

  const allowedRoles = new Set(TRY_LOOK_ROLES.map(r => r.key));
  const items = [];
  document.querySelectorAll('#tlSlotItemsBuilder .tl-slot-row').forEach(row => {
    const roleRaw = (row.querySelector('.tl-slot-role')?.value || 'shoes').trim();
    const role = allowedRoles.has(roleRaw) ? roleRaw : 'shoes';
    const product_id = (row.querySelector('.tl-slot-product')?.value || '').trim();
    if (product_id) items.push({ role, product_id });
  });

  if (!items.length) {
    showToast(admMsg('Добавьте хотя бы 1 товар в образ', 'Obrazga kamida 1 ta mahsulot tanlang', 'Select at least 1 product for the look'));
    return;
  }

  const payload = { title_ru, title_uz, title_en, gender, category_id, sort_order, is_active, items };
  try {
    let savedId = id;
    if (id) {
      const { error } = await db.from('try_looks').update(payload).eq('id', id);
      if (error) throw error;
    } else {
      const { data, error } = await db.from('try_looks').insert([payload]).select('id').single();
      if (error) throw error;
      savedId = data?.id || '';
    }
    if (typeof window.logAdminAudit === 'function') {
      await window.logAdminAudit(id ? 'update_try_look' : 'create_try_look', 'try_looks', savedId, `👔 ${title_ru} (${items.length})`, null, payload);
    }
    resetTryLookAdminForm();
    await loadAdminTryLooks();
    if (typeof window.fetchStorefrontData === 'function') await fetchStorefrontData().catch(() => {});
    showToast(t('savedSuccess'));
  } catch (err) {
    showToast('❌ ' + (err.message || err));
  }
}

window.uploadAdminMediaSmart = uploadAdminMediaSmart;
window.saveTryLookFromAdmin = saveTryLookFromAdmin;