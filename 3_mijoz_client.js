// ============================================================================
// CABANI SHOES — 3_mijoz_client.js (v5 Clean Architecture — 1A-QISM)
// Developed by Dilmurod Xamroqulov (@dilmurod_tm)
// ============================================================================

const SUPABASE_URL = 'https://jhxxdfbovdwjtuoqnwph.supabase.co';
const SUPABASE_KEY = 'sb_publishable_GyKKZNpqIuqHhV0wRO1D4Q_wadHdK1u';
const STORAGE_BUCKET = 'cabani-media';
const db = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

const FEATURES = { tryon: false };
const ALL_SIZES = [35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46];
const ACC_SIZES_PRESET = ['S', 'M', 'L', 'XL', '95', '100', '105', '110', '115', '120', '125', '130'];
const CHAT_REACTIONS = ['👍', '❤️', '🔥', '👌', '🙏'];
const NINETY_DAYS_MS = 90 * 24 * 60 * 60 * 1000;
const ONE_SIZE_TOKEN = 'ONE_SIZE';

const SAMARKAND_BRANCHES = [
  { id: 'gagarina150', name: 'Gagarina 150 (Самарканд)', mapUrl: 'https://maps.google.com/?q=Samarkand+Gagarina+150' },
  { id: 'jomiy66', name: 'Abdurahmon Jomiy 66 (Самарканд)', mapUrl: 'https://maps.google.com/?q=Samarkand+Abdurahmon+Jomiy+66' }
];

const COLOR_PALETTE = [
  { hex: '#111111', ru: 'Чёрный', uz: 'Qora', en: 'Black' },
  { hex: '#FFFFFF', ru: 'Белый', uz: 'Oq', en: 'White' },
  { hex: '#F3EAD8', ru: 'Кремовый', uz: 'Krem / Sut rang', en: 'Cream' },
  { hex: '#D8C3A5', ru: 'Бежевый', uz: 'Bej', en: 'Beige' },
  { hex: '#C68B59', ru: 'Рыжий / Кэмел', uz: 'Och jigarrang', en: 'Tan / Camel' },
  { hex: '#6B4226', ru: 'Коричневый', uz: 'Jigarrang', en: 'Brown' },
  { hex: '#3B2314', ru: 'Тёмно-коричневый', uz: 'To‘q jigarrang', en: 'Dark Brown' },
  { hex: '#A8ADB8', ru: 'Светло-серый', uz: 'Och kulrang', en: 'Light Grey' },
  { hex: '#7D8491', ru: 'Серый', uz: 'Kulrang', en: 'Grey' },
  { hex: '#3A3F47', ru: 'Графитовый', uz: 'To‘q kulrang / Grafit', en: 'Graphite' },
  { hex: '#1B365D', ru: 'Тёмно-синий', uz: 'To‘q ko‘k', en: 'Navy' },
  { hex: '#2563EB', ru: 'Синий', uz: 'Ko‘k', en: 'Blue' },
  { hex: '#7DD3FC', ru: 'Голубой', uz: 'Havorang', en: 'Light Blue' },
  { hex: '#2D5A27', ru: 'Зелёный', uz: 'Yashil', en: 'Green' },
  { hex: '#6B705C', ru: 'Хаки / Оливковый', uz: 'Xaki / Zaytun', en: 'Khaki / Olive' },
  { hex: '#7A1C1C', ru: 'Бордовый', uz: 'Bordo', en: 'Burgundy' },
  { hex: '#DC2626', ru: 'Красный', uz: 'Qizil', en: 'Red' },
  { hex: '#F472B6', ru: 'Розовый', uz: 'Pushti', en: 'Pink' },
  { hex: '#EA580C', ru: 'Оранжевый', uz: 'To‘q sariq', en: 'Orange' },
  { hex: '#EAB308', ru: 'Жёлтый / Горчичный', uz: 'Sariq', en: 'Yellow' },
  { hex: '#6D28D9', ru: 'Фиолетовый', uz: 'Binafsha', en: 'Purple' },
  { hex: '#D4AF37', ru: 'Золотой', uz: 'Oltin rang', en: 'Gold' },
  { hex: '#C0C0C0', ru: 'Серебряный', uz: 'Kumush rang', en: 'Silver' }
];

const SHOE_SPECS_CATALOG = [
  { key: 'leather', ru: 'Натуральная кожа', uz: 'Tabiiy charm', en: 'Genuine Leather', icon: 'shield' },
  { key: 'suede', ru: 'Натуральная замша', uz: 'Tabiiy zamsha', en: 'Genuine Suede', icon: 'feather' },
  { key: 'nubuck', ru: 'Премиум нубук', uz: 'Premium nubuk', en: 'Premium Nubuck', icon: 'feather' },
  { key: 'anatomical', ru: 'Анатомическая стелька', uz: 'Anatomik patak', en: 'Anatomical Insole', icon: 'foot' },
  { key: 'breathable', ru: 'Дышащий материал', uz: 'Nafas oluvchi', en: 'Breathable', icon: 'wind' },
  { key: 'waterproof', ru: 'Водонепроницаемые', uz: 'Suv o‘tkazmas', en: 'Waterproof', icon: 'drop' },
  { key: 'fur', ru: 'Натуральный мех', uz: 'Tabiiy mo‘yna', en: 'Natural Fur', icon: 'snow' },
  { key: 'handmade', ru: 'Ручная работа', uz: 'Qo‘l mehnati', en: 'Handcrafted', icon: 'star' },
  { key: 'lightweight', ru: 'Лёгкая подошва', uz: 'Yengil taglik', en: 'Lightweight Sole', icon: 'feather' },
  { key: 'nonslip', ru: 'Нескользящая подошва', uz: 'Sirpanmaydigan taglik', en: 'Non-slip Sole', icon: 'grid' },
  { key: 'orthopedic', ru: 'Ортопедическая поддержка', uz: 'Ortopedik tayanch', en: 'Orthopedic Support', icon: 'heart' },
  { key: 'turkey', ru: 'Производство Турция', uz: 'Turkiya ishlab chiqarishi', en: 'Made in Turkey', icon: 'globe' },
  { key: 'italy', ru: 'Итальянский дизайн', uz: 'Italiya dizayni', en: 'Italian Design', icon: 'crown' },
  { key: 'allseason', ru: 'Демисезонные', uz: 'Bahor-kuzgi', en: 'All-Season', icon: 'sun' },
  { key: 'summer', ru: 'Летняя перфорация', uz: 'Yozgi teshikli', en: 'Summer Perforated', icon: 'sun' },
  { key: 'winter', ru: 'Зимнее утепление', uz: 'Qishki issiq', en: 'Winter Insulated', icon: 'snow' },
  { key: 'flexible', ru: 'Гибкая колодка', uz: 'Egiluvchan qolip', en: 'Flexible Last', icon: 'wave' },
  { key: 'warranty', ru: 'Гарантия качества', uz: 'Sifat kafolati', en: 'Quality Guarantee', icon: 'check' }
];

const CABANI_ACC_SPECS_CATALOG = [
  { key: 'leather', ru: 'Натуральная кожа', uz: 'Tabiiy charm', en: 'Genuine Leather', icon: 'shield' },
  { key: 'handmade', ru: 'Ручная работа', uz: 'Qo‘l mehnati', en: 'Handcrafted', icon: 'star' },
  { key: 'turkey', ru: 'Производство Турция', uz: 'Turkiya ishlab chiqarishi', en: 'Made in Turkey', icon: 'globe' },
  { key: 'italy', ru: 'Итальянский дизайн', uz: 'Italiya dizayni', en: 'Italian Design', icon: 'crown' },
  { key: 'waterproof', ru: 'Влагостойкая пропитка', uz: 'Namlikdan himoya', en: 'Water Resistant', icon: 'drop' },
  { key: 'metal_hardware', ru: 'Металлическая фурнитура', uz: 'Metall furnitura', en: 'Metal Hardware', icon: 'shield' },
  { key: 'laptop_slot', ru: 'Отделение для ноутбука', uz: 'Noutbuk bo‘limi', en: 'Laptop Compartment', icon: 'grid' },
  { key: 'a4_fit', ru: 'Помещается формат A4', uz: 'A4 hujjat sig‘adi', en: 'Fits A4 Documents', icon: 'grid' },
  { key: 'shoulder_strap', ru: 'Съёмный плечевой ремень', uz: 'Yechiladigan yelka kamari', en: 'Detachable Strap', icon: 'wave' },
  { key: 'gift_box', ru: 'Подарочная упаковка', uz: 'Sovg‘a qutisi bilan', en: 'Gift Box Included', icon: 'crown' },
  { key: 'rfid_safe', ru: 'Защита карт', uz: 'Karta bo‘limlari', en: 'Card Slots', icon: 'check' },
  { key: 'warranty', ru: 'Гарантия качества', uz: 'Sifat kafolati', en: 'Quality Guarantee', icon: 'check' }
];

const SPEC_SVG_ICONS = {
  shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>',
  feather: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.24 12.24a6 6 0 0 0-8.49-8.49L5 10.5V19h8.5z"/><line x1="16" y1="8" x2="2" y2="22"/></svg>',
  foot: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 16v-2a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v2a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z"/></svg>',
  wind: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9.59 4.59A2 2 0 1 1 11 8H2m10.59 11.41A2 2 0 1 0 14 16H2m15.73-8.27A2.5 2.5 0 1 1 19.5 12H2"/></svg>',
  drop: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/></svg>',
  snow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="2" x2="12" y2="22"/><line x1="2" y1="12" x2="22" y2="12"/><line x1="4.93" y1="4.93" x2="19.07" y2="19.07"/><line x1="19.07" y1="4.93" x2="4.93" y2="19.07"/></svg>',
  star: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>',
  grid: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>',
  heart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>',
  globe: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/></svg>',
  crown: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 18h20l-2-11-5 5-3-7-3 7-5-5-2 11z"/></svg>',
  sun: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/></svg>',
  wave: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 12c2-3 4-3 6 0s4 3 6 0 4-3 6 0"/></svg>',
  check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg>'
};

const SIZE_CHART_ROWS = [
  ['36', '3,5', '4', '23'], ['37', '4', '5', '23,7'], ['38', '5', '6', '24,3'],
  ['39', '6', '7', '25'], ['40', '6,5', '7,5', '25,7'], ['41', '7', '8', '26,3'],
  ['42', '8', '9', '27'], ['43', '9', '10', '27,7'], ['44', '9,5', '10,5', '28,3'],
  ['45', '10,5', '11,5', '29'], ['46', '11', '12', '29,7'], ['47', '12', '13', '31,1'],
  ['48', '13', '14', '31,8'], ['49', '14', '15', '32,5']
];

const SIZE_CALC_DATA = [
  { tr: '36', uk: '3.5', us: '4', cm: 23.0 }, { tr: '37', uk: '4', us: '5', cm: 23.7 },
  { tr: '38', uk: '5', us: '6', cm: 24.3 }, { tr: '39', uk: '6', us: '7', cm: 25.0 },
  { tr: '40', uk: '6.5', us: '7.5', cm: 25.7 }, { tr: '41', uk: '7', us: '8', cm: 26.3 },
  { tr: '42', uk: '8', us: '9', cm: 27.0 }, { tr: '43', uk: '9', us: '10', cm: 27.7 },
  { tr: '44', uk: '9.5', us: '10.5', cm: 28.3 }, { tr: '45', uk: '10.5', us: '11.5', cm: 29.0 },
  { tr: '46', uk: '11', us: '12', cm: 29.7 }, { tr: '47', uk: '12', us: '13', cm: 31.1 },
  { tr: '48', uk: '13', us: '14', cm: 31.8 }, { tr: '49', uk: '14', us: '15', cm: 32.5 }
];

const DESIGN_TEMPLATES = [
  { id: 'signature', icon: '👑', name: { uz: 'CABANI Signature', ru: 'CABANI Signature', en: 'CABANI Signature' }, desc: { uz: 'Editorial luks, Playfair, oltin chiziqlar (#B08A3E)', ru: 'Editorial люкс, Playfair, золотые линии (#B08A3E)', en: 'Editorial luxury, Playfair & gold lines (#B08A3E)' }, isDark: false, defaultHeader: '#F7F6F2', prevHdr: '#F7F6F2', prevBody: '#FAF8F4', prevAcc: '#B08A3E' },
  { id: 'navy_white', icon: '🌊', name: { uz: 'Oq + Ko‘k Header', ru: 'Белый + Синий Header', en: 'White + Navy Header' }, desc: { uz: 'Sof oq fon va #092240 brend ko‘k header', ru: 'Белый фон и синий #092240 header', en: 'Crisp white body with #092240 navy header' }, isDark: false, defaultHeader: '#092240', prevHdr: '#092240', prevBody: '#FFFFFF', prevAcc: '#092240' },
  { id: 'classic', icon: '✨', name: { uz: 'Klassik Oq-Oltin', ru: 'Классика Бело-Золотой', en: 'Classic Ivory-Gold' }, desc: { uz: 'Krem #F7F6F2 fon, oq header, oltin urg‘u', ru: 'Кремовый #F7F6F2 фон, белый header, золото', en: 'Warm cream #F7F6F2 with crisp white header' }, isDark: false, defaultHeader: '#FFFFFF', prevHdr: '#FFFFFF', prevBody: '#F7F6F2', prevAcc: '#B89146' },
  { id: 'navy', icon: '🌌', name: { uz: 'To‘liq To‘q Ko‘k', ru: 'Полный Тёмно-Синий', en: 'Full Midnight Navy' }, desc: { uz: '#092240 to‘liq tungi brend uslubi', ru: '#092240 полный ночной стиль бренда', en: 'Full #092240 midnight navy brand theme' }, isDark: true, defaultHeader: '#092240', prevHdr: '#092240', prevBody: '#0F2D52', prevAcc: '#D4AF37' },
  { id: 'obsidian', icon: '🖤', name: { uz: 'Qora-Oltin Luks', ru: 'Чёрно-Золотой Люкс', en: 'Obsidian Gold Luxury' }, desc: { uz: '#0B0C10 obsidian qora va #E5B84B oltin', ru: '#0B0C10 чёрный обсидиан и #E5B84B золото', en: 'Obsidian #0B0C10 with #E5B84B luxury gold' }, isDark: true, defaultHeader: '#0B0C10', prevHdr: '#0B0C10', prevBody: '#13151B', prevAcc: '#E5B84B' }
];

const HEADER_PRESETS = [
  { hex: '#092240', tone: 'dark', label: { uz: 'Brend Ko‘k', ru: 'Бренд Синий', en: 'Brand Navy' } },
  { hex: '#FFFFFF', tone: 'light', label: { uz: 'Oq', ru: 'Белый', en: 'White' } },
  { hex: '#F7F6F2', tone: 'light', label: { uz: 'Krem', ru: 'Кремовый', en: 'Cream' } },
  { hex: '#0B0C10', tone: 'dark', label: { uz: 'Qora', ru: 'Чёрный', en: 'Black' } },
  { hex: '#3B1820', tone: 'dark', label: { uz: 'Bordo', ru: 'Бордо', en: 'Bordeaux' } }
];

const ACCENT_PRESETS = [
  { val: 'auto', hex: '#B08A3E', label: { uz: 'Avto (Shablon)', ru: 'Авто (Шаблон)', en: 'Auto' } },
  { val: '#B08A3E', hex: '#B08A3E', label: { uz: 'Signature Oltin', ru: 'Signature Золото', en: 'Signature Gold' } },
  { val: '#D4AF37', hex: '#D4AF37', label: { uz: 'Qirollik Oltin', ru: 'Королев. Золото', en: 'Royal Gold' } },
  { val: '#092240', hex: '#092240', label: { uz: 'Brend Ko‘k', ru: 'Бренд Синий', en: 'Brand Navy' } },
  { val: '#8B2635', hex: '#8B2635', label: { uz: 'Bordo', ru: 'Бордо', en: 'Bordeaux' } },
  { val: '#1E7E53', hex: '#1E7E53', label: { uz: 'Zumrad', ru: 'Изумруд', en: 'Emerald' } },
  { val: '#C97A40', hex: '#C97A40', label: { uz: 'Konyak / Mis', ru: 'Коньяк / Медь', en: 'Cognac' } }
];

const RADIUS_PRESETS = [
  { id: 'sharp', px: '5px', label: { uz: 'Qirrali', ru: 'Чёткие', en: 'Sharp' } },
  { id: 'classic', px: '14px', label: { uz: 'Standart Luks', ru: 'Стандарт Люкс', en: 'Classic' } },
  { id: 'soft', px: '22px', label: { uz: 'Yumshoq', ru: 'Мягкие', en: 'Soft' } }
];

const DEMO_PRODUCTS = [
  // --- 1-10: OYOQ KIYIMLAR (Shoes) ---
  {
    id: 'demo-shoe-1', article: 'CB-101', featured_3d: true,
    name_ru: 'Cabani Classic Oxford Премиум Кожа', name_uz: 'Cabani Classic Oxford Premium Charm', name_en: 'Cabani Classic Oxford Premium Leather',
    desc_ru: 'Натуральная телячья кожа премиум-класса, дышащая анатомическая стелька и гибкая подошва.',
    desc_uz: 'Premium toifadagi tabiiy buzoq charmi, nafas oluvchi anatomik patak va egiluvchan taglik.',
    desc_en: 'Premium genuine calfskin leather with breathable anatomical insole and flexible sole.',
    category_id: null, _demoCatNameRu: 'Туфли', _demoCatNameUz: 'Tuflilar', _demoCatNameEn: 'Dress Shoes',
    price: 720000, old_price: 890000, discount_percent: 19, sizes: [39, 40, 41, 42, 43, 44], low_stock: true,
    video_url: 'https://assets.mixkit.co/videos/preview/mixkit-man-tying-his-black-leather-shoes-42848-large.mp4',
    colors: [
      { id: 'c-s1-blk', hex: '#111111', ru: 'Чёрный', uz: 'Qora', en: 'Black', in_stock: true, gallery: ['https://images.unsplash.com/photo-1614252369475-531eba835eb1?auto=format&fit=crop&w=800&q=85'] },
      { id: 'c-s1-brn', hex: '#6B4226', ru: 'Коричневый', uz: 'Jigarrang', en: 'Brown', in_stock: true, gallery: ['https://images.unsplash.com/photo-1533867617858-e7b97e060509?auto=format&fit=crop&w=800&q=85'] },
      { id: 'c-s1-tan', hex: '#C68B59', ru: 'Кэмел', uz: 'Och jigarrang', en: 'Tan', in_stock: true, gallery: ['https://images.unsplash.com/photo-1449505278894-297fdb3edbc1?auto=format&fit=crop&w=800&q=85'] }
    ],
    media: [{ type: 'image', url: 'https://images.unsplash.com/photo-1614252369475-531eba835eb1?auto=format&fit=crop&w=800&q=85' }],
    created_at: new Date().toISOString()
  },
  {
    id: 'demo-shoe-2', article: 'CB-102', featured_3d: true,
    name_ru: 'Cabani Milano Penny Лоферы', name_uz: 'Cabani Milano Penny Lofer', name_en: 'Cabani Milano Penny Loafers',
    desc_ru: 'Итальянская замша, мягкая посадка без шнуровки, идеальны для делового и повседневного стиля.',
    desc_uz: 'Italiya zamshasi, bog‘ichsiz qulay qolip, rasmiy va kundalik uslub uchun ideal.',
    desc_en: 'Italian suede slip-on loafers crafted for effortless business and smart-casual wear.',
    category_id: null, _demoCatNameRu: 'Лоферы', _demoCatNameUz: 'Loferlar', _demoCatNameEn: 'Loafers',
    price: 680000, old_price: 820000, discount_percent: 17, sizes: [39, 40, 41, 42, 43, 44], low_stock: false,
    colors: [
      { id: 'c-s2-brn', hex: '#5C3A21', ru: 'Тёмно-коричневый', uz: 'To‘q jigarrang', en: 'Dark Brown', in_stock: true, gallery: ['https://images.unsplash.com/photo-1533867617858-e7b97e060509?auto=format&fit=crop&w=800&q=85'] },
      { id: 'c-s2-nvy', hex: '#1B365D', ru: 'Тёмно-синий', uz: 'To‘q ko‘k', en: 'Navy', in_stock: true, gallery: ['https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?auto=format&fit=crop&w=800&q=85'] },
      { id: 'c-s2-blk', hex: '#111111', ru: 'Чёрный', uz: 'Qora', en: 'Black', in_stock: true, gallery: ['https://images.unsplash.com/photo-1614252369475-531eba835eb1?auto=format&fit=crop&w=800&q=85'] }
    ],
    media: [{ type: 'image', url: 'https://images.unsplash.com/photo-1533867617858-e7b97e060509?auto=format&fit=crop&w=800&q=85' }],
    created_at: new Date().toISOString()
  },
  {
    id: 'demo-shoe-3', article: 'CB-103', featured_3d: true,
    name_ru: 'Cabani Urban White Кожаные Кроссовки', name_uz: 'Cabani Urban White Charm Krossovka', name_en: 'Cabani Urban White Leather Sneakers',
    desc_ru: 'Минималистичные кожаные кроссовки с ультралёгкой подошвой EVA на каждый день.',
    desc_uz: 'Kundalik kiyish uchun yengil EVA taglikli minimalist charm krossovkalar.',
    desc_en: 'Minimalist full-grain leather sneakers with ultra-light EVA outsole.',
    category_id: null, _demoCatNameRu: 'Кроссовки', _demoCatNameUz: 'Krossovkalar', _demoCatNameEn: 'Sneakers',
    price: 590000, old_price: 710000, discount_percent: 17, sizes: [38, 39, 40, 41, 42, 43, 44, 45], low_stock: false,
    video_url: 'https://assets.mixkit.co/videos/preview/mixkit-close-up-of-white-sneakers-walking-42852-large.mp4',
    colors: [
      { id: 'c-s3-wht', hex: '#FFFFFF', ru: 'Белый', uz: 'Oq', en: 'White', in_stock: true, gallery: ['https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=800&q=85'] },
      { id: 'c-s3-blk', hex: '#141414', ru: 'Чёрный', uz: 'Qora', en: 'Black', in_stock: true, gallery: ['https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=85'] },
      { id: 'c-s3-gry', hex: '#8E94A0', ru: 'Серый', uz: 'Kulrang', en: 'Grey', in_stock: true, gallery: ['https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=800&q=85'] }
    ],
    media: [{ type: 'image', url: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=800&q=85' }],
    created_at: new Date().toISOString()
  },
  {
    id: 'demo-shoe-4', article: 'CB-104', featured_3d: true,
    name_ru: 'Cabani Chelsea Heritage Ботинки', name_uz: 'Cabani Chelsea Heritage Botinka', name_en: 'Cabani Chelsea Heritage Boots',
    desc_ru: 'Классические ботинки Челси из плотной натуральной кожи с эластичными вставками.',
    desc_uz: 'Elastik qo‘shimchali qalin tabiiy charmdan ishlangan klassik Chelsi botinkalari.',
    desc_en: 'Classic Chelsea boots crafted from rich leather with elastic side panels.',
    category_id: null, _demoCatNameRu: 'Ботинки', _demoCatNameUz: 'Botinkalar', _demoCatNameEn: 'Boots',
    price: 890000, old_price: 1050000, discount_percent: 15, sizes: [40, 41, 42, 43, 44], low_stock: true,
    colors: [
      { id: 'c-s4-blk', hex: '#111111', ru: 'Чёрный', uz: 'Qora', en: 'Black', in_stock: true, gallery: ['https://images.unsplash.com/photo-1638247025967-b4e38f787b76?auto=format&fit=crop&w=800&q=85'] },
      { id: 'c-s4-brn', hex: '#6B4226', ru: 'Коричневый', uz: 'Jigarrang', en: 'Brown', in_stock: true, gallery: ['https://images.unsplash.com/photo-1608256246200-53e635b5b65f?auto=format&fit=crop&w=800&q=85'] }
    ],
    media: [{ type: 'image', url: 'https://images.unsplash.com/photo-1638247025967-b4e38f787b76?auto=format&fit=crop&w=800&q=85' }],
    created_at: new Date().toISOString()
  },
  {
    id: 'demo-shoe-5', article: 'CB-105', featured_3d: true,
    name_ru: 'Cabani Comfort Мокасины Замша', name_uz: 'Cabani Comfort Zamsha Mokasin', name_en: 'Cabani Comfort Suede Moccasins',
    desc_ru: 'Лёгкие дышащие мокасины из мягкой замши с нескользящей резиновой подошвой.',
    desc_uz: 'Sirpanmaydigan rezina taglikli yumshoq zamshadan yengil mokasinlar.',
    desc_en: 'Breathable soft suede moccasins with flexible anti-slip rubber sole.',
    category_id: null, _demoCatNameRu: 'Мокасины', _demoCatNameUz: 'Mokasinlar', _demoCatNameEn: 'Moccasins',
    price: 540000, old_price: 640000, discount_percent: 16, sizes: [39, 40, 41, 42, 43, 44], low_stock: false,
    colors: [
      { id: 'c-s5-bge', hex: '#D8C3A5', ru: 'Бежевый', uz: 'Bej', en: 'Beige', in_stock: true, gallery: ['https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=800&q=85'] },
      { id: 'c-s5-nvy', hex: '#1B365D', ru: 'Тёмно-синий', uz: 'To‘q ko‘k', en: 'Navy', in_stock: true, gallery: ['https://images.unsplash.com/photo-1560769629-975ec94e6a86?auto=format&fit=crop&w=800&q=85'] }
    ],
    media: [{ type: 'image', url: 'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=800&q=85' }],
    created_at: new Date().toISOString()
  },
  {
    id: 'demo-shoe-6', article: 'CB-106', featured_3d: true,
    name_ru: 'Cabani Derby Brogue Коньяк', name_uz: 'Cabani Derby Brogue Konyak', name_en: 'Cabani Derby Brogue Cognac',
    desc_ru: 'Элегантные дерби с декоративной перфорацией из кожи коньячного оттенка.',
    desc_uz: 'Konyak rangli tabiiy charmdan ishlangan nafis derbi tuflilar.',
    desc_en: 'Refined cognac leather derby brogues with classic perforations.',
    category_id: null, _demoCatNameRu: 'Туфли', _demoCatNameUz: 'Tuflilar', _demoCatNameEn: 'Dress Shoes',
    price: 760000, old_price: 920000, discount_percent: 17, sizes: [40, 41, 42, 43, 44], low_stock: false,
    colors: [
      { id: 'c-s6-cog', hex: '#B86B35', ru: 'Коньячный', uz: 'Konyak', en: 'Cognac', in_stock: true, gallery: ['https://images.unsplash.com/photo-1449505278894-297fdb3edbc1?auto=format&fit=crop&w=800&q=85'] },
      { id: 'c-s6-blk', hex: '#111111', ru: 'Чёрный', uz: 'Qora', en: 'Black', in_stock: true, gallery: ['https://images.unsplash.com/photo-1614252369475-531eba835eb1?auto=format&fit=crop&w=800&q=85'] }
    ],
    media: [{ type: 'image', url: 'https://images.unsplash.com/photo-1449505278894-297fdb3edbc1?auto=format&fit=crop&w=800&q=85' }],
    created_at: new Date().toISOString()
  },
  {
    id: 'demo-shoe-7', article: 'CB-107', featured_3d: false,
    name_ru: 'Cabani Air Runner Кроссовки', name_uz: 'Cabani Air Runner Krossovka', name_en: 'Cabani Air Runner Sneakers',
    desc_ru: 'Дышащий верх и амортизирующая подошва для активного ритма города.',
    desc_uz: 'Shahar ritmi uchun nafas oluvchi ustki qism va yumshoq amortizatsiyali taglik.',
    desc_en: 'Breathable mesh & leather runner with responsive cushioned sole.',
    category_id: null, _demoCatNameRu: 'Кроссовки', _demoCatNameUz: 'Krossovkalar', _demoCatNameEn: 'Sneakers',
    price: 620000, old_price: 0, discount_percent: 0, sizes: [39, 40, 41, 42, 43, 44, 45], low_stock: false,
    colors: [
      { id: 'c-s7-red', hex: '#B91C1C', ru: 'Красный', uz: 'Qizil', en: 'Red', in_stock: true, gallery: ['https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=85'] },
      { id: 'c-s7-wht', hex: '#F3F4F6', ru: 'Белый', uz: 'Oq', en: 'White', in_stock: true, gallery: ['https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=800&q=85'] }
    ],
    media: [{ type: 'image', url: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=85' }],
    created_at: new Date().toISOString()
  },
  {
    id: 'demo-shoe-8', article: 'CB-108', featured_3d: false,
    name_ru: 'Cabani Winter Fur Зимние Ботинки', name_uz: 'Cabani Winter Fur Qishki Botinka', name_en: 'Cabani Winter Fur Boots',
    desc_ru: 'Утеплённые зимние ботинки с натуральным мехом и глубоким протектором.',
    desc_uz: 'Tabiiy mo‘ynali va sirpanmaydigan chuqur protektorli qishki botinka.',
    desc_en: 'Insulated winter boots with natural fur lining and rugged grip.',
    category_id: null, _demoCatNameRu: 'Ботинки', _demoCatNameUz: 'Botinkalar', _demoCatNameEn: 'Boots',
    price: 940000, old_price: 1120000, discount_percent: 16, sizes: [40, 41, 42, 43, 44], low_stock: true,
    colors: [
      { id: 'c-s8-brn', hex: '#4B2E1E', ru: 'Коричневый', uz: 'Jigarrang', en: 'Brown', in_stock: true, gallery: ['https://images.unsplash.com/photo-1608256246200-53e635b5b65f?auto=format&fit=crop&w=800&q=85'] },
      { id: 'c-s8-blk', hex: '#111111', ru: 'Чёрный', uz: 'Qora', en: 'Black', in_stock: true, gallery: ['https://images.unsplash.com/photo-1638247025967-b4e38f787b76?auto=format&fit=crop&w=800&q=85'] }
    ],
    media: [{ type: 'image', url: 'https://images.unsplash.com/photo-1608256246200-53e635b5b65f?auto=format&fit=crop&w=800&q=85' }],
    created_at: new Date().toISOString()
  },
  {
    id: 'demo-shoe-9', article: 'CB-109', featured_3d: false,
    name_ru: 'Cabani Double Monk Ремень Туфли', name_uz: 'Cabani Double Monk Tufli', name_en: 'Cabani Double Monk Strap Shoes',
    desc_ru: 'Статусные туфли-монки с двойной металлической пряжкой и кожаной подкладкой.',
    desc_uz: 'Qo‘sh metall tokali va charm astarli zamonaviy monk tuflilar.',
    desc_en: 'Distinguished double monk strap dress shoes in polished leather.',
    category_id: null, _demoCatNameRu: 'Туфли', _demoCatNameUz: 'Tuflilar', _demoCatNameEn: 'Dress Shoes',
    price: 790000, old_price: 0, discount_percent: 0, sizes: [40, 41, 42, 43], low_stock: false,
    colors: [
      { id: 'c-s9-brd', hex: '#7A1C1C', ru: 'Бордовый', uz: 'Bordo', en: 'Burgundy', in_stock: true, gallery: ['https://images.unsplash.com/photo-1533867617858-e7b97e060509?auto=format&fit=crop&w=800&q=85'] },
      { id: 'c-s9-blk', hex: '#111111', ru: 'Чёрный', uz: 'Qora', en: 'Black', in_stock: true, gallery: ['https://images.unsplash.com/photo-1614252369475-531eba835eb1?auto=format&fit=crop&w=800&q=85'] }
    ],
    media: [{ type: 'image', url: 'https://images.unsplash.com/photo-1533867617858-e7b97e060509?auto=format&fit=crop&w=800&q=85' }],
    created_at: new Date().toISOString()
  },
  {
    id: 'demo-shoe-10', article: 'CB-110', featured_3d: false,
    name_ru: 'Cabani Summer Slip-On Кеды', name_uz: 'Cabani Summer Slip-On Ked', name_en: 'Cabani Summer Slip-On Sneakers',
    desc_ru: 'Лёгкие летние слипоны без шнурков для максимального комфорта в жару.',
    desc_uz: 'Issiq kunlar uchun bog‘ichsiz yengil yozgi slip-on kedlar.',
    desc_en: 'Lightweight laceless summer slip-ons built for breathable comfort.',
    category_id: null, _demoCatNameRu: 'Кроссовки', _demoCatNameUz: 'Krossovkalar', _demoCatNameEn: 'Sneakers',
    price: 490000, old_price: 580000, discount_percent: 16, sizes: [39, 40, 41, 42, 43, 44], low_stock: false,
    colors: [
      { id: 'c-s10-gry', hex: '#7D8491', ru: 'Серый', uz: 'Kulrang', en: 'Grey', in_stock: true, gallery: ['https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=800&q=85'] },
      { id: 'c-s10-wht', hex: '#FFFFFF', ru: 'Белый', uz: 'Oq', en: 'White', in_stock: true, gallery: ['https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=800&q=85'] }
    ],
    media: [{ type: 'image', url: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=800&q=85' }],
    created_at: new Date().toISOString()
  },

  // --- 11-15: KAMARLAR (Belts) ---
  {
    id: 'demo-belt-1', article: 'CB-B01', featured_3d: true,
    name_ru: 'Cabani Classic Ремень Натуральная Кожа', name_uz: 'Cabani Classic Tabiiy Charm Kamar', name_en: 'Cabani Classic Genuine Leather Belt',
    desc_ru: 'Цельнокроеный кожаный ремень шириной 3.5 см с матовой стальной пряжкой.',
    desc_uz: '3.5 sm kenglikdagi yaxlit tabiiy charm kamar, zanglamaydigan po‘lat toka.',
    desc_en: 'Full-grain 3.5cm leather belt with brushed steel buckle.',
    category_id: null, _demoCatNameRu: 'Ремни', _demoCatNameUz: 'Kamarlar', _demoCatNameEn: 'Belts',
    price: 210000, old_price: 260000, discount_percent: 19, sizes: ['105', '110', '115', '120', '125'], low_stock: false,
    specs: [{ _cabani_meta: true, product_type: 'accessory_sized', show_size_chart: false, show_material: true, show_sole: false, show_delivery: true, show_store: true }],
    colors: [
      { id: 'c-b1-blk', hex: '#111111', ru: 'Чёрный', uz: 'Qora', en: 'Black', in_stock: true, gallery: ['https://images.unsplash.com/photo-1624222247344-550fb60583dc?auto=format&fit=crop&w=800&q=85'] },
      { id: 'c-b1-brn', hex: '#6B4226', ru: 'Коричневый', uz: 'Jigarrang', en: 'Brown', in_stock: true, gallery: ['https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=800&q=85'] }
    ],
    media: [{ type: 'image', url: 'https://images.unsplash.com/photo-1624222247344-550fb60583dc?auto=format&fit=crop&w=800&q=85' }],
    created_at: new Date().toISOString()
  },
  {
    id: 'demo-belt-2', article: 'CB-B02', featured_3d: false,
    name_ru: 'Cabani Auto-Lock Ремень Коричневый', name_uz: 'Cabani Auto-Lock Jigarrang Kamar', name_en: 'Cabani Auto-Lock Brown Belt',
    desc_ru: 'Удобная автоматическая пряжка без отверстий, мягкая телячья кожа.',
    desc_uz: 'Teshiksiz qulay avtomat tokali yumshoq buzoq charmi kamari.',
    desc_en: 'Ratchet auto-lock buckle belt in smooth calfskin leather.',
    category_id: null, _demoCatNameRu: 'Ремни', _demoCatNameUz: 'Kamarlar', _demoCatNameEn: 'Belts',
    price: 240000, old_price: 0, discount_percent: 0, sizes: ['110', '115', '120', '125'], low_stock: false,
    specs: [{ _cabani_meta: true, product_type: 'accessory_sized', show_size_chart: false, show_material: true, show_sole: false, show_delivery: true, show_store: true }],
    colors: [
      { id: 'c-b2-brn', hex: '#6B4226', ru: 'Коричневый', uz: 'Jigarrang', en: 'Brown', in_stock: true, gallery: ['https://images.unsplash.com/photo-1624222247344-550fb60583dc?auto=format&fit=crop&w=800&q=85'] },
      { id: 'c-b2-blk', hex: '#111111', ru: 'Чёрный', uz: 'Qora', en: 'Black', in_stock: true, gallery: ['https://images.unsplash.com/photo-1624222247344-550fb60583dc?auto=format&fit=crop&w=800&q=85'] }
    ],
    media: [{ type: 'image', url: 'https://images.unsplash.com/photo-1624222247344-550fb60583dc?auto=format&fit=crop&w=800&q=85' }],
    created_at: new Date().toISOString()
  },
  {
    id: 'demo-belt-3', article: 'CB-B03', featured_3d: false,
    name_ru: 'Cabani Suede Замшевый Ремень', name_uz: 'Cabani Suede Zamsha Kamar', name_en: 'Cabani Suede Belt',
    desc_ru: 'Идеально сочетается с замшевыми лоферами и мокасинами CABANI.',
    desc_uz: 'CABANI zamsha lofer va mokasinlari bilan mukammal uyg‘unlashadi.',
    desc_en: 'Crafted to pair seamlessly with CABANI suede loafers and moccasins.',
    category_id: null, _demoCatNameRu: 'Ремни', _demoCatNameUz: 'Kamarlar', _demoCatNameEn: 'Belts',
    price: 195000, old_price: 230000, discount_percent: 15, sizes: ['105', '110', '115', '120'], low_stock: true,
    specs: [{ _cabani_meta: true, product_type: 'accessory_sized', show_size_chart: false, show_material: true, show_sole: false, show_delivery: true, show_store: true }],
    colors: [
      { id: 'c-b3-nvy', hex: '#1B365D', ru: 'Тёмно-синий', uz: 'To‘q ko‘k', en: 'Navy', in_stock: true, gallery: ['https://images.unsplash.com/photo-1624222247344-550fb60583dc?auto=format&fit=crop&w=800&q=85'] },
      { id: 'c-b3-bge', hex: '#D8C3A5', ru: 'Бежевый', uz: 'Bej', en: 'Beige', in_stock: true, gallery: ['https://images.unsplash.com/photo-1624222247344-550fb60583dc?auto=format&fit=crop&w=800&q=85'] }
    ],
    media: [{ type: 'image', url: 'https://images.unsplash.com/photo-1624222247344-550fb60583dc?auto=format&fit=crop&w=800&q=85' }],
    created_at: new Date().toISOString()
  },
  {
    id: 'demo-belt-4', article: 'CB-B04', featured_3d: false,
    name_ru: 'Cabani Reversible Двусторонний Ремень', name_uz: 'Cabani Reversible Ikki Tomonlama Kamar', name_en: 'Cabani Reversible Leather Belt',
    desc_ru: 'Чёрный с одной стороны, коричневый с другой — поворотная пряжка 2-в-1.',
    desc_uz: 'Bir tomoni qora, ikkinchi tomoni jigarrang — aylanadigan 2-si-1 da toka.',
    desc_en: 'Black on one side, brown on the other with twist-buckle mechanism.',
    category_id: null, _demoCatNameRu: 'Ремни', _demoCatNameUz: 'Kamarlar', _demoCatNameEn: 'Belts',
    price: 265000, old_price: 0, discount_percent: 0, sizes: ['110', '115', '120', '125'], low_stock: false,
    specs: [{ _cabani_meta: true, product_type: 'accessory_sized', show_size_chart: false, show_material: true, show_sole: false, show_delivery: true, show_store: true }],
    colors: [
      { id: 'c-b4-mix', hex: '#2B1F1A', ru: 'Чёрный / Коричневый', uz: 'Qora / Jigarrang', en: 'Black / Brown', in_stock: true, gallery: ['https://images.unsplash.com/photo-1624222247344-550fb60583dc?auto=format&fit=crop&w=800&q=85'] }
    ],
    media: [{ type: 'image', url: 'https://images.unsplash.com/photo-1624222247344-550fb60583dc?auto=format&fit=crop&w=800&q=85' }],
    created_at: new Date().toISOString()
  },
  {
    id: 'demo-belt-5', article: 'CB-B05', featured_3d: false,
    name_ru: 'Cabani Casual Плетёный Ремень', name_uz: 'Cabani Casual To‘qilgan Kamar', name_en: 'Cabani Casual Braided Belt',
    desc_ru: 'Стильный кожаный плетёный ремень под джинсы и повседневные образы.',
    desc_uz: 'Jinsi va kundalik uslub uchun zamonaviy to‘qilgan charm kamar.',
    desc_en: 'Hand-braided leather belt ideal for jeans and casual outfits.',
    category_id: null, _demoCatNameRu: 'Ремни', _demoCatNameUz: 'Kamarlar', _demoCatNameEn: 'Belts',
    price: 225000, old_price: 0, discount_percent: 0, sizes: ['105', '110', '115', '120'], low_stock: false,
    specs: [{ _cabani_meta: true, product_type: 'accessory_sized', show_size_chart: false, show_material: true, show_sole: false, show_delivery: true, show_store: true }],
    colors: [
      { id: 'c-b5-tan', hex: '#C68B59', ru: 'Рыжий / Кэмел', uz: 'Och jigarrang', en: 'Tan', in_stock: true, gallery: ['https://images.unsplash.com/photo-1624222247344-550fb60583dc?auto=format&fit=crop&w=800&q=85'] }
    ],
    media: [{ type: 'image', url: 'https://images.unsplash.com/photo-1624222247344-550fb60583dc?auto=format&fit=crop&w=800&q=85' }],
    created_at: new Date().toISOString()
  },

  // --- 16-20: PORTFELLAR VA SUMKALAR (Briefcases & Bags) ---
  {
    id: 'demo-bag-1', article: 'CB-P01', featured_3d: true,
    name_ru: 'Cabani Executive Кожаный Портфель', name_uz: 'Cabani Executive Charm Portfel', name_en: 'Cabani Executive Leather Briefcase',
    desc_ru: 'Деловой портфель для ноутбука 15.6" и документов формата A4 со съёмным плечевым ремнём.',
    desc_uz: '15.6" noutbuk va A4 hujjatlar uchun yechiladigan yelka kamarli biznes portfel.',
    desc_en: 'Executive leather briefcase fitting 15.6" laptops and A4 documents with detachable strap.',
    category_id: null, _demoCatNameRu: 'Портфели', _demoCatNameUz: 'Portfellar', _demoCatNameEn: 'Briefcases',
    price: 1150000, old_price: 1380000, discount_percent: 17, sizes: [ONE_SIZE_TOKEN], low_stock: true,
    specs: [{ _cabani_meta: true, product_type: 'accessory', show_size_chart: false, show_material: true, show_sole: false, show_delivery: true, show_store: true, dim_ru: '40 × 30 × 10 см, A4', dim_uz: '40 × 30 × 10 sm, A4', dim_en: '40 × 30 × 10 cm, A4' }],
    colors: [
      { id: 'c-p1-blk', hex: '#111111', ru: 'Чёрный', uz: 'Qora', en: 'Black', in_stock: true, gallery: ['https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=800&q=85'] },
      { id: 'c-p1-brn', hex: '#6B4226', ru: 'Коричневый', uz: 'Jigarrang', en: 'Brown', in_stock: true, gallery: ['https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=800&q=85'] }
    ],
    media: [{ type: 'image', url: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=800&q=85' }],
    created_at: new Date().toISOString()
  },
  {
    id: 'demo-bag-2', article: 'CB-P02', featured_3d: true,
    name_ru: 'Cabani Nomad Кожаный Рюкзак', name_uz: 'Cabani Nomad Charm Ryukzak', name_en: 'Cabani Nomad Leather Backpack',
    desc_ru: 'Городской рюкзак из зернистой кожи с мягким отделением для ноутбука и скрытым карманом.',
    desc_uz: 'Noutbuk bo‘limi va yashirin cho‘ntakli tabiiy charmdan shahar ryukzagi.',
    desc_en: 'Pebbled leather city backpack with padded laptop sleeve and hidden pocket.',
    category_id: null, _demoCatNameRu: 'Сумки', _demoCatNameUz: 'Sumkalar', _demoCatNameEn: 'Bags',
    price: 980000, old_price: 1150000, discount_percent: 15, sizes: [ONE_SIZE_TOKEN], low_stock: false,
    specs: [{ _cabani_meta: true, product_type: 'accessory', show_size_chart: false, show_material: true, show_sole: false, show_delivery: true, show_store: true, dim_ru: '42 × 31 × 14 см', dim_uz: '42 × 31 × 14 sm', dim_en: '42 × 31 × 14 cm' }],
    colors: [
      { id: 'c-p2-brn', hex: '#5C3A21', ru: 'Коричневый', uz: 'Jigarrang', en: 'Brown', in_stock: true, gallery: ['https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=800&q=85'] },
      { id: 'c-p2-blk', hex: '#111111', ru: 'Чёрный', uz: 'Qora', en: 'Black', in_stock: true, gallery: ['https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=800&q=85'] }
    ],
    media: [{ type: 'image', url: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=800&q=85' }],
    created_at: new Date().toISOString()
  },
  {
    id: 'demo-bag-3', article: 'CB-P03', featured_3d: false,
    name_ru: 'Cabani Crossbody Сумка через плечо', name_uz: 'Cabani Crossbody Yelka Sumkasi', name_en: 'Cabani Crossbody Shoulder Bag',
    desc_ru: 'Компактная мужская сумка через плечо для телефона, документов и ключей.',
    desc_uz: 'Telefon, hujjat va kalitlar uchun ixcham erkaklar yelka sumkasi.',
    desc_en: 'Compact leather crossbody bag organized for phone, passport, and keys.',
    category_id: null, _demoCatNameRu: 'Сумки', _demoCatNameUz: 'Sumkalar', _demoCatNameEn: 'Bags',
    price: 490000, old_price: 590000, discount_percent: 17, sizes: [ONE_SIZE_TOKEN], low_stock: false,
    specs: [{ _cabani_meta: true, product_type: 'accessory', show_size_chart: false, show_material: true, show_sole: false, show_delivery: true, show_store: true, dim_ru: '24 × 19 × 6 см', dim_uz: '24 × 19 × 6 sm', dim_en: '24 × 19 × 6 cm' }],
    colors: [
      { id: 'c-p3-blk', hex: '#111111', ru: 'Чёрный', uz: 'Qora', en: 'Black', in_stock: true, gallery: ['https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=800&q=85'] }
    ],
    media: [{ type: 'image', url: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=800&q=85' }],
    created_at: new Date().toISOString()
  },
  {
    id: 'demo-bag-4', article: 'CB-P04', featured_3d: false,
    name_ru: 'Cabani Weekender Дорожная Сумка', name_uz: 'Cabani Weekender Safar Sumkasi', name_en: 'Cabani Weekender Travel Bag',
    desc_ru: 'Вместительная кожаная дорожная сумка для командировок и выходных.',
    desc_uz: 'Xizmat safarlari va dam olish kunlari uchun keng charm safar sumkasi.',
    desc_en: 'Spacious leather weekender duffle bag for business trips and getaways.',
    category_id: null, _demoCatNameRu: 'Сумки', _demoCatNameUz: 'Sumkalar', _demoCatNameEn: 'Bags',
    price: 1450000, old_price: 1690000, discount_percent: 14, sizes: [ONE_SIZE_TOKEN], low_stock: true,
    specs: [{ _cabani_meta: true, product_type: 'accessory', show_size_chart: false, show_material: true, show_sole: false, show_delivery: true, show_store: true, dim_ru: '52 × 28 × 24 см', dim_uz: '52 × 28 × 24 sm', dim_en: '52 × 28 × 24 cm' }],
    colors: [
      { id: 'c-p4-cog', hex: '#8B5A2B', ru: 'Коньячный', uz: 'Konyak', en: 'Cognac', in_stock: true, gallery: ['https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=800&q=85'] }
    ],
    media: [{ type: 'image', url: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=800&q=85' }],
    created_at: new Date().toISOString()
  },
  {
    id: 'demo-bag-5', article: 'CB-P05', featured_3d: false,
    name_ru: 'Cabani Clutch Барсетка Кожаная', name_uz: 'Cabani Clutch Charm Barsetka', name_en: 'Cabani Leather Clutch Pouch',
    desc_ru: 'Элегантный клатч-барсетка на молнии с ремешком на запястье.',
    desc_uz: 'Bilak tasmali zamokli nafis charm barsetka-klatch.',
    desc_en: 'Zippered leather wrist clutch pouch with internal card organizer.',
    category_id: null, _demoCatNameRu: 'Сумки', _demoCatNameUz: 'Sumkalar', _demoCatNameEn: 'Bags',
    price: 380000, old_price: 0, discount_percent: 0, sizes: [ONE_SIZE_TOKEN], low_stock: false,
    specs: [{ _cabani_meta: true, product_type: 'accessory', show_size_chart: false, show_material: true, show_sole: false, show_delivery: true, show_store: true, dim_ru: '22 × 13 × 4 см', dim_uz: '22 × 13 × 4 sm', dim_en: '22 × 13 × 4 cm' }],
    colors: [
      { id: 'c-p5-blk', hex: '#111111', ru: 'Чёрный', uz: 'Qora', en: 'Black', in_stock: true, gallery: ['https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=800&q=85'] }
    ],
    media: [{ type: 'image', url: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=800&q=85' }],
    created_at: new Date().toISOString()
  },

  // --- 21-24: AKSESSUARLAR (Wallets, Cardholders, Shoe Care) ---
  {
    id: 'demo-acc-1', article: 'CB-A01', featured_3d: true,
    name_ru: 'Cabani Slim Кошелёк Портмоне', name_uz: 'Cabani Slim Charm Hamyon', name_en: 'Cabani Slim Leather Wallet',
    desc_ru: 'Тонкий кожаный кошелёк на 8 карт и купюры, поставляется в подарочной коробке.',
    desc_uz: '8 ta karta va naqd pul uchun yupqa charm hamyon, sovg‘a qutisida.',
    desc_en: 'Slim bifold leather wallet for 8 cards and cash in gift box.',
    category_id: null, _demoCatNameRu: 'Аксессуары', _demoCatNameUz: 'Aksessuarlar', _demoCatNameEn: 'Accessories',
    price: 220000, old_price: 270000, discount_percent: 19, sizes: [ONE_SIZE_TOKEN], low_stock: false,
    specs: [{ _cabani_meta: true, product_type: 'accessory', show_size_chart: false, show_material: true, show_sole: false, show_delivery: true, show_store: true, dim_ru: '11 × 9 см', dim_uz: '11 × 9 sm', dim_en: '11 × 9 cm' }],
    colors: [
      { id: 'c-a1-blk', hex: '#111111', ru: 'Чёрный', uz: 'Qora', en: 'Black', in_stock: true, gallery: ['https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=800&q=85'] },
      { id: 'c-a1-brn', hex: '#6B4226', ru: 'Коричневый', uz: 'Jigarrang', en: 'Brown', in_stock: true, gallery: ['https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=800&q=85'] }
    ],
    media: [{ type: 'image', url: 'https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=800&q=85' }],
    created_at: new Date().toISOString()
  },
  {
    id: 'demo-acc-2', article: 'CB-A02', featured_3d: false,
    name_ru: 'Cabani Cardholder Картхолдер', name_uz: 'Cabani Karta-Holder', name_en: 'Cabani Leather Cardholder',
    desc_ru: 'Ультратонкий картхолдер из натуральной кожи с RFID-защитой.',
    desc_uz: 'RFID himoyali tabiiy charmdan ultra-yupqa karta-holder.',
    desc_en: 'Ultra-slim genuine leather cardholder with RFID protection.',
    category_id: null, _demoCatNameRu: 'Аксессуары', _demoCatNameUz: 'Aksessuarlar', _demoCatNameEn: 'Accessories',
    price: 135000, old_price: 0, discount_percent: 0, sizes: [ONE_SIZE_TOKEN], low_stock: false,
    specs: [{ _cabani_meta: true, product_type: 'accessory', show_size_chart: false, show_material: true, show_sole: false, show_delivery: true, show_store: true }],
    colors: [
      { id: 'c-a2-nvy', hex: '#1B365D', ru: 'Тёмно-синий', uz: 'To‘q ko‘k', en: 'Navy', in_stock: true, gallery: ['https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=800&q=85'] },
      { id: 'c-a2-blk', hex: '#111111', ru: 'Чёрный', uz: 'Qora', en: 'Black', in_stock: true, gallery: ['https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=800&q=85'] }
    ],
    media: [{ type: 'image', url: 'https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=800&q=85' }],
    created_at: new Date().toISOString()
  },
  {
    id: 'demo-acc-3', article: 'CB-A03', featured_3d: false,
    name_ru: 'Cabani Care Kit Набор по уходу за обувью', name_uz: 'Cabani Care Kit Poyabzal Parvarish To‘plami', name_en: 'Cabani Premium Shoe Care Kit',
    desc_ru: 'Крем, щётка из конского волоса и водоотталкивающий спрей для кожи и замши.',
    desc_uz: 'Krem, ot yolidan cho‘tka va charm/zamsha uchun suv o‘tkazmaydigan sprey.',
    desc_en: 'Polish cream, horsehair brush, and waterproof spray for leather & suede.',
    category_id: null, _demoCatNameRu: 'Аксессуары', _demoCatNameUz: 'Aksessuarlar', _demoCatNameEn: 'Accessories',
    price: 160000, old_price: 195000, discount_percent: 18, sizes: [ONE_SIZE_TOKEN], low_stock: false,
    specs: [{ _cabani_meta: true, product_type: 'accessory', show_size_chart: false, show_material: true, show_sole: false, show_delivery: true, show_store: true }],
    colors: [
      { id: 'c-a3-std', hex: '#B89146', ru: 'Универсальный', uz: 'Universal', en: 'Universal', in_stock: true, gallery: ['https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=800&q=85'] }
    ],
    media: [{ type: 'image', url: 'https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=800&q=85' }],
    created_at: new Date().toISOString()
  },
  {
    id: 'demo-acc-4', article: 'CB-A04', featured_3d: false,
    name_ru: 'Cabani Cedar Формодержатели для обуви', name_uz: 'Cabani Cedar Poyabzal Qolipi', name_en: 'Cabani Cedar Shoe Trees',
    desc_ru: 'Натуральный кедр сохраняет идеальную форму туфель и впитывает влагу.',
    desc_uz: 'Tabiiy kedr yog‘ochi tufli shaklini saqlaydi va namlikni shimadi.',
    desc_en: 'Natural aromatic cedar shoe trees that preserve shape and absorb moisture.',
    category_id: null, _demoCatNameRu: 'Аксессуары', _demoCatNameUz: 'Aksessuarlar', _demoCatNameEn: 'Accessories',
    price: 185000, old_price: 0, discount_percent: 0, sizes: ['39-40', '41-42', '43-44'], low_stock: false,
    specs: [{ _cabani_meta: true, product_type: 'accessory_sized', show_size_chart: false, show_material: true, show_sole: false, show_delivery: true, show_store: true }],
    colors: [
      { id: 'c-a4-ced', hex: '#A47148', ru: 'Кедр', uz: 'Kedr', en: 'Cedar', in_stock: true, gallery: ['https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=800&q=85'] }
    ],
    media: [{ type: 'image', url: 'https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=800&q=85' }],
    created_at: new Date().toISOString()
  }
];

// 5 TA TAYYOR TO'PLAM (Kiyim YO'Q — faqat Oyoq kiyim + Kamar + Portfel/Sumka/Hamyon)
const DEMO_TRY_LOOKS = [
  {
    id: 'demo-set-1', is_active: true, gender: 'men',
    title_ru: '01 Деловой Статус', title_uz: '01 Rasmiy Maqom', title_en: '01 Executive Status',
    cover_image: 'https://images.unsplash.com/photo-1614252369475-531eba835eb1?auto=format&fit=crop&w=800&q=85',
    discount_percent: 10,
    items: [
      { product_id: 'demo-shoe-1', slot: 'shoes' },
      { product_id: 'demo-belt-1', slot: 'belt' },
      { product_id: 'demo-bag-1', slot: 'bag' }
    ]
  },
  {
    id: 'demo-set-2', is_active: true, gender: 'men',
    title_ru: '02 Итальянский Smart-Casual', title_uz: '02 Italiya Smart-Casual', title_en: '02 Italian Smart-Casual',
    cover_image: 'https://images.unsplash.com/photo-1533867617858-e7b97e060509?auto=format&fit=crop&w=800&q=85',
    discount_percent: 10,
    items: [
      { product_id: 'demo-shoe-2', slot: 'shoes' },
      { product_id: 'demo-belt-3', slot: 'belt' },
      { product_id: 'demo-acc-1', slot: 'wallet' }
    ]
  },
  {
    id: 'demo-set-3', is_active: true, gender: 'unisex',
    title_ru: '03 Городской Минимализм', title_uz: '03 Shahar Minimalizmi', title_en: '03 Urban Minimal',
    cover_image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=800&q=85',
    discount_percent: 8,
    items: [
      { product_id: 'demo-shoe-3', slot: 'shoes' },
      { product_id: 'demo-bag-2', slot: 'bag' },
      { product_id: 'demo-acc-2', slot: 'wallet' }
    ]
  },
  {
    id: 'demo-set-4', is_active: true, gender: 'men',
    title_ru: '04 Командировка Премиум', title_uz: '04 Xizmat Safari Premium', title_en: '04 Business Travel',
    cover_image: 'https://images.unsplash.com/photo-1638247025967-b4e38f787b76?auto=format&fit=crop&w=800&q=85',
    discount_percent: 12,
    items: [
      { product_id: 'demo-shoe-4', slot: 'shoes' },
      { product_id: 'demo-belt-4', slot: 'belt' },
      { product_id: 'demo-bag-4', slot: 'bag' }
    ]
  },
  {
    id: 'demo-set-5', is_active: true, gender: 'men',
    title_ru: '05 Коньячная Классика', title_uz: '05 Konyak Klassikasi', title_en: '05 Cognac Classic',
    cover_image: 'https://images.unsplash.com/photo-1449505278894-297fdb3edbc1?auto=format&fit=crop&w=800&q=85',
    discount_percent: 10,
    items: [
      { product_id: 'demo-shoe-6', slot: 'shoes' },
      { product_id: 'demo-belt-2', slot: 'belt' },
      { product_id: 'demo-bag-5', slot: 'bag' }
    ]
  }
];

// ================= UNIFIED 100% 3-LANGUAGE DICTIONARY (RU / UZ / EN) =================
const I18N = {
  ru: {
    all: 'Все товары', discounts: '🔥 Скидки', filterAndSort: 'Фильтр и сортировка',
    appearance: 'Оформление', themeLight: '☀️ День', themeDark: '🌙 Ночь',
    forYou: 'Для вас', personalSettings: 'Персональный подбор',
    navigation: 'Навигация и связь', savedItems: 'Сохранённые модели',
    myOrdersTitle: 'Мои заказы', restoreOrdersBtn: 'Восстановить по номеру',
    writeAdminBtn: 'Написать админу', callStoreBtn: 'Позвонить',
    payModalTitle: 'Оплата заказа', cancelUnpaidBtn: 'Отменить заказ',
    tryLookEntryTitle: 'Соберите идеальный образ',
    tryLookEntrySub: 'Обувь, аксессуары и детали стиля в одной композиции',
    tryLookOpenBtn: 'Попробовать образ', tryLookTitle: 'Конструктор образа',
    tlAskChatBtn: 'Спросить по образу', tlAddBundleBtn: 'Добавить образ в корзину',
    admTabLooks: 'Комплекты', sc3dTitle: 'Коллекция в фокусе', sc3dSub: 'Вращайте витрину вперёд и назад, выбирайте цвет и смотрите детали.', dragRulerHint: 'DRAG', setTitle: 'Соберите комплект.', setSub: 'Обувь, ремень, портфель и аксессуары в едином стиле.', inThisSet: 'В этом комплекте', completeSetTotal: 'Итого за комплект', addSetToBag: 'Добавить комплект в корзину →',
    contactAdmin: 'Написать администратору', socialMedia: 'Мы в соцсетях',
    branchesTitle: 'Наши филиалы (Самарканд)', creatorCredit: 'Разработка сайта: @dilmurod_tm',
    personalTitle: 'Персональный подбор', personalDesc: 'Настройте каталог под себя. Выбор сохранится на вашем устройстве.',
    prefCategory: 'Предпочитаемая категория', prefSizeRange: 'Ваш размер или диапазон',
    prefSort: 'Порядок показа', prefColorLabel: '🎨 Предпочитаемый цвет (необязательно)',
    sortNewest: 'Сначала новинки', sortDiscount: 'Сначала со скидкой', sortAsc: 'Сначала дешевле', sortDesc: 'Сначала дороже',
    resetPersonal: 'Отключить', saveApply: 'Сохранить и применить', personalActiveLabel: 'Персональный подбор:',
    edit: 'Изменить', turnOff: '✕ Отключить', sortBy: 'Сортировка', chooseSizes: 'Размеры',
    priceRange: 'Цена (сум)', onlyDiscounts: 'Только товары со скидкой', reset: 'Сбросить', apply: 'Применить',
    searchPlaceholder: 'Поиск обуви, аксессуаров, артикула или размера...',
    currency: 'сум', productsCount: (n) => `${n} товаров`, lowStock: 'Осталось мало', onlyLeft: (n) => `Осталось всего ${n} шт.`,
    specsTitle: 'Характеристики', description: 'Описание',
    noDescription: 'Оригинальная обувь CABANI SHOES. Высокое качество материалов и комфортная колодка.',
    emptyDbTitle: 'Каталог готов к наполнению', emptyDbText: 'Войдите в Админ-панель, чтобы добавить товары, или включите демо-режим.',
    showDemoBtn: 'Показать демо-товары', emptyFilterTitle: 'Ничего не найдено',
    emptyFilterText: 'Попробуйте изменить параметры фильтра или сбросить поиск.', resetAllBtn: 'Показать все товары',
    savedAdded: 'Добавлено в сохранённые', savedRemoved: 'Удалено из сохранённых', copiedShare: 'Информация и ссылка скопированы!',
    personalSaved: 'Персональный подбор сохранён', personalDisabled: 'Персональный подбор отключён',
    demoActiveNotice: 'Демо-режим (примерные товары)', hideDemo: 'Скрыть', anyCategory: 'Любая категория',
    selectSize: 'Выберите размер', selectColor: 'Выберите цвет', selectQuantity: 'Выберите количество',
    colorsLabel: 'Цвета', outOfStock: 'Нет в наличии', sizeChartBtn: '📏 Таблица размеров',
    sizeChartHint: 'Измерьте длину стопы от пятки до кончика большого пальца в см.',
    footLengthLabel: 'Длина стопы, см (калькулятор)', footLengthPh: 'Например: 27,5',
    sizeChartMotto: 'Правильно подобранный размер — залог вашего комфорта!',
    sizeFromPh: 'От (39)', sizeToPh: 'До (42)', priceFromPh: 'От', priceToPh: 'До',
    trustOrig: '100% Оригинал', trustFast: 'Быстрый ответ в TG',
    addToCartShort: 'В корзину', orderNowShort: '⚡ Заказать в одно нажатие',
    similarModels: 'Похожие модели', recentlyViewed: 'Вы недавно смотрели', clear: 'Очистить',
    clearBtnWithIcon: '🗑 Очистить', articlePrefix: 'Арт:',
    savedModalTitle: '🔖 Сохранённые модели', cartModalTitle: '🛒 Корзина',
    chkModalTitle: '📋 Оформление заказа', chkSubmitBtn: '✈️ Подтвердить и отправить',
    custChatTitle: '💬 Чат с CABANI SHOES', clearHistoryBtn: '🗑 Очистить историю', chatInputPh: 'Напишите сообщение...',
    commentsTitle: 'Отзывы', changeNameBtn: '✏️ Изменить имя', cmtAuthorPh: 'Ваше имя *', cmtTextPh: 'Ваш отзыв о товаре...',
    attachPhoto: 'Фото', sendComment: 'Отправить',
    loginLabel: 'Логин', passwordLabel: 'Пароль', adminLoginPh: 'admin1 или email@gmail.com',
    rememberAdmin: 'Сохранить логин на этом устройстве', cancel: 'Отмена', signIn: 'Войти', save: 'Сохранить',
    backToStore: '← На сайт', logout: 'Выйти', wrongCreds: 'Неверный логин или пароль',
    savedSuccess: 'Успешно сохранено!', deletedSuccess: 'Удалено',
    admTabProducts: 'Товары', admTabWarehouse: 'Склад', admTabOrders: 'Заказы', admTabChat: 'Чат',
    admTabDiscounts: 'Цены и Скидки', admTabCategories: 'Категории', admTabBanners: 'Баннеры',
    admTabComments: 'Отзывы', admTabAdmins: 'Админы', admTabControl: 'Контроль',
    admTabPending: 'Подтверждение', admTabTrash: 'Корзина (90 дн)', admTabSettings: 'Настройки',
    admProductList: 'Каталог товаров', admAddProduct: 'Добавить товар', admProdSearchPh: 'Поиск по названию или артикулу...',
    admBulkDiscount: 'Массовое управление скидками', admBulkHint: 'Выберите категорию, процент скидки и режим.',
    admTargetCategory: 'Категория', admDiscountPct: 'Скидка (%)', admDiscountMode: 'Режим скидки',
    admModeReal: 'Реальная скидка (снизить цену)', admModeMarketing: 'Маркетинговая скидка (поднять старую цену)',
    admModeClear: 'Убрать скидки', admApplyBulk: 'Применить', admPriceHistory: 'История изменений цен',
    admColDate: 'Дата и время', admColProduct: 'Товар', admColPrice: 'Цена', admColDiscount: 'Скидка',
    admColAdmin: 'Админ', admColNote: 'Примечание',
    admAddCategory: 'Добавить / Изменить категорию', admAutoTranslate: '🌐 Авто-перевод', admSortOrder: 'Порядок (1, 2, 3...)',
    admAddBanner: 'Добавить / Изменить объявление', admBannerHint: 'С фото баннер показывается слайдером; без фото — текстовой полосой вверху.',
    admBannerImage: '📷 Фото / GIF / Видео баннера (необязательно)',
    admBanUploadStatus: '📷 Загрузить GIF, Видео или Фото (оригинал без сжатия)',
    admBanUploadHint: 'GIF и фото загружаются в оригинальном качестве. Текст писать необязательно.',
    admBanSizeLbl: '📐 Размер баннера', admBanModeCompact: '📱 Компактный слайд', admBanModeFull: '🖥 Широкий (16:9)',
    admBanEffectLbl: '✨ Живой эффект (10)', admBanEff_none: '1. Без эффекта (Обычный)', admBanEff_snow: '2. Снегопад ❄️',
    admBanEff_gold_ray: '3. Золотой луч ✨', admBanEff_sparkles: '4. Искры 🌟', admBanEff_ken_burns: '5. Плавное приближение 🔍',
    admBanEff_rain: '6. Капли дождя 💧', admBanEff_leaves: '7. Листья / лепестки 🍂', admBanEff_gold_border: '8. Золотая рамка 👑',
    admBanEff_glow: '9. Свечение 🌫', admBanEff_pulse: '10. Мягкая пульсация 💫',
    admBannerTemplate: 'Шаблон дизайна', admBannerTarget: 'Куда переводить при клике', admBannerColor: 'Цвет полосы',
    admBannerOnlyDisc: 'Только товары со скидкой', admActive: 'Активно (показывать на сайте)',
    admBanAutoplay: '🔄 Автопрокрутка (каждые 3 сек)', admExportCsv: '📥 Скачать Excel (CSV)',
    admChatHeading: '💬 Чат с клиентами', admClearAllChats: '🧹 Очистить все', admSendOfferBtn: '🛍 Предложить купить',
    admChatReplyPh: 'Ответить клиенту...', admCommentsControl: 'Управление отзывами',
    admGlobalComments: '💬 Включить отзывы на всём сайте', admCatCommentsLabel: 'Отзывы по категориям:',
    admProdCommentNote: 'Для отдельного товара переключатель находится внизу формы редактирования товара.',
    admAllComments: 'Все отзывы клиентов', admCmtSearchPh: 'Поиск по автору, товару или тексту...',
    admTrashHint: 'Фото и видео удаляются сразу, текстовая запись хранится 90 дней.',
    ctrlTitle: '👑 Центр контроля Главного Админа — Активность админов', admRefresh: '↻ Обновить',
    ctrlHint: 'Онлайн/офлайн выручка, чистая прибыль, добавленные товары и складские операции каждого админа.',
    ctrlHistoryTitle: '🔔 История всех действий и уведомлений', ctrlAllAdmins: 'Все админы', ctrlAllActions: 'Все действия',
    ctrlTypeProduct: '👟 Товары', ctrlTypeStock: '📦 Склад / Продажи', ctrlTypeOther: '⚙️ Категории / Баннеры / Отзывы',
    ctrlClearFiltered: '🧹 Очистить по фильтру', ctrlClearAll: '🗑 Очистить всё',
    ctrlUndoHint: 'Если админ допустил ошибку, нажмите «↩️ Вернуть как было», чтобы отменить действие в 1 клик.',
    pendingTitle: '⏳ Очередь подтверждения (Изменения помощников)', pendingHint: 'Изменения помощников появятся на сайте после вашего подтверждения.',
    whOfflineSaleBtn: '🏪 Офлайн продажа (Реальная цена)', whQuickRestockBtn: '📥 Быстрый приход (+)',
    whAdminPerfTitle: '👤 Отчёт продаж по админам', whOutTitle: 'Закончились', whOutHint: 'Показаны все',
    whLowTitle: '⚠️ Осталось мало (Топ 5)', whLowHint: 'Рекомендуется пополнить',
    whFastTitle: '🔥 Быстро продаются (Топ 5)', whSlowTitle: '🐢 Медленно продаются (Топ 5)',
    whProductsTitle: '📦 Склад товаров (По цветам и размерам)', whSearchPh: 'Поиск по названию товара или артикулу...',
    whMovementsTitle: '📊 История приходов, расходов и продаж', whColTime: 'Дата и время', whColItem: 'Товар / Цвет / Размер',
    whColAction: 'Операция', whColPriceProfit: 'Цена / Прибыль',
    adminsTitle: '👥 Управление администраторами', adminsHint: 'Добавляйте помощников, генерируйте логин/пароль, редактируйте или блокируйте доступ.',
    adminsFullNameLbl: 'Имя / Ф.И.О *', adminsFullNamePh: 'Например: Сардор (Менеджер)',
    adminsRoleLbl: 'Роль (Должность)', adminsRoleManager: '🛡 Помощник админа (Manager)', adminsRoleOwner: '👑 Главный админ (Owner)',
    adminsLoginLbl: 'Логин или Email *', adminsLoginPh: 'admin2 или email@gmail.com',
    adminsPassLbl: 'Пароль *', adminsPassPh: 'Минимум 6 символов (при правке можно оставить пустым)',
    adminsGenBtn: '🎲 Сгенерировать логин/пароль', adminsCopyBtn: '📋 Копировать',
    adminsActiveChk: 'Активен (доступ разрешён)', adminsSaveBtn: '💾 Сохранить', adminsListTitle: '📋 Список всех админов',
    myProfileTitle: '👤 Мой профиль', myProfileSecurityHint: 'Правило безопасности: каждый админ видит только свой профиль.',
    admContactsTitle: 'Контакты, Telegram и Соцсети', admTgUser: 'Telegram менеджера (без @)',
    admTgChannel: 'Ссылка на Telegram-канал', admDefaultTheme: 'Тема сайта по умолчанию',
    setWhatsappLbl: '💬 WhatsApp (номер +998... или ссылка)', setWhatsappPh: '+998 97 395 55 15 или https://wa.me/...',
    admSaveSettings: 'Сохранить настройки', botSecretTitle: '🔐 Telegram Bot (Секретное хранилище)',
    botSecretHint: 'Токен бота и Chat ID сохраняются в защищённой таблице и не передаются в браузер.',
    botTokenLbl: 'Telegram Bot Token', botChatIdLbl: 'Telegram Chat ID',
    botSecretSaveBtn: '💾 Сохранить секретно', admTestBot: '🔔 Отправить тест в Telegram',
    pfProdTypeLbl: '📦 Тип товара', pfTypeShoes: 'Обувь', pfTypeAcc: 'Аксессуар (без размера)', pfTypeAccSized: 'Аксессуар (с размером)',
    admMediaLabel: 'Фото (до 10 шт., авто-WebP) и Видео', admUploadClick: 'Нажмите, чтобы выбрать фото или видео',
    admUploadHint: 'Фото сжимаются в WebP (~500 KB). Рекомендуемый размер видео до 5 МБ.',
    pfAutoTransAll: '🌐 Авто-перевод (на все языки)', admMultiCategories: 'Категории (можно выбрать несколько)',
    admArticle: 'Артикул (необязательно)', pfCostPriceLbl: '📥 Себестоимость / Закуп (сум)',
    admSellPrice: 'Цена продажи (сум) *', admOldPrice: 'Старая цена (зачёркнутая)', admMarketingFlag: 'Маркетинговая скидка',
    pfColorBuilderLbl: '🎨 Выберите цвет → Загрузите фото → Укажите размеры и количество',
    pfCustomColorPh: 'Название своего цвета...', pfAddBtn: '+ Добавить', pfAddAnotherColorBtn: '➕ Добавить ещё цвет',
    pfExtraSectionsLbl: '⚙️ Разделы карточки и характеристики', pfAutoTransSections: '🌐 Авто-перевод (разделы)',
    pfToggleSizeChart: '📏 Таблица размеров', pfToggleMaterial: '🧵 Материал', pfToggleSole: '👟 Подошва',
    pfToggleDelivery: '🚚 Доставка и оплата', pfToggleStore: '🏪 Магазин / Примерка',
    pfSizeStdLbl: '📏 Стандарт размеров', pfStdTR: 'TR / EU (Турецкий / Европейский: 36–49)',
    pfStdRU: 'RU (Российский)', pfStdUS: 'US (Американский: 4–15)', pfStdUK: 'UK (Британский: 3.5–14)',
    pfStdNONE: 'Без сетки (Универсальный / Аксессуар)', pfSpecsLbl: '🏷 Характеристики (готовые + своя)',
    pfCustomSpecPh: 'Новая характеристика...', pfLowStockModeLbl: '🔥 Режим «Осталось мало»',
    pfLowCountdown: '⏳ Обратный отсчёт ниже лимита (7→6→5)', pfLowBadge: '🤖 Значок «Осталось мало» ниже лимита',
    pfLowManual: '📢 Маркетинг (Всегда «Осталось мало»)', pfLowThresholdLbl: '🎯 Лимит остатка (при скольки шт.)',
    admProdCommentsToggle: '💬 Разрешить отзывы к этому товару',
    qwhProdLbl: '👟 Выберите товар *', qwhProdSearchPh: '🔍 Поиск модели или артикула...',
    qwhColorLbl: '🎨 Выберите цвет *', qwhSizeLbl: '📏 Выберите размер *', qwhQtyLbl: '🔢 Количество (пар)',
    qwhPriceLbl: '💰 Реальная цена продажи (сум)', qwhNoteLbl: '📝 Комментарий (необязательно)',
    qwhNotePh: 'Например: продано в филиале Gagarina 150', qwhConfirmBtn: '✅ Подтвердить',
    admOfferTitle: '🛍 Отправить предложение к покупке', admOfferProdLbl: '👟 Модель *', admOfferColorLbl: '🎨 Цвет',
    admOfferSizeLbl: '📏 Размер *', admOfferQtyLbl: '🔢 Кол-во', admOfferPriceLbl: '💰 Цена (за 1 ед.)',
    admOfferTextLbl: '💬 Текст предложения', admOfferSendBtn: '🛍 Отправить клиенту'
  },

  uz: {
    all: 'Barchasi', discounts: '🔥 Chegirmalar', filterAndSort: 'Filtr va saralash',
    appearance: 'Dizayn', themeLight: '☀️ Kun', themeDark: '🌙 Tun',
    forYou: 'Siz uchun', personalSettings: 'Shaxsiy sozlamalar',
    navigation: 'Navigatsiya va aloqa', savedItems: 'Saqlangan modellar',
    myOrdersTitle: 'Mening buyurtmalarim', restoreOrdersBtn: 'Raqam orqali tiklash',
    writeAdminBtn: 'Adminga yozish', callStoreBtn: 'Qo‘ng‘iroq qilish',
    payModalTitle: 'Buyurtma to‘lovi', cancelUnpaidBtn: 'Buyurtmani bekor qilish',
    tryLookEntryTitle: 'Mukammal obraz yarating',
    tryLookEntrySub: 'Poyabzal, aksessuarlar va stil detallari bitta kompozitsiyada',
    tryLookOpenBtn: 'Obrazni sinash', tryLookTitle: 'Obraz konstruktori',
    tlAskChatBtn: 'Obraz bo‘yicha savol', tlAddBundleBtn: 'Obrazni savatga qo‘shish',
    admTabLooks: 'To‘plamlar', sc3dTitle: 'Fokusdagi kolleksiya', sc3dSub: 'Vitrinani oldinga va orqaga aylantiring, rang va tafsilotlarni tanlang.', dragRulerHint: 'SURING', setTitle: 'To‘plamni yig‘ing.', setSub: 'Oyoq kiyim, kamar, portfel va aksessuarlar yagona uslubda.', inThisSet: 'Ushbu to‘plamda', completeSetTotal: 'To‘plam jami', addSetToBag: 'To‘plamni savatga qo‘shish →',
    contactAdmin: 'Adminga murojaat', socialMedia: 'Ijtimoiy tarmoqlar',
    branchesTitle: 'Filiallarimiz (Samarqand)', creatorCredit: 'Sayt yaratuvchisi: @dilmurod_tm',
    personalTitle: 'Shaxsiy sozlamalar', personalDesc: 'Katalogni o‘zingizga moslang. Tanlovingiz qurilmangizda saqlanadi.',
    prefCategory: 'Doimiy kategoriya', prefSizeRange: 'Razmeringiz yoki oralig‘i',
    prefSort: 'Ko‘rsatish tartibi', prefColorLabel: '🎨 Sevimli rang (ixtiyoriy)',
    sortNewest: 'Avval yangilari', sortDiscount: 'Avval chegirmalilar', sortAsc: 'Arzonidan qimmatiga', sortDesc: 'Qimmatidan arzoniga',
    resetPersonal: 'O‘chirish', saveApply: 'Saqlash va qo‘llash', personalActiveLabel: 'Shaxsiy filtr:',
    edit: 'Tahrirlash', turnOff: '✕ O‘chirish', sortBy: 'Saralash', chooseSizes: 'Razmerlar',
    priceRange: 'Narx oralig‘i (so‘m)', onlyDiscounts: 'Faqat chegirmalilar', reset: 'Tozalash', apply: 'Qo‘llash',
    searchPlaceholder: 'Oyoq kiyim, aksessuar, artikul yoki razmer qidirish...',
    currency: 'so‘m', productsCount: (n) => `${n} ta mahsulot`, lowStock: 'Kam qoldi', onlyLeft: (n) => `Faqat ${n} ta qoldi`,
    specsTitle: 'Xususiyatlari', description: 'Tavsif',
    noDescription: 'Original CABANI SHOES poyabzali. Yuqori sifatli material va qulay qolip.',
    emptyDbTitle: 'Katalog to‘ldirishga tayyor', emptyDbText: 'Mahsulot qo‘shish uchun Admin panelga kiring yoki namuna rejimini yoqing.',
    showDemoBtn: 'Namuna mahsulotlarni ko‘rish', emptyFilterTitle: 'Hech narsa topilmadi',
    emptyFilterText: 'Filtr parametrlarini o‘zgartirib ko‘ring.', resetAllBtn: 'Barcha tovarlar',
    savedAdded: 'Saqlanganlarga qo‘shildi', savedRemoved: 'Saqlanganlardan olib tashlandi', copiedShare: 'Ma’lumot va havola nusxalandi!',
    personalSaved: 'Shaxsiy sozlamalar saqlandi', personalDisabled: 'Shaxsiy filtr o‘chirildi',
    demoActiveNotice: 'Namuna rejimi', hideDemo: 'Yopish', anyCategory: 'Barcha kategoriyalar',
    selectSize: 'Razmerni tanlang', selectColor: 'Rangni tanlang', selectQuantity: 'Miqdorni tanlang',
    colorsLabel: 'Ranglar', outOfStock: 'Tugagan', sizeChartBtn: '📏 Razmer jadvali',
    sizeChartHint: 'Oyog‘ingiz uzunligini tovondan bosh barmoq uchigacha sm da o‘lchang.',
    footLengthLabel: 'Oyoq uzunligi, sm (kalkulyator)', footLengthPh: 'Masalan: 27,5',
    sizeChartMotto: 'To‘g‘ri tanlangan razmer — qulayligingiz garovi!',
    sizeFromPh: 'Dan (39)', sizeToPh: 'Gacha (42)', priceFromPh: 'Dan', priceToPh: 'Gacha',
    trustOrig: '100% Original', trustFast: 'Telegramda tezkor javob',
    addToCartShort: 'Savatga', orderNowShort: '⚡ Bir bosishda buyurtma',
    similarModels: 'O‘xshash modellar', recentlyViewed: 'Oxirgi ko‘rilganlar', clear: 'Tozalash',
    clearBtnWithIcon: '🗑 Tozalash', articlePrefix: 'Art:',
    savedModalTitle: '🔖 Saqlangan modellar', cartModalTitle: '🛒 Savatcha',
    chkModalTitle: '📋 Buyurtmani rasmiylashtirish', chkSubmitBtn: '✈️ Tasdiqlash va yuborish',
    custChatTitle: '💬 CABANI SHOES bilan chat', clearHistoryBtn: '🗑 Tarixni tozalash', chatInputPh: 'Xabar yozing...',
    commentsTitle: 'Izohlar', changeNameBtn: '✏️ Ismni o‘zgartirish', cmtAuthorPh: 'Ismingiz *', cmtTextPh: 'Mahsulot haqida fikringiz...',
    attachPhoto: 'Rasm', sendComment: 'Yuborish',
    loginLabel: 'Login', passwordLabel: 'Parol', adminLoginPh: 'admin1 yoki email@gmail.com',
    rememberAdmin: 'Loginni qurilmada saqlash', cancel: 'Bekor qilish', signIn: 'Kirish', save: 'Saqlash',
    backToStore: '← Saytga', logout: 'Chiqish', wrongCreds: 'Login yoki parol noto‘g‘ri',
    savedSuccess: 'Muvaffaqiyatli saqlandi!', deletedSuccess: 'O‘chirildi',
    admTabProducts: 'Mahsulotlar', admTabWarehouse: 'Ombor', admTabOrders: 'Buyurtmalar', admTabChat: 'Chat',
    admTabDiscounts: 'Narx va Chegirma', admTabCategories: 'Kategoriyalar', admTabBanners: 'E’lonlar',
    admTabComments: 'Izohlar', admTabAdmins: 'Adminlar', admTabControl: 'Nazorat',
    admTabPending: 'Tasdiqlash', admTabTrash: 'Savatcha (90 kun)', admTabSettings: 'Sozlamalar',
    admProductList: 'Mahsulotlar katalogi', admAddProduct: 'Mahsulot qo‘shish', admProdSearchPh: 'Nom yoki artikul bo‘yicha qidirish...',
    admBulkDiscount: 'Ommaviy chegirma', admBulkHint: 'Kategoriya, chegirma foizi va rejimni tanlang.',
    admTargetCategory: 'Kategoriya', admDiscountPct: 'Chegirma (%)', admDiscountMode: 'Chegirma rejimi',
    admModeReal: 'Haqiqiy chegirma (narxni pasaytirish)', admModeMarketing: 'Marketing chegirmasi (eski narxni oshirish)',
    admModeClear: 'Chegirmalarni olib tashlash', admApplyBulk: 'Qo‘llash', admPriceHistory: 'Narx o‘zgarishlari tarixi',
    admColDate: 'Sana va vaqt', admColProduct: 'Mahsulot', admColPrice: 'Narx', admColDiscount: 'Chegirma',
    admColAdmin: 'Admin', admColNote: 'Izoh',
    admAddCategory: 'Kategoriya qo‘shish / tahrirlash', admAutoTranslate: '🌐 Avto-tarjima', admSortOrder: 'Tartib (1, 2, 3...)',
    admAddBanner: 'E’lon qo‘shish / tahrirlash', admBannerHint: 'Rasmli banner katta slayder, rasmsizi yuqorida matnli tasma bo‘lib chiqadi.',
    admBannerImage: '📷 Banner rasmi / GIF / Video (ixtiyoriy)',
    admBanUploadStatus: '📷 GIF, Video yoki Rasm yuklash (siqishsiz original sifat)',
    admBanUploadHint: 'GIF va rasmlar original sifatda yuklanadi. Matn yozish ixtiyoriy.',
    admBanSizeLbl: '📐 Banner o‘lchami', admBanModeCompact: '📱 Ixcham slayd', admBanModeFull: '🖥 Keng (16:9)',
    admBanEffectLbl: '✨ Jonli effekt (10 ta)', admBanEff_none: '1. Effektsiz (Oddiy)', admBanEff_snow: '2. Qor yog‘ishi ❄️',
    admBanEff_gold_ray: '3. Oltin nur ✨', admBanEff_sparkles: '4. Yaltiroq yulduzlar 🌟', admBanEff_ken_burns: '5. Sekin yaqinlashish 🔍',
    admBanEff_rain: '6. Yomg‘ir tomchilari 💧', admBanEff_leaves: '7. Barglar 🍂', admBanEff_gold_border: '8. Oltin ramka 👑',
    admBanEff_glow: '9. Nurli jilo 🌫', admBanEff_pulse: '10. Yumshoq pulsatsiya 💫',
    admBannerTemplate: 'Dizayn shabloni', admBannerTarget: 'Bosilganda qayerga olib boradi', admBannerColor: 'Tasma rangi',
    admBannerOnlyDisc: 'Faqat chegirmali tovarlar', admActive: 'Faol (saytda ko‘rinsin)',
    admBanAutoplay: '🔄 Avto-aylanish (har 3 soniyada)', admExportCsv: '📥 Excel (CSV) yuklab olish',
    admChatHeading: '💬 Mijozlar bilan chat', admClearAllChats: '🧹 Barchasini tozalash', admSendOfferBtn: '🛍 Xarid taklifi',
    admChatReplyPh: 'Mijozga javob yozing...', admCommentsControl: 'Izohlarni boshqarish',
    admGlobalComments: '💬 Butun saytda izohlarni yoqish', admCatCommentsLabel: 'Kategoriyalar bo‘yicha izohlar:',
    admProdCommentNote: 'Alohida mahsulot uchun kalit mahsulot tahrirlash oynasining pastida joylashgan.',
    admAllComments: 'Barcha mijoz izohlari', admCmtSearchPh: 'Muallif, mahsulot yoki matn bo‘yicha qidirish...',
    admTrashHint: 'Rasm va videolar darhol o‘chadi, matnli ma’lumot 90 kun saqlanadi.',
    ctrlTitle: '👑 Bosh Admin Nazorat Markazi — Adminlar faoliyati', admRefresh: '↻ Yangilash',
    ctrlHint: 'Har bir adminning onlayn/oflayn tushumi, sof foydasi, qo‘shgan tovarlari va ombor amallari.',
    ctrlHistoryTitle: '🔔 Barcha harakatlar va bildirishnomalar tarixi', ctrlAllAdmins: 'Barcha adminlar', ctrlAllActions: 'Barcha harakatlar',
    ctrlTypeProduct: '👟 Mahsulotlar', ctrlTypeStock: '📦 Ombor / Sotuvlar', ctrlTypeOther: '⚙️ Kategoriyalar / Bannerlar / Izohlar',
    ctrlClearFiltered: '🧹 Filtr bo‘yicha tozalash', ctrlClearAll: '🗑 Barchasini tozalash',
    ctrlUndoHint: 'Agar admin xato qilsa, «↩️ Asl holiga qaytarish» tugmasi bilan 1 klikda bekor qiling.',
    pendingTitle: '⏳ Tasdiqlash navbati (Yordamchi adminlar o‘zgarishlari)', pendingHint: 'Yordamchilar o‘zgarishlari siz tasdiqlaganingizdan so‘ng saytga chiqadi.',
    whOfflineSaleBtn: '🏪 Oflayn sotuv (Real narx)', whQuickRestockBtn: '📥 Tezkor kirim (+)',
    whAdminPerfTitle: '👤 Adminlar kesimida sotuv hisoboti', whOutTitle: 'Tugaganlar', whOutHint: 'Barchasi ko‘rsatilgan',
    whLowTitle: '⚠️ Kam qolganlar (Top 5)', whLowHint: 'To‘ldirish tavsiya etiladi',
    whFastTitle: '🔥 Tez ketadigan (Top 5)', whSlowTitle: '🐢 Sekin ketadigan (Top 5)',
    whProductsTitle: '📦 Mahsulotlar ombori (Rang va Razmer kesimida)', whSearchPh: 'Mahsulot nomi yoki artikul bo‘yicha qidirish...',
    whMovementsTitle: '📊 Kirim, chiqim va sotuvlar tarixi', whColTime: 'Sana va vaqt', whColItem: 'Mahsulot / Rang / Razmer',
    whColAction: 'Amal', whColPriceProfit: 'Narx / Foyda',
    adminsTitle: '👥 Adminlarni boshqarish', adminsHint: 'Yordamchi adminlar qo‘shing, login/parol yarating, tahrirlang yoki bloklang.',
    adminsFullNameLbl: 'Ism / F.I.Sh *', adminsFullNamePh: 'Masalan: Sardor (Menejer)',
    adminsRoleLbl: 'Lavozimi (Rol)', adminsRoleManager: '🛡 Yordamchi admin (Manager)', adminsRoleOwner: '👑 Bosh admin (Owner)',
    adminsLoginLbl: 'Login yoki Email *', adminsLoginPh: 'admin2 yoki email@gmail.com',
    adminsPassLbl: 'Parol *', adminsPassPh: 'Kamida 6 belgi (tahrirlashda bo‘sh qoldirish mumkin)',
    adminsGenBtn: '🎲 Login/Parol yaratish', adminsCopyBtn: '📋 Nusxalash',
    adminsActiveChk: 'Faol (kirishga ruxsat)', adminsSaveBtn: '💾 Saqlash', adminsListTitle: '📋 Barcha adminlar ro‘yxati',
    myProfileTitle: '👤 Mening profilim', myProfileSecurityHint: 'Xavfsizlik qoidasi: har bir admin faqat o‘z profilini ko‘radi.',
    admContactsTitle: 'Aloqa, Telegram va Ijtimoiy tarmoqlar', admTgUser: 'Admin Telegram (@ siz)',
    admTgChannel: 'Telegram kanal havolasi', admDefaultTheme: 'Saytning standart dizayni',
    setWhatsappLbl: '💬 WhatsApp (+998... raqam yoki havola)', setWhatsappPh: '+998 97 395 55 15 yoki https://wa.me/...',
    admSaveSettings: 'Sozlamalarni saqlash', botSecretTitle: '🔐 Telegram Bot (Maxfiy ombor)',
    botSecretHint: 'Bot Token va Chat ID xavfsiz jadvalda saqlanadi va brauzerga uzatilmaydi.',
    botTokenLbl: 'Telegram Bot Token', botChatIdLbl: 'Telegram Chat ID',
    botSecretSaveBtn: '💾 Maxfiy saqlash', admTestBot: '🔔 Sinov xabari yuborish',
    pfProdTypeLbl: '📦 Mahsulot turi', pfTypeShoes: 'Oyoq kiyim', pfTypeAcc: 'Aksessuar (razmersiz)', pfTypeAccSized: 'Aksessuar (razmerli)',
    admMediaLabel: 'Rasmlar (10 tagacha, avto-WebP) va Video', admUploadClick: 'Rasm yoki video tanlash uchun bosing',
    admUploadHint: 'Rasmlar WebP (~500 KB) qilib siqiladi. Maksimum 5 MB video tavsiya etiladi.',
    pfAutoTransAll: '🌐 Avto-tarjima (barcha tillarga)', admMultiCategories: 'Kategoriyalar (bir nechtasini tanlash mumkin)',
    admArticle: 'Artikul (ixtiyoriy)', pfCostPriceLbl: '📥 Kirim / Tannarx (so‘m)',
    admSellPrice: 'Sotuv narxi (so‘m) *', admOldPrice: 'Eski narx (ustidan chizilgan)', admMarketingFlag: 'Marketing chegirmasi',
    pfColorBuilderLbl: '🎨 Rang tanlang → Rasm oling → Razmer va sonini kiriting',
    pfCustomColorPh: 'O‘zingizning rang nomingiz...', pfAddBtn: '+ Qo‘shish', pfAddAnotherColorBtn: '➕ Yana rang qo‘shish',
    pfExtraSectionsLbl: '⚙️ Mahsulot bo‘limlari va xususiyatlari', pfAutoTransSections: '🌐 Avto-tarjima (bo‘limlar)',
    pfToggleSizeChart: '📏 Razmer jadvali', pfToggleMaterial: '🧵 Material', pfToggleSole: '👟 Taglik',
    pfToggleDelivery: '🚚 Yetkazib berish', pfToggleStore: '🏪 Do‘kon / Kiyib ko‘rish',
    pfSizeStdLbl: '📏 Razmer standarti', pfStdTR: 'TR / EU (Turkiya / Yevropa: 36–49)',
    pfStdRU: 'RU (Rossiya)', pfStdUS: 'US (Amerika: 4–15)', pfStdUK: 'UK (Britaniya: 3.5–14)',
    pfStdNONE: 'Jadvalsiz (Universal / Aksessuar)', pfSpecsLbl: '🏷 Xarakteristikalar (tayyor + o‘zingizniki)',
    pfCustomSpecPh: 'Yangi xususiyat...', pfLowStockModeLbl: '🔥 «Kam qoldi» rejimi',
    pfLowCountdown: '⏳ Limitdan pastda teskari sanoq (7→6→5)', pfLowBadge: '🤖 Limitdan pastda «Kam qoldi» belgisi',
    pfLowManual: '📢 Marketing (Doim «Kam qoldi»)', pfLowThresholdLbl: '🎯 Eslatma limiti (nechta qolganda)',
    admProdCommentsToggle: '💬 Ushbu mahsulotga izoh yozishga ruxsat berish',
    qwhProdLbl: '👟 Mahsulotni tanlang *', qwhProdSearchPh: '🔍 Model yoki artikul qidirish...',
    qwhColorLbl: '🎨 Rangni tanlang *', qwhSizeLbl: '📏 Razmerni tanlang *', qwhQtyLbl: '🔢 Miqdori (juft)',
    qwhPriceLbl: '💰 Real sotilgan narx (so‘m)', qwhNoteLbl: '📝 Izoh (ixtiyoriy)',
    qwhNotePh: 'Masalan: Gagarina 150 filialida sotildi', qwhConfirmBtn: '✅ Tasdiqlash',
    admOfferTitle: '🛍 Xarid taklifi yuborish', admOfferProdLbl: '👟 Model *', admOfferColorLbl: '🎨 Rang',
    admOfferSizeLbl: '📏 Razmer *', admOfferQtyLbl: '🔢 Miqdor', admOfferPriceLbl: '💰 Narx (1 dona/juft)',
    admOfferTextLbl: '💬 Taklif matni', admOfferSendBtn: '🛍 Mijozga yuborish'
  },
  en: {
    all: 'All Items', discounts: '🔥 Sale', filterAndSort: 'Filter & Sort',
    appearance: 'Theme', themeLight: '☀️ Light', themeDark: '🌙 Dark',
    forYou: 'For You', personalSettings: 'Personal Preferences',
    navigation: 'Navigation & Contact', savedItems: 'Saved Models',
    myOrdersTitle: 'My Orders', restoreOrdersBtn: 'Restore by phone',
    writeAdminBtn: 'Message admin', callStoreBtn: 'Call store',
    payModalTitle: 'Order Payment', cancelUnpaidBtn: 'Cancel order',
    tryLookEntryTitle: 'Build the complete look',
    tryLookEntrySub: 'Footwear, accessories, and style pieces curated together',
    tryLookOpenBtn: 'Try the Look', tryLookTitle: 'Look Builder',
    tlAskChatBtn: 'Ask about this look', tlAddBundleBtn: 'Add look to cart',
    admTabLooks: 'Sets', sc3dTitle: 'Collection in Focus', sc3dSub: 'Rotate forward and back, pick a color, and explore details.', dragRulerHint: 'DRAG', setTitle: 'Complete the Set.', setSub: 'Footwear, belt, briefcase & accessories curated together.', inThisSet: 'In this set', completeSetTotal: 'Complete set total', addSetToBag: 'Add full set to bag →',
    contactAdmin: 'Message Manager', socialMedia: 'Social Media',
    branchesTitle: 'Our Stores (Samarkand)', creatorCredit: 'Developed by @dilmurod_tm',
    personalTitle: 'Personal Preferences', personalDesc: 'Customize your catalog. Preferences are saved on your device.',
    prefCategory: 'Preferred Category', prefSizeRange: 'Your Size Range',
    prefSort: 'Sort Order', prefColorLabel: '🎨 Preferred Color (optional)',
    sortNewest: 'Newest First', sortDiscount: 'Biggest Discount', sortAsc: 'Price: Low to High', sortDesc: 'Price: High to Low',
    resetPersonal: 'Disable', saveApply: 'Save & Apply', personalActiveLabel: 'Personal filter:',
    edit: 'Edit', turnOff: '✕ Off', sortBy: 'Sort By', chooseSizes: 'Sizes',
    priceRange: 'Price (UZS)', onlyDiscounts: 'Sale items only', reset: 'Reset', apply: 'Apply',
    searchPlaceholder: 'Search footwear, accessories, article or size...',
    currency: 'UZS', productsCount: (n) => `${n} items`, lowStock: 'Low stock', onlyLeft: (n) => `Only ${n} left`,
    specsTitle: 'Specifications', description: 'Description',
    noDescription: 'Original CABANI SHOES. Premium materials and ergonomic comfort.',
    emptyDbTitle: 'Catalog is ready', emptyDbText: 'Sign in to Admin Panel to add products, or preview demo items.',
    showDemoBtn: 'Show Demo Items', emptyFilterTitle: 'Nothing found',
    emptyFilterText: 'Try adjusting your filters or clearing search.', resetAllBtn: 'Show all items',
    savedAdded: 'Saved to bookmarks', savedRemoved: 'Removed from bookmarks', copiedShare: 'Product info & link copied!',
    personalSaved: 'Preferences saved', personalDisabled: 'Personal filter disabled',
    demoActiveNotice: 'Demo mode', hideDemo: 'Hide', anyCategory: 'Any category',
    selectSize: 'Select size', selectColor: 'Select color', selectQuantity: 'Select quantity',
    colorsLabel: 'Colors', outOfStock: 'Out of stock', sizeChartBtn: '📏 Size Chart',
    sizeChartHint: 'Measure your foot length from heel to toe in centimeters.',
    footLengthLabel: 'Foot length, cm (size calculator)', footLengthPh: 'E.g.: 27.5',
    sizeChartMotto: 'The right size is the key to your comfort!',
    sizeFromPh: 'From (39)', sizeToPh: 'To (42)', priceFromPh: 'From', priceToPh: 'To',
    trustOrig: '100% Original', trustFast: 'Fast TG Reply',
    addToCartShort: 'Add to Cart', orderNowShort: '⚡ One-click order',
    similarModels: 'Similar Models', recentlyViewed: 'Recently Viewed', clear: 'Clear',
    clearBtnWithIcon: '🗑 Clear', articlePrefix: 'Art:',
    savedModalTitle: '🔖 Saved Models', cartModalTitle: '🛒 Cart',
    chkModalTitle: '📋 Checkout Details', chkSubmitBtn: '✈️ Confirm & Send Order',
    custChatTitle: '💬 Chat with CABANI SHOES', clearHistoryBtn: '🗑 Clear History', chatInputPh: 'Type a message...',
    commentsTitle: 'Reviews', changeNameBtn: '✏️ Change name', cmtAuthorPh: 'Your name *', cmtTextPh: 'Write your review...',
    attachPhoto: 'Photo', sendComment: 'Post',
    loginLabel: 'Login', passwordLabel: 'Password', adminLoginPh: 'admin1 or email@gmail.com',
    rememberAdmin: 'Save login on this device', cancel: 'Cancel', signIn: 'Sign In', save: 'Save',
    backToStore: '← Store', logout: 'Logout', wrongCreds: 'Invalid login or password',
    savedSuccess: 'Saved successfully!', deletedSuccess: 'Deleted',
    admTabProducts: 'Products', admTabWarehouse: 'Warehouse', admTabOrders: 'Orders', admTabChat: 'Chat',
    admTabDiscounts: 'Prices & Sale', admTabCategories: 'Categories', admTabBanners: 'Banners',
    admTabComments: 'Reviews', admTabAdmins: 'Admins', admTabControl: 'Control',
    admTabPending: 'Approvals', admTabTrash: 'Trash (90d)', admTabSettings: 'Settings',
    admProductList: 'Product Catalog', admAddProduct: 'Add Product', admProdSearchPh: 'Search by title or article...',
    admBulkDiscount: 'Bulk Discounts', admBulkHint: 'Select category, discount percentage and mode.',
    admTargetCategory: 'Category', admDiscountPct: 'Discount (%)', admDiscountMode: 'Discount Mode',
    admModeReal: 'Real discount (lower price)', admModeMarketing: 'Marketing discount (raise old price)',
    admModeClear: 'Clear discounts', admApplyBulk: 'Apply', admPriceHistory: 'Price Change History',
    admColDate: 'Date & Time', admColProduct: 'Product', admColPrice: 'Price', admColDiscount: 'Sale',
    admColAdmin: 'Admin', admColNote: 'Note',
    admAddCategory: 'Add / Edit Category', admAutoTranslate: '🌐 Auto-Translate', admSortOrder: 'Order (1, 2, 3...)',
    admAddBanner: 'Add / Edit Banner', admBannerHint: 'With image it appears as a slider; without image as a top promo bar.',
    admBannerImage: '📷 Banner Photo / GIF / Video (optional)',
    admBanUploadStatus: '📷 Upload GIF, Video or Image (original quality)',
    admBanUploadHint: 'GIFs and photos upload in original quality. Text is optional.',
    admBanSizeLbl: '📐 Banner Size', admBanModeCompact: '📱 Compact Slide', admBanModeFull: '🖥 Wide (16:9)',
    admBanEffectLbl: '✨ Live Effect (10)', admBanEff_none: '1. No Effect', admBanEff_snow: '2. Snowfall ❄️',
    admBanEff_gold_ray: '3. Golden Ray ✨', admBanEff_sparkles: '4. Sparkles 🌟', admBanEff_ken_burns: '5. Smooth Zoom 🔍',
    admBanEff_rain: '6. Raindrops 💧', admBanEff_leaves: '7. Falling Leaves 🍂', admBanEff_gold_border: '8. Gold Border 👑',
    admBanEff_glow: '9. Soft Glow 🌫', admBanEff_pulse: '10. Gentle Pulse 💫',
    admBannerTemplate: 'Design Template', admBannerTarget: 'Click Target', admBannerColor: 'Bar Color',
    admBannerOnlyDisc: 'Sale items only', admActive: 'Active (show on site)',
    admBanAutoplay: '🔄 Autoplay (every 3 sec)', admExportCsv: '📥 Download Excel (CSV)',
    admChatHeading: '💬 Customer Chat', admClearAllChats: '🧹 Clear All', admSendOfferBtn: '🛍 Send Offer',
    admChatReplyPh: 'Reply to customer...', admCommentsControl: 'Reviews Moderation',
    admGlobalComments: '💬 Enable reviews site-wide', admCatCommentsLabel: 'Reviews by category:',
    admProdCommentNote: 'Per-product toggle is at the bottom of the product edit form.',
    admAllComments: 'All Customer Reviews', admCmtSearchPh: 'Search by author, product or text...',
    admTrashHint: 'Media deletes immediately; text archive stays for 90 days.',
    ctrlTitle: '👑 Owner Control Center — Admin Activity', admRefresh: '↻ Refresh',
    ctrlHint: 'Online/offline revenue, net profit, added products and stock actions per admin.',
    ctrlHistoryTitle: '🔔 All Actions & Notifications History', ctrlAllAdmins: 'All admins', ctrlAllActions: 'All actions',
    ctrlTypeProduct: '👟 Products', ctrlTypeStock: '📦 Warehouse / Sales', ctrlTypeOther: '⚙️ Categories / Banners / Reviews',
    ctrlClearFiltered: '🧹 Clear Filtered', ctrlClearAll: '🗑 Clear All',
    ctrlUndoHint: 'If an admin makes a mistake, click "↩️ Undo" to revert in 1 click.',
    pendingTitle: '⏳ Approval Queue (Assistant Changes)', pendingHint: 'Assistant changes appear live after your approval.',
    whOfflineSaleBtn: '🏪 Offline Sale (Real Price)', whQuickRestockBtn: '📥 Quick Restock (+)',
    whAdminPerfTitle: '👤 Sales Report by Admin', whOutTitle: 'Out of Stock', whOutHint: 'Showing all',
    whLowTitle: '⚠️ Low Stock (Top 5)', whLowHint: 'Recommended to restock',
    whFastTitle: '🔥 Fast Selling (Top 5)', whSlowTitle: '🐢 Slow Moving (Top 5)',
    whProductsTitle: '📦 Product Warehouse (By Color & Size)', whSearchPh: 'Search product name or article...',
    whMovementsTitle: '📊 Stock Movements & Sales History', whColTime: 'Date & Time', whColItem: 'Product / Color / Size',
    whColAction: 'Action', whColPriceProfit: 'Price / Profit',
    adminsTitle: '👥 Manage Administrators', adminsHint: 'Add assistants, generate login/password, edit or block access.',
    adminsFullNameLbl: 'Full Name *', adminsFullNamePh: 'E.g.: Sardor (Manager)',
    adminsRoleLbl: 'Role', adminsRoleManager: '🛡 Assistant Admin (Manager)', adminsRoleOwner: '👑 Owner Admin',
    adminsLoginLbl: 'Login or Email *', adminsLoginPh: 'admin2 or email@gmail.com',
    adminsPassLbl: 'Password *', adminsPassPh: 'Min 6 chars (leave blank when editing)',
    adminsGenBtn: '🎲 Generate Login/Pass', adminsCopyBtn: '📋 Copy',
    adminsActiveChk: 'Active (access allowed)', adminsSaveBtn: '💾 Save', adminsListTitle: '📋 All Admins List',
    myProfileTitle: '👤 My Profile', myProfileSecurityHint: 'Security rule: each admin only sees their own profile.',
    admContactsTitle: 'Contacts & Socials', admTgUser: 'Manager Telegram (no @)',
    admTgChannel: 'Telegram Channel URL', admDefaultTheme: 'Default Site Theme',
    setWhatsappLbl: '💬 WhatsApp (+998... or link)', setWhatsappPh: '+998 97 395 55 15 or https://wa.me/...',
    admSaveSettings: 'Save Settings', botSecretTitle: '🔐 Telegram Bot (Secret Vault)',
    botSecretHint: 'Bot Token and Chat ID are stored securely and never exposed to browsers.',
    botTokenLbl: 'Telegram Bot Token', botChatIdLbl: 'Telegram Chat ID',
    botSecretSaveBtn: '💾 Save Secretly', admTestBot: '🔔 Send Test Message',
    pfProdTypeLbl: '📦 Product Type', pfTypeShoes: 'Footwear', pfTypeAcc: 'Accessory (No Size)', pfTypeAccSized: 'Accessory (Sized)',
    admMediaLabel: 'Photos (max 10, auto-WebP) & Video', admUploadClick: 'Tap to select photos or video',
    admUploadHint: 'Photos auto-compress to WebP (~500 KB). Recommended video size up to 5 MB.',
    pfAutoTransAll: '🌐 Auto-Translate (all languages)', admMultiCategories: 'Categories (multi-select)',
    admArticle: 'Article (optional)', pfCostPriceLbl: '📥 Cost Price (UZS)',
    admSellPrice: 'Sell Price (UZS) *', admOldPrice: 'Old Price (strikethrough)', admMarketingFlag: 'Marketing discount',
    pfColorBuilderLbl: '🎨 Select Color → Upload Photo → Set Sizes & Quantities',
    pfCustomColorPh: 'Custom color name...', pfAddBtn: '+ Add', pfAddAnotherColorBtn: '➕ Add Another Color',
    pfExtraSectionsLbl: '⚙️ Card Sections & Specs', pfAutoTransSections: '🌐 Auto-Translate (sections)',
    pfToggleSizeChart: '📏 Size Chart', pfToggleMaterial: '🧵 Material', pfToggleSole: '👟 Sole',
    pfToggleDelivery: '🚚 Delivery & Payment', pfToggleStore: '🏪 In-Store / Try-On',
    pfSizeStdLbl: '📏 Size Standard', pfStdTR: 'TR / EU (Turkish / European: 36–49)',
    pfStdRU: 'RU (Russian)', pfStdUS: 'US (American: 4–15)', pfStdUK: 'UK (British: 3.5–14)',
    pfStdNONE: 'No Chart (Universal / Accessory)', pfSpecsLbl: '🏷 Specifications (ready + custom)',
    pfCustomSpecPh: 'Custom specification...', pfLowStockModeLbl: '🔥 Low Stock Mode',
    pfLowCountdown: '⏳ Countdown below limit (7→6→5)', pfLowBadge: '🤖 "Low stock" badge below limit',
    pfLowManual: '📢 Marketing (Always "Low stock")', pfLowThresholdLbl: '🎯 Low Stock Limit (qty)',
    admProdCommentsToggle: '💬 Allow reviews on this product',
    qwhProdLbl: '👟 Select Product *', qwhProdSearchPh: '🔍 Search model or article...',
    qwhColorLbl: '🎨 Select Color *', qwhSizeLbl: '📏 Select Size *', qwhQtyLbl: '🔢 Quantity (pairs)',
    qwhPriceLbl: '💰 Actual Sale Price (UZS)', qwhNoteLbl: '📝 Note (optional)',
    qwhNotePh: 'E.g.: sold at Gagarina 150 branch', qwhConfirmBtn: '✅ Confirm',
    admOfferTitle: '🛍 Send Purchase Offer', admOfferProdLbl: '👟 Model *', admOfferColorLbl: '🎨 Color',
    admOfferSizeLbl: '📏 Size *', admOfferQtyLbl: '🔢 Qty', admOfferPriceLbl: '💰 Price (per unit)',
    admOfferTextLbl: '💬 Offer Message', admOfferSendBtn: '🛍 Send to Customer'
  }
};

// ============================================================================
// CABANI SHOES — 3_mijoz_client.js (v5 Clean Architecture — 2-BLOK)
// ============================================================================

function setCookie90d(name, val) {
  try {
    const exp = new Date(Date.now() + NINETY_DAYS_MS).toUTCString();
    document.cookie = `${name}=${encodeURIComponent(val)}; expires=${exp}; path=/; SameSite=Lax`;
  } catch (_) {}
}

function getCookie90d(name) {
  try {
    const m = document.cookie.match(new RegExp('(?:^|; )' + name + '=([^;]*)'));
    return m ? decodeURIComponent(m[1]) : null;
  } catch (_) { return null; }
}

const DEVICE_TOKEN = (() => {
  let uid = getCookie90d('cabani_uid90') || localStorage.getItem('cabani_device_token');
  if (!uid) uid = 'cb_' + Math.random().toString(36).slice(2, 10) + '_' + Date.now().toString(36);
  localStorage.setItem('cabani_device_token', uid);
  setCookie90d('cabani_uid90', uid);
  return uid;
})();

const ActiveTimers = {};
function registerV31Interval(name, fn, ms) {
  if (ActiveTimers[name]) clearInterval(ActiveTimers[name]);
  ActiveTimers[name] = setInterval(fn, ms);
}

const defaultWhConfig = { period: 'all', lowStockLimit: 5, fastDays: 7, fastMinSold: 3, slowDays: 14, slowMaxSold: 0 };

const state = {
  lang: localStorage.getItem('cabani_lang') || 'ru',
  theme: localStorage.getItem('cabani_theme') || null,
  categories: [], products: [], allProducts: [], productColors: [], productVariants: [],
  banners: [], allBanners: [], orders: [], priceHistory: [], adminComments: [],
  stockMovements: [], managedAdmins: [], auditLogs: [], pendingChanges: [],
  tryLooks: [],
  myOrders: [],
  myOrdersPhone: localStorage.getItem('cabani_my_orders_phone') || '',
  activePayOrderGroup: null,
  activePayToken: localStorage.getItem('cabani_active_pay_token') || null,
  payReceiptFile: null,
  payStep: 'info',
  tryLookState: {
    gender: 'men',
    categoryId: 'all',
    outfitId: null,
    selectedItems: []
  },
  trash: JSON.parse(localStorage.getItem('cabani_trash_90d') || '[]'),
  settings: {
    admin_telegram: 'cabanishoesuz',
    channel_telegram: 'https://t.me/cabanishoesuz',
    instagram_url: 'https://instagram.com/cabanishoes.uz',
    whatsapp_url: '+998973955515',
    default_theme: 'light', design_template: 'signature', header_bg: '#092240',
    accent_color: 'auto', card_radius: 'classic', comments_enabled: true,
    banner_autoplay: true, discounts_min_percent: 1,
    payment_mode: 'telegram',
    payment_card_number: '',
    payment_card_holder: '',
    payment_note: '',
    payment_phone: '',
    try_look_enabled: true,
    bundle_discount_percent: 0,
    r2_worker_url: ''
  },
  savedIds: JSON.parse(localStorage.getItem('cabani_saved') || '[]'),
  recentIds: JSON.parse(localStorage.getItem('cabani_recent') || '[]'),
  cart: JSON.parse(localStorage.getItem('cabani_cart_v7') || '[]'),
  personal: JSON.parse(localStorage.getItem('cabani_personal') || 'null'),
  customerProfile: Object.assign(
    { name: '', phone: '+998 ', address: '', delivery: 'delivery', branchId: 'gagarina150', branchName: SAMARKAND_BRANCHES[0].name },
    JSON.parse(localStorage.getItem('cabani_customer_profile') || 'null') || {}
  ),
  demoMode: false, activeCategory: 'all', searchQuery: '',
  filters: { sort: 'newest', sizes: [], priceMin: null, priceMax: null, onlyDiscounts: false, colorHex: null },
  bannerIndex: 0, bannerTimer: null, bannerDismissed: false, discountDisplayMode: {},
  activeDetailProduct: null, selectedSize: null, selectedColor: null, selectedColorId: null,
  detailSlideIdx: 0, detailCombos: [], detailAccQty: 1,
  pendingCheckoutItems: [], pendingCheckoutFromCart: false, checkoutEditingProfile: false,
  chatMessages: [], pendingChatCard: null,
  adminChatThreads: [], adminActiveThreadId: null, adminActiveChatMsgs: [],
  adminLoggedIn: false, adminUser: null, adminRole: null, currentAdminName: 'Admin',
  pfCategoryIds: [], pfMediaList: [], pfSizes: [], pfColors: [], pfSpecs: [],
  isUploadingMedia: false, expandedWhProductId: null,
  whConfig: Object.assign({}, defaultWhConfig, JSON.parse(localStorage.getItem('cabani_wh_config') || '{}')),
  whExpand: { out: false, low: false, fast: false, slow: false }
};

const dState = {
  activeDesign: 'navy_white', activeHeader: '#092240', activeAccent: 'auto', activeRadius: 'classic',
  draftDesign: 'signature', draftHeader: '#F7F6F2', draftAccent: 'auto', draftRadius: 'classic'
};

// ================= CORE HELPERS & FULL DATE/TIME FORMATTERS =================
function t(key) { return (I18N[state.lang] && I18N[state.lang][key]) ?? I18N.ru[key] ?? key; }

function getLoc(obj, field) {
  if (!obj) return '';
  if (state.lang === 'en') return obj[`${field}_en`] || obj[`${field}_ru`] || obj[`${field}_uz`] || '';
  if (state.lang === 'uz') return obj[`${field}_uz`] || obj[`${field}_ru`] || obj[`${field}_en`] || '';
  return obj[`${field}_ru`] || obj[`${field}_uz`] || obj[`${field}_en`] || '';
}

function getColorName(c) {
  if (!c) return '';
  return c[state.lang] || c[`name_${state.lang}`] || c.ru || c.name_ru || c.uz || c.name_uz || c.en || c.name_en || c.name || '';
}

function formatDateTimeFull(isoOrMs) {
  if (!isoOrMs) return '—';
  const d = new Date(isoOrMs);
  if (isNaN(d.getTime())) return '—';
  const pad = n => String(n).padStart(2, '0');
  return `${pad(d.getDate())}.${pad(d.getMonth() + 1)}.${d.getFullYear()}, ${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

function formatDateDayOnly(isoOrMs) {
  if (!isoOrMs) return '';
  const d = new Date(isoOrMs);
  if (isNaN(d.getTime())) return '';
  const pad = n => String(n).padStart(2, '0');
  return `${pad(d.getDate())}.${pad(d.getMonth() + 1)}.${d.getFullYear()}`;
}

function isNewProduct(p) {
  return !!(p && p.created_at && (Date.now() - new Date(p.created_at).getTime()) < 7 * 86400000);
}

function formatPrice(num) {
  if (num === null || num === undefined || isNaN(num)) return '';
  return Number(num).toLocaleString('ru-RU') + ' ' + t('currency');
}

function escapeHtml(str) {
  return String(str || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

let toastTimer = null;
function showToast(msg) {
  const el = document.getElementById('toast');
  if (!el) return;
  el.textContent = msg;
  el.classList.add('show');
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 2700);
}

function renderSkeleton() {
  const grid = document.getElementById('productGrid');
  if (!grid) return;
  grid.innerHTML = Array(4).fill('<div class="skeleton-card"><div class="skeleton-img"></div><div class="skeleton-line" style="width:75%;"></div><div class="skeleton-line" style="width:45%;"></div></div>').join('');
}

function detectAutoSpecIcon(text) {
  const s = String(text || '').toLowerCase();
  if (/сув|вод|water|yomg/.test(s)) return 'drop';
  if (/мо‘йн|мех|қиш|зим|fur|winter|qish/.test(s)) return 'snow';
  if (/нафас|дыш|breath|havo|vent/.test(s)) return 'wind';
  if (/енгил|лёгк|легк|light|замш|нубук|suede/.test(s)) return 'feather';
  if (/турк|итал|germ|origin|turk|ital/.test(s)) return 'globe';
  if (/қўл|ручн|hand|prem|lux/.test(s)) return 'crown';
  if (/ёз|лет|bahor|sun|summer/.test(s)) return 'sun';
  if (/ортоп|анат|комф|qulay|patak/.test(s)) return 'heart';
  if (/чарм|кож|leather/.test(s)) return 'shield';
  return 'check';
}

function getRussianColorName(product, colorId, colorName) {
  if (!product && !colorName) return '';
  try {
    const cols = getProductColorsFor(product);
    let m = colorId ? cols.find(c => c.id === colorId) : null;
    if (!m && colorName) {
      const target = String(colorName).trim().toLowerCase();
      m = cols.find(c => [c.ru, c.uz, c.en, c.name, getColorName(c)].some(n => n && String(n).trim().toLowerCase() === target));
    }
    if (m && (m.ru || m.name_ru)) return m.ru || m.name_ru;
    if (colorName) {
      const target = String(colorName).trim().toLowerCase();
      const pm = COLOR_PALETTE.find(c => [c.ru, c.uz, c.en].some(n => n.toLowerCase() === target));
      if (pm) return pm.ru;
    }
  } catch (_) {}
  return colorName || '';
}

function getExactColorPhotoUrl(product, colorId, colorName) {
  if (!product) return '';
  try {
    const cols = getProductColorsFor(product);
    let m = colorId ? cols.find(c => c.id === colorId) : null;
    if (!m && colorName) {
      const target = String(colorName).trim().toLowerCase();
      m = cols.find(c => [c.ru, c.uz, c.en, c.name, getColorName(c)].some(n => n && String(n).trim().toLowerCase() === target));
    }
    if (m && Array.isArray(m.gallery) && m.gallery.length > 0) {
      const g0 = m.gallery[0];
      return typeof g0 === 'string' ? g0 : (g0?.url || '');
    }
    const img = Array.isArray(product.media) ? product.media.find(x => x.type === 'image' && x.url) : null;
    return img ? img.url : '';
  } catch (_) { return ''; }
}

// ================= ACCESSORY & PRODUCT TYPE META-ENGINE =================
const LEGACY_NOSIZE_SET = new Set([
  'one_size', 'onesize', 'one size', 'количество', 'кол-во', 'miqdor', 'soni',
  'qty', 'quantity', 'standard', 'стандарт', 'standart', 'без размера', 'razmersiz',
  'nosize', 'no_size', '-', '—', ''
]);
const ACC_KEYWORDS_RE = /(сумк|портфел|барсетк|кошел|кошелёк|ремен|ремн|рюкзак|клатч|визитниц|ключниц|обложк|аксессуар|чемодан|дорожн|sumka|portfel|barsetka|hamyon|kamar|ryukzak|klatch|aksessuar|bag|briefcase|wallet|belt|backpack|clutch|accessor|cardholder)/i;

function isNoSizeToken(sz) { return LEGACY_NOSIZE_SET.has(String(sz ?? '').trim().toLowerCase()); }
function extractRawProductMeta(p) { return (p && Array.isArray(p.specs)) ? (p.specs.find(s => s && s._cabani_meta === true) || null) : null; }
function getVisibleProductSpecs(p) { return (p && Array.isArray(p.specs)) ? p.specs.filter(s => !(s && s._cabani_meta === true)) : []; }

function collectProductRawSizes(p) {
  const out = [];
  if (!p) return out;
  const vars = (state.productVariants || []).filter(v => v.product_id === p.id);
  if (vars.length) vars.forEach(v => { if (v.size != null) out.push(String(v.size).trim()); });
  if (!out.length && Array.isArray(p.colors)) {
    p.colors.forEach(c => { if (Array.isArray(c.sizes)) c.sizes.forEach(s => { if (s && s.size != null) out.push(String(s.size).trim()); }); });
  }
  if (!out.length && Array.isArray(p.sizes)) p.sizes.forEach(s => { if (s != null) out.push(String(s).trim()); });
  return out;
}

function getProductMeta(p) {
  const raw = extractRawProductMeta(p);
  if (raw) {
    const pt = (raw.product_type === 'accessory' || raw.product_type === 'accessory_sized') ? raw.product_type : 'shoes';
    const isAcc = pt !== 'shoes';
    return {
      _cabani_meta: true, product_type: pt,
      show_size_chart: raw.show_size_chart !== undefined ? !!raw.show_size_chart : !isAcc,
      show_material: raw.show_material !== undefined ? !!raw.show_material : true,
      show_sole: raw.show_sole !== undefined ? !!raw.show_sole : !isAcc,
      show_delivery: raw.show_delivery !== undefined ? !!raw.show_delivery : true,
      show_store: raw.show_store !== undefined ? !!raw.show_store : true,
      dim_ru: String(raw.dim_ru || '').trim(), dim_uz: String(raw.dim_uz || '').trim(), dim_en: String(raw.dim_en || '').trim()
    };
  }
  const rawSizes = collectProductRawSizes(p);
  const hasOnlyNoSize = rawSizes.length > 0 && rawSizes.every(isNoSizeToken);
  const hasShoeSize = rawSizes.some(sz => { const n = Number(sz); return Number.isFinite(n) && n >= 34 && n <= 49; });
  const textBlob = `${p?.name_ru || ''} ${p?.name_uz || ''} ${p?.name_en || ''} ${getCategoryLabel(p)}`;
  let inferred = 'shoes';
  if (hasOnlyNoSize) inferred = 'accessory';
  else if (ACC_KEYWORDS_RE.test(textBlob) && !hasShoeSize) {
    inferred = rawSizes.some(sz => !isNoSizeToken(sz)) ? 'accessory_sized' : 'accessory';
  }
  const isAcc = inferred !== 'shoes';
  return {
    _cabani_meta: true, product_type: inferred,
    show_size_chart: !isAcc, show_material: true, show_sole: !isAcc, show_delivery: true, show_store: true,
    dim_ru: '', dim_uz: '', dim_en: ''
  };
}

function isAccessoryProduct(p) { return !!(p && getProductMeta(p).product_type !== 'shoes'); }
function isUnsizedAccessory(p) { return !!(p && getProductMeta(p).product_type === 'accessory'); }

function getProductDimText(p) {
  if (!p) return '';
  const m = getProductMeta(p);
  return state.lang === 'uz' ? (m.dim_uz || m.dim_ru || m.dim_en) : state.lang === 'en' ? (m.dim_en || m.dim_ru || m.dim_uz) : (m.dim_ru || m.dim_uz || m.dim_en);
}

function getUnitLabel(pOrType, lang) {
  const l = lang || state.lang || 'ru';
  const isAcc = typeof pOrType === 'string'
    ? (pOrType === 'accessory' || pOrType === 'accessory_sized')
    : (pOrType && typeof pOrType === 'object' ? isAccessoryProduct(pOrType) : false);
  if (isAcc) return l === 'uz' ? 'dona' : l === 'en' ? 'pcs' : 'шт.';
  return l === 'uz' ? 'juft' : l === 'en' ? 'pairs' : 'пар';
}

function getMixedUnitLabel(items, lang) {
  const l = lang || state.lang || 'ru';
  const arr = Array.isArray(items) ? items : [];
  if (!arr.length) return getUnitLabel('shoes', l);
  let hasShoes = false, hasAcc = false;
  arr.forEach(it => {
    const p = it.product || (state.allProducts || []).find(x => x.id === it.productId) || getSourceProducts().find(x => x.id === it.productId);
    const isAcc = it.productType ? it.productType !== 'shoes' : (p ? isAccessoryProduct(p) : isNoSizeToken(it.size));
    if (isAcc) hasAcc = true; else hasShoes = true;
  });
  if (hasAcc && !hasShoes) return getUnitLabel('accessory', l);
  if (hasShoes && !hasAcc) return getUnitLabel('shoes', l);
  return l === 'uz' ? 'dona' : l === 'en' ? 'pcs' : 'шт.';
}

function formatSizeDisplay(sz, p) {
  if (isNoSizeToken(sz) || (p && isUnsizedAccessory(p))) return '';
  return String(sz || '').trim();
}

function getAccessoryColorStock(p, colorId) {
  if (!p) return null;
  const vars = getVariantsFor(p.id, colorId);
  if (vars.length > 0) return vars.reduce((s, v) => s + Math.max(0, (Number(v.physical_qty) || 0) - (Number(v.reserved_qty) || 0)), 0);
  const cols = getProductColorsFor(p);
  const activeCol = (colorId ? cols.find(c => c.id === colorId) : cols[0]) || null;
  if (activeCol && Array.isArray(activeCol.sizes) && activeCol.sizes.length > 0) {
    return activeCol.sizes.reduce((s, x) => s + Math.max(0, Number(x.qty ?? x.physical_qty ?? 0)), 0);
  }
  return activeCol && activeCol.in_stock === false ? 0 : null;
}

// ============================================================================
// CABANI SHOES — 3_mijoz_client.js (v5 Clean Architecture — 3-BLOK)
// ============================================================================

// ================= ENHANCED FREE TRANSLATOR ENGINE (v5 + CACHE) =================
const TR_CACHE_KEY = 'cabani_tr_cache_v5';
try { localStorage.removeItem('cabani_tr_cache_v4'); } catch (_) {}
const trCacheMem = (() => { try { return JSON.parse(localStorage.getItem(TR_CACHE_KEY) || '{}'); } catch (_) { return {}; } })();
const PROTECTED_BRAND_RE = /(^|[^\p{L}\p{N}])(CABANI\s+SHOES|CABANI|Gagarina\s+150|Abdurahmon\s+Jomiy\s+66|EVA|TR\/EU|TR|EU|UK|US)(?![\p{L}\p{N}])/gu;

const TR_WORD_CLASS = '\\p{L}\\p{N}';
function trWordRe(src, flags) { return new RegExp('(^|[^' + TR_WORD_CLASS + '])(' + src + ')(?![' + TR_WORD_CLASS + '])', flags || 'giu'); }
function trCapFirst(s) { s = String(s || ''); return s ? s.charAt(0).toUpperCase() + s.slice(1) : s; }
function trStartsUpper(s) { const c = String(s || '').charAt(0); return !!c && c !== c.toLowerCase(); }
function trRule(src, rep) {
  return [trWordRe(src), (m, pre, w) => {
    let r = typeof rep === 'function' ? rep(w) : rep;
    if (trStartsUpper(w)) r = trCapFirst(r);
    return pre + r;
  }];
}

const R = String.raw;
const TR_GLOSS_ROWS = [
  ['f', R`цельн(?:ый|ого|ым|ом)\s+образ(?:а|у|ом|е)?`, R`yaxlit\s+obraz|to‘liq\s+obraz|butun\s+obraz`, R`complete\s+look|full\s+look|total\s+look`, 'цельный образ', 'to‘liq obraz', 'complete look'],
  ['f', R`с\s+головы\s+до\s+ног`, R`boshdan(?:-|\s+)oyoq(?:qacha|gacha)?|yuqoridan\s+oyoqgacha`, R`from\s+head\s+to\s+toe|head[-\s]to[-\s]toe`, 'с головы до ног', 'boshdan-oyoq', 'from head to toe'],
  ['f', R`на\s+каждый\s+день`, R`har\s+kuni\s+uchun|kundalik\s+kiyish\s+uchun`, R`for\s+every\s*day|for\s+daily\s+wear`, 'на каждый день', 'har kuni uchun', 'for everyday wear'],
  ['m', R`из\s+натуральной\s+кожи`, R`tabiiy\s+charmdan`, R`made\s+of\s+genuine\s+leather`, 'из натуральной кожи', 'tabiiy charmdan', 'made of genuine leather'],
  ['m', R`натуральн(?:ая|ой|ую|ые|ых|ый)\s+кож(?:а|и|у|ей)|кож(?:а|и|у)\s+натуральн(?:ая|ой|ую)|настоящ(?:ая|ей)\s+кож(?:а|и)`, R`tabiiy\s+charm|haqiqiy\s+charm`, R`genuine\s+leather|natural\s+leather|real\s+leather|true\s+leather|full[-\s]grain\s+leather`, 'натуральная кожа', 'tabiiy charm', 'genuine leather'],
  ['m', R`искусственн(?:ая|ой|ую)\s+кож(?:а|и|у)|эко[-\s]?кож(?:а|и|у)`, R`sun‘iy\s+charm|eko\s*charm`, R`faux\s+leather|artificial\s+leather|eco[-\s]leather|vegan\s+leather`, 'эко-кожа', 'eko charm', 'faux leather'],
  ['m', R`замш(?:а|и|у|ой|евый|евая|евые|евое|евых)`, R`zamsh(?:a|ali|adan)?`, R`suede`, 'замшевые', 'zamsha', 'suede'],
  ['m', R`нубук(?:а|овый|овая|овые|овое)?`, R`nubuk(?:li)?`, R`nubuck`, 'нубуковые', 'nubuk', 'nubuck'],
  ['m', R`текстил(?:ь|я|ем|ьный|ьные|ьная)`, R`tekstil`, R`textile`, 'текстиль', 'tekstil', 'textile'],
  ['m', R`стельк(?:а|и|у|ой)`, R`patak|ichki\s+taglik|stelka`, R`insoles?`, 'стелька', 'patak', 'insole'],
  ['m', R`подошв(?:а|ы|у|ой|е)`, R`taglik|tagcharm|tag\s+qism(?:i)?`, R`outsole|sole`, 'подошва', 'taglik', 'sole'],
  ['p', R`без\s+шнуровк(?:и|а|у)|без\s+шнурков|безшнуров(?:очные|очный|очная)`, R`bog‘ichsiz|ipsiz|shnurovkasiz`, R`slip-?on|laceless|lace[-\s]?free|without\s+laces|no[-\s]lace`, 'без шнуровки', 'bog‘ichsiz', 'slip-on'],
  ['p', R`на\s+шнуровк(?:е|и)|со\s+шнуровкой|на\s+шнурках`, R`bog‘ichli|shnurovkali`, R`lace-?up|with\s+laces`, 'на шнуровке', 'bog‘ichli', 'lace-up'],
  ['n', R`кроссовк(?:а|и|ов|ам|ами|ах|у|е|ой)?`, R`krossovka(?:lar|si|lari)?`, R`sneakers?|trainers?`, 'кроссовки', 'krossovka', 'sneakers'],
  ['n', R`кед(?:ы|ов|ам|ами|ах|а)`, R`ked(?:lar|i)?`, R`keds|canvas\s+sneakers`, 'кеды', 'ked', 'canvas sneakers'],
  ['n', R`туфл(?:и|ей|ям|ями|ях|я)`, R`tufli(?:lar|si)?`, R`dress\s+shoes|formal\s+shoes`, 'туфли', 'tufli', 'dress shoes'],
  ['n', R`лофер(?:ы|ов|ам|ами|ах)?`, R`loafer(?:lar|i)?`, R`loafers?`, 'лоферы', 'loafer', 'loafers'],
  ['n', R`мокасин(?:ы|ов|ам|ами|ах)?`, R`mokasin(?:lar|i)?`, R`moccasins?`, 'мокасины', 'mokasin', 'moccasins'],
  ['n', R`сапог(?:и|ах|ам|ами|а)?`, R`etik(?:lar|i)?|etigi`, R`high\s+boots|tall\s+boots|riding\s+boots`, 'сапоги', 'etik', 'high boots'],
  ['n', R`ботинк(?:и|ов|ам|ами|ах|а)`, R`botinka(?:lar|si)?`, R`ankle\s+boots?|boots?`, 'ботинки', 'botinka', 'boots'],
  ['n', R`сандал(?:ии|ий|иям|иями|иях)`, R`sandal(?:lar|i)?`, R`sandals?`, 'сандалии', 'sandal', 'sandals'],
  ['n', R`шл[её]панц(?:ы|ев|ам|ами|ах)`, R`shippak(?:lar|i)?|shlepanets`, R`slides|flip[-\s]?flops?`, 'шлёпанцы', 'shippak', 'slides'],
  ['n', R`тапочк(?:и|ов|ам|ами|ах|а)`, R`tapochka(?:lar)?|uy\s+poyabzali`, R`slippers?`, 'тапочки', 'tapochka', 'slippers'],
  ['n', R`слипон(?:ы|ов|ам|ами|ах)|слип-?он(?:ы|ов)`, R`slip-?onlar|slipon`, R`slip-?ons`, 'слипоны', 'slip-on', 'slip-ons'],
  ['n', R`обув(?:ь|и|ью)`, R`poyabzal(?:lar|i)?|oyoq\s+kiyim(?:i|lar)?`, R`footwear|shoes?`, 'обувь', 'poyabzal', 'footwear'],
  ['n', R`куртк(?:а|и|у|ой|ах|ам)`, R`kurtka(?:lar|si)?`, R`jackets?`, 'куртка', 'kurtka', 'jacket'],
  ['n', R`пальто`, R`palto(?:lar|si)?`, R`coats?`, 'пальто', 'palto', 'coat'],
  ['n', R`рубашк(?:а|и|у|ой|ах)|сорочк(?:а|и)`, R`ko‘ylak(?:lar|i)?`, R`shirts?`, 'рубашка', 'ko‘ylak', 'shirt'],
  ['n', R`футболк(?:а|и|у|ой|ах)`, R`futbolka(?:lar|si)?`, R`t-?shirts?|tees?`, 'футболка', 'futbolka', 't-shirt'],
  ['n', R`брюк(?:и|ам|ами|ах)|штан(?:ы|ов|ам)`, R`shim(?:lar|i)?|shalvar`, R`trousers|pants`, 'брюки', 'shim', 'trousers'],
  ['n', R`джинс(?:ы|ов|ам|ами)`, R`jinsi(?:lar)?`, R`jeans`, 'джинсы', 'jinsi', 'jeans'],
  ['n', R`свитер(?:а|ы|ов)?`, R`sviter(?:lar|i)?`, R`sweaters?|jumpers?`, 'свитер', 'sviter', 'sweater'],
  ['n', R`худи`, R`xudi|hoodi(?:lar)?`, R`hoodies?`, 'худи', 'xudi', 'hoodie'],
  ['n', R`костюм(?:а|ы|ов)?`, R`kostyum(?:lar|i)?`, '', 'костюм', 'kostyum', 'suit'],
  ['n', R`ремень|ремн(?:я|и|ей|ем|ю)`, R`kamar(?:lar|i)?`, R`belts?`, 'ремень', 'kamar', 'belt'],
  ['n', R`рюкзак(?:а|и|ов|ом)?`, R`ryukzak(?:lar|i)?`, R`backpacks?`, 'рюкзак', 'ryukzak', 'backpack'],
  ['n', R`сумк(?:а|и|у|ой|ах)`, R`sumka(?:lar|si)?`, R`bags?`, 'сумка', 'sumka', 'bag'],
  ['n', R`кошел(?:ёк|ек|ька|ьки|ьков)`, R`hamyon(?:lar|i)?`, R`wallets?`, 'кошелёк', 'hamyon', 'wallet'],
  ['n', R`носк(?:и|ов|ам|ами|ах)`, R`paypoq(?:lar|i)?`, R`socks`, 'носки', 'paypoq', 'socks'],
  ['n', R`кепк(?:а|и|у|ой)|бейсболк(?:а|и)`, R`kepka(?:lar|si)?|beysbolka`, R`caps?|baseball\s+caps?`, 'кепка', 'kepka', 'cap'],
  ['n', R`шапк(?:а|и|у|ой)`, R`shapka(?:lar|si)?`, R`beanies?|hats?`, 'шапка', 'shapka', 'hat'],
  ['n', R`перчатк(?:и|ам|ами|ах)`, R`qo‘lqop(?:lar|i)?`, R`gloves`, 'перчатки', 'qo‘lqop', 'gloves'],
  ['n', R`шарф(?:а|ы|ов|ом)?`, R`sharf(?:lar|i)?`, R`scarf|scarves`, 'шарф', 'sharf', 'scarf'],
  ['a', R`комбинированн(?:ые|ый|ая|ое|ых|ой|ую)`, R`kombinatsiyalangan|kombinirlangan`, R`combination|combined`, 'комбинированные', 'kombinatsiyalangan', 'combination'],
  ['a', R`мужск(?:ие|ой|ая|ое|их|ую)`, R`erkaklar(?:\s+uchun)?|erkaklarning`, R`men['’]s|mens`, 'мужские', 'erkaklar', "men's"],
  ['a', R`женск(?:ие|ой|ая|ое|их|ую)`, R`ayollar(?:\s+uchun)?|ayollarning`, R`women['’]s|womens|ladies['’]?`, 'женские', 'ayollar', "women's"],
  ['a', R`детск(?:ие|ой|ая|ое|их|ую)`, R`bolalar(?:\s+uchun)?|bolalarning`, R`kids['’]?|children['’]s`, 'детские', 'bolalar', "kids'"],
  ['a', R`повседневн(?:ые|ый|ая|ое|ых)`, R`kundalik`, R`casual`, 'повседневные', 'kundalik', 'casual'],
  ['a', R`классическ(?:ие|ий|ая|ое|их)`, R`klassik`, R`classic|classical`, 'классические', 'klassik', 'classic'],
  ['a', R`летн(?:ие|ий|яя|ее|их)`, R`yozgi`, R`summer`, 'летние', 'yozgi', 'summer'],
  ['a', R`зимн(?:ие|ий|яя|ее|их)`, R`qishki`, R`winter`, 'зимние', 'qishki', 'winter'],
  ['a', R`дышащ(?:ие|ий|ая|ее|их)`, R`nafas\s+oluvchi`, R`breathable`, 'дышащие', 'nafas oluvchi', 'breathable'],
  ['a', R`водонепроницаем(?:ые|ый|ая|ое|ых)`, R`suv\s+o‘tkazmaydigan`, R`waterproof`, 'водонепроницаемые', 'suv o‘tkazmaydigan', 'waterproof'],
  ['a', R`ч[её]рн(?:ые|ый|ая|ое|ых|ого|ую)`, R`qora`, R`black`, 'чёрные', 'qora', 'black'],
  ['a', R`бел(?:ые|ый|ая|ое|ых|ого|ую)`, R`oq`, R`white`, 'белые', 'oq', 'white'],
  ['a', R`сер(?:ые|ый|ая|ое|ых|ого|ую)`, R`kulrang`, R`gr[ae]y`, 'серые', 'kulrang', 'gray'],
  ['a', R`коричнев(?:ые|ый|ая|ое|ых|ого|ую)`, R`jigarrang`, R`brown`, 'коричневые', 'jigarrang', 'brown'],
  ['a', R`син(?:ие|ий|яя|ее|их|его|юю)|тёмно-син(?:ие|ий|яя)`, R`ko‘k|to‘q\s+ko‘k`, R`blue|navy`, 'синие', 'ko‘k', 'blue'],
  ['a', R`красн(?:ые|ый|ая|ое|ых|ого|ую)`, R`qizil`, R`red`, 'красные', 'qizil', 'red'],
  ['a', R`беж(?:евые|евый|евая|евое)`, R`bej`, R`beige`, 'бежевые', 'bej', 'beige'],
  ['a', R`зел[её]н(?:ые|ый|ая|ое|ых|ого|ую)`, R`yashil`, R`green`, 'зелёные', 'yashil', 'green'],
  ['a', R`хаки`, R`xaki|haki|khaki`, R`khaki`, 'хаки', 'xaki', 'khaki']
];

function trVariantToRe(v, lang) {
  const wild = lang === 'ru' ? '\\p{L}{0,4}' : lang === 'uz' ? '(?:lar|lari|si|i|ni|ning|ga|da|dan)?' : '(?:s|es)?';
  let out = '';
  for (const ch of String(v).trim()) {
    if (ch === '*') out += wild;
    else if (/\s/.test(ch)) out += '\\s+';
    else if (ch === "'") out += "['’]";
    else if (lang === 'ru' && (ch === 'е' || ch === 'ё')) out += '[её]';
    else if (/[.+?^${}()|[\]\\\/]/.test(ch)) out += '\\' + ch;
    else out += ch;
  }
  return out;
}
function trParseVariants(str, lang) {
  let list = String(str || '').split('|').map(s => s.trim()).filter(Boolean);
  if (lang === 'uz') list = list.map(normalizeUzApostrophes);
  return list;
}
function trBuildEntry(type, ruS, uzS, enS, autoWild) {
  const e = { type, pat: { ru: '', uz: '', en: '' }, out: { ru: '', uz: '', en: '' }, re: {}, maxLen: 0 };
  [['ru', ruS], ['uz', uzS], ['en', enS]].forEach(([lang, s]) => {
    let vs = trParseVariants(s, lang);
    if (!vs.length) return;
    let outOnly = false;
    if (vs[0].startsWith('~')) { outOnly = true; vs[0] = vs[0].slice(1); }
    e.out[lang] = vs[0].replace(/\*/g, '').replace(/\$$/, '');
    const matchList = outOnly ? vs.slice(1) : vs;
    if (!matchList.length) return;
    const withWild = matchList.map(v => (autoWild && !v.endsWith('*') && !v.endsWith('$')) ? v + '*' : v.replace(/\$$/, ''));
    e.pat[lang] = withWild.slice().sort((a, b) => b.length - a.length).map(v => trVariantToRe(v, lang)).join('|');
    e.maxLen = Math.max(e.maxLen, ...matchList.map(v => v.length));
  });
  return e;
}
function trParseGlossText(text) {
  return String(text).split('\n').map(l => l.trim()).filter(l => l && !l.startsWith('#')).map(l => {
    const p = l.split(';');
    return trBuildEntry(p[0].trim(), p[1], p[2], p[3], false);
  });
}

const TR_GLOSS_EXT_PHRASES = `
a;тёмно-сер*|темно-сер*;to‘q kulrang;dark gray|dark grey
a;светло-сер*;och kulrang;light gray|light grey
a;тёмно-коричнев*|темно-коричнев*;to‘q jigarrang;dark brown
a;светло-коричнев*;och jigarrang;light brown
# ===== phrases (multi-word, matched before single words) =====
m;ортопедическая стелька*|ортопедические стельки;ortopedik patak*;orthopedic insole*
m;нескользящая подошва|нескользящей подошв*;sirpanmaydigan taglik*;non-slip sole*
m;резиновая подошва|резиновой подошв*;rezina taglik*;rubber sole*
m;полиуретановая подошва|полиуретановой подошв*;poliuretan taglik*;polyurethane sole*
m;лёгкая подошва|легкая подошва|лёгкой подошв*;yengil taglik*;lightweight sole*
m;толстая подошва|высокая подошва;qalin taglik*;thick sole*
m;пена с эффектом памяти|memory foam;xotira ko‘pigi|memory foam;memory foam
m;искусственный мех|искусственного мех*;sun‘iy mo‘yna*;faux fur
m;натуральный мех|натурального мех*;tabiiy mo‘yna*;natural fur
m;лакированная кожа|лакированной кож*;lak charm*|lakli charm*;patent leather
m;искусственная замша|искусственной замш*;sun‘iy zamsha*;faux suede
m;нержавеющая сталь|нержавеющей стал*;zanglamaydigan po‘lat*;stainless steel
m;текстильная подкладка|текстильной подкладк*;tekstil astar*;textile lining
m;кожаная подкладка|кожаной подкладк*;charm astar*;leather lining
m;вязаный верх|вязаного верх*;to‘qilgan usti|to‘qilgan yuqori qism;knit upper
m;верх из текстиля|верх из ткани;tekstil usti;textile upper
m;ручная работа|ручной работы;qo‘l mehnati|qo‘lda tayyorlangan;handmade
m;высокое качество|высокого качеств*;yuqori sifat*;high quality
m;новая коллекция|новой коллекци*;yangi kolleksiya*;new collection
m;хит продаж;eng ko‘p sotiladigan;bestseller|best seller
m;нет в наличии;omborda yo‘q;out of stock
m;в наличии;omborda bor|mavjud;in stock
m;под заказ;buyurtma asosida;made to order|on order
m;бесплатная доставка|бесплатной доставк*;bepul yetkazib berish;free delivery|free shipping
m;обмен и возврат;almashtirish va qaytarish;exchange and return
m;таблица размеров|размерная сетка|размерной сетк*;o‘lchamlar jadvali;size chart
m;высота каблука|высоту каблука;poshna balandligi;heel height
m;высокий каблук|высоком каблук*;baland poshna*;high heel*
m;низкий каблук|низком каблук*;past poshna*;low heel*
m;на каблуке|с каблуком;poshnali;heeled
m;без каблука;poshnasiz;~flat|heel-free
m;солнцезащитные очки|солнцезащитных очков;quyosh ko‘zoynagi|quyoshdan himoya ko‘zoynagi;sunglasses
m;наручные часы|наручных часов;qo‘l soati;wristwatch|wrist watch
m;ремешок для часов;soat tasmasi;watch strap
m;обложка для паспорта;pasport g‘ilofi;passport cover|passport holder
m;чехол для телефона;telefon g‘ilofi;phone case
m;крем для обуви;poyabzal kremi;shoe polish|shoe cream
m;спрей для обуви;poyabzal spreyi;shoe spray
m;водоотталкивающий спрей|водоотталкивающего спрея;suv o‘tkazmaydigan sprey;waterproofing spray|water repellent spray
m;щётка для обуви|щетка для обуви;poyabzal cho‘tkasi;shoe brush
m;ложка для обуви;poyabzal qoshig‘i;shoehorn|shoe horn
m;дезодорант для обуви;poyabzal dezodoranti;shoe deodorizer
m;формодержатель*|колодки для обуви;poyabzal qolipi;shoe tree*
m;средство для ухода;parvarish vositasi;care product
m;сумка через плечо;yelkadan osma sumka|yelka sumkasi;shoulder bag
m;поясная сумка|сумка на пояс;bel sumkasi;belt bag|waist bag|fanny pack
m;спортивная сумка|спортивной сумк*;sport sumkasi;gym bag|sports bag
m;дорожная сумка|дорожной сумк*;yo‘l sumkasi|safar sumkasi;travel bag|duffel bag
m;сумка-шопер|шопер*;shoper|shopper sumka;tote bag|shopper bag
m;кросс-боди|кроссбоди;krossbodi;crossbody bag|cross-body bag
m;ботинки челси|челси;chelsi botinka*|chelsi;chelsea boots
m;туфли дерби;derbi tufli*;derby shoes
m;туфли оксфорды|оксфорд*;oksford tufli*;oxford shoes
m;резиновые сапоги|резиновых сапог*;rezina etik*;rubber boots|rain boots
m;беговые кроссовки|кроссовки для бега;yugurish uchun krossovka*;running shoes
m;треккинговые ботинки|трекинговые ботинки;trekking botinka*;trekking boots|hiking boots
m;домашние тапочки|домашних тапочек;uy tapochkasi;house slippers
m;пляжная обувь|пляжной обув*;plyaj poyabzali;beach footwear|beach shoes
m;школьная обувь|школьной обув*;maktab poyabzali;school shoes
m;спортивная обувь|спортивной обув*;sport poyabzali;sports shoes|athletic shoes
m;повседневная обувь|повседневной обув*;kundalik poyabzal*;casual shoes
m;ортопедическая обувь|ортопедической обув*;ortopedik poyabzal*;orthopedic footwear|orthopedic shoes
m;эластичная вставка|эластичные вставки;elastik qo‘shimcha*;elastic insert*
m;размер в размер;o‘lchamga mos;true to size
m;маломерят|маломерит;kichik keladi;runs small
m;большемерят|большемерит;katta keladi;runs large
m;длина стельки;patak uzunligi;insole length
m;в полоску|полосатый;chiziqli;striped
m;в клетку|клетчатый;katakli;checkered|plaid
m;на меху|с мехом;mo‘ynali;fur-lined
m;на флисе|с флисом;flisli;fleece-lined
m;демисезонн*;demisezon;demi-season
m;весна-осень|весна осень;bahor-kuz;spring-autumn
a;светло-голуб*;och havorang;~light blue|pale blue
m;новое поступление|новинк*;yangi kelganlar|yangilik;new arrival*
m;доставка по Самарканду;Samarqand bo‘ylab yetkazib berish;delivery in Samarkand
m;сделано в турции|производство турция;Turkiyada ishlab chiqarilgan;made in Turkey
m;сделано в узбекистане|производство узбекистан;O‘zbekistonda ishlab chiqarilgan;made in Uzbekistan
`;

// ============================================================================
// CABANI SHOES — 3_mijoz_client.js (v5 Clean Architecture — 4-BLOK)
// ============================================================================

const TR_GLOSS_EXT_WORDS = `
# ===== footwear =====
n;ботильон*;botilon*;ankle boots|ankle boot*|bootie*
n;угги;ugg etik*;ugg boots|ugg boot*
n;полусапог*;yarim etik*;half boots|half boot*
n;босоножк*;bosonojka*|bosonoshka*;strappy sandals|strappy sandal*
n;балетк*;baletka*;ballet flats|ballet flat*|ballet shoe*
n;лодочк*;lodochka*;pumps|pump*
n;танкетк*;tanketka*;wedges|wedge*
n;шпильк*;shpilka*;stilettos|stiletto*
n;платформ*;platforma*;platform
n;сланц*|вьетнамк*;slanets*;flip-flops|flip-flop*|thong sandal*
n;кроксы|сабо;kroks*|sabo;clogs|clog*|crocs
n;эспадрильи;espadrilya*;espadrilles|espadrille*
n;челси;chelsi;chelsea
n;валенк*;valenka*;felt boots|felt boot*
# ===== shoe parts =====
m;каблук*;poshna*;heel*
m;язычок|язычк*;~til;tongue*
m;шнурк*|шнурок;bog‘ich*;shoelace*|lace*
m;липучк*;yopishqoq lenta*|velkro;velcro
m;молни*;zamok*|molniya;zipper*|zip
m;пряжк*;toka*;buckle*
m;ремешок|ремешк*;tasma*;strap*
m;застёжк*|застежк*;qisqich*|mahkamlagich;fastener*|clasp*
m;ушк*;quloqcha*;pull tab*
m;подкладк*;astar*;lining*
m;амортизаци*;amortizatsiya;cushioning
m;супинатор*;supinator*;arch support*
m;задник*;~orqa qismi;heel counter*
m;мысок|мыс;burun qismi*;toe cap|toe box
m;протектор*;protektor*;tread
m;колодк*;qolip*;
m;строчк*|шов*;tikuv*;stitching|seam*
m;каучук*;kauchuk*;rubber
m;резин*;rezina*;rubber
m;пенополиуретан*;penopoliuretan*;polyurethane foam
# ===== materials =====
m;велюр*;velur*;velour
m;трикотаж*;trikotaj*;knit fabric|jersey
m;вязан*;to‘qilgan;knitted
m;сетк*;to‘r mato*;mesh
m;хлопок|хлопков*;paxta*;cotton
m;лён|лен|льняной;zig‘ir*;linen
m;шерст*;jun*;wool
m;шёлк|шелк*;ipak*;silk
m;полиэстер*;poliester*;polyester
m;нейлон*;neylon*;nylon
m;эластан*;elastan*;elastane|spandex
m;бархат*;baxmal*;velvet
m;джинсов*;jinsi mato*;denim
m;парусин*|канвас*;kanvas*;canvas
m;кожзам|кожзаменитель*;sun‘iy charm*;leatherette
m;металл*;metall*;metal
m;пластик*;plastik*;plastic
m;дерев*;yog‘och*;wood
m;стекл*;shisha*;glass
m;позолоч*;tilla qoplamali;gold-plated
m;серебр*;kumush*;silver
m;овчин*;qo‘y charmi;sheepskin
m;мех*;mo‘yna*;fur
a;кожан*;charm;leather
# ===== bags & accessories =====
n;кардхолдер*|картхолдер*;kardholder*;cardholder*|card holder*
n;визитниц*;vizitnitsa*;business card holder*
n;портмоне;portmone*;billfold|bifold wallet
n;клатч*;klach*;clutch*
n;барсетк*;barsetka*;pouch bag|men's clutch
n;чемодан*;chemodan*;suitcase*
n;портфел*;portfel*;briefcase*
n;папк*;papka*;folder*|document case
n;косметичк*;kosmetichka*;makeup bag*|cosmetic bag*
n;ключниц*;kalitdon*;key holder*|key case*
n;чехол*;g‘ilof*;~case
n;пояс|пояса|поясу|поясом;belbog‘*;waist belt*
n;галстук*;galstuk*;necktie*
n;галстук-бабочк*;kapalak galstuk*;bow tie*
n;платок|платк*;ro‘mol*;headscarf|kerchief
n;очки;ko‘zoynak*;glasses|eyeglasses
n;часы;soat*;watch|watches
n;браслет*;bilaguzuk*;bracelet*
n;цепочк*;zanjir*;chain*
n;кольц*;uzuk*;ring*
n;серьг*;sirg‘a*;earrings|earring*
n;ожерель*;marjon*;necklace*
n;зонт*;soyabon*;umbrella*
n;панам*;panama*;bucket hat*
n;шляп*;shlyapa*;fedora*
n;ушанк*;quloqchinli shapka*;ushanka*
n;бандан*;bandana*;bandana*
n;повязк* на голову;bosh bog‘ichi;headband*
n;колготк*;kolgotka*;tights
n;гетр*;getra*;knee socks|knee sock*|gaiter*
n;следки;qisqa paypoq*;ankle sock*|no-show sock*
# ===== clothing =====
n;толстовк*;tolstovka*;sweatshirt*
n;олимпийк*;olimpiyka*;track jacket*
n;жилет*;jilet*;vest*
n;ветровк*;vetrovka*;windbreaker*
n;пуховик*;puxovik*;puffer jacket*|down jacket*
n;дублёнк*|дубленк*;dublyonka*;sheepskin coat*
n;шорты|шорт;shortik*|shorti*;shorts
n;легинс*|лосин*;leggins*;leggings
n;юбк*;yubka*;skirt*
n;майка|майки|майку|майкой;mayka*;tank top*
n;поло;polo ko‘ylak*;polo shirt*
n;пижам*;pijama*;pajamas|pyjamas
n;халат*;xalat*;robe*|bathrobe*
n;нижнее бельё|нижнее белье|трус*;ichki kiyim*;underwear
# ===== sizes / fit =====
m;размер*;o‘lcham*;size*
m;унисекс|универсальный размер;uniseks;unisex
m;вес;vazn;weight
m;ширина|ширину|ширины;kenglik*;width
m;длина|длину|длины;uzunlik*;length
# ===== commerce =====
m;скидк*;chegirma*;discount*
m;акци*;aksiya*;sale|promotion
m;гарантия|гаранти*;kafolat*;warranty|guarantee
m;возврат*;qaytarish*;return*
m;обмен*;almashtirish*;exchange*
m;доставк*;yetkazib berish*;delivery|shipping
m;оригинал*;original;original|authentic
m;коллекци*;kolleksiya*;collection*
m;сезон*;mavsum*;season*
m;бренд*;brend*;brand*
m;подарок|подарк*;sovg‘a*|tuhfa;gift*
# ===== adjectives: features =====
a;ортопедическ*;ortopedik;orthopedic
a;удобн*;qulay;comfortable
a;лёгк*|легк*;yengil;lightweight
a;мягк*;yumshoq;soft
a;прочн*;pishiq|mustahkam;durable|sturdy
a;износостойк*;yeyilishga bardoshli;wear-resistant
a;тёпл*|тепл*;issiq;warm
a;утеплённ*|утеплен*;issiqlantirilgan;insulated
a;нескользящ*;sirpanmaydigan;non-slip
a;гибк*;egiluvchan;flexible
a;стильн*;zamonaviy|stilli;stylish
a;элегантн*;nafis|oqlangan;elegant
a;эксклюзивн*;eksklyuziv;exclusive
a;премиум;premium;premium
a;качественн*;sifatli;high-quality
a;универсальн*;universal;versatile
a;спортивн*;sport;sport|sports
a;однотонн*;bir rangli;solid-color
# ===== adjectives: colors =====
a;розов*;pushti;pink
a;оранжев*;to‘q sariq|apelsin rang;orange
a;жёлт*|желт*;sariq;yellow
a;фиолетов*;binafsha;purple|violet
a;голуб*;havorang;light blue|sky blue
a;бордов*;to‘q qizil|bordo;burgundy
a;оливков*;zaytun rang;olive
a;золот*;tilla rang;gold|golden
a;серебрист*;kumush rang;silver
a;молочн*;sutrang|krem rang;milky|cream
a;графитов*;grafit rang;graphite
a;песочн*;qum rang;sand|sandy
a;коньячн*;konyak rang;cognac
a;табачн*;tamaki rang;tobacco
a;камуфляжн*;kamuflyaj;camouflage|camo
a;разноцветн*;rang-barang|ko‘p rangli;multicolor|multicolored
`;

const TR_GLOSS_LANGS = ['ru', 'uz', 'en'];
const TR_GLOSS_MAIN = TR_GLOSS_ROWS.map(r => ({
  type: r[0],
  pat: { ru: r[1], uz: r[2], en: r[3] },
  out: { ru: r[4], uz: r[5], en: r[6] },
  re: {}
}));
const TR_GLOSS = [...trParseGlossText(TR_GLOSS_EXT_PHRASES), ...TR_GLOSS_MAIN, ...trParseGlossText(TR_GLOSS_EXT_WORDS)];

let trCustomCache = { raw: null, rows: [], sig: '0' };
function trGetCustomList() {
  let l = (typeof state !== 'undefined' && state && state.settings) ? state.settings.translation_glossary : null;
  if (typeof l === 'string') { try { l = JSON.parse(l); } catch (_) { l = null; } }
  return Array.isArray(l) ? l.filter(it => it && typeof it === 'object') : [];
}
function trCustomRows() {
  const list = trGetCustomList();
  const raw = JSON.stringify(list);
  if (trCustomCache.raw === raw) return trCustomCache;
  const rows = list.map(it => trBuildEntry('x', it.ru, it.uz, it.en, true)).filter(e => e.out.ru || e.out.uz || e.out.en);
  rows.sort((a, b) => b.maxLen - a.maxLen);
  let h = 5381;
  for (let i = 0; i < raw.length; i++) h = ((h << 5) + h + raw.charCodeAt(i)) | 0;
  trCustomCache = { raw, rows, sig: list.length ? (h >>> 0).toString(36) : '0' };
  return trCustomCache;
}

const TR_UZ_POSS = {
  'krossovka': 'krossovkasi', 'ked': 'kedi', 'tufli': 'tuflisi', 'loafer': 'loaferi', 'mokasin': 'mokasini', 'etik': 'etigi',
  'botinka': 'botinkasi', 'sandal': 'sandali', 'shippak': 'shippagi', 'tapochka': 'tapochkasi', 'poyabzal': 'poyabzali',
  'kurtka': 'kurtkasi', 'palto': 'paltosi', 'ko‘ylak': 'ko‘ylagi', 'futbolka': 'futbolkasi', 'shim': 'shimi', 'jinsi': 'jinsisi',
  'sviter': 'sviteri', 'xudi': 'xudisi', 'kostyum': 'kostyumi', 'kamar': 'kamari', 'ryukzak': 'ryukzagi', 'sumka': 'sumkasi',
  'hamyon': 'hamyoni', 'paypoq': 'paypog‘i', 'kepka': 'kepkasi', 'shapka': 'shapkasi', 'qo‘lqop': 'qo‘lqopi', 'sharf': 'sharfi',
  'ko‘zoynak': 'ko‘zoynagi', 'soat': 'soati', 'kalitdon': 'kalitdoni', 'portfel': 'portfeli', 'klach': 'klachi', 'chemodan': 'chemodani',
  'kosmetichka': 'kosmetichkasi', 'bilaguzuk': 'bilaguzugi', 'uzuk': 'uzugi', 'sirg‘a': 'sirg‘asi', 'jilet': 'jileti', 'tolstovka': 'tolstovkasi',
  'puxovik': 'puxoviki', 'yubka': 'yubkasi', 'pijama': 'pijamasi', 'xalat': 'xalati', 'kolgotka': 'kolgotkasi', 'soyabon': 'soyaboni', 'bosonojka': 'bosonojkasi',
  'baletka': 'baletkasi', 'kardholder': 'kardholderi', 'portmone': 'portmonesi', 'barsetka': 'barsetkasi'
};
const TR_UZ_POSS_RE = new RegExp('(^|[^' + TR_WORD_CLASS + '])(erkaklar|ayollar|bolalar)(\\s+)(' + Object.keys(TR_UZ_POSS).join('|') + ')(?![' + TR_WORD_CLASS + '])', 'giu');

const POST_FIX_RULES = {
  uz: [
    trRule(R`tabiiy\s+teri|haqiqiy\s+teri|echki\s+terisi|natural\s+teri|asl\s+teri`, 'tabiiy charm'),
    trRule(R`buzoq\s+terisi`, 'buzoq charmi'),
    trRule(R`teri(?:dan|si|li)?`, w => { const s = w.toLowerCase().slice(4); return 'charm' + (s === 'si' ? 'i' : s); }),
    trRule(R`sun[‘’']iy\s+teri`, 'sun‘iy charm'),
    trRule(R`ichki\s+taglik|stelka`, 'patak'),
    trRule(R`kolodka`, 'qolip'),
    trRule(R`oyoq\s+kiymi`, 'oyoq kiyimi'),
    trRule(R`tag\s+qismi`, 'taglik'),
    trRule(R`yuqoridan\s+oyoqgacha|boshdan\s+oyoqqacha|boshdan\s+oyoqgacha|boshdan\s+oyoq`, 'boshdan-oyoq'),
    trRule(R`yaxlit\s+(?:obraz|tasvir|rasm)|butun\s+(?:obraz|tasvir)|to[‘’']liq\s+(?:tasvir|rasm)`, 'to‘liq obraz'),
    trRule(R`kombinatsiyalashgan|birlashtirilgan|kombinirlangan|kombinatsiyali`, 'kombinatsiyalangan'),
    trRule(R`shnurovkasiz|ipsiz`, 'bog‘ichsiz'),
    trRule(R`haki|xakki|xaky`, 'xaki')
  ],
  ru: [
    trRule(R`кожа\s+натуральная`, 'натуральная кожа'),
    trRule(R`чарм`, 'кожа'),
    trRule(R`полный\s+образ`, 'цельный образ'),
    trRule(R`с\s+ног\s+до\s+головы`, 'с головы до ног')
  ],
  en: [
    trRule(R`true\s+leather|natural\s+leather|real\s+leather`, 'genuine leather'),
    trRule(R`calf\s+skin`, 'calfskin leather'),
    trRule(R`full\s+image|whole\s+image|integral\s+image|integral\s+look`, 'complete look'),
    trRule(R`without\s+lacing|no\s+lacing|unlaced`, 'slip-on')
  ]
};

// ============================================================================
// CABANI SHOES — 3_mijoz_client.js (v5 Clean Architecture — 5-BLOK)
// ============================================================================

function normalizeUzApostrophes(str) {
  return String(str || '')
    .replace(/([oOgG])['`ʼ’ʻ]/g, '$1‘')
    .replace(/([a-zA-Zа-яА-Я])['`ʼʻ]([a-zA-Z])/g, '$1’$2');
}

function isBadTranslation(str) {
  if (!str || typeof str !== 'string') return true;
  const up = str.toUpperCase();
  return up.includes('MYMEMORY WARNING') || up.includes('QUERY LENGTH LIMIT') || up.includes('PLEASE SELECT TWO DISTINCT');
}

function saveTrCache(key, val) {
  trCacheMem[key] = val;
  try {
    const keys = Object.keys(trCacheMem);
    if (keys.length > 400) delete trCacheMem[keys[0]];
    localStorage.setItem(TR_CACHE_KEY, JSON.stringify(trCacheMem));
  } catch (_) {}
}

function protectTerms(text) {
  const tokens = [];
  const masked = String(text || '').replace(PROTECTED_BRAND_RE, (m, pre, brand) => {
    const idx = tokens.push(brand) - 1;
    return `${pre}ZZCB${idx}ZZ`;
  });
  return { masked, tokens };
}

function maskGlossary(text, srcLang, tgtLang, mode) {
  const toks = [];
  if (!TR_GLOSS_LANGS.includes(srcLang) || !TR_GLOSS_LANGS.includes(tgtLang) || srcLang === tgtLang) return { masked: text, toks };
  let out = String(text || '');
  const custom = trCustomRows().rows;
  const list = mode === 1 ? custom : custom.concat(TR_GLOSS);
  for (const row of list) {
    if (!row.pat[srcLang] || !row.out[tgtLang]) continue;
    if (tgtLang === 'ru' && row.type !== 'f' && row.type !== 'x') continue;
    const re = row.re[srcLang] || (row.re[srcLang] = trWordRe(row.pat[srcLang], 'giu'));
    out = out.replace(re, (m, pre, w) => {
      const idx = toks.push({ text: row.out[tgtLang], type: row.type, cap: trStartsUpper(w) }) - 1;
      return pre + 'ZZG' + idx + 'ZZ';
    });
  }
  return { masked: out, toks };
}

function hasGlossPlaceholder(text, idx) {
  return new RegExp('ZZG\\s*' + idx + '\\s*ZZ', 'i').test(text);
}

function trReorderRun(ids, toks, srcLang, tgtLang) {
  if (srcLang !== 'ru' || tgtLang === 'ru') return ids;
  const res = [];
  let i = 0;
  while (i < ids.length) {
    if (toks[ids[i]].type === 'n') {
      let j = i + 1;
      while (j < ids.length && (toks[ids[j]].type === 'a' || toks[ids[j]].type === 'p')) j++;
      if (j > i + 1) {
        for (let k = i + 1; k < j; k++) res.push(ids[k]);
        res.push(ids[i]);
        i = j;
        continue;
      }
    }
    res.push(ids[i]);
    i++;
  }
  return res;
}

function restoreGlossary(text, toks, srcLang, tgtLang) {
  let out = String(text || '');
  if (!toks.length) return out;
  out = out.replace(/ZZG\d+ZZ(?:[ \t]+ZZG\d+ZZ)+/g, run => {
    const ids = (run.match(/ZZG(\d+)ZZ/g) || []).map(s => parseInt(s.slice(3, -2), 10));
    const newIds = trReorderRun(ids, toks, srcLang, tgtLang);
    const caps = ids.map(id => toks[id].cap);
    newIds.forEach((id, p) => { toks[id].cap = caps[p]; });
    return newIds.map(id => 'ZZG' + id + 'ZZ').join(' ');
  });
  toks.forEach((tk, idx) => {
    const txt = tk.cap ? trCapFirst(tk.text) : tk.text;
    out = out.replace(new RegExp('ZZG\\s*' + idx + '\\s*ZZ', 'gi'), () => txt);
  });
  return out;
}

function postFixShoeTerms(text, targetLang) {
  let out = String(text || '');
  if (targetLang === 'uz') out = normalizeUzApostrophes(out);
  const rules = POST_FIX_RULES[targetLang];
  if (rules) rules.forEach(([re, rep]) => { out = out.replace(re, rep); });
  if (targetLang === 'uz') out = out.replace(TR_UZ_POSS_RE, (m, pre, g, sp, n) => pre + g + sp + (TR_UZ_POSS[n.toLowerCase()] || n));
  return out.trim();
}

function restoreTerms(text, tokens) {
  let out = String(text || '');
  tokens.forEach((orig, idx) => {
    out = out.replace(new RegExp(`ZZCB\\s*${idx}\\s*ZZ`, 'gi'), orig);
  });
  return out;
}

async function translateChunkFrom(chunk, sourceLang, targetLang) {
  if (!chunk || !chunk.trim() || sourceLang === targetLang) return chunk;
  const sl = sourceLang || 'auto';

  try {
    const res = await fetch(`https://translate.googleapis.com/translate_a/single?client=gtx&sl=${sl}&tl=${targetLang}&dt=t&q=${encodeURIComponent(chunk)}`);
    if (res.ok) {
      const data = await res.json();
      if (Array.isArray(data?.[0])) {
        const out = data[0].map(x => x?.[0] || '').join('');
        if (!isBadTranslation(out)) return out;
      }
    }
  } catch (_) {}

  try {
    const res = await fetch(`https://clients5.google.com/translate_a/t?client=dict-chrome-ex&sl=${sl}&tl=${targetLang}&q=${encodeURIComponent(chunk)}`);
    if (res.ok) {
      const data = await res.json();
      const out = Array.isArray(data) ? (typeof data[0] === 'string' ? data[0] : (Array.isArray(data[0]) ? data[0][0] : '')) : '';
      if (!isBadTranslation(out)) return out;
    }
  } catch (_) {}

  try {
    if (chunk.length <= 480 && sl !== 'auto') {
      const res = await fetch(`https://api.mymemory.translated.net/get?q=${encodeURIComponent(chunk)}&langpair=${sl}|${targetLang}`);
      if (res.ok) {
        const data = await res.json();
        const txt = data?.responseData?.translatedText;
        if (data?.responseStatus === 200 && txt && !isBadTranslation(txt)) return txt;
      }
    }
  } catch (_) {}

  for (const host of ['https://lingva.ml', 'https://lingva.thedaviddelta.com']) {
    try {
      const res = await fetch(`${host}/api/v1/${sl}/${targetLang}/${encodeURIComponent(chunk)}`);
      if (res.ok) {
        const data = await res.json();
        if (data?.translation && !isBadTranslation(data.translation)) return data.translation;
      }
    } catch (_) {}
  }
  return null;
}

async function trRunPipeline(cleanSrc, sourceLang, targetLang, mode) {
  const { masked, tokens } = protectTerms(cleanSrc);
  const g = mode ? maskGlossary(masked, sourceLang, targetLang, mode) : { masked, toks: [] };

  const lines = g.masked.split('\n');
  const chunks = [];
  let cur = '';
  for (const line of lines) {
    if ((cur + '\n' + line).length > 420 && cur) { chunks.push(cur); cur = line; }
    else cur = cur ? (cur + '\n' + line) : line;
  }
  if (cur) chunks.push(cur);

  const out = [];
  let failed = false;
  for (const ch of chunks) {
    if (!ch.replace(/ZZ(?:CB|G)\d+ZZ/g, '').replace(/[^\p{L}]/gu, '')) { out.push(ch); continue; }
    const res = await translateChunkFrom(ch, sourceLang, targetLang);
    if (res === null) { failed = true; out.push(ch); } else out.push(res);
  }
  if (failed) return { failed: true };

  const joined = out.join('\n');
  if (g.toks.some((_, idx) => !hasGlossPlaceholder(joined, idx))) return { lost: true };

  const text = postFixShoeTerms(restoreTerms(restoreGlossary(joined, g.toks, sourceLang, targetLang), tokens), targetLang);
  return { text };
}

async function translateSmart(text, sourceLang, targetLang) {
  if (!text || !text.trim() || sourceLang === targetLang) return text;
  const cleanSrc = sourceLang === 'uz' ? normalizeUzApostrophes(text.trim()) : text.trim();
  const cache = trCustomRows();
  const cacheKey = `${cache.sig}|${sourceLang || 'auto'}>${targetLang}:${cleanSrc}`;
  if (trCacheMem[cacheKey]) return trCacheMem[cacheKey];

  let res = await trRunPipeline(cleanSrc, sourceLang, targetLang, 2);
  if (res.lost && cache.rows.length) res = await trRunPipeline(cleanSrc, sourceLang, targetLang, 1);
  if (res.lost) res = await trRunPipeline(cleanSrc, sourceLang, targetLang, 0);
  if (res.failed || !res.text) return text;

  if (res.text.toLowerCase() !== cleanSrc.toLowerCase()) saveTrCache(cacheKey, res.text);
  return res.text;
}

async function autoTranslateTriplet(idRu, idUz, idEn) {
  const elRu = document.getElementById(idRu), elUz = document.getElementById(idUz), elEn = document.getElementById(idEn);
  if (!elRu || !elUz || !elEn) return false;
  const vRu = elRu.value.trim(), vUz = elUz.value.trim(), vEn = elEn.value.trim();

  let srcLang = null, srcText = '';
  if (state.lang === 'uz' && vUz) { srcLang = 'uz'; srcText = vUz; }
  else if (state.lang === 'en' && vEn) { srcLang = 'en'; srcText = vEn; }
  else if (state.lang === 'ru' && vRu) { srcLang = 'ru'; srcText = vRu; }
  else if (vRu) { srcLang = 'ru'; srcText = vRu; }
  else if (vUz) { srcLang = 'uz'; srcText = vUz; }
  else if (vEn) { srcLang = 'en'; srcText = vEn; }
  else return false;

  const tasks = [];
  const fillAll = (vRu && vUz && vEn);
  if (srcLang !== 'ru' && (!vRu || fillAll)) tasks.push(translateSmart(srcText, srcLang, 'ru').then(r => { if (r) elRu.value = r; }));
  if (srcLang !== 'uz' && (!vUz || fillAll)) tasks.push(translateSmart(srcText, srcLang, 'uz').then(r => { if (r) elUz.value = r; }));
  if (srcLang !== 'en' && (!vEn || fillAll)) tasks.push(translateSmart(srcText, srcLang, 'en').then(r => { if (r) elEn.value = r; }));
  await Promise.all(tasks);
  return true;
}

// ================= MEDIA, CLOUDFLARE R2 SMART UPLOAD & STORAGE =================
const bannerBlobCache = {};

function mimeToExt(mime, fileName) {
  const m = String(mime || '').toLowerCase();
  if (m.includes('webp')) return 'webp';
  if (m.includes('gif')) return 'gif';
  if (m.includes('png')) return 'png';
  if (m.includes('pdf')) return 'pdf';
  if (m.includes('mp4')) return 'mp4';
  if (m.includes('webm')) return 'webm';
  if (m.includes('quicktime') || m.includes('mov')) return 'mov';
  if (m.includes('jpeg') || m.includes('jpg')) return 'jpg';
  const match = String(fileName || '').toLowerCase().match(/\.([a-z0-9]{2,5})$/);
  return match ? match[1] : 'bin';
}

async function uploadMediaSmart(blobOrFile, folder = 'media', contentType = '') {
  const safeFolder = String(folder || 'media').replace(/[^a-zA-Z0-9_/-]/g, '') || 'media';
  const mime = contentType || blobOrFile?.type || 'application/octet-stream';
  const ext = mimeToExt(mime, blobOrFile?.name);
  const fileName = `${Date.now()}_${Math.random().toString(36).slice(2, 8)}.${ext}`;
  const workerUrl = String(state.settings?.r2_worker_url || '').trim();

  if (workerUrl) {
    const fd = new FormData();
    fd.append('file', blobOrFile, fileName);
    fd.append('folder', safeFolder);
    fd.append('contentType', mime);
    const resp = await fetch(workerUrl, { method: 'POST', body: fd });
    if (!resp.ok) throw new Error(`R2 upload failed (${resp.status})`);
    const txt = await resp.text();
    let pubUrl = '';
    try {
      const json = JSON.parse(txt);
      pubUrl = json?.url || json?.publicUrl || json?.file_url || json?.data?.url || '';
    } catch (_) {
      if (/^https?:\/\//i.test(txt.trim())) pubUrl = txt.trim();
    }
    if (!pubUrl) throw new Error('R2 worker did not return a public URL');
    return pubUrl;
  }

  const path = `${safeFolder}/${fileName}`;
  const { error } = await db.storage.from(STORAGE_BUCKET).upload(path, blobOrFile, { contentType: mime });
  if (error) throw error;
  return db.storage.from(STORAGE_BUCKET).getPublicUrl(path).data.publicUrl;
}

function compressImageFile(file) {
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        const MAX = 1200;
        let w = img.width, h = img.height;
        if (w > MAX || h > MAX) {
          if (w > h) { h = Math.round(h * (MAX / w)); w = MAX; }
          else { w = Math.round(w * (MAX / h)); h = MAX; }
        }
        const c = document.createElement('canvas');
        c.width = w; c.height = h;
        c.getContext('2d').drawImage(img, 0, 0, w, h);
        c.toBlob((blob) => resolve(blob || file), 'image/webp', 0.85);
      };
      img.onerror = () => resolve(file);
      img.src = e.target.result;
    };
    reader.readAsDataURL(file);
  });
}

function extractStoragePath(url) {
  if (!url) return null;
  const marker = `/object/public/${STORAGE_BUCKET}/`;
  const idx = url.indexOf(marker);
  return idx > -1 ? decodeURIComponent(url.slice(idx + marker.length)) : null;
}

async function deleteMediaFromStorage(mediaList) {
  const paths = (Array.isArray(mediaList) ? mediaList : [])
    .map(m => extractStoragePath(typeof m === 'string' ? m : m?.url)).filter(Boolean);
  if (paths.length > 0) {
    try { await db.storage.from(STORAGE_BUCKET).remove(paths); } catch (e) { console.warn('Storage del:', e); }
  }
}

function inspectBytesMime(b) {
  if (!b || b.length < 12) return { ext: 'jpg', mime: 'image/jpeg', isVideo: false };
  if (b[0] === 0x47 && b[1] === 0x49 && b[2] === 0x46 && b[3] === 0x38) return { ext: 'gif', mime: 'image/gif', isVideo: false };
  if (b[0] === 0x89 && b[1] === 0x50 && b[2] === 0x4E && b[3] === 0x47) return { ext: 'png', mime: 'image/png', isVideo: false };
  if (b[0] === 0xFF && b[1] === 0xD8 && b[2] === 0xFF) return { ext: 'jpg', mime: 'image/jpeg', isVideo: false };
  if (b[0] === 0x52 && b[1] === 0x49 && b[8] === 0x57 && b[9] === 0x45) return { ext: 'webp', mime: 'image/webp', isVideo: false };
  if (b[4] === 0x66 && b[5] === 0x74 && b[6] === 0x79 && b[7] === 0x70) return { ext: 'mp4', mime: 'video/mp4', isVideo: true };
  if (b[0] === 0x1A && b[1] === 0x45 && b[2] === 0xDF && b[3] === 0xA3) return { ext: 'webm', mime: 'video/webm', isVideo: true };
  return { ext: 'mp4', mime: 'video/mp4', isVideo: true };
}

async function detectRealMediaFormat(file) {
  try { return inspectBytesMime(new Uint8Array(await file.slice(0, 16).arrayBuffer())); }
  catch (_) { return { ext: 'gif', mime: 'image/gif', isVideo: false }; }
}

async function healBannerElement(el, rawUrl) {
  const url = rawUrl || el?.getAttribute('data-banner-url') || el?.getAttribute('src');
  if (!el || !url || el.dataset.healed === '1') return;
  el.dataset.healed = '1';
  try {
    let info = bannerBlobCache[url];
    if (!info) {
      const resp = await fetch(url);
      if (!resp.ok) return;
      const ab = await resp.arrayBuffer();
      const fmt = inspectBytesMime(new Uint8Array(ab.slice(0, 16)));
      info = { blobUrl: URL.createObjectURL(new Blob([ab], { type: fmt.mime })), isVideo: fmt.isVideo };
      bannerBlobCache[url] = info;
    }
    if (info.isVideo) {
      const v = document.createElement('video');
      Object.assign(v, { src: info.blobUrl, autoplay: true, loop: true, muted: true, playsInline: true });
      v.style.cssText = el.style.cssText || 'width:100%;height:auto;object-fit:contain;display:block;border-radius:16px;';
      el.replaceWith(v);
      v.play().catch(() => {});
    } else if (el.tagName === 'IMG') el.src = info.blobUrl;
  } catch (_) {}
}

function renderSmartBannerMedia(url, altText, customStyle) {
  const cu = escapeHtml(url || ''), ca = escapeHtml(altText || ''), st = customStyle ? `style="${customStyle}"` : '';
  if (/\.(mp4|webm|mov)(\?|$)/i.test(String(url || ''))) {
    return `<video src="${cu}" data-banner-url="${cu}" ${st} autoplay loop muted playsinline preload="auto" onloadeddata="this.muted=true;this.play().catch(()=>{})" onerror="healBannerElement(this)"></video>`;
  }
  return `<img src="${cu}" data-banner-url="${cu}" alt="${ca}" ${st} onerror="healBannerElement(this)" onload="if(this.naturalWidth===0)healBannerElement(this)" />`;
}

// ============================================================================
// CABANI SHOES — 3_mijoz_client.js (v5 Clean Architecture — 6-BLOK)
// ============================================================================

function syncVariantsFromProductsJson() {
  const freshColors = [], freshVariants = [];
  (state.allProducts || []).forEach(p => {
    const cols = (Array.isArray(p.colors) && p.colors.length > 0)
      ? p.colors
      : [{ id: 'col_' + p.id + '_0', hex: '#111111', ru: 'Основной', uz: 'Asosiy', en: 'Default', in_stock: true }];
    cols.forEach((c, cIdx) => {
      const colId = c.id || ('col_' + p.id + '_' + cIdx);
      const szArr = (Array.isArray(c.sizes) && c.sizes.length > 0)
        ? c.sizes
        : (Array.isArray(p.sizes) ? p.sizes.map(s => ({ size: String(s), qty: c.in_stock === false ? 0 : 5, initial_qty: 5, sold_qty: 0 })) : []);
      const colTotalQty = szArr.reduce((s, x) => s + Math.max(0, Number(x.qty ?? x.physical_qty ?? 0) || 0), 0);
      freshColors.push({
        id: colId, product_id: p.id, name_ru: c.ru || c.name || 'Цвет', name_uz: c.uz || c.ru || 'Rang', name_en: c.en || c.ru || 'Color',
        hex_code: c.hex || '#111111', gallery: Array.isArray(c.gallery) ? c.gallery : [],
        marketing_low_stock: !!c.marketing_low_stock, is_active: szArr.length > 0 ? colTotalQty > 0 : (c.in_stock !== false)
      });
      szArr.forEach((sObj, sIdx) => {
        const q = Math.max(0, Number(sObj.qty ?? sObj.physical_qty ?? 0) || 0);
        const initQ = Math.max(q, Number(sObj.initial_qty ?? q) || q);
        freshVariants.push({
          id: sObj.variant_id || ('var_' + p.id + '_' + cIdx + '_' + sIdx),
          product_id: p.id, color_id: colId, size: String(sObj.size),
          initial_qty: initQ, physical_qty: q, reserved_qty: 0, sold_qty: Math.max(0, Number(sObj.sold_qty ?? 0)),
          marketing_low_stock: !!sObj.marketing_low_stock
        });
      });
    });
  });
  state.productColors = freshColors;
  state.productVariants = freshVariants;
}

async function fetchStorefrontData() {
  try {
    const [catRes, prodRes, banRes, setRes, colRes, varRes] = await Promise.all([
      db.from('categories').select('*').order('sort_order', { ascending: true }),
      db.from('products').select('*').order('created_at', { ascending: false }),
      db.from('banners').select('*').order('created_at', { ascending: false }),
      db.from('site_settings').select('*').eq('id', 1).maybeSingle(),
      db.from('product_colors').select('*'),
      db.from('product_variants').select('*')
    ]);
    if (catRes.data) state.categories = catRes.data;
    if (prodRes.data) { state.allProducts = prodRes.data; state.products = prodRes.data.filter(p => p.is_active !== false); }
    if (banRes.data) { state.allBanners = banRes.data; state.banners = banRes.data.filter(b => b.is_active !== false); }
    if (setRes.data) state.settings = { ...state.settings, ...setRes.data };
    if (colRes.data) state.productColors = colRes.data;
    if (varRes.data) state.productVariants = varRes.data;

    try {
      const lookRes = await db.from('try_looks').select('*').order('created_at', { ascending: false });
      state.tryLooks = (!lookRes.error && Array.isArray(lookRes.data)) ? lookRes.data : [];
    } catch (_) {
      state.tryLooks = [];
    }

    syncVariantsFromProductsJson();
    if (typeof applyEffectiveDesign === 'function') applyEffectiveDesign();
  } catch (err) {
    console.error('Supabase fetch error:', err);
    if (!Array.isArray(state.tryLooks)) state.tryLooks = [];
  }
}

function getSourceProducts() { return state.products.length > 0 ? state.products : (state.demoMode ? DEMO_PRODUCTS : []); }
function getProductCatIds(p) {
  if (!p) return [];
  return (Array.isArray(p.category_ids) && p.category_ids.length > 0 ? p.category_ids : (p.category_id ? [p.category_id] : [])).filter(Boolean);
}

function getCategoryLabel(p) {
  if (!p) return 'CABANI';
  if (typeof p === 'string') { const c = state.categories.find(x => x.id === p); return c ? getLoc(c, 'name') : 'CABANI'; }
  const names = getProductCatIds(p).map(id => { const c = state.categories.find(x => x.id === id); return c ? getLoc(c, 'name') : null; }).filter(Boolean);
  if (names.length > 0) return names.join(' • ');
  return state.lang === 'en' ? (p._demoCatNameEn || 'CABANI') : state.lang === 'uz' ? (p._demoCatNameUz || 'CABANI') : (p._demoCatNameRu || 'CABANI');
}

function getProductColorsFor(p) {
  if (!p) return [];
  const dbCols = state.productColors.filter(c => c.product_id === p.id);
  if (dbCols.length > 0) {
    return dbCols.map(c => ({
      id: c.id, hex: c.hex_code || c.hex || '#111111',
      ru: c.name_ru || c.name_uz || '', uz: c.name_uz || c.name_ru || '', en: c.name_en || c.name_ru || '',
      gallery: Array.isArray(c.gallery) ? c.gallery : [], marketing_low_stock: !!c.marketing_low_stock, in_stock: c.is_active !== false
    }));
  }
  return Array.isArray(p.colors) ? p.colors : [];
}

function getVariantsFor(productId, colorId) {
  const vars = state.productVariants.filter(v => v.product_id === productId);
  if (colorId) { const byCol = vars.filter(v => v.color_id === colorId); if (byCol.length > 0) return byCol; }
  return vars;
}

function getProductTotalAvailable(p) {
  const vars = state.productVariants.filter(v => v.product_id === p.id);
  return vars.length === 0 ? null : vars.reduce((s, v) => s + Math.max(0, (Number(v.physical_qty) || 0) - (Number(v.reserved_qty) || 0)), 0);
}

function getLowStockInfo(p, colorId = null, sizeVal = null) {
  const mode = p.low_stock_mode || (p.low_stock ? 'manual' : 'auto_countdown');
  const limit = Math.max(1, Number(p.low_stock_threshold) || 10);
  const cols = getProductColorsFor(p), vars = getVariantsFor(p.id, colorId);
  let qty = null;
  if (vars.length > 0) {
    if (sizeVal) {
      const m = vars.find(v => String(v.size) === String(sizeVal));
      qty = m ? Math.max(0, (Number(m.physical_qty) || 0) - (Number(m.reserved_qty) || 0)) : 0;
    } else {
      qty = vars.reduce((s, v) => s + Math.max(0, (Number(v.physical_qty) || 0) - (Number(v.reserved_qty) || 0)), 0);
    }
    if (qty <= 0) return { show: false, outOfStock: true };
  }
  const activeCol = colorId ? cols.find(c => c.id === colorId) : null;
  const activeVar = (vars.length > 0 && sizeVal) ? vars.find(v => String(v.size) === String(sizeVal)) : null;
  const isMarketing = (mode === 'manual') || (activeCol?.marketing_low_stock) || (activeVar?.marketing_low_stock) ||
    (!colorId && !sizeVal && (cols.some(c => c.marketing_low_stock) || state.productVariants.some(v => v.product_id === p.id && v.marketing_low_stock)));
  if (qty !== null && qty <= limit) return { show: true, text: (mode === 'auto_countdown' || mode === 'countdown_10') ? I18N[state.lang].onlyLeft(qty) : t('lowStock') };
  if (isMarketing) return { show: true, text: t('lowStock') };
  return { show: false };
}

// ================= BRAND DESIGN SYSTEM, THEME, LANGUAGE & LINKS =================
const LS_DESIGN = 'cabani_design_template';
const LS_HEADER = 'cabani_header_bg';

function normDesign(id) { return DESIGN_TEMPLATES.some(x => x.id === id) ? id : 'signature'; }
function normHeader(hex) {
  const u = String(hex || '').trim().toUpperCase();
  return HEADER_PRESETS.find(h => h.hex.toUpperCase() === u)?.hex || '#092240';
}
function hdrTone(hex) { return HEADER_PRESETS.find(h => h.hex.toUpperCase() === normHeader(hex).toUpperCase())?.tone || 'dark'; }
function tplMeta(id) { return DESIGN_TEMPLATES.find(x => x.id === normDesign(id)) || DESIGN_TEMPLATES[0]; }
function normRadius(r) { return RADIUS_PRESETS.some(x => x.id === r) ? r : 'classic'; }

function hexToSoftRgba(hex, alpha) {
  const c = String(hex || '').replace('#', '');
  if (c.length !== 6) return 'rgba(176, 138, 62, 0.14)';
  return `rgba(${parseInt(c.slice(0, 2), 16)}, ${parseInt(c.slice(2, 4), 16)}, ${parseInt(c.slice(4, 6), 16)}, ${alpha})`;
}

function getStoreDefDesign() { return normDesign(state.settings.design_template || 'navy_white'); }
function getStoreDefHeader() { return normHeader(state.settings.header_bg || tplMeta(getStoreDefDesign()).defaultHeader); }
function getStoreDefAccent() { return state.settings.accent_color || 'auto'; }
function getStoreDefRadius() { return normRadius(state.settings.card_radius || 'classic'); }

function applyBrandDesign(designId, headerBg, accentColor, cardRadius, persistLocal = false) {
  const tpl = tplMeta(designId);
  const hdr = normHeader(headerBg || tpl.defaultHeader);
  const tone = hdrTone(hdr);
  const acc = accentColor || 'auto';
  const rad = normRadius(cardRadius || 'classic');

  Object.assign(dState, { activeDesign: tpl.id, activeHeader: hdr, activeAccent: acc, activeRadius: rad });
  const root = document.documentElement;
  root.setAttribute('data-design', tpl.id);
  root.setAttribute('data-header-bg', hdr);
  root.setAttribute('data-header-tone', tone);
  root.setAttribute('data-card-radius', rad);
  root.setAttribute('data-theme', tpl.isDark ? 'dark' : 'light');

  if (acc && acc !== 'auto' && /^#[0-9A-Fa-f]{6}$/.test(acc)) {
    root.style.setProperty('--accent-gold', acc);
    root.style.setProperty('--accent-gold-soft', hexToSoftRgba(acc, 0.15));
  } else {
    root.style.removeProperty('--accent-gold');
    root.style.removeProperty('--accent-gold-soft');
  }

  state.theme = tpl.isDark ? 'dark' : 'light';
  document.getElementById('themeLightBtn')?.classList.toggle('active', !tpl.isDark);
  document.getElementById('themeDarkBtn')?.classList.toggle('active', tpl.isDark);
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', hdr);

  if (persistLocal) {
    localStorage.setItem(LS_DESIGN, tpl.id);
    localStorage.setItem(LS_HEADER, hdr);
    localStorage.setItem('cabani_theme', tpl.isDark ? 'dark' : 'light');
  }
}

function applyEffectiveDesign() {
  const lsD = localStorage.getItem(LS_DESIGN), lsH = localStorage.getItem(LS_HEADER), lsT = localStorage.getItem('cabani_theme');
  if (lsD) applyBrandDesign(normDesign(lsD), lsH ? normHeader(lsH) : getStoreDefHeader(), getStoreDefAccent(), getStoreDefRadius(), false);
  else if (lsT === 'dark' || lsT === 'light') setTheme(lsT, false);
  else applyBrandDesign(getStoreDefDesign(), getStoreDefHeader(), getStoreDefAccent(), getStoreDefRadius(), false);
}

function setTheme(theme, save = true) {
  const isDark = theme === 'dark';
  const storeDef = tplMeta(getStoreDefDesign());
  const tplId = isDark ? (storeDef.isDark ? storeDef.id : 'navy') : (!storeDef.isDark ? storeDef.id : 'navy_white');
  applyBrandDesign(tplId, isDark ? '#092240' : getStoreDefHeader(), getStoreDefAccent(), getStoreDefRadius(), save);
}

function toggleLangMenu(e) { if (e) e.stopPropagation(); document.getElementById('langDropdown')?.classList.toggle('open'); }

function applyLanguageUI() {
  document.documentElement.lang = state.lang;
  ['ru', 'uz', 'en'].forEach(l => {
    const cap = l[0].toUpperCase() + l.slice(1);
    document.getElementById(`lang${cap}Btn`)?.classList.toggle('active', state.lang === l);
    document.getElementById(`admLang${cap}Btn`)?.classList.toggle('active', state.lang === l);
  });
  const lbl = document.getElementById('langCurrentLabel');
  if (lbl) lbl.textContent = (state.lang || 'ru').toUpperCase();
  document.getElementById('langDropdown')?.classList.remove('open');

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const val = t(el.getAttribute('data-i18n'));
    if (typeof val === 'string') el.textContent = val;
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const val = t(el.getAttribute('data-i18n-placeholder'));
    if (typeof val === 'string') el.setAttribute('placeholder', val);
  });
}

function setLanguage(lang) {
  state.lang = lang;
  localStorage.setItem('cabani_lang', lang);
  applyLanguageUI();
  renderPromoBanner();
  renderHeroSlider();
  renderHero3DShowcase();
  renderHomeTryLookCarousel();
  renderTryLookEntry();
  renderCategories();
  renderPersonalBar();
  renderProducts();
  renderRecentlyViewed();
  renderCabaniSizeChart();
  updateCartBadges();

  if (state.activeDetailProduct) renderProductDetailContent();
  if (document.getElementById('cabaniSavedModal')?.classList.contains('open')) renderSavedModal();
  if (document.getElementById('cabaniMyOrdersModal')?.classList.contains('open')) renderMyOrdersModal();
  if (document.getElementById('cabaniCartModal')?.classList.contains('open')) renderCabaniCartModal();
  if (document.getElementById('cabaniCheckoutModal')?.classList.contains('open')) renderCheckoutModalBody();
  if (document.getElementById('cabaniPaymentModal')?.classList.contains('open') && typeof renderPaymentModalUI === 'function') renderPaymentModalUI();
  if (document.getElementById('cabaniTryLookModal')?.classList.contains('open') && typeof renderTryLookModal === 'function') renderTryLookModal();
  if (document.getElementById('cabaniCustomerChatModal')?.classList.contains('open')) loadCustomerChatMessages();

  if (document.getElementById('adminPanel')?.classList.contains('open')) {
    if (typeof window.renderAllAdminViews === 'function') window.renderAllAdminViews();
    if (typeof window.renderWarehouseAll === 'function') window.renderWarehouseAll();
    if (typeof window.renderManagedAdmins === 'function') window.renderManagedAdmins();
    if (typeof window.renderControlScorecards === 'function') window.renderControlScorecards();
    if (typeof window.renderControlAuditLogs === 'function') window.renderControlAuditLogs();
    if (typeof window.renderPendingChanges === 'function') window.renderPendingChanges();
    if (typeof window.applyAdminDynamicLocale === 'function') window.applyAdminDynamicLocale();
    if (document.getElementById('adm-tab-chat')?.classList.contains('active')) {
      if (typeof window.loadAdminChatThreads === 'function') window.loadAdminChatThreads(true);
      if (state.adminActiveThreadId && typeof window.openAdminChatThread === 'function') window.openAdminChatThread(state.adminActiveThreadId);
    }
  }
}

function formatWhatsAppUrl(raw) {
  const v = String(raw || '').trim();
  if (!v) return 'https://wa.me/998973955515';
  if (/^https?:\/\//i.test(v)) return v;
  const digits = v.replace(/\D/g, '');
  return digits.length >= 9 ? `https://wa.me/${digits}` : `https://wa.me/${v.replace(/^@+/, '')}`;
}

function ensureWhatsAppAlwaysVisible() {
  const rawWa = state.settings?.whatsapp_url || localStorage.getItem('cabani_wa_url') || '+998973955515';
  if (state.settings?.whatsapp_url) localStorage.setItem('cabani_wa_url', state.settings.whatsapp_url);
  const href = formatWhatsAppUrl(rawWa);
  ['socialWaLink', 'footerWaLink'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.href = href;
  });
}

function applySiteSettingsLinks() {
  const adminTg = (state.settings.admin_telegram || 'cabanishoesuz').replace(/^@+/, '').trim() || 'cabanishoesuz';
  let channelTg = (state.settings.channel_telegram || 'https://t.me/cabanishoesuz').trim();
  if (!channelTg.startsWith('http')) channelTg = 'https://t.me/' + channelTg.replace(/^@+/, '');
  let igUrl = (state.settings.instagram_url || 'https://instagram.com/cabanishoes.uz').trim();
  if (!igUrl.startsWith('http')) igUrl = 'https://instagram.com/' + igUrl.replace(/^@+/, '');

  const setHref = (id, url) => { const el = document.getElementById(id); if (el) el.href = url; };
  setHref('contactAdminLink', `https://t.me/${adminTg}`);
  setHref('socialTgLink', channelTg);
  setHref('floatingTgBtn', channelTg);
  setHref('socialIgLink', igUrl);
  setHref('footerTgLink', channelTg);
  setHref('footerIgLink', igUrl);
  ensureWhatsAppAlwaysVisible();
}

// ================= SECRET 3x-TAP & ADMIN AUTH =================
let brandTapCount = 0, brandTapTimer = null;
function handleBrandTap(allowHomeReset = false) {
  brandTapCount++;
  clearTimeout(brandTapTimer);
  if (brandTapCount >= 3) { brandTapCount = 0; openAdminLoginModal(); return; }
  brandTapTimer = setTimeout(() => {
    if (brandTapCount === 1 && allowHomeReset) resetAllToHome();
    brandTapCount = 0;
  }, 850);
}

function clearAdminState() {
  Object.assign(state, { adminLoggedIn: false, adminUser: null, adminRole: null, currentAdminName: 'Admin' });
}

async function hydrateAdminProfile(user) {
  if (!user || !user.id) { clearAdminState(); return false; }
  let row = null;
  try {
    const res = await db.from('admin_users').select('user_id, email, role, full_name, is_active').eq('user_id', user.id).maybeSingle();
    if (!res.error && res.data) {
      if (res.data.is_active !== true) { clearAdminState(); return false; }
      row = res.data;
    }
  } catch (_) {}
  if (!row) {
    try {
      const r = await db.rpc('get_my_admin_profile');
      if (!r.error && r.data?.ok && r.data.is_active && (r.data.role === 'owner' || r.data.role === 'manager')) {
        row = { user_id: user.id, email: r.data.email || user.email, role: r.data.role, full_name: r.data.full_name, is_active: true };
      }
    } catch (_) {}
  }
  if (!row || row.is_active !== true || (row.role !== 'owner' && row.role !== 'manager')) { clearAdminState(); return false; }
  state.adminLoggedIn = true;
  state.adminUser = user;
  state.adminRole = row.role;
  state.currentAdminName = row.full_name || (row.email || user.email || 'Admin').split('@')[0];
  return true;
}

async function restoreAdminSession() {
  try {
    const { data } = await db.auth.getSession();
    if (data?.session?.user) {
      if (!(await hydrateAdminProfile(data.session.user))) {
        await db.auth.signOut().catch(() => {});
        clearAdminState();
      }
    } else clearAdminState();
  } catch (_) { clearAdminState(); }
}

function openAdminLoginModal() {
  closeAllOverlays();
  if (state.adminLoggedIn && typeof window.openAdminPanel === 'function') { window.openAdminPanel(); return; }
  const saved = JSON.parse(localStorage.getItem('cabani_saved_admin') || 'null');
  const loginInp = document.getElementById('adminLoginInput');
  const passInp = document.getElementById('adminPassInput');
  if (loginInp) loginInp.value = saved ? saved.login : '';
  if (passInp) passInp.value = '';
  document.getElementById('overlay')?.classList.add('open');
  document.getElementById('adminLoginModal')?.classList.add('open');
  setTimeout(() => loginInp?.focus(), 180);
}

async function attemptAdminLogin() {
  const rawLogin = (document.getElementById('adminLoginInput')?.value || '').trim();
  const pass = (document.getElementById('adminPassInput')?.value || '').trim();
  const remember = !!document.getElementById('adminRememberMe')?.checked;
  if (!rawLogin || !pass) { showToast(t('wrongCreds')); return; }

  const email = rawLogin.includes('@') ? rawLogin.toLowerCase() : `${rawLogin.toLowerCase()}@cabani.local`;
  const l = state.lang || 'ru';
  showToast(l === 'uz' ? '⏳ Tekshirilmoqda...' : l === 'en' ? '⏳ Signing in...' : '⏳ Проверка...');
  try {
    const { data, error } = await db.auth.signInWithPassword({ email, password: pass });
    if (error || !data?.user) { showToast(t('wrongCreds')); return; }
    if (!(await hydrateAdminProfile(data.user))) {
      await db.auth.signOut().catch(() => {});
      clearAdminState();
      showToast(l === 'uz' ? '⛔ Faol adminlar ro‘yxatida topilmadi' : l === 'en' ? '⛔ Account is not an active admin' : '⛔ Аккаунт не найден среди активных админов');
      return;
    }
    if (remember) localStorage.setItem('cabani_saved_admin', JSON.stringify({ login: rawLogin }));
    else localStorage.removeItem('cabani_saved_admin');
    const passInp = document.getElementById('adminPassInput');
    if (passInp) passInp.value = '';
    closeAllOverlays();
    if (typeof window.openAdminPanel === 'function') window.openAdminPanel();
  } catch (_) { showToast(t('wrongCreds')); }
}

// ============================================================================
// CABANI SHOES — 3_mijoz_client.js (v5 Clean Architecture — 7-BLOK)
// ============================================================================

// ================= PROMO BANNER & HERO SLIDER (10 EFFECTS) =================
function renderPromoBanner() {
  const wrap = document.getElementById('promoBannerWrap'), bannerEl = document.getElementById('promoBanner');
  const textEl = document.getElementById('promoBannerText'), dotsEl = document.getElementById('promoDots');
  if (!wrap || !bannerEl || !textEl || !dotsEl) return;
  if (state.bannerTimer) clearInterval(state.bannerTimer);

  const list = state.banners.filter(b => !b.image_url);
  if (state.bannerDismissed || list.length === 0) { wrap.classList.remove('active'); return; }
  wrap.classList.add('active');
  if (state.bannerIndex >= list.length) state.bannerIndex = 0;

  const updateSlide = () => {
    const item = list[state.bannerIndex];
    if (!item) return;
    bannerEl.style.backgroundColor = item.bg_color || '#0B192C';
    textEl.textContent = getLoc(item, 'text');
    bannerEl.classList.toggle('single-glow', list.length === 1);
    dotsEl.innerHTML = list.length > 1 ? list.map((_, idx) => `<span class="promo-dot ${idx === state.bannerIndex ? 'active' : ''}"></span>`).join('') : '';
  };
  updateSlide();
  if (list.length > 1) {
    state.bannerTimer = setInterval(() => { state.bannerIndex = (state.bannerIndex + 1) % list.length; updateSlide(); }, 4500);
  }
}

function handleBannerClick() {
  const item = state.banners.filter(b => !b.image_url)[state.bannerIndex];
  if (!item) return;
  if (item.only_discounts && !item.target_category_id) selectCategory('discounts');
  else if (item.target_category_id) { state.filters.onlyDiscounts = !!item.only_discounts; selectCategory(item.target_category_id); }
  window.scrollTo({ top: 120, behavior: 'smooth' });
}

function dismissBanner(e) { if (e) e.stopPropagation(); state.bannerDismissed = true; document.getElementById('promoBannerWrap')?.classList.remove('active'); }

function buildBannerEffectHtml(eff) {
  if (!eff || eff === 'none' || ['ken_burns', 'pulse', 'gold_border', 'glow'].includes(eff)) return '';
  if (eff === 'gold_ray') return '<div class="banner-fx-layer"><div class="fx-ray-bar"></div></div>';
  if (eff === 'snow') return `<div class="banner-fx-layer">${Array.from({ length: 14 }, (_, i) => `<span class="fx-particle" style="left:${(i * 7 + 4) % 96}%;font-size:${10 + (i % 4) * 3}px;color:rgba(255,255,255,0.85);animation:fxFall ${4 + (i % 4)}s linear ${(i * 0.4) % 3}s infinite;">❄</span>`).join('')}</div>`;
  if (eff === 'sparkles') return `<div class="banner-fx-layer">${Array.from({ length: 12 }, (_, i) => `<span class="fx-particle" style="left:${(i * 9 + 5) % 92}%;top:${(i * 17 + 10) % 80}%;font-size:${11 + (i % 3) * 4}px;color:#FDE68A;animation:fxTwinkle ${1.8 + (i % 3) * 0.6}s ease-in-out ${(i * 0.3) % 2}s infinite;">✦</span>`).join('')}</div>`;
  if (eff === 'rain') return `<div class="banner-fx-layer">${Array.from({ length: 16 }, (_, i) => `<span class="fx-particle" style="left:${(i * 6 + 3) % 96}%;width:1.5px;height:14px;background:rgba(186,230,253,0.7);animation:fxRain ${1.2 + (i % 3) * 0.3}s linear ${(i * 0.2) % 1.2}s infinite;"></span>`).join('')}</div>`;
  if (eff === 'leaves') return `<div class="banner-fx-layer">${Array.from({ length: 10 }, (_, i) => `<span class="fx-particle" style="left:${(i * 10 + 4) % 94}%;font-size:${12 + (i % 3) * 3}px;animation:fxFall ${5 + (i % 3)}s linear ${(i * 0.6) % 4}s infinite;">🍂</span>`).join('')}</div>`;
  return '';
}

let heroAutoTimer = null;
function renderHeroSlider() {
  const wrap = document.getElementById('heroSliderWrap'), track = document.getElementById('heroTrack'), dots = document.getElementById('heroDots');
  if (heroAutoTimer) clearInterval(heroAutoTimer);
  const heroBanners = (state.banners || []).filter(b => b.image_url);
  if (!wrap || !track || !dots || heroBanners.length === 0) { if (wrap) wrap.classList.remove('active'); return; }

  wrap.classList.add('active');
  track.innerHTML = heroBanners.map(b => {
    const txt = (getLoc(b, 'text') || '').trim();
    const tpl = b.template_style || 'hero_overlay', eff = b.effect_type || 'none';
    return `<div class="hero-slide ${txt ? 'tpl-' + escapeHtml(tpl) : ''} eff-${escapeHtml(eff)}" onclick="handleHeroBannerClick('${b.id}')">
      ${renderSmartBannerMedia(b.image_url, txt)}${buildBannerEffectHtml(eff)}
      ${txt ? `<div class="hero-caption" style="z-index:4;"><h3>${escapeHtml(txt)}</h3></div>` : ''}
    </div>`;
  }).join('');

  if (heroBanners.length > 1) {
    dots.className = 'uzum-indicators';
    dots.style.display = 'flex';
    dots.innerHTML = heroBanners.map((_, i) => `<span class="uzum-bar ${i === 0 ? 'active' : ''}" onclick="goToHeroSlide(${i})"></span>`).join('');
    if (state.settings.banner_autoplay !== false) {
      let idx = 0;
      heroAutoTimer = setInterval(() => {
        idx = (idx + 1) % heroBanners.length;
        if (track.clientWidth) track.scrollTo({ left: idx * track.clientWidth, behavior: 'smooth' });
      }, 3000);
    }
  } else { dots.style.display = 'none'; dots.innerHTML = ''; }
}

function onHeroScroll() {
  const track = document.getElementById('heroTrack'), dots = document.getElementById('heroDots');
  if (!track || !dots || !track.clientWidth) return;
  const idx = Math.round(track.scrollLeft / track.clientWidth);
  [...dots.children].forEach((d, i) => d.classList.toggle('active', i === idx));
}
function goToHeroSlide(idx) { const tr = document.getElementById('heroTrack'); if (tr?.clientWidth) tr.scrollTo({ left: idx * tr.clientWidth, behavior: 'smooth' }); }
function handleHeroBannerClick(id) {
  const item = state.banners.find(b => b.id === id);
  if (!item) return;
  if (item.only_discounts && !item.target_category_id) selectCategory('discounts');
  else if (item.target_category_id) { state.filters.onlyDiscounts = !!item.only_discounts; selectCategory(item.target_category_id); }
  document.getElementById('categoriesStrip')?.scrollIntoView({ behavior: 'smooth' });
}

// ================= CATEGORIES, PERSONALIZATION, SEARCH & FILTERS =================
function getEffectiveDiscountPct(p) {
  if (!p || !p.old_price || Number(p.old_price) <= Number(p.price)) return 0;
  return Number(p.discount_percent) || Math.round(((Number(p.old_price) - Number(p.price)) / Number(p.old_price)) * 100);
}

function getStoreDiscountMinPct() {
  const v = parseInt(state.settings?.discounts_min_percent, 10);
  return (Number.isFinite(v) && v >= 1 && v <= 99) ? v : 1;
}

function renderCategories() {
  const strip = document.getElementById('categoriesStrip');
  if (!strip) return;
  const minDiscPct = getStoreDiscountMinPct();
  const hasDisc = getSourceProducts().some(p => getEffectiveDiscountPct(p) >= minDiscPct);
  let html = `<button class="cat-pill ${state.activeCategory === 'all' ? 'active' : ''}" onclick="selectCategory('all')">${t('all')}</button>`;
  if (hasDisc) html += `<button class="cat-pill discount-pill ${state.activeCategory === 'discounts' ? 'active' : ''}" onclick="selectCategory('discounts')">${t('discounts')}</button>`;
  state.categories.forEach(c => {
    html += `<button class="cat-pill ${state.activeCategory === c.id ? 'active' : ''}" onclick="selectCategory('${c.id}')">${escapeHtml(getLoc(c, 'name'))}</button>`;
  });
  strip.innerHTML = html;
}

function selectCategory(id) { state.activeCategory = id; renderCategories(); renderProducts(); }

function openPersonalModal() {
  closeAllOverlays();
  const sel = document.getElementById('prefCategorySelect');
  if (sel) sel.innerHTML = `<option value="">${t('anyCategory')}</option>` + state.categories.map(c => `<option value="${c.id}">${escapeHtml(getLoc(c, 'name'))}</option>`).join('');
  const p = state.personal || {};
  if (sel) sel.value = p.categoryId || '';
  const setVal = (id, v) => { const el = document.getElementById(id); if (el) el.value = v; };
  setVal('prefSizeMin', p.sizeMin || '');
  setVal('prefSizeMax', p.sizeMax || '');
  setVal('prefSortSelect', p.sort || 'newest');

  const cSel = document.getElementById('prefColorSelect');
  if (cSel) {
    const anyTxt = state.lang === 'uz' ? 'Barcha ranglar' : state.lang === 'en' ? 'Any color' : 'Любой цвет';
    cSel.innerHTML = `<option value="">${anyTxt}</option>` + COLOR_PALETTE.map(c => `<option value="${c.hex}">${escapeHtml(getColorName(c))}</option>`).join('');
    cSel.value = p.colorHex || '';
  }
  document.getElementById('overlay')?.classList.add('open');
  document.getElementById('personalModal')?.classList.add('open');
}

function applyPersonalToFilters() {
  const p = state.personal;
  if (!p || !p.enabled) return;
  if (p.categoryId) state.activeCategory = p.categoryId;
  if (p.sort) state.filters.sort = p.sort;
  state.filters.colorHex = p.colorHex || null;
  if (p.sizeMin || p.sizeMax) {
    const lo = Math.min(parseInt(p.sizeMin || p.sizeMax, 10), parseInt(p.sizeMax || p.sizeMin, 10));
    const hi = Math.max(parseInt(p.sizeMin || p.sizeMax, 10), parseInt(p.sizeMax || p.sizeMin, 10));
    state.filters.sizes = ALL_SIZES.filter(s => s >= lo && s <= hi);
  }
}

function savePersonalization() {
  state.personal = {
    enabled: true,
    categoryId: document.getElementById('prefCategorySelect')?.value || '',
    sizeMin: document.getElementById('prefSizeMin')?.value || '',
    sizeMax: document.getElementById('prefSizeMax')?.value || '',
    sort: document.getElementById('prefSortSelect')?.value || 'newest',
    colorHex: document.getElementById('prefColorSelect')?.value || ''
  };
  localStorage.setItem('cabani_personal', JSON.stringify(state.personal));
  applyPersonalToFilters();
  closeAllOverlays();
  renderCategories(); renderPersonalBar(); renderProducts();
  showToast(t('personalSaved'));
}

function disablePersonalization() {
  state.personal = { enabled: false };
  localStorage.removeItem('cabani_personal');
  state.activeCategory = 'all';
  state.filters = { sort: 'newest', sizes: [], priceMin: null, priceMax: null, onlyDiscounts: false, colorHex: null };
  closeAllOverlays();
  renderCategories(); renderPersonalBar(); renderProducts();
  showToast(t('personalDisabled'));
}

function renderPersonalBar() {
  const bar = document.getElementById('personalActiveBar'), sum = document.getElementById('personalSummaryText');
  if (!bar || !sum) return;
  if (!state.personal || !state.personal.enabled) { bar.classList.remove('show'); return; }
  const parts = [];
  if (state.personal.categoryId) { const cat = state.categories.find(c => c.id === state.personal.categoryId); if (cat) parts.push(getLoc(cat, 'name')); }
  if (state.personal.sizeMin || state.personal.sizeMax) parts.push(`${state.personal.sizeMin || state.personal.sizeMax}–${state.personal.sizeMax || state.personal.sizeMin}`);
  if (state.personal.colorHex) { const cObj = COLOR_PALETTE.find(c => c.hex === state.personal.colorHex); if (cObj) parts.push('🎨 ' + getColorName(cObj)); }
  const sortMap = { newest: t('sortNewest'), discount: t('sortDiscount'), price_asc: t('sortAsc'), price_desc: t('sortDesc') };
  parts.push(sortMap[state.personal.sort] || '');
  sum.textContent = parts.filter(Boolean).join(' • ');
  bar.classList.add('show');
}

function buildFilterSizesGrid() {
  const el = document.getElementById('filterSizesGrid');
  if (el) el.innerHTML = ALL_SIZES.map(s => `<button type="button" class="size-chip" data-size="${s}" onclick="toggleFilterSize(${s})">${s}</button>`).join('');
}

function openFilterModal() {
  closeAllOverlays();
  const setVal = (id, v) => { const el = document.getElementById(id); if (el) el.value = v; };
  setVal('filterSortSelect', state.filters.sort);
  setVal('filterPriceMin', state.filters.priceMin || '');
  setVal('filterPriceMax', state.filters.priceMax || '');
  const d = document.getElementById('filterOnlyDiscounts'); if (d) d.checked = !!state.filters.onlyDiscounts;
  document.querySelectorAll('#filterSizesGrid .size-chip').forEach(b => b.classList.toggle('active', state.filters.sizes.includes(parseInt(b.dataset.size, 10))));
  document.getElementById('overlay')?.classList.add('open');
  document.getElementById('filterModal')?.classList.add('open');
}

function toggleFilterSize(sz) {
  const i = state.filters.sizes.indexOf(sz);
  if (i >= 0) state.filters.sizes.splice(i, 1); else state.filters.sizes.push(sz);
  document.querySelectorAll('#filterSizesGrid .size-chip').forEach(b => b.classList.toggle('active', state.filters.sizes.includes(parseInt(b.dataset.size, 10))));
}

function applyFilters() {
  state.filters.sort = document.getElementById('filterSortSelect')?.value || 'newest';
  const mn = document.getElementById('filterPriceMin')?.value, mx = document.getElementById('filterPriceMax')?.value;
  state.filters.priceMin = mn ? parseInt(mn, 10) : null;
  state.filters.priceMax = mx ? parseInt(mx, 10) : null;
  state.filters.onlyDiscounts = !!document.getElementById('filterOnlyDiscounts')?.checked;
  closeAllOverlays(); renderProducts();
}

function resetFilters() {
  state.filters = { sort: 'newest', sizes: [], priceMin: null, priceMax: null, onlyDiscounts: false, colorHex: null };
  state.activeCategory = 'all'; state.searchQuery = '';
  const inp = document.getElementById('searchInput'); if (inp) inp.value = '';
  document.getElementById('searchClearBtn')?.classList.remove('show');
  closeAllOverlays(); renderCategories(); renderProducts();
}

function toggleSearch() {
  const d = document.getElementById('searchDrawer');
  if (d && d.classList.toggle('open')) setTimeout(() => document.getElementById('searchInput')?.focus(), 100);
}
function onSearchInput(val) { state.searchQuery = val.trim().toLowerCase(); document.getElementById('searchClearBtn')?.classList.toggle('show', val.length > 0); renderProducts(); }
function clearSearch() { const i = document.getElementById('searchInput'); if (i) i.value = ''; state.searchQuery = ''; document.getElementById('searchClearBtn')?.classList.remove('show'); renderProducts(); }

function getFilteredProducts() {
  let list = [...getSourceProducts()];
  if (state.activeCategory === 'discounts') {
    const minDiscPct = getStoreDiscountMinPct();
    list = list.filter(p => getEffectiveDiscountPct(p) >= minDiscPct);
  }
  else if (state.activeCategory !== 'all') list = list.filter(p => getProductCatIds(p).includes(state.activeCategory));

  if (state.searchQuery) {
    const q = state.searchQuery;
    list = list.filter(p => `${p.name_ru || ''} ${p.name_uz || ''} ${p.name_en || ''} ${p.article || ''} ${p.desc_ru || ''} ${(p.sizes || []).join(' ')}`.toLowerCase().includes(q));
  }
  if (state.filters.sizes?.length) list = list.filter(p => Array.isArray(p.sizes) && state.filters.sizes.some(sz => p.sizes.map(Number).includes(sz)));
  if (state.filters.priceMin) list = list.filter(p => Number(p.price) >= state.filters.priceMin);
  if (state.filters.priceMax) list = list.filter(p => Number(p.price) <= state.filters.priceMax);
  if (state.filters.onlyDiscounts) list = list.filter(p => p.old_price && Number(p.old_price) > Number(p.price));
  if (state.filters.colorHex) {
    const th = String(state.filters.colorHex).toLowerCase();
    const to = COLOR_PALETTE.find(c => c.hex.toLowerCase() === th);
    const tNames = to ? [to.ru.toLowerCase(), to.uz.toLowerCase(), to.en.toLowerCase()] : [];
    list = list.filter(p => getProductColorsFor(p).some(c => (c.hex || '').toLowerCase() === th || tNames.some(tn => [c.ru, c.uz, c.en, c.name].some(n => n && n.toLowerCase().includes(tn.split(' ')[0])))));
  }

  const s = state.filters.sort;
  if (s === 'price_asc') list.sort((a, b) => Number(a.price) - Number(b.price));
  else if (s === 'price_desc') list.sort((a, b) => Number(b.price) - Number(a.price));
  else if (s === 'discount') list.sort((a, b) => ((b.old_price > b.price ? (b.old_price - b.price) / b.old_price : 0) - (a.old_price > a.price ? (a.old_price - a.price) / a.old_price : 0)));
  else list.sort((a, b) => new Date(b.created_at || 0) - new Date(a.created_at || 0));

  list.sort((a, b) => {
    const aT = getProductTotalAvailable(a), bT = getProductTotalAvailable(b);
    return ((aT !== null && aT <= 0) ? 1 : 0) - ((bT !== null && bT <= 0) ? 1 : 0);
  });
  return list;
}

// ================= CATALOG GRID & PRODUCT CARDS =================
function getDiscountBadgeText(p, mode) {
  if (!p.old_price || Number(p.old_price) <= Number(p.price)) return '';
  const pct = p.discount_percent || Math.round(((p.old_price - p.price) / p.old_price) * 100);
  return mode === 'amount' ? `-${(Number(p.old_price) - Number(p.price)).toLocaleString('ru-RU')} ${t('currency')}` : `-${pct}%`;
}

function renderProducts() {
  const grid = document.getElementById('productGrid'), emptyMount = document.getElementById('emptyStateMount'), meta = document.getElementById('productsMeta');
  if (!grid || !emptyMount || !meta) return;
  document.getElementById('demoBanner')?.classList.toggle('show', state.demoMode && state.products.length === 0);

  const hasFilter = (state.filters.sizes?.length > 0) || state.filters.priceMin || state.filters.priceMax || state.filters.onlyDiscounts || state.filters.sort !== 'newest' || !!state.filters.colorHex;
  document.getElementById('filterActiveDot')?.classList.toggle('show', !!hasFilter);

  const list = getFilteredProducts();
  const countFn = t('productsCount');
  meta.textContent = typeof countFn === 'function' ? countFn(list.length) : `${list.length}`;

  if (list.length === 0) {
    grid.innerHTML = '';
    const isEmptyDb = state.products.length === 0 && !state.demoMode;
    emptyMount.innerHTML = isEmptyDb
      ? `<div class="empty-state"><div class="empty-icon">👞</div><h3>${t('emptyDbTitle')}</h3><p>${t('emptyDbText')}</p><button class="btn-primary" onclick="toggleDemoMode(true)">${t('showDemoBtn')}</button></div>`
      : `<div class="empty-state"><div class="empty-icon">🔍</div><h3>${t('emptyFilterTitle')}</h3><p>${t('emptyFilterText')}</p><button class="btn-primary" onclick="resetAllToHome()">${t('resetAllBtn')}</button></div>`;
    return;
  }
  emptyMount.innerHTML = '';
  grid.innerHTML = list.map(renderProductCard).join('');
}

function renderProductCard(p) {
  const title = getLoc(p, 'name'), isSaved = state.savedIds.includes(p.id);
  const hasDisc = p.old_price && Number(p.old_price) > Number(p.price);
  const discText = getDiscountBadgeText(p, state.discountDisplayMode[p.id] || 'percent');
  const cols = getProductColorsFor(p), meta = getProductMeta(p), unsized = meta.product_type === 'accessory', dimTxt = getProductDimText(p);

  const firstColGallery = (cols[0]?.gallery?.length) ? cols[0].gallery.map(x => (typeof x === 'string' ? { type: 'image', url: x } : x)) : null;
  const media = (p.media?.length) ? p.media : (firstColGallery || [{ type: 'image', url: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=700&q=80' }]);
  const slidesHtml = media.map(m => m.type === 'video' ? '<div class="card-slide"><div class="card-video-thumb"><span>▶</span></div></div>' : `<div class="card-slide"><img src="${escapeHtml(m.url)}" loading="lazy" alt="${escapeHtml(title)}" /></div>`).join('');
  const dotsHtml = media.length > 1 ? `<div class="card-dots">${media.map((_, i) => `<span class="card-dot ${i === 0 ? 'active' : ''}"></span>`).join('')}</div>` : '';
  const colorDotsHtml = cols.length ? `<div class="card-colors-row">${cols.slice(0, 5).map(c => `<span class="color-dot-sm ${c.in_stock === false ? 'out' : ''}" style="background:${escapeHtml(c.hex)};" title="${escapeHtml(getColorName(c))}"></span>`).join('')}${cols.length > 5 ? `<span style="font-size:10px;color:var(--text-muted);">+${cols.length - 5}</span>` : ''}</div>` : '';

  let subMetaHtml = '';
  if (unsized) {
    const accTag = state.lang === 'uz' ? 'Aksessuar' : state.lang === 'en' ? 'Accessory' : 'Аксессуар';
    subMetaHtml = dimTxt ? `<div class="card-acc-tag">📐 ${escapeHtml(dimTxt)}</div>` : `<div class="card-acc-tag">👜 ${accTag}</div>`;
  } else {
    const pVars = (state.productVariants || []).filter(v => v.product_id === p.id);
    const rawSizes = pVars.length ? [...new Set(pVars.filter(v => (Number(v.physical_qty) || 0) > 0).map(v => String(v.size)))] : (Array.isArray(p.sizes) ? p.sizes.map(String) : []);
    const cleanSizes = rawSizes.filter(s => !isNoSizeToken(s)).sort((a, b) => Number(a) - Number(b));
    if (cleanSizes.length) subMetaHtml = `<div class="card-sizes">${cleanSizes.slice(0, 6).map(s => `<span class="size-tag">${escapeHtml(s)}</span>`).join('')}</div>`;
    else if (dimTxt) subMetaHtml = `<div class="card-acc-tag">📐 ${escapeHtml(dimTxt)}</div>`;
  }

  const totalAvail = getProductTotalAvailable(p), lowInfo = getLowStockInfo(p);
  return `
    <article class="product-card ${totalAvail === 0 ? 'sold-out' : ''}" data-id="${p.id}" onclick="openProductDetail('${p.id}')">
      <div class="card-media-box">
        <div class="card-media-track" onscroll="onCardScroll(this)">${slidesHtml}</div>
        ${dotsHtml}
        <div class="card-badges">
          ${isNewProduct(p) ? '<span class="badge-new">NEW</span>' : ''}
          ${hasDisc ? `<span class="badge-discount" onclick="event.stopPropagation();toggleDiscountDisplay('${p.id}')">${discText}</span>` : ''}
          ${totalAvail === 0 ? `<span class="badge-low-stock" style="background:#374151;">${t('outOfStock')}</span>` : (lowInfo?.show ? `<span class="badge-low-stock">${escapeHtml(lowInfo.text)}</span>` : '')}
        </div>
        <button class="card-save-btn ${isSaved ? 'saved' : ''}" onclick="event.stopPropagation();toggleSave('${p.id}')" aria-label="Save">
          <svg width="17" height="17" viewBox="0 0 24 24" fill="${isSaved ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path></svg>
        </button>
      </div>
      <div class="card-body">
        <div class="card-cat-label">${escapeHtml(getCategoryLabel(p))}</div>
        <div class="card-title">${escapeHtml(title)}</div>
        ${colorDotsHtml}${subMetaHtml}
        <div class="card-price-row">
          <span class="price-current">${formatPrice(p.price)}</span>
          ${hasDisc ? `<span class="price-old">${formatPrice(p.old_price)}</span>` : ''}
        </div>
      </div>
    </article>`;
}

function onCardScroll(track) {
  if (!track.clientWidth) return;
  const idx = Math.round(track.scrollLeft / track.clientWidth);
  const dotsWrap = track.parentElement?.querySelector('.card-dots');
  if (dotsWrap) [...dotsWrap.children].forEach((d, i) => d.classList.toggle('active', i === idx));
}

function toggleDiscountDisplay(id) {
  state.discountDisplayMode[id] = state.discountDisplayMode[id] === 'amount' ? 'percent' : 'amount';
  renderProducts();
  if (state.activeDetailProduct?.id === id) renderProductDetailContent();
}

// ============================================================================
// CABANI SHOES — 3_mijoz_client.js (v5 Clean Architecture — 8-BLOK)
// ============================================================================

function addRecentlyViewed(id) {
  state.recentIds = [id, ...state.recentIds.filter(x => x !== id)].slice(0, 12);
  localStorage.setItem('cabani_recent', JSON.stringify(state.recentIds));
  renderRecentlyViewed();
}
function clearRecentlyViewed() { state.recentIds = []; localStorage.removeItem('cabani_recent'); renderRecentlyViewed(); }

function renderRecentlyViewed() {
  const sec = document.getElementById('recentSection'), strip = document.getElementById('recentStrip');
  if (!sec || !strip) return;
  const src = getSourceProducts(), items = state.recentIds.map(id => src.find(p => p.id === id)).filter(Boolean);
  if (!items.length) { sec.classList.remove('show'); return; }
  sec.classList.add('show');
  strip.innerHTML = items.map(renderMiniCard).join('');
}

function renderMiniCard(p) {
  const cols = getProductColorsFor(p);
  const colUrl = cols[0]?.gallery?.[0] ? (typeof cols[0].gallery[0] === 'string' ? cols[0].gallery[0] : cols[0].gallery[0].url) : '';
  const img = (p.media?.find(m => m.type === 'image'))?.url || colUrl || 'https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=400&q=75';
  return `<div class="mini-card" onclick="openProductDetail('${p.id}')"><img src="${escapeHtml(img)}" loading="lazy" alt="${escapeHtml(getLoc(p, 'name'))}" /><div class="mini-card-body"><div class="mini-card-title">${escapeHtml(getLoc(p, 'name'))}</div><div class="mini-card-price">${formatPrice(p.price)}</div></div></div>`;
}

async function convertUrlToJpegFile(imgUrl, filename) {
  try {
    const blob = await (await fetch(imgUrl, { mode: 'cors' })).blob();
    const imgEl = await new Promise((res, rej) => {
      const u = URL.createObjectURL(blob), im = new Image();
      im.crossOrigin = 'anonymous';
      im.onload = () => { URL.revokeObjectURL(u); res(im); };
      im.onerror = (e) => { URL.revokeObjectURL(u); rej(e); };
      im.src = u;
    });
    const scale = Math.min(1, 1200 / (imgEl.naturalWidth || 800));
    const c = document.createElement('canvas');
    c.width = Math.max(1, Math.round((imgEl.naturalWidth || 800) * scale));
    c.height = Math.max(1, Math.round((imgEl.naturalHeight || 800) * scale));
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#ffffff'; ctx.fillRect(0, 0, c.width, c.height);
    ctx.drawImage(imgEl, 0, 0, c.width, c.height);
    const jBlob = await new Promise(res => c.toBlob(res, 'image/jpeg', 0.9));
    return new File([jBlob], filename || 'cabani.jpg', { type: 'image/jpeg' });
  } catch (_) { return null; }
}

async function shareProduct(p) {
  if (!p) return;
  const title = getLoc(p, 'name');
  const url = `${window.location.origin}${window.location.pathname}?product=${encodeURIComponent(p.id)}`;
  const cols = getProductColorsFor(p), availColors = cols.filter(c => c.in_stock !== false).map(getColorName).join(', ');
  const unsized = isUnsizedAccessory(p), dimTxt = getProductDimText(p);
  const sizesList = unsized ? [] : (Array.isArray(p.sizes) ? p.sizes.filter(s => !isNoSizeToken(s)) : []);
  const lines = [
    `${isAccessoryProduct(p) ? '👜' : '👞'} ${title}${p.article ? ` (${p.article})` : ''}`,
    `💰 ${formatPrice(p.price)}${p.old_price > p.price ? ` (~${formatPrice(p.old_price)}~)` : ''}`,
    dimTxt ? `📐 ${dimTxt}` : '',
    sizesList.length ? `📏 ${t('chooseSizes')}: ${sizesList.join(', ')}` : '',
    availColors ? `🎨 ${t('colorsLabel')}: ${availColors}` : '',
    `🔗 ${url}`
  ].filter(Boolean).join('\n');

  const firstImg = getExactColorPhotoUrl(p, state.activeDetailProduct?.id === p.id ? state.selectedColorId : null, null);
  if (navigator.share) {
    try {
      if (firstImg && navigator.canShare) {
        const f = await convertUrlToJpegFile(firstImg, 'cabani-item.jpg');
        if (f && navigator.canShare({ files: [f] })) { await navigator.share({ title: 'CABANI SHOES', text: lines, files: [f] }); return; }
      }
      await navigator.share({ title: 'CABANI SHOES', text: lines, url }); return;
    } catch (e) { if (e?.name === 'AbortError') return; }
  }
  try { await navigator.clipboard.writeText(lines); } catch (_) {}
  showToast(t('copiedShare'));
}

function toggleDemoMode(enable) { state.demoMode = typeof enable === 'boolean' ? enable : !state.demoMode; renderHero3DShowcase(); renderHomeTryLookCarousel(); renderCategories(); renderProducts(); }

function resetAllToHome() {
  state.activeCategory = 'all'; state.searchQuery = '';
  state.filters = { sort: 'newest', sizes: [], priceMin: null, priceMax: null, onlyDiscounts: false, colorHex: null };
  const inp = document.getElementById('searchInput'); if (inp) inp.value = '';
  document.getElementById('searchClearBtn')?.classList.remove('show');
  closeProductDetail(); closeAllOverlays();
  renderCategories(); renderProducts();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ================= PRODUCT DETAIL MODAL + 3D VITRINA & DEPTH COLORS =================
let depthSwipeBound = false;
let depthTouchStartX = 0;

function getDetailActiveMediaList(p, activeColorObj) {
  let media = (activeColorObj?.gallery?.length)
    ? activeColorObj.gallery.map(item => (typeof item === 'string' ? { type: 'image', url: item } : item))
    : (p?.media?.length ? p.media : [{ type: 'image', url: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=800&q=85' }]);
  return media.filter(m => m && m.url);
}

function getAllProductVideos(p) {
  const vids = [];
  if (!p) return vids;
  if (Array.isArray(p.media)) p.media.forEach(m => { if (m && m.type === 'video' && m.url) vids.push(m.url); });
  getProductColorsFor(p).forEach(c => {
    if (Array.isArray(c.gallery)) c.gallery.forEach(g => {
      if (typeof g === 'object' && g?.type === 'video' && g.url && !vids.includes(g.url)) vids.push(g.url);
    });
  });
  return vids;
}

function selectDepthColor(colId) {
  const p = state.activeDetailProduct;
  if (!p) return;
  const cols = getProductColorsFor(p);
  const col = cols.find(c => String(c.id) === String(colId));
  if (!col) return;
  if (col.in_stock === false) { showToast(t('outOfStock')); return; }
  state.selectedColorId = col.id;
  state.selectedColor = getColorName(col);
  state.selectedSize = isUnsizedAccessory(p) ? ONE_SIZE_TOKEN : null;
  state.detailAccQty = 1;
  state.detailSlideIdx = 0;
  renderProductDetailContent();
}

function openDetailVideoPreview() {
  const p = state.activeDetailProduct;
  if (!p) return;
  const vids = getAllProductVideos(p);
  if (!vids.length) return;
  const track = document.getElementById('detailMediaTrack');
  if (track) {
    const idx = Array.from(track.children).findIndex(sl => sl.querySelector('video'));
    if (idx >= 0) {
      goToDetailSlide(idx);
      const vidEl = track.children[idx].querySelector('video');
      vidEl?.play?.().catch(() => {});
      return;
    }
  }
  window.open(vids[0], '_blank');
}

function openDetailLightboxCurrent() {
  const p = state.activeDetailProduct;
  if (!p) return;
  const cols = getProductColorsFor(p);
  const activeCol = cols.find(c => c.id === state.selectedColorId) || cols[0] || null;
  const imgs = getDetailActiveMediaList(p, activeCol).filter(m => m.type !== 'video').map(m => m.url);
  if (!imgs.length) return;
  const track = document.getElementById('detailMediaTrack');
  let startIdx = 0;
  if (track && track.children[state.detailSlideIdx]) {
    const curImg = track.children[state.detailSlideIdx].querySelector('img')?.getAttribute('src');
    const found = imgs.indexOf(curImg);
    if (found >= 0) startIdx = found;
  }
  openLightbox(imgs, startIdx);
}

function renderDetail3DStage(p, activeColorObj, cols) {
  const topBadges = document.getElementById('detailTopBadges');
  if (topBadges) {
    const hasDisc = p.old_price && Number(p.old_price) > Number(p.price);
    const discText = hasDisc ? getDiscountBadgeText(p, state.discountDisplayMode[p.id] || 'percent') : '';
    topBadges.innerHTML = [
      isNewProduct(p) ? '<span class="badge-new">NEW</span>' : '',
      hasDisc ? `<span class="badge-discount" onclick="event.stopPropagation();toggleDetailDiscountDisplay()">${escapeHtml(discText)}</span>` : ''
    ].filter(Boolean).join('');
  }

  const vids = getAllProductVideos(p);
  const vidBtn = document.getElementById('detailVideoBtn');
  if (vidBtn) vidBtn.style.display = vids.length > 0 ? 'inline-flex' : 'none';

  const zoomBtn = document.getElementById('detailZoomBtn');
  if (zoomBtn) {
    const hasImg = getDetailActiveMediaList(p, activeColorObj).some(m => m.type !== 'video');
    zoomBtn.style.display = hasImg ? 'inline-flex' : 'none';
  }

  const depthWrap = document.getElementById('detailDepthColors');
  if (!depthWrap) return;
  if (!cols || cols.length === 0) { depthWrap.innerHTML = ''; depthWrap.style.display = 'none'; return; }
  depthWrap.style.display = 'flex';

  const activeIdx = Math.max(0, cols.findIndex(c => c.id === (activeColorObj?.id || state.selectedColorId)));
  const len = cols.length;
  const items = [];
  if (len === 1) {
    items.push({ col: cols[0], pos: 'center' });
  } else if (len === 2) {
    items.push({ col: cols[(activeIdx + 1) % len], pos: 'right' });
    items.push({ col: cols[activeIdx], pos: 'center' });
  } else {
    items.push({ col: cols[(activeIdx - 1 + len) % len], pos: 'left' });
    items.push({ col: cols[activeIdx], pos: 'center' });
    items.push({ col: cols[(activeIdx + 1) % len], pos: 'right' });
  }

  depthWrap.innerHTML = items.map(({ col, pos }) => {
    const imgUrl = getExactColorPhotoUrl(p, col.id, null);
    const cName = getColorName(col);
    const out = col.in_stock === false;
    return `
      <button type="button" class="depth-color-item ${pos} ${out ? 'out' : ''}" onclick="selectDepthColor('${escapeHtml(col.id)}')" aria-label="${escapeHtml(cName)}">
        ${imgUrl ? `<img src="${escapeHtml(imgUrl)}" alt="${escapeHtml(cName)}" />` : `<span class="depth-color-swatch" style="background:${escapeHtml(col.hex || '#111')};"></span>`}
        <span class="depth-color-label">${escapeHtml(cName)}</span>
      </button>`;
  }).join('');

  if (!depthSwipeBound) {
    depthSwipeBound = true;
    depthWrap.addEventListener('touchstart', (e) => { depthTouchStartX = e.touches[0]?.clientX || 0; }, { passive: true });
    depthWrap.addEventListener('touchend', (e) => {
      const dx = (e.changedTouches[0]?.clientX || 0) - depthTouchStartX;
      if (Math.abs(dx) < 35 || !state.activeDetailProduct) return;
      const cs = getProductColorsFor(state.activeDetailProduct);
      if (cs.length < 2) return;
      const cur = Math.max(0, cs.findIndex(c => c.id === state.selectedColorId));
      const next = dx < 0 ? (cur + 1) % cs.length : (cur - 1 + cs.length) % cs.length;
      if (cs[next]?.in_stock !== false) selectDepthColor(cs[next].id);
    }, { passive: true });
  }
}

function openProductDetail(id) {
  const p = getSourceProducts().find(x => x.id === id);
  if (!p) return;
  state.activeDetailProduct = p;
  state.selectedSize = null;
  state.detailSlideIdx = 0;
  state.detailCombos = [];
  state.detailAccQty = 1;

  const cols = getProductColorsFor(p);
  const availCol = cols.find(c => c.in_stock !== false) || cols[0] || null;
  state.selectedColor = availCol ? getColorName(availCol) : null;
  state.selectedColorId = availCol ? availCol.id : null;
  if (isUnsizedAccessory(p)) state.selectedSize = ONE_SIZE_TOKEN;

  renderProductDetailContent();
  addRecentlyViewed(id);
  document.getElementById('productDetailModal')?.classList.add('open');
  document.body.classList.add('no-scroll');
  const sa = document.getElementById('detailScrollArea'); if (sa) sa.scrollTop = 0;

  if (!state.adminLoggedIn && id && /^[0-9a-f-]{36}$/i.test(String(id))) {
    try {
      const viewed = JSON.parse(sessionStorage.getItem('cabani_viewed_sess') || '[]');
      if (!viewed.includes(id)) {
        viewed.push(id);
        sessionStorage.setItem('cabani_viewed_sess', JSON.stringify(viewed));
        db.rpc('increment_product_views', { p_product_id: id }).then(() => {}, () => {});
      }
    } catch (_) {}
  }
}

function closeProductDetail() {
  document.getElementById('productDetailModal')?.classList.remove('open');
  document.querySelectorAll('#detailMediaTrack video').forEach(v => v.pause());
  if (!document.getElementById('adminPanel')?.classList.contains('open')) document.body.classList.remove('no-scroll');
  state.activeDetailProduct = null;
}

function renderAccessoryDetailQtyBox() {
  const p = state.activeDetailProduct;
  if (!p) return;
  const l = state.lang || 'ru', unit = getUnitLabel(p, l);
  const stock = getAccessoryColorStock(p, state.selectedColorId);
  const out = stock === 0, maxQty = stock !== null ? stock : 20;
  state.detailAccQty = out ? 0 : Math.max(1, Math.min(maxQty, Number(state.detailAccQty) || 1));

  const stockHint = document.getElementById('detailAccStockHint');
  if (stockHint) {
    if (out) { stockHint.textContent = t('outOfStock'); stockHint.style.color = 'var(--danger)'; }
    else if (stock !== null) {
      stockHint.textContent = l === 'uz' ? `Omborda: ${stock} ${unit}` : l === 'en' ? `In stock: ${stock} ${unit}` : `В наличии: ${stock} ${unit}`;
      stockHint.style.color = stock <= 3 ? 'var(--warning)' : 'var(--success)';
    } else {
      stockHint.textContent = l === 'uz' ? 'Mavjud' : l === 'en' ? 'In stock' : 'В наличии';
      stockHint.style.color = 'var(--success)';
    }
  }
  const valEl = document.getElementById('detailAccQtyVal'); if (valEl) valEl.textContent = out ? '0' : String(state.detailAccQty);
  const mBtn = document.getElementById('detailAccQtyMinus'); if (mBtn) mBtn.disabled = out || state.detailAccQty <= 1;
  const pBtn = document.getElementById('detailAccQtyPlus'); if (pBtn) pBtn.disabled = out || state.detailAccQty >= maxQty;
  const totEl = document.getElementById('detailAccLineTotal');
  if (totEl) {
    const lineSum = (Number(p.price) || 0) * Math.max(1, state.detailAccQty);
    totEl.textContent = out ? t('outOfStock') : `${state.detailAccQty} ${unit} × ${Number(p.price || 0).toLocaleString('ru-RU')} = ${lineSum.toLocaleString('ru-RU')} ${t('currency')}`;
  }
}

function stepAccessoryDetailQty(delta) {
  const p = state.activeDetailProduct;
  if (!p || !isUnsizedAccessory(p)) return;
  const stock = getAccessoryColorStock(p, state.selectedColorId);
  if (stock === 0) { showToast(t('outOfStock')); return; }
  const maxQty = stock !== null ? stock : 20;
  const next = (Number(state.detailAccQty) || 1) + Number(delta || 0);
  if (next < 1) state.detailAccQty = 1;
  else if (next > maxQty) {
    state.detailAccQty = maxQty;
    const l = state.lang || 'ru', u = getUnitLabel(p, l);
    showToast(l === 'uz' ? `Omborda ko‘pi bilan ${maxQty} ${u} qolgan` : l === 'en' ? `Only ${maxQty} ${u} left` : `На складе осталось максимум ${maxQty} ${u}`);
  } else state.detailAccQty = next;
  renderAccessoryDetailQtyBox();
}

function buildUnsizedAccessoryItem(p) {
  if (!p) return null;
  const cols = getProductColorsFor(p);
  const activeCol = cols.find(c => c.id === state.selectedColorId) || cols[0] || null;
  if (cols.length > 0 && !activeCol) { showToast(getCartText().pickColorFirst); return null; }
  const stock = getAccessoryColorStock(p, activeCol ? activeCol.id : null);
  if (stock === 0) { showToast(t('outOfStock')); return null; }
  const maxQty = stock !== null ? stock : 20;
  const qty = Math.max(1, Math.min(maxQty, Number(state.detailAccQty) || 1));
  const colPhoto = getExactColorPhotoUrl(p, activeCol?.id, null);
  return {
    key: `${p.id}__${activeCol ? activeCol.id : 'default'}__${ONE_SIZE_TOKEN}`,
    productId: p.id, product: p, productType: 'accessory', title: getLoc(p, 'name'),
    article: p.article || '', price: Number(p.price) || 0, image: colPhoto,
    colorId: activeCol ? activeCol.id : null, colorName: activeCol ? getColorName(activeCol) : '',
    colorHex: activeCol ? (activeCol.hex || '#111111') : '#111111', size: ONE_SIZE_TOKEN, qty, maxQty
  };
}

// ============================================================================
// CABANI SHOES — 3_mijoz_client.js (v5 Clean Architecture — 9-BLOK)
// ============================================================================

function renderProductDetailContent() {
  const p = state.activeDetailProduct;
  if (!p) return;
  const title = getLoc(p, 'name'), meta = getProductMeta(p), unsized = meta.product_type === 'accessory';
  const isSaved = state.savedIds.includes(p.id);
  const saveBtn = document.getElementById('detailSaveBtn');
  if (saveBtn) {
    saveBtn.classList.toggle('saved', isSaved);
    saveBtn.querySelector('svg')?.setAttribute('fill', isSaved ? 'currentColor' : 'none');
  }

  const cols = getProductColorsFor(p);
  let activeColorObj = cols.find(c => c.id === state.selectedColorId) || cols[0] || null;
  if (activeColorObj && !state.selectedColorId) { state.selectedColorId = activeColorObj.id; state.selectedColor = getColorName(activeColorObj); }

  const media = getDetailActiveMediaList(p, activeColorObj);
  renderDetail3DStage(p, activeColorObj, cols);

  const track = document.getElementById('detailMediaTrack'), thumbs = document.getElementById('detailThumbs');
  if (track) {
    track.innerHTML = media.map(m => m.type === 'video'
      ? `<div class="detail-slide"><video src="${escapeHtml(m.url)}" controls playsinline preload="metadata" style="width:100%;height:100%;object-fit:contain;"></video></div>`
      : `<div class="detail-slide"><img src="${escapeHtml(m.url)}" alt="${escapeHtml(title)}" /></div>`).join('');
    track.scrollLeft = 0;
  }
  if (thumbs) {
    thumbs.innerHTML = media.length > 1 ? media.map((m, idx) => `<div class="detail-thumb ${idx === 0 ? 'active' : ''}" onclick="goToDetailSlide(${idx})">${m.type === 'video' ? '<div style="width:100%;height:100%;display:grid;place-items:center;background:#111;color:#fff;">▶</div>' : `<img src="${escapeHtml(m.url)}" />`}</div>`).join('') : '';
  }

  document.getElementById('galleryPrevBtn')?.classList.toggle('show', media.length > 1);
  document.getElementById('galleryNextBtn')?.classList.toggle('show', media.length > 1);
  const ctr = document.getElementById('galleryCounter'); if (ctr) ctr.textContent = `1 / ${media.length}`;

  const setTxt = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
  setTxt('detailCatPill', getCategoryLabel(p));
  setTxt('detailArticle', p.article ? `${t('articlePrefix')} ${p.article}` : '');
  setTxt('detailTitle', title);
  setTxt('detailPriceCurrent', formatPrice(p.price));

  const hasDisc = p.old_price && Number(p.old_price) > Number(p.price);
  setTxt('detailPriceOld', hasDisc ? formatPrice(p.old_price) : '');
  const discChip = document.getElementById('detailDiscountChip');
  if (discChip) {
    discChip.style.display = hasDisc ? 'inline-block' : 'none';
    if (hasDisc) discChip.textContent = getDiscountBadgeText(p, state.discountDisplayMode[p.id] || 'percent');
  }

  const totalAvail = getProductTotalAvailable(p), lowEl = document.getElementById('detailLowStock');
  if (lowEl) {
    if (totalAvail === 0) { lowEl.style.display = 'inline-block'; lowEl.textContent = t('outOfStock'); }
    else {
      const lowInfo = getLowStockInfo(p, state.selectedColorId, unsized ? null : state.selectedSize);
      lowEl.style.display = lowInfo?.show ? 'inline-block' : 'none';
      if (lowInfo?.show) lowEl.textContent = lowInfo.text;
    }
  }

  const colorsBlock = document.getElementById('detailColorsBlock'), colorsGrid = document.getElementById('detailColorsGrid');
  if (colorsBlock && colorsGrid) {
    if (cols.length) {
      colorsBlock.style.display = 'block';
      setTxt('selectedColorHint', state.selectedColor || '');
      colorsGrid.innerHTML = cols.map(c => {
        const cName = getColorName(c), out = c.in_stock === false, act = !out && state.selectedColorId === c.id;
        return `<button type="button" class="detail-color-pill ${act ? 'active' : ''} ${out ? 'out-of-stock' : ''}" onclick="selectDetailColor('${escapeHtml(c.id)}', '${escapeHtml(cName).replace(/'/g, "\\'")}', ${out})"><span class="detail-color-swatch" style="background:${escapeHtml(c.hex)};"></span><span>${escapeHtml(cName)}</span></button>`;
      }).join('');
    } else colorsBlock.style.display = 'none';
  }

  const sizesBlock = document.getElementById('detailSizesBlock');
  const accBlock = document.getElementById('detailAccessoryQtyBlock');
  const dimRow = document.getElementById('detailAccDimensionsRow');
  const sizeChartBtn = document.getElementById('detailSizeChartBtn');

  if (unsized) {
    state.selectedSize = ONE_SIZE_TOKEN;
    if (sizesBlock) sizesBlock.style.display = 'none';
    if (accBlock) accBlock.style.display = 'flex';
    const dimTxt = getProductDimText(p);
    if (dimRow) {
      if (dimTxt) {
        const dLbl = state.lang === 'uz' ? 'O‘lchamlari' : state.lang === 'en' ? 'Dimensions' : 'Габариты';
        dimRow.innerHTML = `<span>📐 <strong>${dLbl}:</strong> ${escapeHtml(dimTxt)}</span>`;
        dimRow.style.display = 'inline-flex';
      } else dimRow.style.display = 'none';
    }
    renderAccessoryDetailQtyBox();
  } else {
    if (sizesBlock) sizesBlock.style.display = 'block';
    if (accBlock) accBlock.style.display = 'none';
    if (sizeChartBtn) sizeChartBtn.style.display = meta.show_size_chart ? '' : 'none';

    let vSizes = activeColorObj ? getVariantsFor(p.id, activeColorObj.id) : [];
    if (!vSizes.length && Array.isArray(activeColorObj?.sizes)) {
      vSizes = activeColorObj.sizes.map(s => ({ size: String(s.size), physical_qty: Number(s.qty ?? s.physical_qty ?? 0) }));
    }
    const sizesGrid = document.getElementById('detailSizesGrid');
    if (sizesGrid) {
      if (vSizes.length) {
        sizesGrid.innerHTML = vSizes.filter(v => !isNoSizeToken(v.size)).map(v => {
          const q = Math.max(0, Number(v.physical_qty ?? v.qty) || 0), isOut = q <= 0;
          const isPicked = state.detailCombos.some(c => c.productId === p.id && c.colorId === (activeColorObj?.id || null) && String(c.size) === String(v.size));
          return `<button type="button" class="size-pill ${isOut ? 'out-of-stock' : ''} ${isPicked ? 'active' : ''}" ${isOut ? 'disabled' : ''} onclick="selectDetailSize('${escapeHtml(v.size)}')"><span>${escapeHtml(v.size)}</span>${q > 0 && q <= 3 ? `<small style="font-size:9px;opacity:.78;">${q}</small>` : ''}</button>`;
        }).join('');
      } else {
        sizesGrid.innerHTML = (Array.isArray(p.sizes) ? p.sizes.filter(s => !isNoSizeToken(s)) : []).map(sz => {
          const isPicked = state.detailCombos.some(c => c.productId === p.id && c.colorId === (activeColorObj?.id || null) && String(c.size) === String(sz));
          return `<button type="button" class="size-pill ${isPicked ? 'active' : ''}" onclick="selectDetailSize('${escapeHtml(sz)}')">${escapeHtml(sz)}</button>`;
        }).join('');
      }
    }
    setTxt('selectedSizeHint', state.selectedSize && !isNoSizeToken(state.selectedSize) ? `(${state.selectedSize})` : '');
    renderDetailSelectedCombosUI();
  }

  renderDetailAccordionsAndStd();
  renderSimilarModels(p);
  loadProductReactionsAndComments(p);
}

function onDetailGalleryScroll() {
  const track = document.getElementById('detailMediaTrack');
  if (!track || !track.clientWidth) return;
  const idx = Math.round(track.scrollLeft / track.clientWidth);
  state.detailSlideIdx = idx;
  const ctr = document.getElementById('galleryCounter');
  if (ctr) ctr.textContent = `${idx + 1} / ${track.children.length || 1}`;
  document.querySelectorAll('#detailThumbs .detail-thumb').forEach((th, i) => th.classList.toggle('active', i === idx));
}
function goToDetailSlide(idx) { const tr = document.getElementById('detailMediaTrack'); if (tr?.clientWidth) tr.scrollTo({ left: idx * tr.clientWidth, behavior: 'smooth' }); }
function scrollDetailGallery(dir) { const tr = document.getElementById('detailMediaTrack'); if (tr?.clientWidth) goToDetailSlide(Math.max(0, Math.min(tr.children.length - 1, state.detailSlideIdx + dir))); }

function selectDetailColor(colId, name, isOut) {
  if (isOut) { showToast(t('outOfStock')); return; }
  state.selectedColorId = colId;
  state.selectedColor = name;
  state.selectedSize = isUnsizedAccessory(state.activeDetailProduct) ? ONE_SIZE_TOKEN : null;
  state.detailAccQty = 1;
  state.detailSlideIdx = 0;
  renderProductDetailContent();
}

function selectDetailSize(sz) {
  const p = state.activeDetailProduct;
  if (!p) return;
  const cols = getProductColorsFor(p);
  const activeCol = cols.find(c => c.id === state.selectedColorId) || cols[0] || null;
  if (cols.length > 0 && !activeCol) { showToast(getCartText().pickColorFirst); return; }

  let maxQty = 50;
  if (activeCol) {
    const mv = getVariantsFor(p.id, activeCol.id).find(v => String(v.size) === String(sz));
    if (mv) maxQty = Math.max(0, Number(mv.physical_qty) || 0);
    if (maxQty === 0) { showToast(t('outOfStock')); return; }
  }
  state.selectedSize = sz;
  const colPhoto = getExactColorPhotoUrl(p, activeCol?.id, null);
  const key = `${p.id}__${activeCol ? activeCol.id : 'default'}__${sz}`;
  const exIdx = state.detailCombos.findIndex(x => x.key === key);
  if (exIdx >= 0) state.detailCombos.splice(exIdx, 1);
  else {
    state.detailCombos.push({
      key, productId: p.id, productType: getProductMeta(p).product_type, title: getLoc(p, 'name'),
      article: p.article || '', price: Number(p.price) || 0, image: colPhoto,
      colorId: activeCol ? activeCol.id : null, colorName: activeCol ? getColorName(activeCol) : '',
      colorHex: activeCol ? activeCol.hex : '#111111', size: String(sz), qty: 1, maxQty
    });
  }
  renderProductDetailContent();
}

function stepDetailComboQty(idx, delta) {
  const item = state.detailCombos[idx];
  if (!item) return;
  const next = item.qty + delta;
  if (next < 1) { state.detailCombos.splice(idx, 1); renderProductDetailContent(); return; }
  if (item.maxQty && next > item.maxQty) { showToast(getCartText().maxStockToast(item.maxQty)); return; }
  item.qty = next;
  renderDetailSelectedCombosUI();
}
function removeDetailCombo(idx) { state.detailCombos.splice(idx, 1); renderProductDetailContent(); }

function renderDetailSelectedCombosUI() {
  const mount = document.getElementById('detailSelectedCombosMount'), p = state.activeDetailProduct;
  if (!mount) return;
  if (p && isUnsizedAccessory(p)) { mount.innerHTML = ''; return; }
  const L = getCartText(), unit = getUnitLabel(p, state.lang);
  if (!state.detailCombos.length) {
    mount.innerHTML = `<div style="margin-top:8px;font-size:12px;color:var(--text-muted);">${L.tapSizesHint}</div>`;
    return;
  }
  const totalQty = state.detailCombos.reduce((s, x) => s + x.qty, 0);
  const totalSum = state.detailCombos.reduce((s, x) => s + (x.price * x.qty), 0);
  mount.innerHTML = `
    <div class="detail-combos-box">
      <div style="font-size:12px;font-weight:700;color:var(--text-secondary);">${L.selectedCombosTitle}</div>
      ${state.detailCombos.map((c, idx) => `
        <div class="combo-row">
          <div class="combo-info">${c.colorName ? `<span class="combo-color-dot" style="background:${escapeHtml(c.colorHex || '#111')};"></span>` : ''}<span>${c.colorName ? `${escapeHtml(c.colorName)} • ` : ''}<b>${escapeHtml(c.size)}</b></span></div>
          <div style="display:flex;align-items:center;gap:8px;">
            <div class="qty-stepper"><button type="button" onclick="stepDetailComboQty(${idx},-1)">−</button><span>${c.qty}</span><button type="button" onclick="stepDetailComboQty(${idx},1)">+</button></div>
            <button type="button" class="btn-mini danger" onclick="removeDetailCombo(${idx})">✕</button>
          </div>
        </div>`).join('')}
      <div style="display:flex;justify-content:space-between;font-size:12.5px;font-weight:800;padding-top:4px;border-top:1px dashed var(--border-color);">
        <span>${L.selectedSummary(state.detailCombos.length, totalQty, unit)}</span>
        <span style="color:var(--accent-gold);">${totalSum.toLocaleString('ru-RU')} ${t('currency')}</span>
      </div>
    </div>`;
}

function toggleDetailDiscountDisplay() { if (state.activeDetailProduct) toggleDiscountDisplay(state.activeDetailProduct.id); }
function toggleDetailSave() { if (state.activeDetailProduct) toggleSave(state.activeDetailProduct.id); }
function shareDetailProduct() { if (state.activeDetailProduct) shareProduct(state.activeDetailProduct); }

function renderSimilarModels(p) {
  const wrap = document.getElementById('detailSimilarWrap'), strip = document.getElementById('detailSimilarStrip');
  if (!wrap || !strip) return;
  const pCats = getProductCatIds(p);
  const sim = getSourceProducts().filter(x => x.id !== p.id && getProductCatIds(x).some(cid => pCats.includes(cid))).slice(0, 8);
  wrap.style.display = sim.length ? 'block' : 'none';
  if (sim.length) strip.innerHTML = sim.map(renderMiniCard).join('');
}

function toggleCabaniAcc(id) {
  const el = document.getElementById(id);
  if (!el) return;
  const willOpen = !el.classList.contains('open');
  document.querySelectorAll('#cabaniAccordionsWrap .cabani-acc-item').forEach(item => {
    item.classList.remove('open');
    const ic = item.querySelector('.acc-ic'); if (ic) ic.textContent = '+';
  });
  if (willOpen) { el.classList.add('open'); const ic = el.querySelector('.acc-ic'); if (ic) ic.textContent = '−'; }
}

function renderDetailAccordionsAndStd() {
  const p = state.activeDetailProduct;
  if (!p) return;
  const l = state.lang || 'ru', meta = getProductMeta(p), isAcc = meta.product_type !== 'shoes', unsized = meta.product_type === 'accessory';
  const stdTag = document.getElementById('detailSizeStdAlert'), std = (p.size_standard || 'TR').toUpperCase();
  if (stdTag) {
    if (!unsized && meta.show_size_chart && std && std !== 'EU' && std !== 'NONE') {
      stdTag.style.display = 'block';
      stdTag.innerHTML = l === 'uz'
        ? `ℹ️ Razmerlar <b>${escapeHtml(std)}</b> standarti bo‘yicha — oyoq uzunligingizga qarab tekshiring`
        : l === 'en'
        ? `ℹ️ Sized in <b>${escapeHtml(std)}</b> standard — check using foot length calculator`
        : `ℹ️ Размеры по сетке <b>${escapeHtml(std)}</b> — рекомендуем проверить по длине стопы`;
    } else stdTag.style.display = 'none';
  }

  ['detailDescBlock', 'detailSpecsBlock'].forEach(id => { const el = document.getElementById(id); if (el) el.style.display = 'none'; });
  const wrap = document.getElementById('cabaniAccordionsWrap');
  if (!wrap) return;

  const extra = p.extra_sections || {}, specs = getVisibleProductSpecs(p);
  const specsHtml = specs.length ? `<div class="detail-specs-grid" style="margin-bottom:8px;">${specs.map(sp => {
    const lbl = sp[l] || sp.ru || sp.uz || sp.en || '';
    return lbl ? `<div class="spec-badge">${SPEC_SVG_ICONS[sp.icon || detectAutoSpecIcon(lbl)] || SPEC_SVG_ICONS.check}<span>${escapeHtml(lbl)}</span></div>` : '';
  }).join('')}</div>` : '';

  const descText = getLoc(p, 'desc') || (isAcc
    ? (l === 'uz' ? 'Original CABANI aksessuari. Yuqori sifatli tabiiy charm va puxta furnitura.' : l === 'en' ? 'Original CABANI accessory crafted from genuine leather.' : 'Оригинальный аксессуар CABANI. Премиальная натуральная кожа и надёжная фурнитура.')
    : t('noDescription'));
  const matText = p[`material_${l}`] || extra[`material_${l}`] || p.material_ru || extra.material_ru || p.material_uz || extra.material_uz ||
    (isAcc ? (l === 'uz' ? '100% tabiiy yuqori sifatli charm va mustahkam metall furnitura.' : l === 'en' ? '100% genuine premium leather with durable hardware.' : '100% натуральная кожа премиум-качества и надёжная фурнитура.')
      : (l === 'uz' ? '100% tabiiy yuqori sifatli charm. Nafas oluvchi yumshoq ichki qism.' : l === 'en' ? '100% genuine premium leather. Soft breathable lining.' : '100% натуральная кожа премиум-качества. Дышащая мягкая подкладка.'));
  const soleText = p[`sole_${l}`] || extra[`sole_${l}`] || p.sole_ru || extra.sole_ru || p.sole_uz || extra.sole_uz ||
    (l === 'uz' ? 'Yengil, sirpanmaydigan va anatomik qulay taglik.' : l === 'en' ? 'Lightweight, anti-slip ergonomic sole.' : 'Лёгкая, нескользящая и гибкая подошва с анатомическим комфортом.');
  const delivText = p[`delivery_${l}`] || extra[`delivery_${l}`] || p.delivery_ru || extra.delivery_ru || p.delivery_uz || extra.delivery_uz ||
    (l === 'uz' ? 'Samarqand bo‘ylab tezkor yetkazib berish yoki filiallarimizdan (Gagarina 150, Abdurahmon Jomiy 66) olib ketish.' : l === 'en' ? 'Fast delivery in Samarkand or store pickup (Gagarina 150, Abdurahmon Jomiy 66).' : 'Быстрая доставка по Самарканду или самовывоз из филиалов (Gagarina 150, Abdurahmon Jomiy 66).');
  const storeText = p[`store_info_${l}`] || extra[`store_${l}`] || p.store_info_ru || extra.store_ru || p.store_info_uz || extra.store_uz ||
    (l === 'uz' ? 'Samarqanddagi CABANI filiallarimizda (Gagarina 150, Abdurahmon Jomiy 66) mavjud.' : l === 'en' ? 'Available at our Samarkand CABANI stores (Gagarina 150, Abdurahmon Jomiy 66).' : 'В наличии в наших филиалах Самарканда (Gagarina 150, Abdurahmon Jomiy 66).');

  const storeHead = isAcc ? (l === 'uz' ? 'Filiallarda mavjudligi' : l === 'en' ? 'In-Store Availability' : 'Наличие в магазинах') : (l === 'uz' ? 'Do‘konda kiyib ko‘rish' : l === 'en' ? 'In-Store Try-On' : 'Примерка в магазине');
  const T = l === 'uz' ? { mat: 'Material va tavsif', sole: 'Taglik va o‘lcham xususiyatlari', deliv: 'Yetkazib berish va qaytarish', store: storeHead }
    : l === 'en' ? { mat: 'Materials & Description', sole: 'Sole & Sizing Details', deliv: 'Delivery & Returns', store: storeHead }
    : { mat: 'Материал и описание', sole: 'Подошва и детали посадки', deliv: 'Доставка и возврат', store: storeHead };

  const items = [];
  if (meta.show_material) items.push({ id: 'accMat', title: T.mat, body: `${specsHtml}<div style="white-space:pre-line;"><b>${escapeHtml(matText)}</b>\n\n${escapeHtml(descText)}</div>` });
  if (meta.show_sole) items.push({ id: 'accSole', title: T.sole, body: `<div style="white-space:pre-line;">${escapeHtml(soleText)}</div>` });
  if (meta.show_delivery) items.push({ id: 'accDeliv', title: T.deliv, body: `<div style="white-space:pre-line;">${escapeHtml(delivText)}</div>` });
  if (meta.show_store) items.push({ id: 'accStore', title: T.store, body: `<div style="white-space:pre-line;">${escapeHtml(storeText)}</div>` });

  wrap.innerHTML = items.map((it, idx) => `<div class="cabani-acc-item ${idx === 0 ? 'open' : ''}" id="${it.id}"><button type="button" class="cabani-acc-head" onclick="toggleCabaniAcc('${it.id}')"><span>${it.title}</span><span class="acc-ic">${idx === 0 ? '−' : '+'}</span></button><div class="cabani-acc-body">${it.body}</div></div>`).join('');
}

// ================= SIZE CHART & FOOT LENGTH CALCULATOR =================
function openSizeChartModal() { renderCabaniSizeChart(); document.getElementById('sizeChartModal')?.classList.add('open'); }
function closeSizeChartModal() { document.getElementById('sizeChartModal')?.classList.remove('open'); }

function renderCabaniSizeChart() {
  const modal = document.getElementById('sizeChartModal');
  if (!modal) return;
  const l = state.lang || 'ru';
  const hdr = l === 'uz' ? { tr: 'TR<small>(Turkiya)</small>', uk: 'UK<small>(Britaniya)</small>', us: 'US<small>(Amerika)</small>', cm: 'CM<small>(Oyoq sm)</small>' }
    : l === 'en' ? { tr: 'TR<small>(Turkish)</small>', uk: 'UK<small>(British)</small>', us: 'US<small>(American)</small>', cm: 'CM<small>(Foot length)</small>' }
    : { tr: 'TR<small>(Турецкий)</small>', uk: 'UK<small>(Британский)</small>', us: 'US<small>(Американский)</small>', cm: 'CM<small>(Длина стопы)</small>' };
  const thead = modal.querySelector('.cabani-size-table thead'), tbody = modal.querySelector('.cabani-size-table tbody');
  if (thead) thead.innerHTML = `<tr><th>${hdr.tr}</th><th>${hdr.uk}</th><th>${hdr.us}</th><th>${hdr.cm}</th></tr>`;
  if (tbody) tbody.innerHTML = SIZE_CHART_ROWS.map(r => `<tr><td>${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td><td>${r[3]} ${l === 'uz' ? 'sm' : l === 'en' ? 'cm' : 'см'}</td></tr>`).join('');
  const inp = document.getElementById('szCalcCmInput');
  if (inp?.value) onFootCmInput(inp.value);
}

function onFootCmInput(rawVal) {
  const resEl = document.getElementById('szCalcResult');
  if (!resEl) return;
  const cm = parseFloat(String(rawVal || '').replace(',', '.')), l = state.lang || 'ru';
  if (!cm || isNaN(cm) || cm < 18 || cm > 36) { resEl.classList.remove('show'); return; }
  const match = SIZE_CALC_DATA.find(r => r.cm >= cm - 0.15) || SIZE_CALC_DATA[SIZE_CALC_DATA.length - 1];
  resEl.classList.add('show');
  const txt = l === 'uz' ? `✅ Tavsiya etilgan razmer: <b>${match.tr}</b> (TR/EU: ${match.tr} • UK: ${match.uk} • US: ${match.us})`
    : l === 'en' ? `✅ Recommended Size: <b>${match.tr}</b> (TR/EU: ${match.tr} • UK: ${match.uk} • US: ${match.us})`
    : `✅ Рекомендуемый размер: <b>${match.tr}</b> (TR/EU: ${match.tr} • UK: ${match.uk} • US: ${match.us})`;
  const btnLbl = l === 'uz' ? `${match.tr} razmerni tanlash` : l === 'en' ? `Select size ${match.tr}` : `Выбрать размер ${match.tr}`;
  resEl.innerHTML = `<div>${txt}</div>${state.activeDetailProduct && !isUnsizedAccessory(state.activeDetailProduct) ? `<button type="button" class="btn-primary" style="padding:7px 14px;font-size:12.5px;align-self:flex-start;" onclick="applyRecommendedSize('${match.tr}')">${btnLbl}</button>` : ''}`;
}
function applyRecommendedSize(sz) { closeSizeChartModal(); if (state.activeDetailProduct) selectDetailSize(sz); }

// ============================================================================
// CABANI SHOES — 3_mijoz_client.js (v5 Clean Architecture — 10-BLOK)
// ============================================================================

// ================= PRODUCT COMMENTS =================
let pendingCommentImageFile = null;
function isCommentsAllowedForProduct(product) {
  if (!product || state.settings.comments_enabled === false || product.comments_enabled === false) return false;
  return !getProductCatIds(product).some(cid => state.categories.find(x => x.id === cid)?.comments_enabled === false);
}
function syncSavedCommentAuthorUI() {
  const savedName = (localStorage.getItem('cabani_cmt_author') || '').trim();
  const bar = document.getElementById('cmtSavedAuthorBar'), span = document.getElementById('cmtSavedAuthorName'), inp = document.getElementById('cmtAuthorInput');
  if (!inp) return;
  if (savedName) { inp.value = savedName; inp.style.display = 'none'; if (bar && span) { span.textContent = savedName; bar.style.display = 'flex'; } }
  else { inp.style.display = 'block'; if (bar) bar.style.display = 'none'; }
}
function editSavedCommentAuthor() {
  const bar = document.getElementById('cmtSavedAuthorBar'), inp = document.getElementById('cmtAuthorInput');
  if (bar) bar.style.display = 'none'; if (inp) { inp.style.display = 'block'; inp.focus(); }
}
function previewCommentImage(file) { pendingCommentImageFile = file || null; const st = document.getElementById('cmtImgStatus'); if (st) st.textContent = file ? `📷 ${file.name}` : ''; }

async function loadProductReactionsAndComments(product) {
  const cmtSec = document.getElementById('detailCommentsSection');
  if (!cmtSec) return;
  if (!product || String(product.id).startsWith('demo-') || !isCommentsAllowedForProduct(product)) { cmtSec.style.display = 'none'; return; }
  cmtSec.style.display = 'flex';
  syncSavedCommentAuthorUI();
  const { data } = await db.from('product_comments').select('*').eq('product_id', product.id).order('created_at', { ascending: false });
  const cList = data || [];
  const cntEl = document.getElementById('detailCommentsCount'), listEl = document.getElementById('detailCommentsList');
  if (cntEl) cntEl.textContent = cList.length;
  if (!listEl) return;
  listEl.innerHTML = !cList.length ? '<p class="form-hint" style="text-align:center;padding:8px;">—</p>' : cList.map(c => {
    const canEdit = c.device_token === DEVICE_TOKEN || state.adminLoggedIn;
    return `<div class="comment-card"><div class="comment-head"><strong>${escapeHtml(c.author_name)}</strong><div style="display:flex;align-items:center;gap:6px;"><span style="color:var(--text-muted);">${formatDateTimeFull(c.created_at)}</span>${canEdit ? `<button type="button" class="btn-mini" onclick="editCommentItem('${c.id}',false)">✏️</button><button type="button" class="btn-mini danger" onclick="deleteCommentItem('${c.id}','${escapeHtml(c.image_url || '')}',false)">🗑</button>` : ''}</div></div><div style="font-size:13.5px;white-space:pre-line;" id="cmt-txt-${c.id}">${escapeHtml(c.comment_text)}</div>${c.image_url ? `<a href="${escapeHtml(c.image_url)}" target="_blank"><img src="${escapeHtml(c.image_url)}" class="comment-img" /></a>` : ''}</div>`;
  }).join('');
}

async function submitProductComment() {
  const p = state.activeDetailProduct, l = state.lang || 'ru';
  if (!p) return;
  const author = (document.getElementById('cmtAuthorInput')?.value || '').trim();
  const text = (document.getElementById('cmtTextInput')?.value || '').trim();
  if (!author || !text) { showToast(l === 'uz' ? 'Ismingiz va izohingizni yozing' : l === 'en' ? 'Enter your name and review' : 'Укажите ваше имя и текст отзыва'); return; }
  const btn = document.getElementById('cmtSubmitBtn'); if (btn) btn.disabled = true;
  try {
    localStorage.setItem('cabani_cmt_author', author);
    syncSavedCommentAuthorUI();
    let imageUrl = null;
    if (pendingCommentImageFile) {
      const blob = await compressImageFile(pendingCommentImageFile);
      imageUrl = await uploadMediaSmart(blob, 'comments', 'image/webp');
    }
    const { error } = await db.from('product_comments').insert([{ product_id: p.id, product_name: p.name_ru || p.name_uz || '', author_name: author, comment_text: text, image_url: imageUrl, device_token: DEVICE_TOKEN }]);
    if (error) throw error;
    ['cmtTextInput', 'cmtImageInput'].forEach(id => { const el = document.getElementById(id); if (el) el.value = ''; });
    const stEl = document.getElementById('cmtImgStatus'); if (stEl) stEl.textContent = '';
    pendingCommentImageFile = null;
    showToast(t('savedSuccess'));
    loadProductReactionsAndComments(p);
  } catch (err) { showToast('❌ ' + (err.message || 'Error')); } finally { if (btn) btn.disabled = false; }
}

async function editCommentItem(id, isAdminView) {
  const el = document.getElementById(`cmt-txt-${id}`) || document.getElementById(`adm-cmt-txt-${id}`);
  const l = state.lang || 'ru';
  const next = prompt(l === 'uz' ? 'Izohni tahrirlash:' : l === 'en' ? 'Edit review:' : 'Редактировать отзыв:', el ? el.textContent : '');
  if (next === null || !next.trim()) return;
  let q = db.from('product_comments').update({ comment_text: next.trim(), updated_at: new Date().toISOString() }).eq('id', id);
  if (!state.adminLoggedIn) q = q.eq('device_token', DEVICE_TOKEN);
  await q;
  showToast(t('savedSuccess'));
  if (isAdminView && typeof window.loadAdminComments === 'function') window.loadAdminComments();
  else if (state.activeDetailProduct) loadProductReactionsAndComments(state.activeDetailProduct);
}

async function deleteCommentItem(id, imageUrl, isAdminView) {
  const l = state.lang || 'ru';
  if (!confirm(l === 'uz' ? 'Izohni o‘chirasizmi?' : l === 'en' ? 'Delete this review?' : 'Удалить отзыв?')) return;
  if (imageUrl) await deleteMediaFromStorage([{ url: imageUrl }]);
  let q = db.from('product_comments').delete().eq('id', id);
  if (!state.adminLoggedIn) q = q.eq('device_token', DEVICE_TOKEN);
  await q;
  showToast(t('deletedSuccess'));
  if (isAdminView && typeof window.loadAdminComments === 'function') window.loadAdminComments();
  else if (state.activeDetailProduct) loadProductReactionsAndComments(state.activeDetailProduct);
}

// ================= SAVED COMPATIBILITY (NULL-SAFE) =================
function toggleSave(id) {
  const idx = state.savedIds.indexOf(id);
  if (idx >= 0) { state.savedIds.splice(idx, 1); showToast(t('savedRemoved')); }
  else { state.savedIds.unshift(id); showToast(t('savedAdded')); }
  persistCartAndSaved90d();
  updateSavedBadges();
  renderProducts();
  if (document.getElementById('cabaniSavedModal')?.classList.contains('open')) renderSavedModal();
  if (state.activeDetailProduct?.id === id) {
    const saved = state.savedIds.includes(id), btn = document.getElementById('detailSaveBtn');
    if (btn) { btn.classList.toggle('saved', saved); btn.querySelector('svg')?.setAttribute('fill', saved ? 'currentColor' : 'none'); }
  }
}
function updateSavedBadges() {
  const count = (state.savedIds || []).length;
  const badge = document.getElementById('savedBadge');
  if (badge) { badge.textContent = count; badge.classList.toggle('show', count > 0); }
  const sb = document.getElementById('sidebarSavedCount'); if (sb) sb.textContent = count;
}
function openSavedModal() {
  if (!document.getElementById('cabaniSavedModal')) { openMyOrdersModal(); return; }
  closeAllOverlays();
  renderSavedModal();
  document.getElementById('overlay')?.classList.add('open');
  document.getElementById('cabaniSavedModal')?.classList.add('open');
}
function closeSavedModal() {
  document.getElementById('cabaniSavedModal')?.classList.remove('open');
  if (!document.getElementById('productDetailModal')?.classList.contains('open')) document.getElementById('overlay')?.classList.remove('open');
}
function openSavedFromSidebar() { openSavedModal(); }
function renderSavedModal() {
  const body = document.getElementById('cabaniSavedModalBody');
  if (!body) return;
  const l = state.lang || 'ru', src = getSourceProducts();
  const savedProds = (state.savedIds || []).map(id => src.find(x => x.id === id)).filter(Boolean);
  if (!savedProds.length) {
    body.innerHTML = `<div style="text-align:center;padding:34px 14px;color:var(--text-muted);">${l === 'uz' ? 'Saqlangan modellar yo‘q.' : l === 'en' ? 'No saved models yet.' : 'Нет сохранённых моделей.'}</div>`;
    return;
  }
  const openTxt = l === 'uz' ? 'Ko‘rish →' : l === 'en' ? 'View →' : 'Открыть →';
  body.innerHTML = savedProds.map(p => `<div class="uzum-item-card" onclick="closeSavedModal();openProductDetail('${p.id}')" style="cursor:pointer;">${getExactColorPhotoUrl(p, null, null) ? `<img class="uzum-item-img" src="${escapeHtml(getExactColorPhotoUrl(p, null, null))}" alt="" />` : ''}<div class="uzum-item-body"><div class="uzum-item-title">${escapeHtml(getLoc(p, 'name'))}</div><div style="font-size:13.5px;font-weight:800;color:var(--accent-gold);">${formatPrice(p.price)}</div><div style="font-size:11.5px;color:var(--text-muted);">${openTxt}</div></div><button type="button" class="btn-mini danger" onclick="event.stopPropagation();toggleSave('${p.id}')">✕</button></div>`).join('');
}
function clearSavedItems() {
  if (!state.savedIds.length) return;
  state.savedIds = []; persistCartAndSaved90d(); updateSavedBadges(); renderProducts(); renderSavedModal(); showToast(t('deletedSuccess'));
}

// ================= «MY ORDERS» (REPLACES SAVED IN v5) =================
function getMyOrderStatusMeta(status, paymentStatus) {
  const l = state.lang || 'ru';
  if (status === 'awaiting_payment' || (paymentStatus === 'unpaid' && status === 'new' && state.settings?.payment_mode === 'site_card')) {
    return { cls: 'st-awaiting', txt: l === 'uz' ? '⏳ To‘lov kutilmoqda' : l === 'en' ? '⏳ Awaiting payment' : '⏳ Ожидает оплаты' };
  }
  if (paymentStatus === 'receipt_sent' || status === 'payment_review') {
    return { cls: 'st-review', txt: l === 'uz' ? '🧾 Chek tekshirilmoqda' : l === 'en' ? '🧾 Verifying receipt' : '🧾 Проверка чека' };
  }
  if (status === 'contacted' || status === 'confirmed') {
    return { cls: 'st-contacted', txt: l === 'uz' ? '🔵 Tasdiqlandi / Jarayonda' : l === 'en' ? '🔵 Confirmed / Processing' : '🔵 Подтверждён / В работе' };
  }
  if (status === 'shipping') {
    return { cls: 'st-shipping', txt: l === 'uz' ? '🚚 Yo‘lda!' : l === 'en' ? '🚚 On the way!' : '🚚 В пути!' };
  }
  if (status === 'sold' || status === 'delivered' || status === 'completed') {
    return { cls: 'st-done', txt: l === 'uz' ? '✅ Yetkazildi / Yakunlandi' : l === 'en' ? '✅ Delivered / Completed' : '✅ Доставлен / Завершён' };
  }
  if (status === 'cancelled') {
    return { cls: 'st-cancelled', txt: l === 'uz' ? '🔴 Bekor qilindi' : l === 'en' ? '🔴 Cancelled' : '🔴 Отменён' };
  }
  return { cls: 'st-new', txt: l === 'uz' ? '🟡 Tekshirilmoqda' : l === 'en' ? '🟡 Pending review' : '🟡 Ожидает ответа' };
}

function groupOrdersForCustomer(rows) {
  const map = new Map();
  (Array.isArray(rows) ? rows : []).forEach(r => {
    if (!r || r.hidden_by_customer === true) return;
    const key = r.access_token || r.order_group_id || r.id;
    if (!map.has(key)) {
      map.set(key, {
        key,
        accessToken: r.access_token || r.order_group_id || r.id,
        orderGroupId: r.order_group_id || r.access_token || r.id,
        createdAt: r.created_at,
        status: r.status || 'new',
        paymentStatus: r.payment_status || 'unpaid',
        receiptUrl: r.receipt_url || '',
        adminNote: r.admin_note || '',
        deliveryMethod: r.delivery_method || 'delivery',
        customerAddress: r.customer_address || '',
        totalSum: 0,
        items: []
      });
    }
    const g = map.get(key);
    const qty = Math.max(1, Number(r.qty) || 1);
    const price = Number(r.price) || 0;
    g.items.push(r);
    g.totalSum += price * qty;
    if (!g.adminNote && r.admin_note) g.adminNote = r.admin_note;
    if (!g.receiptUrl && r.receipt_url) g.receiptUrl = r.receipt_url;
  });
  return Array.from(map.values()).sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0));
}

function updateMyOrdersBadges() {
  const groups = groupOrdersForCustomer(state.myOrders);
  const activeCount = groups.filter(g => !['cancelled', 'sold', 'delivered', 'completed'].includes(g.status)).length;
  const displayCount = activeCount || groups.length;
  const badge = document.getElementById('myOrdersBadge');
  if (badge) { badge.textContent = displayCount; badge.classList.toggle('show', activeCount > 0); }
  const sb = document.getElementById('sidebarMyOrdersCount');
  if (sb) sb.textContent = groups.length;
}

async function fetchMyOrdersByDevice() {
  try {
    const devId = typeof getCustomerCanonicalThreadId === 'function' ? getCustomerCanonicalThreadId() : DEVICE_TOKEN;
    const { data, error } = await db.rpc('get_customer_orders_by_device', { p_device_id: devId });
    if (!error && Array.isArray(data)) {
      state.myOrders = data;
      updateMyOrdersBadges();
      return data;
    }
  } catch (_) {}
  return state.myOrders || [];
}

async function openMyOrdersModal() {
  closeAllOverlays();
  const phoneInp = document.getElementById('myOrdersPhoneInput');
  if (phoneInp && !phoneInp.value) phoneInp.value = state.myOrdersPhone || state.customerProfile?.phone || '';
  document.getElementById('overlay')?.classList.add('open');
  document.getElementById('cabaniMyOrdersModal')?.classList.add('open');
  renderMyOrdersModal();
  await fetchMyOrdersByDevice();
  if ((!state.myOrders || !state.myOrders.length) && state.myOrdersPhone) {
    try {
      const { data, error } = await db.rpc('get_customer_orders_by_phone', { p_phone: state.myOrdersPhone });
      if (!error && Array.isArray(data) && data.length) { state.myOrders = data; updateMyOrdersBadges(); }
    } catch (_) {}
  }
  renderMyOrdersModal();
}

function closeMyOrdersModal() {
  document.getElementById('cabaniMyOrdersModal')?.classList.remove('open');
  if (!document.getElementById('productDetailModal')?.classList.contains('open')) document.getElementById('overlay')?.classList.remove('open');
}

function openMyOrdersFromSidebar() { openMyOrdersModal(); }

async function restoreMyOrdersByPhone() {
  const l = state.lang || 'ru';
  const raw = (document.getElementById('myOrdersPhoneInput')?.value || '').trim();
  if (raw.replace(/\D/g, '').length < 9) {
    showToast(l === 'uz' ? 'To‘liq telefon raqamingizni kiriting (+998...)' : l === 'en' ? 'Enter a valid phone number (+998...)' : 'Введите корректный номер телефона (+998...)');
    return;
  }
  showToast(l === 'uz' ? '⏳ Buyurtmalar qidirilmoqda...' : l === 'en' ? '⏳ Searching orders...' : '⏳ Поиск заказов...');
  try {
    const { data, error } = await db.rpc('get_customer_orders_by_phone', { p_phone: raw });
    if (error) throw error;
    state.myOrdersPhone = raw;
    localStorage.setItem('cabani_my_orders_phone', raw);
    state.myOrders = Array.isArray(data) ? data : [];
    updateMyOrdersBadges();
    renderMyOrdersModal();
    if (state.myOrders.length) showToast(l === 'uz' ? '✅ Buyurtmalar tiklandi!' : l === 'en' ? '✅ Orders restored!' : '✅ Заказы восстановлены!');
    else showToast(l === 'uz' ? 'Bu raqam bo‘yicha buyurtma topilmadi' : l === 'en' ? 'No orders found for this number' : 'По этому номеру заказы не найдены');
  } catch (e) {
    showToast('❌ ' + (e.message || 'Error'));
  }
}

async function hideMyOrderGroup(accessToken) {
  const l = state.lang || 'ru';
  if (!accessToken) return;
  if (!confirm(l === 'uz' ? 'Bu buyurtmani ro‘yxatingizdan yashirasizmi?' : l === 'en' ? 'Hide this order from your list?' : 'Скрыть этот заказ из вашего списка?')) return;
  try {
    const { error } = await db.rpc('customer_hide_order', { p_access_token: String(accessToken) });
    if (error) throw error;
    state.myOrders = (state.myOrders || []).filter(r => (r.access_token || r.order_group_id || r.id) !== accessToken);
    updateMyOrdersBadges();
    renderMyOrdersModal();
    showToast(t('deletedSuccess'));
  } catch (e) { showToast('❌ ' + (e.message || 'Error')); }
}

function resumePaymentForOrder(accessToken) {
  if (!accessToken) return;
  closeMyOrdersModal();
  if (typeof openPaymentModal === 'function') openPaymentModal(String(accessToken));
}

function renderMyOrdersModal() {
  const body = document.getElementById('cabaniMyOrdersBody');
  if (!body) return;
  const l = state.lang || 'ru', cur = t('currency');
  const groups = groupOrdersForCustomer(state.myOrders);
  const storePhone = (state.settings?.whatsapp_url || '+998973955515').replace(/[^+\d]/g, '') || '+998973955515';

  if (!groups.length) {
    const emptyTxt = l === 'uz' ? 'Hozircha buyurtmalaringiz yo‘q. Yuqorida telefon raqamingizni kiritib oldingi buyurtmalarni tiklashingiz mumkin.'
      : l === 'en' ? 'No orders yet. Enter your phone number above to restore past orders.'
      : 'Заказов пока нет. Введите номер телефона выше, чтобы восстановить прошлые заказы.';
    body.innerHTML = `<div style="text-align:center;padding:30px 14px;color:var(--text-muted);font-size:13px;">${emptyTxt}</div>`;
    return;
  }

  const payBtnTxt = l === 'uz' ? '💳 To‘lovni yakunlash' : l === 'en' ? '💳 Complete payment' : '💳 Оплатить заказ';
  const hideBtnTxt = l === 'uz' ? '🗑 Yashirish' : l === 'en' ? '🗑 Hide' : '🗑 Скрыть';

  body.innerHTML = groups.map(g => {
    const st = getMyOrderStatusMeta(g.status, g.paymentStatus);
    const canPay = g.status === 'awaiting_payment' && g.paymentStatus === 'unpaid';
    const itemsHtml = g.items.map(it => {
      const p = getSourceProducts().find(x => x.id === it.product_id) || (state.allProducts || []).find(x => x.id === it.product_id);
      const img = getExactColorPhotoUrl(p, it.color_id, it.color_name);
      const qty = Math.max(1, Number(it.qty) || 1);
      return `<div class="my-order-item">${img ? `<img src="${escapeHtml(img)}" alt="" />` : ''}<div style="min-width:0;flex:1;"><div style="font-weight:700;font-size:13px;">${escapeHtml(it.product_name || (p ? getLoc(p, 'name') : 'CABANI'))}</div><div style="font-size:12px;color:var(--text-muted);">${escapeHtml(it.selected_size || '')} • ${qty} × ${(Number(it.price) || 0).toLocaleString('ru-RU')} ${cur}</div></div></div>`;
    }).join('');
    return `
      <div class="my-order-card">
        <div class="my-order-head">
          <span class="cart-order-pill ${st.cls}">${st.txt}</span>
          <span style="font-size:11.5px;color:var(--text-muted);">${formatDateTimeFull(g.createdAt)}</span>
        </div>
        <div class="my-order-items">${itemsHtml}</div>
        ${g.adminNote ? `<div class="cart-admin-note">💬 ${escapeHtml(g.adminNote)}</div>` : ''}
        <div class="my-order-total"><span>${l === 'uz' ? 'Jami' : l === 'en' ? 'Total' : 'Итого'}:</span><b>${g.totalSum.toLocaleString('ru-RU')} ${cur}</b></div>
        <div class="my-order-actions">
          ${canPay ? `<button type="button" class="btn-primary" onclick="resumePaymentForOrder('${escapeHtml(g.accessToken)}')">${payBtnTxt}</button>` : ''}
          <button type="button" class="btn-mini" onclick="openChatWithOrderContext('${escapeHtml(g.accessToken)}')">💬 ${t('writeAdminBtn')}</button>
          <a href="tel:${escapeHtml(storePhone)}" class="btn-mini" style="text-decoration:none;">📞 ${t('callStoreBtn')}</a>
          <button type="button" class="btn-mini danger" onclick="hideMyOrderGroup('${escapeHtml(g.accessToken)}')">${hideBtnTxt}</button>
        </div>
      </div>`;
  }).join('');
}

// ================= FLY-TO-BAG ANIMATION (CABANI PAPER BAG) =================
function playFlyToBagAnimation(sourceImgEl, imgUrlOverride) {
  const fxWrap = document.getElementById('cabaniBagFx');
  const ghost = document.getElementById('flyingItemGhost');
  const cartBadge = document.getElementById('cartBadge');
  const bumpBadge = () => {
    if (!cartBadge) return;
    cartBadge.classList.remove('cart-badge-bump');
    void cartBadge.offsetWidth;
    cartBadge.classList.add('cart-badge-bump');
    setTimeout(() => cartBadge.classList.remove('cart-badge-bump'), 650);
  };

  let imgSrc = imgUrlOverride || '';
  let startRect = { left: window.innerWidth / 2 - 42, top: window.innerHeight / 2 - 42, width: 84, height: 84 };
  if (sourceImgEl && typeof sourceImgEl.getBoundingClientRect === 'function') {
    startRect = sourceImgEl.getBoundingClientRect();
    if (!imgSrc && sourceImgEl.tagName === 'IMG' && sourceImgEl.src) imgSrc = sourceImgEl.src;
    if (!imgSrc) {
      const innerImg = sourceImgEl.querySelector?.('img');
      if (innerImg?.src) imgSrc = innerImg.src;
    }
  }
  if (!imgSrc && state.activeDetailProduct) {
    imgSrc = getExactColorPhotoUrl(state.activeDetailProduct, state.selectedColorId, state.selectedColor);
  }

  if (!fxWrap || !ghost) { bumpBadge(); return; }

  fxWrap.classList.remove('is-bounce');
  fxWrap.classList.add('is-open');

  const bagEl = fxWrap.querySelector('.cabani-paper-bag');
  const bagRect = bagEl ? bagEl.getBoundingClientRect() : { left: window.innerWidth - 110, top: window.innerHeight - 130, width: 100, height: 120 };

  if (imgSrc) {
    ghost.classList.remove('is-flying');
    ghost.src = imgSrc;
    ghost.style.transform = `translate3d(${startRect.left}px, ${startRect.top}px, 0) scale(1) rotate(0deg)`;
    ghost.style.opacity = '1';
    void ghost.offsetWidth;

    requestAnimationFrame(() => {
      const tx = bagRect.left + bagRect.width / 2 - 42;
      const ty = bagRect.top + 14;
      ghost.classList.add('is-flying');
      ghost.style.transform = `translate3d(${tx}px, ${ty}px, 0) scale(0.32) rotate(14deg)`;
      ghost.style.opacity = '0.18';
    });

    setTimeout(() => {
      ghost.classList.remove('is-flying');
      ghost.style.opacity = '0';
    }, 680);
  }

  setTimeout(() => {
    fxWrap.classList.add('is-bounce');
    bumpBadge();
  }, 560);

  setTimeout(() => {
    fxWrap.classList.remove('is-open', 'is-bounce');
  }, 1450);
}
const playAddToBagAnimation = playFlyToBagAnimation;

// ============================================================================
// CABANI SHOES — 3_mijoz_client.js (v5 Clean Architecture — 11-BLOK)
// ============================================================================

// ================= INDEPENDENT CART MODAL & 90-DAY PERSISTENCE =================
function getCartText() {
  const l = state.lang || 'ru';
  return {
    ru: {
      selectAll: 'Выбрать все', clearCart: 'Очистить',
      emptyCart: 'В корзине пока пусто. Откройте понравившуюся модель и добавьте её в корзину!',
      addedToCart: '✅ Добавлено в корзину!',
      selectedCombosTitle: 'Выбранные размеры и количество:',
      tapSizesHint: '👆 Нажмите на один или несколько размеров выше, чтобы указать количество (- / +)',
      maxStockToast: (m) => `На складе осталось максимум ${m} ед.`,
      pickColorFirst: 'Пожалуйста, сначала выберите цвет!',
      pickSizeAndQty: 'Пожалуйста, выберите размер и количество!',
      selectedSummary: (m, q, u) => `Выбрано: ${m} поз. (${q} ${u})`,
      orderSelectedTg: (q, u) => `✈️ Оформить заказ (${q} ${u})`,
      cleared: 'Корзина очищена', sizeWord: 'Размер', qtyWord: 'Кол-во',
      clearCartConfirm: 'Очистить всю корзину?'
    },
    uz: {
      selectAll: 'Barchasini tanlash', clearCart: 'Tozalash',
      emptyCart: 'Savatcha hozircha bo‘sh. Yoqqan mahsulotni ochib savatchaga qo‘shing!',
      addedToCart: '✅ Savatchaga qo‘shildi!',
      selectedCombosTitle: 'Tanlangan razmer va soni:',
      tapSizesHint: '👆 Yuqoridan bir yoki bir nechta razmerni bosing va sonini (- / +) belgilang',
      maxStockToast: (m) => `Omborda ko‘pi bilan ${m} ta qolgan`,
      pickColorFirst: 'Iltimos, avval rangni tanlang!',
      pickSizeAndQty: 'Iltimos, razmer va sonini tanlang!',
      selectedSummary: (m, q, u) => `Tanlandi: ${m} xil (${q} ${u})`,
      orderSelectedTg: (q, u) => `✈️ Buyurtma berish (${q} ${u})`,
      cleared: 'Savatcha tozalandi', sizeWord: 'Razmer', qtyWord: 'Soni',
      clearCartConfirm: 'Butun savatchani tozalaysizmi?'
    },
    en: {
      selectAll: 'Select All', clearCart: 'Clear',
      emptyCart: 'Your cart is empty. Open any item and add it to your cart!',
      addedToCart: '✅ Added to cart!',
      selectedCombosTitle: 'Selected sizes & quantities:',
      tapSizesHint: '👆 Tap one or more sizes above to set quantities (- / +)',
      maxStockToast: (m) => `Only ${m} left in stock`,
      pickColorFirst: 'Please select a color first!',
      pickSizeAndQty: 'Please select a size and quantity!',
      selectedSummary: (m, q, u) => `Selected: ${m} items (${q} ${u})`,
      orderSelectedTg: (q, u) => `✈️ Checkout (${q} ${u})`,
      cleared: 'Cart cleared', sizeWord: 'Size', qtyWord: 'Qty',
      clearCartConfirm: 'Clear all items from cart?'
    }
  }[l];
}

function updateCartBadges() {
  const totalQty = (state.cart || []).reduce((s, x) => s + Math.max(1, Number(x.qty) || 1), 0);
  const badge = document.getElementById('cartBadge');
  if (badge) { badge.textContent = totalQty; badge.classList.toggle('show', totalQty > 0); }
}

function filterExpired90d(list) {
  const now = Date.now();
  return (Array.isArray(list) ? list : []).filter(item => {
    if (!item) return false;
    if (!item.addedAt) item.addedAt = now;
    return (now - Number(item.addedAt)) < NINETY_DAYS_MS;
  });
}

let dbSyncTimer90d = null;
function persistCartAndSaved90d() {
  const now = Date.now();
  state.cart = filterExpired90d(state.cart);
  const savedArr = Array.isArray(state.savedIds) ? state.savedIds : [];
  try {
    localStorage.setItem('cabani_cart_v7', JSON.stringify(state.cart));
    localStorage.setItem('cabani_saved', JSON.stringify(savedArr));
    localStorage.setItem('cabani_persist_meta90', JSON.stringify({ updatedAt: now, cart: state.cart, savedIds: savedArr }));
    setCookie90d('cabani_cart_meta', JSON.stringify({ u: now, c: state.cart.slice(0, 12), s: savedArr.slice(0, 20) }));
  } catch (_) {}
  updateCartBadges();
  clearTimeout(dbSyncTimer90d);
  dbSyncTimer90d = setTimeout(async () => {
    try { await db.from('customer_carts').upsert([{ device_id: DEVICE_TOKEN, cart_data: state.cart, saved_ids: savedArr, updated_at: new Date(now).toISOString() }], { onConflict: 'device_id' }); } catch (_) {}
  }, 350);
}
function saveCartToStorage() { persistCartAndSaved90d(); }

async function restoreCartAndSaved90d() {
  const now = Date.now();
  try {
    const meta = JSON.parse(localStorage.getItem('cabani_persist_meta90') || 'null');
    if (meta?.updatedAt && (now - Number(meta.updatedAt)) > NINETY_DAYS_MS) {
      state.cart = []; state.savedIds = [];
      ['cabani_cart_v7', 'cabani_saved', 'cabani_persist_meta90'].forEach(k => localStorage.removeItem(k));
    }
  } catch (_) {}
  if (!state.cart.length && !state.savedIds.length) {
    try {
      const ck = JSON.parse(getCookie90d('cabani_cart_meta') || 'null');
      if (ck?.u && (now - Number(ck.u)) < NINETY_DAYS_MS) {
        if (Array.isArray(ck.c) && ck.c.length) state.cart = filterExpired90d(ck.c);
        if (Array.isArray(ck.s) && ck.s.length) state.savedIds = ck.s;
      }
    } catch (_) {}
    try {
      const { data } = await db.from('customer_carts').select('*').eq('device_id', DEVICE_TOKEN).maybeSingle();
      if (data && (!data.updated_at || (now - new Date(data.updated_at).getTime()) < NINETY_DAYS_MS)) {
        if (Array.isArray(data.cart_data) && data.cart_data.length && !state.cart.length) state.cart = filterExpired90d(data.cart_data);
        if (Array.isArray(data.saved_ids) && data.saved_ids.length && !state.savedIds.length) state.savedIds = data.saved_ids;
      }
    } catch (_) {}
  }
  state.cart = filterExpired90d(state.cart);
  updateCartBadges(); updateSavedBadges();
}

function addSelectedCombosToCart() {
  const p = state.activeDetailProduct, L = getCartText();
  if (!p) return;
  const activeImgEl = document.querySelector('#detailMediaTrack .detail-slide img');
  if (isUnsizedAccessory(p)) {
    const item = buildUnsizedAccessoryItem(p);
    if (!item) return;
    const now = Date.now(), ex = state.cart.find(c => c.key === item.key);
    if (ex) { ex.qty = item.maxQty ? Math.min(item.maxQty, ex.qty + item.qty) : (ex.qty + item.qty); ex.checked = true; ex.addedAt = now; }
    else { const { product, ...clean } = item; state.cart.unshift({ ...clean, checked: true, addedAt: now }); }
    state.detailAccQty = 1;
    saveCartToStorage();
    renderAccessoryDetailQtyBox();
    playFlyToBagAnimation(activeImgEl);
    showToast(L.addedToCart);
    return;
  }
  if (!state.detailCombos.length) {
    if (!state.selectedSize) { showToast(L.pickSizeAndQty); return; }
    selectDetailSize(state.selectedSize);
  }
  if (!state.detailCombos.length) { showToast(L.pickSizeAndQty); return; }
  const now = Date.now(), pt = getProductMeta(p).product_type;
  state.detailCombos.forEach(c => {
    const ex = state.cart.find(i => i.key === c.key);
    if (ex) { ex.qty = c.maxQty ? Math.min(c.maxQty, ex.qty + c.qty) : (ex.qty + c.qty); ex.checked = true; ex.addedAt = now; }
    else state.cart.unshift({ ...c, productType: pt, checked: true, addedAt: now });
  });
  state.detailCombos = []; state.selectedSize = null;
  saveCartToStorage();
  renderProductDetailContent();
  playFlyToBagAnimation(activeImgEl);
  showToast(L.addedToCart);
}

async function openCabaniCartModal() {
  closeAllOverlays();
  await syncCartWithOrderStatuses();
  renderCabaniCartModal();
  document.getElementById('overlay')?.classList.add('open');
  document.getElementById('cabaniCartModal')?.classList.add('open');
}

function closeCabaniCartModal() {
  document.getElementById('cabaniCartModal')?.classList.remove('open');
  if (!document.getElementById('productDetailModal')?.classList.contains('open')) document.getElementById('overlay')?.classList.remove('open');
}

function renderCabaniCartModal() {
  const L = getCartText(), l = state.lang || 'ru', cur = t('currency');
  const body = document.getElementById('uzumCartModalBody'), bar = document.getElementById('uzumCartCheckoutBar');
  if (!body || !bar) return;

  if (!state.cart || !state.cart.length) {
    body.innerHTML = `<div style="text-align:center;padding:34px 14px;color:var(--text-muted);">${L.emptyCart}</div>`;
    bar.innerHTML = '';
    return;
  }

  const allChecked = state.cart.every(x => x.checked !== false);
  const checkedItems = state.cart.filter(x => x.checked !== false);
  const selQty = checkedItems.reduce((s, x) => s + Math.max(1, Number(x.qty) || 1), 0);
  const selSum = checkedItems.reduce((s, x) => s + ((Number(x.price) || 0) * Math.max(1, Number(x.qty) || 1)), 0);
  const unitSel = getMixedUnitLabel(checkedItems, l);
  const askLbl = l === 'uz' ? '💬 So‘rash' : l === 'en' ? '💬 Ask' : '💬 Спросить';
  const stMap = {
    awaiting_payment: { txt: l === 'uz' ? '⏳ To‘lov kutilmoqda' : l === 'en' ? '⏳ Awaiting payment' : '⏳ Ожидает оплаты', cls: 'st-awaiting' },
    new: { txt: l === 'uz' ? '🟡 Tekshirilmoqda' : l === 'en' ? '🟡 Pending review' : '🟡 Ожидает ответа', cls: 'st-new' },
    contacted: { txt: l === 'uz' ? '🔵 Ko‘rib chiqilmoqda' : l === 'en' ? '🔵 In progress' : '🔵 В обработке', cls: 'st-contacted' },
    shipping: { txt: l === 'uz' ? '🚚 Yo‘lda!' : l === 'en' ? '🚚 On the way!' : '🚚 В пути!', cls: 'st-shipping' },
    cancelled: { txt: l === 'uz' ? '🔴 Rad etildi' : l === 'en' ? '🔴 Declined' : '🔴 Отклонено', cls: 'st-cancelled' }
  };

  body.innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center;padding-bottom:6px;border-bottom:1px solid var(--border-color);">
      <label style="display:flex;align-items:center;gap:8px;font-size:13px;font-weight:700;cursor:pointer;">
        <input type="checkbox" style="width:17px;height:17px;accent-color:var(--accent-gold);" ${allChecked ? 'checked' : ''} onchange="toggleCartSelectAll(this.checked)" />
        <span>${L.selectAll} (${state.cart.length})</span>
      </label>
    </div>` +
    state.cart.map((item, idx) => {
      const p = getSourceProducts().find(x => x.id === item.productId) || (state.allProducts || []).find(x => x.id === item.productId);
      const dispTitle = p ? getLoc(p, 'name') : item.title;
      const itemImg = item.image || (p ? getExactColorPhotoUrl(p, item.colorId, item.colorName) : '');
      const lineSum = (Number(item.price) || 0) * Math.max(1, Number(item.qty) || 1);
      const stInfo = item.orderStatus && stMap[item.orderStatus] ? stMap[item.orderStatus] : null;
      const cleanSz = formatSizeDisplay(item.size, p), itemUnit = getUnitLabel(p || item.productType, l);
      const metaParts = [];
      if (item.colorName) metaParts.push(`<span style="display:inline-flex;align-items:center;gap:4px;"><span class="combo-color-dot" style="background:${escapeHtml(item.colorHex || '#111')};"></span>${escapeHtml(item.colorName)}</span>`);
      metaParts.push(cleanSz ? `${L.sizeWord}: <b>${escapeHtml(cleanSz)}</b>` : `${L.qtyWord}: <b>${item.qty} ${itemUnit}</b>`);

      return `
        <div class="uzum-item-card">
          <input type="checkbox" class="uzum-check" ${item.checked !== false ? 'checked' : ''} onchange="toggleCartItemCheck(${idx},this.checked)" />
          ${itemImg ? `<img class="uzum-item-img" src="${escapeHtml(itemImg)}" onclick="closeCabaniCartModal();openProductDetail('${item.productId}')" style="cursor:pointer;" />` : ''}
          <div class="uzum-item-body">
            <div style="display:flex;justify-content:space-between;gap:6px;align-items:flex-start;">
              <div class="uzum-item-title">${escapeHtml(dispTitle)}</div>
              <button type="button" class="btn-mini danger" onclick="removeCartItem(${idx})">🗑</button>
            </div>
            <div class="uzum-item-meta">${metaParts.join(' • ')}</div>
            ${stInfo ? `<div style="margin-top:4px;"><span class="cart-order-pill ${stInfo.cls}">${stInfo.txt}</span>${item.adminNote ? `<div class="cart-admin-note">💬 ${escapeHtml(item.adminNote)}</div>` : ''}</div>` : ''}
            <div style="display:flex;justify-content:space-between;align-items:center;margin-top:6px;gap:6px;flex-wrap:wrap;">
              <div style="display:flex;align-items:center;gap:6px;">
                <div class="qty-stepper"><button type="button" onclick="stepCartItemQty(${idx},-1)">−</button><span>${item.qty}</span><button type="button" onclick="stepCartItemQty(${idx},1)">+</button></div>
                ${p ? `<button type="button" class="btn-mini" onclick="askProductInTelegram(getSourceProducts().find(x=>x.id==='${escapeHtml(item.productId)}'),'${escapeHtml((item.colorName || '').replace(/'/g, "\\'"))}','${escapeHtml(cleanSz)}')">${askLbl}</button>` : ''}
              </div>
              <div style="font-size:13.5px;font-weight:800;color:var(--accent-gold);">${lineSum.toLocaleString('ru-RU')} ${cur}</div>
            </div>
          </div>
        </div>`;
    }).join('');

  bar.innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center;font-size:13.5px;">
      <span style="color:var(--text-secondary);font-weight:600;">${L.selectedSummary(checkedItems.length, selQty, unitSel)}</span>
      <span style="font-size:16px;font-weight:800;color:var(--accent-gold);">${selSum.toLocaleString('ru-RU')} ${cur}</span>
    </div>
    <button type="button" class="btn-telegram-order" style="width:100%;" ${checkedItems.length === 0 ? 'disabled' : ''} onclick="checkoutCheckedCartItems()">${L.orderSelectedTg(selQty, unitSel)}</button>`;
}

function toggleCartItemCheck(idx, v) { if (state.cart[idx]) { state.cart[idx].checked = v; saveCartToStorage(); renderCabaniCartModal(); } }
function toggleCartSelectAll(v) { state.cart.forEach(x => { x.checked = v; }); saveCartToStorage(); renderCabaniCartModal(); }
function stepCartItemQty(idx, delta) {
  const item = state.cart[idx]; if (!item) return;
  const next = (Number(item.qty) || 1) + delta;
  if (next < 1) { state.cart.splice(idx, 1); saveCartToStorage(); renderCabaniCartModal(); return; }
  if (item.maxQty && next > item.maxQty) { showToast(getCartText().maxStockToast(item.maxQty)); return; }
  item.qty = next; saveCartToStorage(); renderCabaniCartModal();
}
function removeCartItem(idx) { state.cart.splice(idx, 1); saveCartToStorage(); renderCabaniCartModal(); }
function clearCabaniCart() {
  const L = getCartText(); if (!state.cart.length || !confirm(L.clearCartConfirm)) return;
  state.cart = []; persistCartAndSaved90d(); renderCabaniCartModal(); showToast(L.cleared);
}

async function syncCartWithOrderStatuses() {
  if (!state.cart?.length) return;
  const ids = state.cart.map(x => x.lastOrderId).filter(id => /^[0-9a-f-]{36}$/i.test(String(id || '')));
  if (!ids.length) return;
  try {
    const { data, error } = await db.rpc('get_customer_order_statuses', { p_ids: ids });
    if (error || !Array.isArray(data)) return;
    const map = {}; data.forEach(r => { map[r.id] = r; });
    let changed = false;
    const kept = [];
    for (const item of state.cart) {
      const rec = item.lastOrderId ? map[item.lastOrderId] : null;
      if (rec) {
        if (rec.status === 'sold') { changed = true; continue; }
        if (item.orderStatus !== rec.status || item.adminNote !== (rec.admin_note || '')) {
          item.orderStatus = rec.status; item.adminNote = rec.admin_note || ''; changed = true;
        }
      }
      kept.push(item);
    }
    if (changed) { state.cart = kept; persistCartAndSaved90d(); renderCabaniCartModal(); }
  } catch (_) {}
}

// ================= CHECKOUT PROFILE & SAMARKAND BRANCHES =================
function hasValidCustomerProfile() {
  const p = state.customerProfile || {};
  return !!(p.name && p.name.trim().length >= 2 && p.phone && p.phone.replace(/\D/g, '').length >= 9);
}

async function loadCustomerProfileFromDb() {
  try {
    const { data } = await db.from('customer_carts').select('customer_profile').eq('device_id', DEVICE_TOKEN).maybeSingle();
    if (data?.customer_profile && (data.customer_profile.name || data.customer_profile.phone)) {
      state.customerProfile = { ...state.customerProfile, ...data.customer_profile };
      localStorage.setItem('cabani_customer_profile', JSON.stringify(state.customerProfile));
    }
  } catch (_) {}
}

function saveCustomerProfile(prof) {
  state.customerProfile = { ...state.customerProfile, ...prof };
  localStorage.setItem('cabani_customer_profile', JSON.stringify(state.customerProfile));
  db.from('customer_carts').upsert([{
    device_id: DEVICE_TOKEN, cart_data: state.cart || [], saved_ids: state.savedIds || [],
    customer_profile: state.customerProfile, updated_at: new Date().toISOString()
  }], { onConflict: 'device_id' }).then(() => {}, () => {});
}

function openCheckoutForItems(items, fromCart) {
  state.pendingCheckoutItems = items || [];
  state.pendingCheckoutFromCart = !!fromCart;
  state.checkoutEditingProfile = !hasValidCustomerProfile();
  renderCheckoutModalBody();
  document.getElementById('cabaniCheckoutModal')?.classList.add('open');
}
function closeCheckoutModal() { document.getElementById('cabaniCheckoutModal')?.classList.remove('open'); }

// ============================================================================
// CABANI SHOES — 3_mijoz_client.js (v5 Clean Architecture — 12-BLOK)
// ============================================================================

function setCheckoutDelivery(mode) {
  state.customerProfile.delivery = mode;
  if (mode === 'pickup' && !state.customerProfile.branchId) {
    state.customerProfile.branchId = SAMARKAND_BRANCHES[0].id;
    state.customerProfile.branchName = SAMARKAND_BRANCHES[0].name;
  }
  renderCheckoutModalBody();
}

function selectCheckoutBranch(branchId) {
  const br = SAMARKAND_BRANCHES.find(b => b.id === branchId) || SAMARKAND_BRANCHES[0];
  state.customerProfile.branchId = br.id;
  state.customerProfile.branchName = br.name;
  renderCheckoutModalBody();
}
function enableCheckoutProfileEdit() { state.checkoutEditingProfile = true; renderCheckoutModalBody(); }

function checkTypedAddressOnMap() {
  const val = (document.getElementById('chkAddrInp')?.value || state.customerProfile.address || '').trim();
  const q = val ? (/samarkand|самарканд/i.test(val) ? val : `Samarkand, ${val}`) : 'Samarkand, Uzbekistan';
  const w = window.open(`https://maps.google.com/?q=${encodeURIComponent(q)}`, '_blank');
  if (!w) showToast('Google Maps: ' + q);
}

function detectGpsLocationForCheckout() {
  const l = state.lang || 'ru';
  if (!navigator.geolocation) { showToast(l === 'uz' ? 'GPS qo‘llab-quvvatlanmaydi' : l === 'en' ? 'GPS not supported' : 'GPS не поддерживается'); return; }
  showToast(l === 'uz' ? '📍 Joylashuv aniqlanmoqda...' : l === 'en' ? '📍 Getting location...' : '📍 Определяем локацию...');
  navigator.geolocation.getCurrentPosition(
    (pos) => {
      const link = `https://maps.google.com/?q=${pos.coords.latitude.toFixed(6)},${pos.coords.longitude.toFixed(6)}`;
      const inp = document.getElementById('chkAddrInp');
      if (inp) {
        const prev = inp.value.replace(/https:\/\/maps\.google\.com\/\?q=[0-9.,-]+/g, '').trim();
        inp.value = prev ? `${prev} | ${link}` : link;
        state.customerProfile.address = inp.value;
      }
      showToast(l === 'uz' ? '✅ Lokatsiya biriktirildi!' : l === 'en' ? '✅ Location attached!' : '✅ Локация прикреплена!');
    },
    () => showToast(l === 'uz' ? '❌ GPS ruxsat berilmadi' : l === 'en' ? '❌ GPS permission denied' : '❌ Нет доступа к GPS'),
    { enableHighAccuracy: true, timeout: 10000 }
  );
}

function renderCheckoutModalBody() {
  const l = state.lang || 'ru', cur = t('currency'), items = state.pendingCheckoutItems || [];
  const totalQty = items.reduce((s, x) => s + Math.max(1, Number(x.qty) || 1), 0);
  const totalSum = items.reduce((s, x) => s + (Number(x.price) || 0) * Math.max(1, Number(x.qty) || 1), 0);
  const unit = getMixedUnitLabel(items, l), prof = state.customerProfile;
  if (!prof.branchId || !SAMARKAND_BRANCHES.some(b => b.id === prof.branchId)) {
    prof.branchId = SAMARKAND_BRANCHES[0].id; prof.branchName = SAMARKAND_BRANCHES[0].name;
  }
  const showSaved = hasValidCustomerProfile() && !state.checkoutEditingProfile;
  const isDeliv = (prof.delivery || 'delivery') !== 'pickup';

  const L = {
    ru: {
      summary: `Товаров: ${totalQty} ${unit} • Итого: ${totalSum.toLocaleString('ru-RU')} ${cur}`,
      savedTitle: 'Ваши сохранённые данные:', editBtn: '✏️ Изменить',
      nameLbl: 'Имя и фамилия *', namePh: 'Иван Иванов', phoneLbl: 'Телефон *',
      delivLbl: 'Способ получения', deliv: '🚚 Доставка', pickup: '🏪 Самовывоз (Магазин)',
      pickBranchLbl: 'Выберите филиал (Самарканд) *', checkMap: '🗺 На карте ↗', gpsBtn: '📍 Моя локация',
      addrLbl: 'Адрес доставки *', addrPh: 'Район, улица, дом, ориентир...',
      noteLbl: 'Комментарий к заказу (необязательно)', notePh: 'Например: позвонить перед доставкой',
      siteCardHint: '💳 После подтверждения откроется окно оплаты по карте'
    },
    uz: {
      summary: `Jami: ${totalQty} ${unit} • Summa: ${totalSum.toLocaleString('ru-RU')} ${cur}`,
      savedTitle: 'Saqlangan ma’lumotlaringiz:', editBtn: '✏️ O‘zgartirish',
      nameLbl: 'Ism va familiya *', namePh: 'Ali Valiyev', phoneLbl: 'Telefon raqami *',
      delivLbl: 'Olish usuli', deliv: '🚚 Yetkazib berish', pickup: '🏪 Do‘kondan olib ketish',
      pickBranchLbl: 'Filialni tanlang (Samarqand) *', checkMap: '🗺 Kartadan tekshirish ↗', gpsBtn: '📍 Mening lokatsiyam',
      addrLbl: 'Yetkazib berish manzili *', addrPh: 'Tuman, ko‘cha, uy, mo‘ljal...',
      noteLbl: 'Buyurtma uchun izoh (ixtiyoriy)', notePh: 'Masalan: yetkazishdan oldin qo‘ng‘iroq qiling',
      siteCardHint: '💳 Tasdiqlagandan so‘ng karta orqali to‘lov oynasi ochiladi'
    },
    en: {
      summary: `Total: ${totalQty} ${unit} • Sum: ${totalSum.toLocaleString('ru-RU')} ${cur}`,
      savedTitle: 'Your saved contact details:', editBtn: '✏️ Edit',
      nameLbl: 'Full Name *', namePh: 'John Doe', phoneLbl: 'Phone Number *',
      delivLbl: 'Delivery Method', deliv: '🚚 Delivery', pickup: '🏪 Store Pickup',
      pickBranchLbl: 'Select Store Branch (Samarkand) *', checkMap: '🗺 Check on Map ↗', gpsBtn: '📍 My GPS',
      addrLbl: 'Delivery Address *', addrPh: 'District, street, house, landmark...',
      noteLbl: 'Order Note (optional)', notePh: 'E.g.: call before delivery',
      siteCardHint: '💳 Card payment window will open after confirmation'
    }
  }[l];

  const bodyEl = document.getElementById('chkModalBody');
  if (!bodyEl) return;
  const isSiteCardDeliv = state.settings?.payment_mode === 'site_card' && isDeliv;
  bodyEl.innerHTML = `
    <div style="padding:10px 12px;border-radius:12px;background:var(--bg-surface-alt);font-size:13px;font-weight:700;color:var(--accent-gold);">🛍 ${L.summary}</div>
    ${isSiteCardDeliv ? `<div style="font-size:12px;color:var(--text-secondary);padding:6px 10px;border-radius:10px;background:var(--accent-gold-soft);">${L.siteCardHint}</div>` : ''}
    ${showSaved ? `
      <div class="chk-saved-card">
        <div style="font-size:13px;line-height:1.45;"><div style="font-size:11px;color:var(--text-muted);font-weight:600;">${L.savedTitle}</div><div><strong>👤 ${escapeHtml(prof.name)}</strong></div><div>📞 ${escapeHtml(prof.phone)}</div></div>
        <button type="button" class="btn-mini" onclick="enableCheckoutProfileEdit()">${L.editBtn}</button>
      </div>` : `
      <div class="form-group"><label class="form-label">${L.nameLbl}</label><input type="text" id="chkNameInp" class="form-input" value="${escapeHtml(prof.name || '')}" placeholder="${L.namePh}" /></div>
      <div class="form-group"><label class="form-label">${L.phoneLbl}</label><input type="tel" id="chkPhoneInp" class="form-input" value="${escapeHtml(prof.phone || '+998 ')}" placeholder="+998 90 123 45 67" /></div>`}
    <div class="form-group"><label class="form-label">${L.delivLbl}</label><div class="chk-delivery-tabs"><button type="button" class="chk-deliv-btn ${isDeliv ? 'active' : ''}" onclick="setCheckoutDelivery('delivery')">${L.deliv}</button><button type="button" class="chk-deliv-btn ${!isDeliv ? 'active' : ''}" onclick="setCheckoutDelivery('pickup')">${L.pickup}</button></div></div>
    ${isDeliv ? `
      <div class="form-group">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;flex-wrap:wrap;"><label class="form-label">${L.addrLbl}</label><div style="display:flex;gap:6px;flex-wrap:wrap;"><button type="button" class="chk-map-btn" onclick="detectGpsLocationForCheckout()">${L.gpsBtn}</button><button type="button" class="chk-map-btn" onclick="checkTypedAddressOnMap()">${L.checkMap}</button></div></div>
        <input type="text" id="chkAddrInp" class="form-input" value="${escapeHtml(prof.address || '')}" placeholder="${L.addrPh}" />
      </div>` : `
      <div class="form-group"><label class="form-label">${L.pickBranchLbl}</label><div class="chk-branch-list">${SAMARKAND_BRANCHES.map(br => `
        <div class="chk-branch-card ${prof.branchId === br.id ? 'active' : ''}" onclick="selectCheckoutBranch('${br.id}')">
          <div style="display:flex;align-items:center;gap:8px;font-size:13px;font-weight:700;"><span>${prof.branchId === br.id ? '🔘' : '⚪'}</span><span>📍 ${escapeHtml(br.name)}</span></div>
          <a href="${br.mapUrl}" target="_blank" class="chk-map-btn" onclick="event.stopPropagation();">${L.checkMap}</a>
        </div>`).join('')}</div></div>`}
    <div class="form-group"><label class="form-label">${L.noteLbl}</label><input type="text" id="chkNoteInp" class="form-input" placeholder="${L.notePh}" /></div>
    <div id="chkErrMsg" style="color:var(--danger);font-size:12.5px;font-weight:700;display:none;"></div>`;
}

function checkoutCheckedCartItems() {
  const checked = (state.cart || []).filter(x => x.checked !== false);
  if (!checked.length) { showToast(getCartText().pickSizeAndQty); return; }
  openCheckoutForItems(checked, true);
}

function submitTelegramOrder() {
  const p = state.activeDetailProduct, L = getCartText();
  if (!p) return;
  if (isUnsizedAccessory(p)) { const it = buildUnsizedAccessoryItem(p); if (it) openCheckoutForItems([it], false); return; }
  if (state.detailCombos.length > 0) { openCheckoutForItems(state.detailCombos, false); return; }
  const cols = getProductColorsFor(p);
  if (cols.length > 0 && !state.selectedColor) { showToast(L.pickColorFirst); return; }
  if (!state.selectedSize) { showToast(L.pickSizeAndQty); return; }
  openCheckoutForItems([{
    productId: p.id, product: p, productType: getProductMeta(p).product_type, title: getLoc(p, 'name'),
    article: p.article || '', price: Number(p.price) || 0, image: getExactColorPhotoUrl(p, state.selectedColorId, state.selectedColor),
    colorId: state.selectedColorId || null, colorName: state.selectedColor || '', size: String(state.selectedSize), qty: 1
  }], false);
}

async function finalizeCheckoutOrder() {
  const l = state.lang || 'ru', prof = { ...state.customerProfile };
  const nameInp = document.getElementById('chkNameInp'), phoneInp = document.getElementById('chkPhoneInp'), addrInp = document.getElementById('chkAddrInp'), noteInp = document.getElementById('chkNoteInp');
  if (nameInp) prof.name = nameInp.value.trim();
  if (phoneInp) prof.phone = phoneInp.value.trim();
  if (addrInp) prof.address = addrInp.value.trim();
  const custNote = noteInp ? noteInp.value.trim() : '';

  const isDeliv = (prof.delivery || 'delivery') !== 'pickup';
  const br = SAMARKAND_BRANCHES.find(b => b.id === prof.branchId) || SAMARKAND_BRANCHES[0];
  const finalAddr = isDeliv ? prof.address : `Филиал: ${br.name}`;
  const delivRu = isDeliv ? 'Доставка' : `Самовывоз (${br.name})`;
  const errEl = document.getElementById('chkErrMsg');

  if (!prof.name || !/^(998)?\d{9}$/.test((prof.phone || '').replace(/\D/g, ''))) {
    if (errEl) { errEl.style.display = 'block'; errEl.textContent = l === 'uz' ? 'Ism familiya va telefon raqamini (+998...) kiriting!' : l === 'en' ? 'Enter full name and phone (+998...)!' : 'Введите имя, фамилию и телефон (+998...)!'; }
    return;
  }
  if (isDeliv && !prof.address) {
    if (errEl) { errEl.style.display = 'block'; errEl.textContent = l === 'uz' ? 'Yetkazib berish manzilini kiriting!' : l === 'en' ? 'Enter delivery address!' : 'Укажите адрес доставки!'; }
    return;
  }
  if (errEl) errEl.style.display = 'none';
  saveCustomerProfile(prof);
  state.myOrdersPhone = prof.phone; localStorage.setItem('cabani_my_orders_phone', prof.phone);

  const items = state.pendingCheckoutItems || [], fromCart = state.pendingCheckoutFromCart;
  if (!items.length || state.submittingOrder) return;
  state.submittingOrder = true;
  const isDemo = items.every(it => String(it.productId).startsWith('demo-'));
  const useSiteCard = state.settings?.payment_mode === 'site_card' && isDeliv && !isDemo;
  const btn = document.getElementById('chkSubmitBtn'); if (btn) btn.disabled = true;

  try {
    let createdAccessToken = null;
    if (!isDemo) {
      syncVariantsFromProductsJson();
      const orderRows = items.filter(it => !String(it.productId).startsWith('demo-')).map(it => {
        const p = it.product || getSourceProducts().find(x => x.id === it.productId) || (state.allProducts || []).find(x => x.id === it.productId);
        const ruTitle = p ? (p.name_ru || p.name_uz || p.name_en || 'CABANI') : (it.title || 'CABANI');
        const ruColor = getRussianColorName(p, it.colorId, it.colorName);
        const unsized = p ? isUnsizedAccessory(p) : isNoSizeToken(it.size);
        const vars = getVariantsFor(it.productId, it.colorId);
        const mv = unsized ? (vars.find(v => isNoSizeToken(v.size)) || vars[0] || null) : (vars.find(v => String(v.size) === String(it.size)) || null);
        const szTok = unsized ? ONE_SIZE_TOKEN : String(it.size || '');
        return {
          product_id: String(it.productId || ''), product_name: ruTitle, article: it.article || p?.article || '',
          selected_size: ruColor ? `${szTok} | ${ruColor}` : szTok, color_id: String(it.colorId || ''),
          variant_id: String(mv?.id || ''), color_name: ruColor || '', qty: Math.max(1, Number(it.qty) || 1),
          price: Number(it.price) || 0, source: 'online', device_id: getCustomerCanonicalThreadId(),
          customer_name: prof.name, customer_phone: prof.phone, customer_address: finalAddr,
          delivery_method: isDeliv ? 'delivery' : 'pickup', customer_note: custNote || '',
          status: useSiteCard ? 'awaiting_payment' : 'new',
          payment_status: useSiteCard ? 'unpaid' : 'telegram'
        };
      });
      const rpcRes = await db.rpc('create_customer_order', { p_orders: orderRows });
      if (rpcRes.error || !rpcRes.data?.ok) {
        if (errEl) { errEl.style.display = 'block'; errEl.textContent = l === 'uz' ? '❌ Buyurtma saqlanmadi. Qoldiqni tekshirib, qayta urinib ko‘ring.' : l === 'en' ? '❌ Order not saved. Check stock and retry.' : '❌ Заказ не сохранён. Проверьте наличие и повторите.'; }
        console.error('create_customer_order:', rpcRes.error || rpcRes.data);
        return;
      }
      const ids = rpcRes.data.ids || [];
      createdAccessToken = rpcRes.data.access_token || rpcRes.data.token || rpcRes.data.order_group_id || ids[0] || null;

      if (useSiteCard && createdAccessToken) {
        localStorage.setItem('cabani_active_pay_token', String(createdAccessToken));
        state.activePayToken = String(createdAccessToken);
        if (fromCart) {
          const orderedKeys = new Set(items.map(x => x.key).filter(Boolean));
          state.cart = (state.cart || []).filter(c => !orderedKeys.has(c.key));
          saveCartToStorage();
        }
        closeCheckoutModal();
        if (fromCart) closeCabaniCartModal();
        await openPaymentModal(String(createdAccessToken));
        return;
      }
      items.forEach((it, idx) => {
        const ci = it.key ? state.cart.find(c => c.key === it.key) : null;
        if (ci) { if (ids[idx]) ci.lastOrderId = ids[idx]; ci.orderStatus = 'new'; ci.adminNote = ''; }
      });
      persistCartAndSaved90d();
    }

    const groupMap = new Map();
    let grandQty = 0, grandSum = 0;
    items.forEach(it => {
      const p = it.product || getSourceProducts().find(x => x.id === it.productId) || (state.allProducts || []).find(x => x.id === it.productId);
      const ruTitle = p ? (p.name_ru || p.name_uz || p.name_en || 'CABANI SHOES') : 'CABANI SHOES';
      const ruColor = getRussianColorName(p, it.colorId, it.colorName);
      const photoUrl = getExactColorPhotoUrl(p, it.colorId, it.colorName) || it.image || '';
      const unitPrice = Number(it.price) || 0, qty = Math.max(1, Number(it.qty) || 1);
      const unsized = p ? isUnsizedAccessory(p) : isNoSizeToken(it.size), ruUnit = getUnitLabel(p || it.productType, 'ru');
      const gk = `${it.productId}__${(it.colorId || ruColor || 'def').toLowerCase()}`;
      if (!groupMap.has(gk)) groupMap.set(gk, { ruTitle, article: it.article || p?.article || '', ruColor, photoUrl, unitPrice, isUnsized: unsized, ruUnit, sizes: {}, groupQty: 0, groupSum: 0 });
      const g = groupMap.get(gk);
      if (!unsized) g.sizes[String(it.size)] = (g.sizes[String(it.size)] || 0) + qty;
      g.groupQty += qty; g.groupSum += unitPrice * qty; grandQty += qty; grandSum += unitPrice * qty;
    });
    const groups = Array.from(groupMap.values()).map((g, idx) => ({ ...g, index: idx + 1, specLine: g.isUnsized ? `Кол-во: ${g.groupQty} ${g.ruUnit}` : `Разм: ${Object.entries(g.sizes).sort((a, b) => Number(a[0]) - Number(b[0])).map(([s, q]) => `${s} (${q}x)`).join(', ')}` }));
    const clientLang = l === 'uz' ? "O'zbekcha (UZ)" : l === 'en' ? 'English (EN)' : 'Русский (RU)';
    const footer = [`Язык клиента: ${clientLang}`, `Клиент: ${prof.name}`, `Тел: ${prof.phone}`, `Получение: ${delivRu}`, `Адрес: ${finalAddr}`, custNote ? `Комментарий: ${custNote}` : '', `ИТОГО К ОПЛАТЕ: ${grandQty} ${getMixedUnitLabel(items, 'ru')} = ${grandSum.toLocaleString('ru-RU')} сум`].filter(Boolean).join('\n');
    if (!isDemo) {
      const botHtml = `<b>Заказ CABANI SHOES:</b>\n\n` + groups.map(g => `<b>${g.index}) ${escapeHtml(g.ruTitle)}</b>${g.article ? ` (${escapeHtml(g.article)})` : ''}\n${g.ruColor ? `Цвет: <b>${escapeHtml(g.ruColor)}</b>\n` : ''}<b>${escapeHtml(g.specLine)}</b>\nЦена: ${g.unitPrice.toLocaleString('ru-RU')} x ${g.groupQty} = <b>${g.groupSum.toLocaleString('ru-RU')} сум</b>`).join('\n\n') + `\n\n` + escapeHtml(footer);
      db.rpc('send_telegram_order_album', { p_photos: groups.map(g => g.photoUrl).filter(Boolean), p_caption: botHtml }).then(() => {}, () => {});
    }
    const buildMsg = (maxL) => `Заказ CABANI SHOES:\n\n` + groups.map(g => [`${g.index}) ${maxL && g.ruTitle.length > maxL ? g.ruTitle.slice(0, maxL) + '..' : g.ruTitle}${g.article ? ` (${g.article})` : ''}`, g.photoUrl ? `Фото: ${g.photoUrl}` : '', g.ruColor ? `Цвет: ${g.ruColor}` : '', g.specLine, `Цена: ${g.unitPrice.toLocaleString('ru-RU')} x ${g.groupQty} = ${g.groupSum.toLocaleString('ru-RU')} сум`].filter(Boolean).join('\n')).join('\n\n') + `\n\n${footer}`;
    let msg = buildMsg(40); if (encodeURIComponent(msg).length > 1880) msg = buildMsg(18);
    closeCheckoutModal(); if (fromCart) closeCabaniCartModal();
    if (!isDemo) showToast(l === 'uz' ? '✅ Buyurtma saqlandi! Telegram ochilmoqda...' : l === 'en' ? '✅ Order saved! Opening Telegram...' : '✅ Заказ сохранён! Открываем Telegram...');
    if (isDemo) { showToast(l === 'uz' ? 'Demo rejim: buyurtma yuborilmadi' : l === 'en' ? 'Demo mode: order not sent' : 'Демо-режим: заказ не отправлен'); return; }
    const tgUrl = `https://t.me/${(state.settings.admin_telegram || 'cabanishoesuz').replace(/^@+/, '').trim() || 'cabanishoesuz'}?text=${encodeURIComponent(msg)}`;
    const w = window.open(tgUrl, '_blank'); if (!w) window.location.href = tgUrl;
  } finally { state.submittingOrder = false; if (btn) btn.disabled = false; }
}

// ================= FLEXIBLE PAYMENT MODAL (SITE CARD) =================
async function openPaymentModal(accessToken) {
  const token = String(accessToken || state.activePayToken || localStorage.getItem('cabani_active_pay_token') || '').trim();
  if (!token) return;
  state.activePayToken = token;
  state.payStep = 'info';
  state.payReceiptFile = null;
  try {
    const { data, error } = await db.rpc('customer_get_order_group_by_token', { p_access_token: token });
    if (error || !data) {
      localStorage.removeItem('cabani_active_pay_token');
      state.activePayToken = null;
      showToast('❌ ' + (error?.message || 'Order not found'));
      return;
    }
    const rows = Array.isArray(data) ? data : (Array.isArray(data.items) ? data.items : [data]);
    const totalSum = Number(data.total_amount) || rows.reduce((s, r) => s + (Number(r.price) || 0) * Math.max(1, Number(r.qty) || 1), 0);
    state.activePayOrderGroup = {
      accessToken: token, rows, totalSum,
      status: data.status || rows[0]?.status || 'awaiting_payment',
      paymentStatus: data.payment_status || rows[0]?.payment_status || 'unpaid',
      cardNumber: data.payment_card_number || state.settings?.payment_card_number || '',
      cardHolder: data.payment_card_holder || state.settings?.payment_card_holder || '',
      adminNote: data.payment_note || state.settings?.payment_note || ''
    };
  } catch (e) { showToast('❌ ' + (e.message || 'Error')); return; }

  state.payStep = 'info'; state.payReceiptFile = null;
  const oldBody = document.getElementById('payModalBody'); if (oldBody) oldBody.innerHTML = '';
  document.getElementById('overlay')?.classList.add('open');
  document.getElementById('cabaniPaymentModal')?.classList.add('open');
  renderPaymentModalUI();
}

function renderPaymentModalUI() {
  const g = state.activePayOrderGroup, body = document.getElementById('payModalBody');
  if (!g || !body) return;
  const l = state.lang || 'ru', tx = (uz, ru, en) => l === 'uz' ? uz : l === 'en' ? en : ru;
  const note = document.getElementById('payCustomerNote')?.value || '';
  const acc = String(g.cardNumber || '').replace(/\s+/g, '');
  const tel = String(state.settings?.payment_phone || '').replace(/[^\d+]/g, '');
  const receipt = state.payStep === 'receipt', file = state.payReceiptFile;
  const accLabel = acc.length === 20 ? tx('Bank hisob raqami', 'Расчётный счёт', 'Bank account') : tx('Karta raqami', 'Номер карты', 'Card number');
  body.innerHTML = `
    <div class="form-group"><div class="form-label">${accLabel}</div><strong id="payCardNumber">${escapeHtml(g.cardNumber || '—')}</strong>
      <button type="button" class="btn-mini" onclick="copyPaymentField('card')">📋 ${tx('Nusxalash', 'Копировать', 'Copy')}</button></div>
    ${g.cardHolder ? `<div id="payCardHolder">👤 ${escapeHtml(g.cardHolder)}</div>` : ''}
    <div class="form-group"><div class="form-label">${tx('To‘lov summasi', 'Сумма к оплате', 'Amount due')}</div><strong id="payExactAmount">${escapeHtml(formatPrice(g.totalSum))}</strong>
      <button type="button" class="btn-mini" onclick="copyPaymentField('amount')">📋</button></div>
    ${g.adminNote ? `<div id="payAdminNote" class="form-hint">${escapeHtml(g.adminNote)}</div>` : ''}
    <ol class="form-hint"><li>${tx('Summani yuqoridagi raqamga o‘tkazing.', 'Переведите сумму на реквизиты выше.', 'Transfer the amount to the details above.')}</li>
      <li>${tx('Chek rasmi yoki PDF faylini yuklang.', 'Загрузите скриншот или PDF чека.', 'Upload a receipt screenshot or PDF.')}</li>
      <li>${tx('Admin tekshirib tasdiqlaydi.', 'Админ проверит и подтвердит.', 'An admin will verify it.')}</li></ol>
    ${receipt ? `<div id="payReceiptZone" class="form-group">
      <input type="file" id="payReceiptInput" class="form-input" accept="image/jpeg,image/png,image/webp,application/pdf" onchange="handleReceiptFileSelected(this.files[0])">
      <div class="form-hint" id="payFileName">${file ? '📎 ' + escapeHtml(file.name) : ''}</div>
      <textarea id="payCustomerNote" class="form-textarea" maxlength="500" placeholder="${tx('Izoh (ixtiyoriy)', 'Комментарий (необязательно)', 'Note (optional)')}">${escapeHtml(note)}</textarea>
      <button type="button" id="paySendBtn" class="btn-primary" onclick="submitPaymentReceipt()">${tx('Chekni yuborish', 'Отправить чек', 'Send receipt')}</button></div>`
    : `<button type="button" id="payPaidConfirmBtn" class="btn-primary" onclick="showReceiptUploadStep()">${tx('To‘lov qildim', 'Я оплатил', 'I have paid')}</button>`}
    <div class="order-cta-bar">
      <button type="button" class="btn-outline" onclick="openChatWithOrderContext(state.activePayToken)">💬 ${tx('Adminga yozish', 'Написать админу', 'Message admin')}</button>
      ${tel ? `<a class="btn-outline" href="tel:${tel}">📞 ${tx('Qo‘ng‘iroq qilish', 'Позвонить', 'Call')}</a>` : ''}</div>`;
}

async function copyPaymentField(field) {
  const g = state.activePayOrderGroup; if (!g) return;
  const val = field === 'amount' ? String(Math.round(g.totalSum)) : String(g.cardNumber || '').replace(/\s+/g, '');
  if (!val) return;
  try { await navigator.clipboard.writeText(val); } catch (_) {}
  const l = state.lang || 'ru';
  showToast(l === 'uz' ? `✅ Nusxalandi: ${val}` : l === 'en' ? `✅ Copied: ${val}` : `✅ Скопировано: ${val}`);
}

function showReceiptUploadStep() {
  state.payStep = 'receipt';
  renderPaymentModalUI();
  document.getElementById('payReceiptInput')?.focus?.();
}

function handleReceiptFileSelected(file) {
  if (!file) return;
  const l = state.lang || 'ru';
  const okType = /^(image\/(jpeg|png|webp)|application\/pdf)$/.test(file.type) || /\.(jpe?g|png|webp|pdf)$/i.test(file.name || '');
  if (!okType || file.size > 10 * 1024 * 1024) {
    showToast(l === 'uz' ? '❌ Faqat JPG, PNG, WEBP yoki PDF, 10 MB gacha' : l === 'en' ? '❌ JPG, PNG, WEBP or PDF up to 10 MB' : '❌ Только JPG, PNG, WEBP или PDF до 10 МБ');
    return;
  }
  state.payReceiptFile = file;
  const el = document.getElementById('payFileName'); if (el) el.textContent = '📎 ' + file.name;
}

async function submitPaymentReceipt() {
  const file = state.payReceiptFile, token = state.activePayToken, l = state.lang || 'ru';
  if (state.sendingReceipt || !token) return;
  if (!file) { showToast(l === 'uz' ? 'Avval chek faylini tanlang' : l === 'en' ? 'Choose a receipt file first' : 'Сначала выберите файл чека'); return; }
  state.sendingReceipt = true;
  const btn = document.getElementById('paySendBtn'); if (btn) btn.disabled = true;
  const note = (document.getElementById('payCustomerNote')?.value || '').trim();
  showToast(l === 'uz' ? '⏳ Chek yuklanmoqda...' : l === 'en' ? '⏳ Uploading receipt...' : '⏳ Загрузка чека...');
  try {
    const isPdf = file.type === 'application/pdf' || /\.pdf$/i.test(file.name || '');
    const blob = isPdf ? file : await compressImageFile(file);
    const url = await uploadMediaSmart(blob, 'receipts', isPdf ? 'application/pdf' : (blob.type || file.type));
    const { data, error } = await db.rpc('customer_submit_receipt', { p_access_token: token, p_receipt_url: url });
    if (error || data?.ok === false) throw new Error(error?.message || data?.error || 'Submit failed');
    if (note) {
      try { await pushAutomatedChatNotice(getCustomerCanonicalThreadId(), 'customer', state.customerProfile?.name || 'Mijoz', `📝 Mijoz talabi (to‘lov): ${note}`, { type: 'order_inquiry', orderToken: token, title: 'Mijoz talabi (to‘lov)' }); }
      catch (e) { console.warn('Payment note:', e); }
    }
    localStorage.removeItem('cabani_active_pay_token');
    state.activePayToken = null; state.activePayOrderGroup = null; state.payReceiptFile = null;
    const body = document.getElementById('payModalBody'); if (body) body.innerHTML = '';
    document.getElementById('cabaniPaymentModal')?.classList.remove('open');
    document.getElementById('overlay')?.classList.remove('open');
    showToast(l === 'uz' ? '✅ Chek yuborildi! Admin tekshiradi.' : l === 'en' ? '✅ Receipt sent! Admin will check it.' : '✅ Чек отправлен! Админ проверит.');
    openMyOrdersModal();
  } catch (e) {
    console.error(e);
    showToast(l === 'uz' ? '❌ Yuborilmadi, qayta urinib ko‘ring' : l === 'en' ? '❌ Not sent, please retry' : '❌ Не отправлено, повторите');
  } finally { state.sendingReceipt = false; if (btn) btn.disabled = false; }
}

async function cancelUnpaidOrder(accessToken) {
  const token = String(accessToken || state.activePayToken || '');
  if (!token) return;
  const l = state.lang || 'ru';
  if (!confirm(l === 'uz' ? 'To‘lanmagan buyurtmani bekor qilib mahsulotlarni savatga qaytarasizmi?' : l === 'en' ? 'Cancel unpaid order and return items to cart?' : 'Отменить неоплаченный заказ и вернуть товары в корзину?')) return;
  try {
    const { data, error } = await db.rpc('customer_cancel_unpaid_order', { p_access_token: token });
    if (error || (data && data.ok === false)) throw new Error(error?.message || data?.error || 'Cancel failed');
    const returned = Array.isArray(data?.items) ? data.items : (state.activePayOrderGroup?.rows || []);
    returned.forEach(it => {
      const pId = it.product_id || it.productId;
      const p = getSourceProducts().find(x => x.id === pId) || (state.allProducts || []).find(x => x.id === pId);
      const sz = String(it.selected_size || it.size || ONE_SIZE_TOKEN).split('|')[0].trim();
      const key = `${pId}__${it.color_id || it.color_name || 'default'}__${sz}`;
      if (!state.cart.some(c => c.key === key)) {
        state.cart.unshift({
          key, productId: pId, productType: p ? getProductMeta(p).product_type : (isNoSizeToken(sz) ? 'accessory' : 'shoes'),
          title: it.product_name || (p ? getLoc(p, 'name') : 'CABANI'), article: it.article || p?.article || '',
          price: Number(it.price) || Number(p?.price) || 0, image: getExactColorPhotoUrl(p, it.color_id, it.color_name),
          colorId: it.color_id || null, colorName: it.color_name || '', colorHex: '#111111',
          size: sz, qty: Math.max(1, Number(it.qty) || 1), maxQty: 50, checked: true, addedAt: Date.now()
        });
      }
    });
    saveCartToStorage();
    localStorage.removeItem('cabani_active_pay_token');
    state.activePayToken = null; state.activePayOrderGroup = null;
    document.getElementById('cabaniPaymentModal')?.classList.remove('open');
    document.getElementById('overlay')?.classList.remove('open');
    showToast(l === 'uz' ? 'Buyurtma bekor qilindi — mahsulotlar savatga qaytarildi' : l === 'en' ? 'Order cancelled — items restored to cart' : 'Заказ отменён — товары возвращены в корзину');
  } catch (e) { showToast('❌ ' + (e.message || 'Error')); }
}

function openChatWithOrderContext(orderToken) {
  const grp = groupOrdersForCustomer(state.myOrders).find(g => String(g.accessToken) === String(orderToken));
  const l = state.lang || 'ru';
  closeMyOrdersModal();
  document.getElementById('cabaniPaymentModal')?.classList.remove('open');
  if (grp) {
    const st = getMyOrderStatusMeta(grp.status, grp.paymentStatus);
    const first = grp.items[0] || {};
    const p = getSourceProducts().find(x => x.id === first.product_id) || (state.allProducts || []).find(x => x.id === first.product_id);
    openCustomerChatModal({
      type: 'order_inquiry',
      orderToken: grp.accessToken,
      statusText: st.txt,
      totalSum: grp.totalSum,
      title: l === 'uz' ? `Buyurtma (${grp.items.length} ta) • ${st.txt}` : l === 'en' ? `Order (${grp.items.length} items) • ${st.txt}` : `Заказ (${grp.items.length} поз.) • ${st.txt}`,
      title_uz: `Buyurtma (${grp.items.length} ta) • ${st.txt}`,
      price: grp.totalSum,
      photo: getExactColorPhotoUrl(p, first.color_id, first.color_name)
    });
  } else {
    openCustomerChatModal(null);
  }
}

// ============================================================================
// CABANI SHOES — 3_mijoz_client.js (v5 Clean Architecture — 13-BLOK)
// ============================================================================

// ================= «TRY THE LOOK» (OUTFIT BUILDER) =================
function getActiveTryLooks() {
  return (Array.isArray(state.tryLooks) ? state.tryLooks : []).filter(lk => lk && lk.is_active !== false);
}

function renderTryLookEntry() {
  const sec = document.getElementById('tryLookEntrySection');
  if (!sec) return;
  const enabled = FEATURES.tryon && state.settings?.try_look_enabled === true;
  sec.style.display = enabled ? 'flex' : 'none';
}

function normalizeTryLookSlot(rawItem, slotFallback) {
  if (!rawItem) return null;
  const pid = typeof rawItem === 'string' ? rawItem : (rawItem.product_id || rawItem.productId || rawItem.id || '');
  const p = pid ? (getSourceProducts().find(x => x.id === pid) || (state.allProducts || []).find(x => x.id === pid)) : null;
  const rawSlot = String((typeof rawItem === 'object' ? (rawItem.slot || rawItem.role || rawItem.type) : '') || slotFallback || 'accessory').toLowerCase();
  let slot = 'accessory';
  if (/shoe|foot|boot|sneak|tufl|kross|poyab/.test(rawSlot)) slot = 'shoes';
  else if (/cloth|wear|coat|shirt|suit|pant|jean|jacket|kiyim|kurtka|shim|ko‘ylak|koylak/.test(rawSlot)) slot = 'clothing';
  else if (/belt|kamar|ремен/.test(rawSlot)) slot = 'belt';
  else if (/bag|sumka|рюкзак|портфел/.test(rawSlot)) slot = 'bag';
  else if (/wallet|hamyon|кошел|портмоне/.test(rawSlot)) slot = 'wallet';
  else if (/perfum|parf|atir|духи/.test(rawSlot)) slot = 'perfume';

  const colorId = typeof rawItem === 'object' ? (rawItem.color_id || rawItem.colorId || null) : null;
  const colorName = typeof rawItem === 'object' ? (rawItem.color_name || rawItem.colorName || '') : '';
  const size = typeof rawItem === 'object' ? (rawItem.size || '') : '';
  const image = (typeof rawItem === 'object' ? (rawItem.image || rawItem.image_url || rawItem.photo) : '') || (p ? getExactColorPhotoUrl(p, colorId, colorName) : '');
  const title = (p ? getLoc(p, 'name') : '') || (typeof rawItem === 'object' ? (rawItem[`title_${state.lang}`] || rawItem.title || rawItem.name || '') : 'CABANI');
  const price = Number(p?.price ?? (typeof rawItem === 'object' ? rawItem.price : 0)) || 0;
  const isClothing = slot === 'clothing';
  const isCustomOnly = !p && (typeof rawItem === 'object' && (rawItem.image || rawItem.image_url || rawItem.title));
  if (!p && !isCustomOnly) return null;

  return {
    productId: p ? p.id : (pid || `custom_${slot}_${Math.random().toString(36).slice(2, 6)}`),
    isCustomOnly,
    product: p || null,
    slot,
    colorId,
    colorName,
    size,
    image,
    title,
    price,
    article: p?.article || (typeof rawItem === 'object' ? rawItem.article || '' : ''),
    productType: p ? getProductMeta(p).product_type : (isClothing ? 'clothing' : (slot === 'shoes' ? 'shoes' : 'accessory'))
  };
}

function normalizeTryLookRecord(look) {
  if (!look) return null;
  const items = [];
  if (Array.isArray(look.items) && look.items.length) {
    look.items.forEach(it => { const n = normalizeTryLookSlot(it); if (n) items.push(n); });
  } else {
    const colPairs = [
      ['shoe_id', 'shoes'], ['shoes_id', 'shoes'], ['belt_id', 'belt'],
      ['bag_id', 'bag'], ['wallet_id', 'wallet'], ['perfume_id', 'perfume'], ['clothing_id', 'clothing']
    ];
    colPairs.forEach(([key, sl]) => { if (look[key]) { const n = normalizeTryLookSlot(look[key], sl); if (n) items.push(n); } });
    if (look.clothing_image && !items.some(i => i.slot === 'clothing')) {
      items.push({
        productId: look.clothing_id || `cloth_${look.id}`, isCustomOnly: !look.clothing_id,
        product: null, slot: 'clothing', colorId: null, colorName: '', size: '',
        image: look.clothing_image, title: look.clothing_title || (state.lang === 'uz' ? 'Kiyim' : state.lang === 'en' ? 'Apparel' : 'Одежда'),
        price: Number(look.clothing_price) || 0, article: '', productType: 'clothing'
      });
    }
    if (Array.isArray(look.product_ids)) {
      look.product_ids.forEach(pid => {
        if (!items.some(x => x.productId === pid)) { const n = normalizeTryLookSlot(pid); if (n) items.push(n); }
      });
    }
  }
  return {
    id: look.id,
    gender: String(look.gender || 'men').toLowerCase(),
    categoryId: look.category_id || look.categoryId || 'all',
    title: getLoc(look, 'title') || getLoc(look, 'name') || look.title || look.name || 'CABANI Look',
    desc: getLoc(look, 'desc') || look.description || '',
    coverImage: look.cover_image || look.image_url || items[0]?.image || '',
    discountPct: Number(look.discount_percent ?? state.settings?.bundle_discount_percent ?? 0) || 0,
    items
  };
}

function getFilteredNormalizedLooks() {
  const g = state.tryLookState.gender || 'all';
  const cat = state.tryLookState.categoryId || 'all';
  let list = getActiveTryLooks().map(normalizeTryLookRecord).filter(Boolean);
  if (g !== 'all') {
    const byG = list.filter(lk => lk.gender === g || lk.gender === 'unisex' || !lk.gender);
    if (byG.length) list = byG;
  }
  if (cat !== 'all') {
    const byC = list.filter(lk => String(lk.categoryId) === String(cat));
    if (byC.length) list = byC;
  }
  return list;
}

function openTryLookModal() {
  if (!FEATURES.tryon || state.settings?.try_look_enabled !== true) { renderTryLookEntry(); return; }
  closeAllOverlays();
  const list = getFilteredNormalizedLooks();
  if (!state.tryLookState.outfitId || !list.some(x => x.id === state.tryLookState.outfitId)) {
    state.tryLookState.outfitId = list[0]?.id || null;
  }
  document.getElementById('overlay')?.classList.add('open');
  document.getElementById('cabaniTryLookModal')?.classList.add('open');
  document.body.classList.add('no-scroll');
  renderTryLookModal();
}

function closeTryLookModal() {
  document.getElementById('cabaniTryLookModal')?.classList.remove('open');
  document.getElementById('overlay')?.classList.remove('open');
  if (!document.getElementById('productDetailModal')?.classList.contains('open') && !document.getElementById('adminPanel')?.classList.contains('open')) {
    document.body.classList.remove('no-scroll');
  }
}

function selectTryLookGender(g) {
  state.tryLookState.gender = g || 'men';
  state.tryLookState.outfitId = null;
  renderTryLookModal();
}

function selectTryLookCategory(catId) {
  state.tryLookState.categoryId = catId || 'all';
  state.tryLookState.outfitId = null;
  renderTryLookModal();
}

function selectTryLookOutfit(id) {
  state.tryLookState.outfitId = id;
  renderTryLookModal();
}

function renderTryLookModal() {
  const modal = document.getElementById('cabaniTryLookModal');
  if (!modal) return;
  const l = state.lang || 'ru', cur = t('currency');

  document.querySelectorAll('[data-tl-gender]').forEach(btn => {
    btn.classList.toggle('active', btn.getAttribute('data-tl-gender') === state.tryLookState.gender);
  });

  const catStrip = document.getElementById('tlCategoryStrip');
  if (catStrip) {
    const usedCats = new Set(getActiveTryLooks().map(x => x.category_id).filter(Boolean));
    const cats = state.categories.filter(c => usedCats.has(c.id));
    catStrip.innerHTML = `<button type="button" class="cat-pill ${state.tryLookState.categoryId === 'all' ? 'active' : ''}" onclick="selectTryLookCategory('all')">${t('all')}</button>` +
      cats.map(c => `<button type="button" class="cat-pill ${state.tryLookState.categoryId === c.id ? 'active' : ''}" onclick="selectTryLookCategory('${c.id}')">${escapeHtml(getLoc(c, 'name'))}</button>`).join('');
  }

  const list = getFilteredNormalizedLooks();
  const outfitStrip = document.getElementById('tlOutfitsStrip');
  if (outfitStrip) {
    outfitStrip.innerHTML = list.map(lk => `<button type="button" class="tl-outfit-pill ${lk.id === state.tryLookState.outfitId ? 'active' : ''}" onclick="selectTryLookOutfit('${escapeHtml(lk.id)}')">${lk.coverImage ? `<img src="${escapeHtml(lk.coverImage)}" alt="" />` : ''}<span>${escapeHtml(lk.title)}</span></button>`).join('');
  }

  let active = list.find(x => x.id === state.tryLookState.outfitId) || list[0] || null;
  if (active) state.tryLookState.outfitId = active.id;
  state.tryLookState.selectedItems = active ? active.items : [];

  const podium = document.getElementById('tryLookPodium');
  const clothSlot = document.getElementById('tlSlotClothing');
  const itemsList = document.getElementById('tlItemsList');
  const discBadge = document.getElementById('tlDiscountBadge');
  const totalEl = document.getElementById('tlTotalPrice');

  if (!active || !active.items.length) {
    if (podium) { podium.classList.remove('studio-mode'); podium.classList.add('solo-mode'); podium.innerHTML = `<div style="text-align:center;color:var(--text-muted);padding:32px 14px;">${l === 'uz' ? 'Hozircha obrazlar qo‘shilmagan.' : l === 'en' ? 'No outfits available yet.' : 'Образы пока не добавлены.'}</div>`; }
    if (clothSlot) clothSlot.style.display = 'none';
    if (itemsList) itemsList.innerHTML = '';
    if (discBadge) discBadge.style.display = 'none';
    if (totalEl) totalEl.textContent = '0 ' + cur;
    return;
  }

  const shoesItems = active.items.filter(i => i.slot === 'shoes');
  const clothItems = active.items.filter(i => i.slot === 'clothing');
  const accItems = active.items.filter(i => !['shoes', 'clothing'].includes(i.slot));
  const isSolo = shoesItems.length <= 1 && accItems.length === 0 && clothItems.length === 0;

  if (podium) {
    podium.classList.toggle('solo-mode', isSolo);
    podium.classList.toggle('studio-mode', !isSolo);
    const renderSlotCards = (arr, cls) => arr.map(it => `<div class="tl-podium-slot ${cls}">${it.image ? `<img src="${escapeHtml(it.image)}" alt="${escapeHtml(it.title)}" />` : ''}<span class="tl-slot-cap">${escapeHtml(it.title)}</span></div>`).join('');
    if (clothSlot) {
      clothSlot.style.display = clothItems.length > 0 ? 'flex' : 'none';
      clothSlot.innerHTML = clothItems.length > 0 ? renderSlotCards(clothItems, 'slot-clothing') : '';
    }
    const stageMount = document.getElementById('tlPodiumStage') || podium;
    stageMount.innerHTML = `${!clothSlot && clothItems.length > 0 ? `<div id="tlSlotClothing" class="tl-slot-clothing">${renderSlotCards(clothItems, 'slot-clothing')}</div>` : ''}${renderSlotCards(shoesItems, 'slot-shoes')}${renderSlotCards(accItems, 'slot-acc')}`;
  }

  if (itemsList) {
    itemsList.innerHTML = active.items.map(it => `<div class="tl-item-row" onclick="${it.product ? `closeTryLookModal();openProductDetail('${escapeHtml(it.product.id)}')` : ''}">${it.image ? `<img src="${escapeHtml(it.image)}" alt="" />` : ''}<div style="min-width:0;flex:1;"><div style="font-weight:700;font-size:13px;">${escapeHtml(it.title)}</div><div style="font-size:12px;color:var(--accent-gold);font-weight:800;">${it.price > 0 ? formatPrice(it.price) : ''}</div></div></div>`).join('');
  }

  const rawSum = active.items.reduce((s, it) => s + (Number(it.price) || 0), 0);
  const discPct = Math.max(0, Math.min(90, Number(active.discountPct ?? state.settings?.bundle_discount_percent ?? 0) || 0));
  const finalSum = discPct > 0 ? Math.round(rawSum * (1 - discPct / 100)) : rawSum;
  if (discBadge) {
    discBadge.style.display = discPct > 0 ? 'inline-flex' : 'none';
    discBadge.textContent = `-${discPct}%`;
  }
  if (totalEl) {
    totalEl.innerHTML = discPct > 0
      ? `<span style="text-decoration:line-through;opacity:.6;font-size:12px;margin-right:6px;">${rawSum.toLocaleString('ru-RU')}</span>${finalSum.toLocaleString('ru-RU')} ${cur}`
      : `${finalSum.toLocaleString('ru-RU')} ${cur}`;
  }
}

function addTryLookBundleToCart() {
  const items = state.tryLookState.selectedItems || [];
  const buyable = items.filter(it => it.product || (!it.isCustomOnly && it.price > 0));
  const l = state.lang || 'ru';
  if (!buyable.length) {
    showToast(l === 'uz' ? 'Savatga qo‘shish uchun mahsulot topilmadi' : l === 'en' ? 'No buyable items in this look' : 'В этом образе нет товаров для покупки');
    return;
  }
  const activeLook = getFilteredNormalizedLooks().find(x => x.id === state.tryLookState.outfitId);
  const discPct = Math.max(0, Math.min(90, Number(activeLook?.discountPct ?? state.settings?.bundle_discount_percent ?? 0) || 0));
  const now = Date.now();
  buyable.forEach(it => {
    const p = it.product;
    const cols = p ? getProductColorsFor(p) : [];
    const col = (it.colorId ? cols.find(c => c.id === it.colorId) : cols[0]) || null;
    const unsized = !p || isUnsizedAccessory(p);
    const sz = unsized ? ONE_SIZE_TOKEN : String(it.size || p?.sizes?.[0] || '41');
    const unitPrice = discPct > 0 ? Math.round((Number(it.price) || 0) * (1 - discPct / 100)) : (Number(it.price) || 0);
    const key = `${it.productId}__${col?.id || 'default'}__${sz}`;
    const ex = state.cart.find(c => c.key === key);
    if (ex) { ex.qty += 1; ex.checked = true; ex.addedAt = now; }
    else {
      state.cart.unshift({
        key, productId: it.productId, productType: it.productType, title: it.title,
        article: it.article || '', price: unitPrice, image: it.image,
        colorId: col?.id || null, colorName: col ? getColorName(col) : (it.colorName || ''),
        colorHex: col?.hex || '#111111', size: sz, qty: 1, maxQty: 50, checked: true, addedAt: now
      });
    }
  });
  saveCartToStorage();
  const srcImg = document.querySelector('#tryLookPodium img');
  closeTryLookModal();
  playFlyToBagAnimation(srcImg);
  showToast(l === 'uz' ? '✅ Obraz savatga qo‘shildi!' : l === 'en' ? '✅ Full look added to cart!' : '✅ Образ добавлен в корзину!');
}

function askTryLookInChat() {
  const activeLook = getFilteredNormalizedLooks().find(x => x.id === state.tryLookState.outfitId);
  const items = state.tryLookState.selectedItems || [];
  if (!items.length) return;
  const l = state.lang || 'ru';
  const rawSum = items.reduce((s, x) => s + (Number(x.price) || 0), 0);
  const discPct = Math.max(0, Math.min(90, Number(activeLook?.discountPct ?? state.settings?.bundle_discount_percent ?? 0) || 0));
  const finalSum = discPct > 0 ? Math.round(rawSum * (1 - discPct / 100)) : rawSum;
  closeTryLookModal();
  openCustomerChatModal({
    type: 'try_look_inquiry',
    badge: l === 'uz' ? '✨ Obraz bo‘yicha savol' : l === 'en' ? '✨ Question about this look' : '✨ Вопрос по образу',
    title: activeLook?.title || 'CABANI Look',
    title_uz: activeLook?.title || 'CABANI Look',
    price: finalSum,
    discountPct: discPct,
    photo: activeLook?.coverImage || items[0]?.image || '',
    lookItems: items.map(it => ({ title: it.title, price: it.price, image: it.image, slot: it.slot }))
  });
}

// ============================================================================
// CABANI SHOES — 3_mijoz_client.js (v5 Clean Architecture — 14-BLOK)
// ============================================================================

// ================= IN-APP CUSTOMER CHAT (v5 + ORDER & LOOK CARDS) =================
let lastKnownUnreadByCust = 0;

function getChatLocale() {
  const l = state.lang || 'ru';
  return {
    ru: {
      offerBadge: '🛍 Предложение к покупке', yesBuyBtn: '✅ Да, покупаю', noLaterBtn: '🕒 Нет, позже',
      statusAccepted: '✅ Вы подтвердили — заказ открыт', statusLater: '🛒 Отложено в вашу корзину',
      custClickedYesMsg: '✅ Клиент нажал «Да, покупаю» и открыл оформление заказа!',
      custClickedLaterMsg: '🔖 Клиент нажал «Нет, позже» — модель сохранена в корзине.',
      savedToCartToast: '🛒 Товар добавлен в корзину!', newAdminMsgToast: '💬 Новое сообщение от администратора!',
      deletedByCustomerTag: '🗑 Удалено клиентом', archiveSep: '📜 Предыдущая переписка (архив)',
      waitingCust: '⏳ Ожидаем ответа клиента...', editedTag: '(ред.)'
    },
    uz: {
      offerBadge: '🛍 Xarid taklifi', yesBuyBtn: '✅ Ha, sotib olaman', noLaterBtn: '🕒 Yo‘q, keyinroq',
      statusAccepted: '✅ Siz tasdiqladingiz — buyurtma ochildi', statusLater: '🛒 Keyinroq xarid uchun savatingizga qo‘shildi',
      custClickedYesMsg: '✅ Mijoz «Ha, sotib olaman» tugmasini bosib buyurtma oynasini ochdi!',
      custClickedLaterMsg: '🔖 Mijoz «Yo‘q, keyinroq» dedi — mahsulot savatchasiga qo‘shildi.',
      savedToCartToast: '🛒 Savatchaga qo‘shildi!', newAdminMsgToast: '💬 Admindan yangi xabar keldi!',
      deletedByCustomerTag: '🗑 Mijoz tomonidan o‘chirilgan', archiveSep: '📜 Oldingi yozishmalar (arxiv)',
      waitingCust: '⏳ Mijoz javobi kutilmoqda...', editedTag: '(tahr.)'
    },
    en: {
      offerBadge: '🛍 Purchase Offer', yesBuyBtn: '✅ Yes, I’ll buy it', noLaterBtn: '🕒 No, maybe later',
      statusAccepted: '✅ Confirmed — checkout opened', statusLater: '🛒 Saved to your cart for later',
      custClickedYesMsg: '✅ Customer clicked "Yes, I\'ll buy it" and opened checkout!',
      custClickedLaterMsg: '🔖 Customer clicked "No, maybe later" — item saved to cart.',
      savedToCartToast: '🛒 Added to your cart!', newAdminMsgToast: '💬 New message from admin!',
      deletedByCustomerTag: '🗑 Deleted by customer', archiveSep: '📜 Previous messages (archive)',
      waitingCust: '⏳ Waiting for customer...', editedTag: '(edited)'
    }
  }[l];
}

function getCustomerCanonicalThreadId() { return localStorage.getItem('cabani_chat_thread_id') || localStorage.getItem('cabani_device_token') || DEVICE_TOKEN; }

async function syncUnifiedThreadWithDb() {
  const p = state.customerProfile || {}, curId = getCustomerCanonicalThreadId();
  try {
    const { data } = await db.rpc('sync_and_merge_customer_chat', { p_device_id: curId, p_name: p.name || '', p_phone: p.phone || '', p_address: p.address || '', p_lang: state.lang || 'ru' });
    if (data?.ok && data.thread_id) {
      localStorage.setItem('cabani_chat_thread_id', data.thread_id);
      localStorage.setItem('cabani_device_token', data.thread_id);
      if (data.address && !state.customerProfile.address) { state.customerProfile.address = data.address; localStorage.setItem('cabani_customer_profile', JSON.stringify(state.customerProfile)); }
      return data.thread_id;
    }
  } catch (_) {}
  return curId;
}

function askProductInTelegram(product, colorName, sizeVal) {
  if (!product) { openCustomerChatModal(null); return; }
  const unsized = isUnsizedAccessory(product), activeCombo = state.detailCombos?.[0] || null;
  const chosenColor = colorName || activeCombo?.colorName || state.selectedColor || '';
  const chosenColorId = activeCombo?.colorId || state.selectedColorId || null;
  const cleanSz = unsized ? '' : formatSizeDisplay(sizeVal || activeCombo?.size || state.selectedSize || '', product);
  openCustomerChatModal({
    type: 'product_inquiry', productType: getProductMeta(product).product_type,
    id: product.id, productId: product.id, title: product.name_ru || product.name_uz || 'CABANI',
    title_uz: product.name_uz || product.name_ru || 'CABANI', article: product.article || '',
    color: chosenColor, colorId: chosenColorId, size: cleanSz, qty: unsized ? (Number(state.detailAccQty) || 1) : (activeCombo?.qty || 1),
    price: Number(product.price) || 0, photo: getExactColorPhotoUrl(product, chosenColorId, chosenColor)
  });
}

function showOrHideChatGate() {
  const gate = document.getElementById('custChatIntroGate'), box = document.getElementById('custChatBox'), bar = document.querySelector('#cabaniCustomerChatModal .chat-input-bar');
  if (!gate || !box || !bar) return true;
  if (hasValidCustomerProfile()) { gate.style.display = 'none'; box.style.display = 'flex'; bar.style.display = 'flex'; return true; }
  box.style.display = 'none'; bar.style.display = 'none'; gate.style.display = 'flex';
  const l = state.lang || 'ru';
  const G = l === 'uz'
    ? { title: '👋 Chatni boshlashdan oldin tanishtiring', hint: 'Ism familiya va telefon raqamingizni kiriting — yozishmalar tarixi saqlanadi.', nameLbl: 'Ism va familiya *', namePh: 'Ali Valiyev', phoneLbl: 'Telefon raqami *', btn: '💬 Chatni boshlash' }
    : l === 'en'
    ? { title: '👋 Introduce yourself first', hint: 'Enter your name and phone so your chat history stays linked.', nameLbl: 'Full Name *', namePh: 'John Doe', phoneLbl: 'Phone *', btn: '💬 Start Chat' }
    : { title: '👋 Представьтесь перед началом чата', hint: 'Укажите имя, фамилию и телефон — история сообщений и заказов сохранится.', nameLbl: 'Имя и фамилия *', namePh: 'Иван Иванов', phoneLbl: 'Телефон *', btn: '💬 Начать чат' };
  gate.innerHTML = `<div style="font-size:15px;font-weight:800;">${G.title}</div><p class="form-hint">${G.hint}</p><div class="form-group"><label class="form-label">${G.nameLbl}</label><input type="text" id="chatGateNameInp" class="form-input" value="${escapeHtml(state.customerProfile?.name || '')}" placeholder="${G.namePh}" /></div><div class="form-group"><label class="form-label">${G.phoneLbl}</label><input type="tel" id="chatGatePhoneInp" class="form-input" value="${escapeHtml(state.customerProfile?.phone || '+998 ')}" placeholder="+998 90 123 45 67" /></div><div id="chatGateErr" style="color:var(--danger);font-size:12px;font-weight:700;display:none;"></div><button type="button" class="btn-primary" style="width:100%;" onclick="submitChatIntroGate()">${G.btn}</button>`;
  return false;
}

async function submitChatIntroGate() {
  const l = state.lang || 'ru', n = (document.getElementById('chatGateNameInp')?.value || '').trim(), ph = (document.getElementById('chatGatePhoneInp')?.value || '').trim();
  const errEl = document.getElementById('chatGateErr');
  if (n.length < 2 || ph.replace(/\D/g, '').length < 9) {
    if (errEl) { errEl.style.display = 'block'; errEl.textContent = l === 'uz' ? 'Ism familiya va telefon raqamini kiriting!' : l === 'en' ? 'Enter full name and phone!' : 'Укажите имя и телефон!'; }
    return;
  }
  saveCustomerProfile({ name: n, phone: ph });
  const card = state.pendingChatCard || null; state.pendingChatCard = null;
  await syncUnifiedThreadWithDb(); showOrHideChatGate(); await openCustomerChatModal(card);
}

function toggleReactionPopover(ev, msgId) {
  if (ev) ev.stopPropagation();
  const pop = document.getElementById(`react-pop-${msgId}`), wasOpen = pop?.classList.contains('open');
  document.querySelectorAll('.chat-react-popover.open').forEach(el => el.classList.remove('open'));
  if (pop && !wasOpen) pop.classList.add('open');
}

function buildCompactReactionHtml(m, isAdm) {
  if (m.deleted_by_customer) return '';
  const myR = isAdm ? m.reaction_admin : m.reaction_customer, theirR = isAdm ? m.reaction_customer : m.reaction_admin;
  const pills = [];
  if (theirR) pills.push(`<span class="chat-active-reaction-pill">${theirR}</span>`);
  if (myR) pills.push(`<button type="button" class="chat-active-reaction-pill" onclick="toggleReactionPopover(event,'${m.id}')">${myR}</button>`);
  return `<div class="chat-react-bar">${pills.join('')}${!myR ? `<button type="button" class="chat-plus-react-btn" onclick="toggleReactionPopover(event,'${m.id}')">+😊</button>` : ''}<div id="react-pop-${m.id}" class="chat-react-popover" onclick="event.stopPropagation()">${CHAT_REACTIONS.map(em => `<button type="button" class="chat-pop-emoji ${myR === em ? 'selected' : ''}" onclick="toggleChatReaction('${m.id}','${em}',${isAdm})">${em}</button>`).join('')}</div></div>`;
}

async function toggleChatReaction(msgId, emoji, isAdminView) {
  document.querySelectorAll('.chat-react-popover.open').forEach(el => el.classList.remove('open'));
  const col = isAdminView ? 'reaction_admin' : 'reaction_customer';
  const list = isAdminView ? (state.adminActiveChatMsgs || []) : (state.chatMessages || []);
  const msg = list.find(x => String(x.id) === String(msgId));
  await db.from('chat_messages').update({ [col]: (msg && msg[col] === emoji) ? null : emoji }).eq('id', msgId);
  if (isAdminView && typeof window.openAdminChatThread === 'function') await window.openAdminChatThread(state.adminActiveThreadId);
  else await loadCustomerChatMessages();
}

function buildOfferCardHtml(m, isAdm) {
  const pc = m.product_card;
  if (!pc || pc.type !== 'purchase_offer') return '';
  const L = getChatLocale(), l = state.lang || 'ru';
  const title = l === 'uz' ? (pc.title_uz || pc.title) : pc.title;
  const qty = Math.max(1, Number(pc.qty) || 1), total = (Number(pc.price) || 0) * qty, st = pc.status || 'pending';
  const p = getSourceProducts().find(x => x.id === (pc.productId || pc.id)) || (state.allProducts || []).find(x => x.id === (pc.productId || pc.id));
  const cleanSz = formatSizeDisplay(pc.size, p), unit = getUnitLabel(p || pc.productType || (cleanSz ? 'shoes' : 'accessory'), l);
  const actions = st === 'pending'
    ? (!isAdm ? `<div class="chat-offer-btns"><button type="button" class="btn-offer-yes" onclick="respondToPurchaseOffer('${m.id}','yes')">${L.yesBuyBtn}</button><button type="button" class="btn-offer-later" onclick="respondToPurchaseOffer('${m.id}','later')">${L.noLaterBtn}</button></div>` : `<div class="offer-status-tag later">${L.waitingCust}</div>`)
    : (st === 'accepted' ? `<div class="offer-status-tag accepted">${L.statusAccepted}</div>` : `<div class="offer-status-tag later">${L.statusLater}</div>`);
  return `<div class="chat-offer-box"><div class="chat-offer-head"><span>${L.offerBadge}</span>${pc.article ? `<span>${escapeHtml(pc.article)}</span>` : ''}</div><div class="chat-offer-prod">${pc.photo ? `<img src="${escapeHtml(pc.photo)}" alt="" />` : ''}<div style="min-width:0;flex:1;font-size:12.5px;"><div style="font-weight:800;font-size:13.5px;">${escapeHtml(title)}</div><div style="color:var(--text-secondary);margin-top:2px;">${pc.color ? `🎨 <strong>${escapeHtml(pc.color)}</strong> • ` : ''}${cleanSz ? `📏 <strong>${escapeHtml(cleanSz)}</strong> • ` : ''}🔢 <strong>${qty} ${unit}</strong></div><div style="font-weight:800;color:var(--accent-gold);margin-top:3px;">${total.toLocaleString('ru-RU')} ${t('currency')}</div></div></div>${actions}</div>`;
}

async function renderCustomerChatMessages(boxEl, messages, viewerRole = 'customer', adminClearedAtIso = null) {
  if (!boxEl) return;
  const viewerLang = state.lang || 'ru', isAdm = viewerRole === 'admin', L = getChatLocale();
  const visibleMsgs = (messages || []).filter(m => isAdm || !m.deleted_by_customer);

  if (!visibleMsgs.length) {
    boxEl.innerHTML = `<p class="form-hint" style="text-align:center;margin:auto;">💬 ${viewerLang === 'uz' ? 'Savolingizni yoki rasmni yuboring, tezda javob beramiz!' : viewerLang === 'en' ? 'Send a message or photo, we reply fast!' : 'Напишите ваш вопрос или отправьте фото, мы быстро ответим!'}</p>`;
    return;
  }

  const trMap = {};
  await Promise.all(visibleMsgs.map(async m => {
    if (m.sender_role !== viewerRole && m.message_text && m.sender_lang && m.sender_lang !== viewerLang) {
      const tr = await translateSmart(m.message_text, m.sender_lang, viewerLang);
      if (tr && tr.trim().toLowerCase() !== m.message_text.trim().toLowerCase()) trMap[m.id] = tr.trim();
    }
  }));

  const clearMs = (isAdm && adminClearedAtIso) ? new Date(adminClearedAtIso).getTime() : 0;
  const hasArchived = clearMs > 0 && visibleMsgs.some(m => new Date(m.created_at).getTime() <= clearMs);
  const hasFresh = clearMs > 0 && visibleMsgs.some(m => new Date(m.created_at).getTime() > clearMs);
  let archiveSepInserted = false, lastDay = '';

  const htmlParts = [];
  visibleMsgs.forEach(m => {
    const mMs = new Date(m.created_at).getTime();
    const isArchived = isAdm && clearMs > 0 && mMs <= clearMs;
    if (isAdm && hasArchived && hasFresh && !archiveSepInserted && !isArchived) {
      archiveSepInserted = true;
      htmlParts.push(`<div class="chat-archive-sep"><span>${L.archiveSep}</span></div>`);
    }
    const dayStr = formatDateDayOnly(m.created_at);
    if (dayStr && dayStr !== lastDay) { lastDay = dayStr; htmlParts.push(`<div class="chat-day-sep"><span>${dayStr}</span></div>`); }

    const isMine = m.sender_role === viewerRole, pc = m.product_card, isSoftDel = isAdm && !!m.deleted_by_customer;
    let attachHtml = '';
    if (pc?.type === 'purchase_offer') attachHtml = buildOfferCardHtml(m, isAdm);
    else if (pc?.type === 'try_look_inquiry') {
      const itemsHtml = Array.isArray(pc.lookItems) ? pc.lookItems.map(li => `<div style="font-size:11.5px;opacity:.9;">• ${escapeHtml(li.title || '')}${li.price > 0 ? ` — ${Number(li.price).toLocaleString('ru-RU')} ${t('currency')}` : ''}</div>`).join('') : '';
      attachHtml = `<div class="chat-offer-box"><div class="chat-offer-head"><span>${escapeHtml(pc.badge || '✨ Obraz bo‘yicha savol')}</span>${pc.discountPct > 0 ? `<span>-${pc.discountPct}%</span>` : ''}</div><div class="chat-offer-prod">${pc.photo ? `<img src="${escapeHtml(pc.photo)}" alt="" />` : ''}<div style="min-width:0;flex:1;"><div style="font-weight:800;font-size:13px;">${escapeHtml(pc.title || 'CABANI Look')}</div>${itemsHtml}<div style="font-weight:800;color:var(--accent-gold);margin-top:3px;">${Number(pc.price || 0).toLocaleString('ru-RU')} ${t('currency')}</div></div></div></div>`;
    } else if (pc?.type === 'order_inquiry') {
      attachHtml = `<div class="chat-prod-card">${pc.photo ? `<img src="${escapeHtml(pc.photo)}" alt="" />` : ''}<div style="min-width:0;font-size:12px;"><div style="font-weight:800;">📦 ${escapeHtml(pc.title || '')}</div>${pc.statusText ? `<div>${escapeHtml(pc.statusText)}</div>` : ''}<div style="font-weight:700;color:var(--accent-gold);">${Number(pc.price || 0).toLocaleString('ru-RU')} ${t('currency')}</div></div></div>`;
    } else if (pc && (pc.type === 'chat_image' || (!pc.title && pc.image_url))) {
      const u = escapeHtml(pc.image_url || pc.photo || '');
      attachHtml = `<a href="${u}" target="_blank" rel="noopener"><img src="${u}" class="chat-uploaded-img" alt="Chat photo" /></a>`;
    } else if (pc && (pc.title || pc.photo)) {
      attachHtml = `<div class="chat-prod-card" onclick="${!isAdm && pc.id ? `closeCustomerChatModal();openProductDetail('${escapeHtml(pc.id)}')` : ''}">${pc.photo ? `<img src="${escapeHtml(pc.photo)}" alt="" />` : ''}<div style="min-width:0;font-size:12px;"><div style="font-weight:700;">${escapeHtml(viewerLang === 'uz' ? (pc.title_uz || pc.title) : pc.title)}</div><div>${pc.color ? `🎨 ${escapeHtml(pc.color)} ` : ''}${pc.size && !isNoSizeToken(pc.size) ? `• 📏 ${escapeHtml(pc.size)}` : ''}</div><div style="font-weight:700;">${Number(pc.price || 0).toLocaleString('ru-RU')} ${t('currency')}</div></div></div>`;
    }

    htmlParts.push(`
      <div class="chat-msg ${isMine ? 'mine' : 'theirs'} ${isArchived ? 'archived' : ''} ${isSoftDel ? 'soft-deleted' : ''}">
        ${isSoftDel ? `<div class="chat-deleted-tag">${L.deletedByCustomerTag}${m.deleted_at ? ` (${formatDateTimeFull(m.deleted_at)})` : ''}</div>` : ''}
        ${attachHtml}
        ${m.message_text ? `<div style="white-space:pre-line;">${escapeHtml(m.message_text)}</div>` : ''}
        ${trMap[m.id] ? `<div class="chat-translated-note">🌐 ${escapeHtml(trMap[m.id])}</div>` : ''}
        <div class="chat-msg-meta">
          <span>${escapeHtml(m.sender_name || '')} • ${formatDateTimeFull(m.created_at)}${m.is_edited ? ' ' + L.editedTag : ''}</span>
          <span class="chat-msg-actions">
            ${isMine && !isSoftDel ? `<button type="button" class="chat-act-btn" onclick="editChatMsg('${m.id}',${isAdm})">✏️</button><button type="button" class="chat-act-btn" onclick="deleteChatMsg('${m.id}',${isAdm})">🗑</button>` : ''}
            ${isAdm && !isMine ? `<button type="button" class="chat-act-btn" onclick="deleteChatMsg('${m.id}',true)">🗑</button>` : ''}
          </span>
        </div>
        ${buildCompactReactionHtml(m, isAdm)}
      </div>`);
  });
  boxEl.innerHTML = htmlParts.join('');
  boxEl.scrollTop = boxEl.scrollHeight;
}

async function loadCustomerChatMessages() {
  const devId = getCustomerCanonicalThreadId();
  const { data } = await db.from('chat_messages').select('*').eq('device_id', devId).order('created_at', { ascending: true });
  const custCut = localStorage.getItem('cabani_customer_cleared_chat_at');
  state.chatMessages = (data || []).filter(m => !m.deleted_by_customer && (!custCut || new Date(m.created_at).getTime() > new Date(custCut).getTime()));
  await db.from('chat_threads').update({ unread_by_customer: 0 }).eq('device_id', devId).then(() => {}, () => {});
  const badge = document.getElementById('chatHeaderBadge'); if (badge) { badge.textContent = '0'; badge.classList.remove('show'); }
  lastKnownUnreadByCust = 0;
  await renderCustomerChatMessages(document.getElementById('custChatBox'), state.chatMessages, 'customer');
}

async function openCustomerChatModal(productCard = null) {
  document.getElementById('overlay')?.classList.add('open');
  document.getElementById('cabaniCustomerChatModal')?.classList.add('open');
  if (!showOrHideChatGate()) { state.pendingChatCard = productCard; return; }
  const devId = await syncUnifiedThreadWithDb();

  if (productCard) {
    const l = state.lang || 'ru';
    let autoQ = '';
    if (productCard.type === 'try_look_inquiry') {
      autoQ = l === 'uz' ? `✨ Obraz bo‘yicha savol: ${productCard.title}` : l === 'en' ? `✨ Question about look: ${productCard.title}` : `✨ Вопрос по образу: ${productCard.title}`;
    } else if (productCard.type === 'order_inquiry') {
      autoQ = l === 'uz' ? `Assalomu alaykum! Buyurtmam bo‘yicha savolim bor (${productCard.statusText || ''}).` : l === 'en' ? `Hello! I have a question about my order (${productCard.statusText || ''}).` : `Здравствуйте! Вопрос по моему заказу (${productCard.statusText || ''}).`;
    } else {
      const sz = productCard.size && !isNoSizeToken(productCard.size) ? productCard.size : '';
      autoQ = l === 'uz' ? `Assalomu alaykum! Shu model haqida so‘ramoqchi edim: ${productCard.title_uz || productCard.title}${sz ? ` (${sz}-razmer)` : ''}`
        : l === 'en' ? `Hello! I would like to ask about: ${productCard.title}${sz ? ` (size ${sz})` : ''}`
        : `Здравствуйте! Вопрос по модели: ${productCard.title}${sz ? ` (размер ${sz})` : ''}`;
    }
    await pushAutomatedChatNotice(devId, 'customer', state.customerProfile?.name || 'Mijoz', autoQ, productCard);
  }
  await loadCustomerChatMessages();
  registerV31Interval('customerChatModalPoll', () => {
    if (document.getElementById('cabaniCustomerChatModal')?.classList.contains('open')) loadCustomerChatMessages();
  }, 4000);
}

function closeCustomerChatModal() {
  document.getElementById('cabaniCustomerChatModal')?.classList.remove('open');
  if (ActiveTimers.customerChatModalPoll) { clearInterval(ActiveTimers.customerChatModalPoll); delete ActiveTimers.customerChatModalPoll; }
  if (!document.getElementById('productDetailModal')?.classList.contains('open')) document.getElementById('overlay')?.classList.remove('open');
}

async function sendCustomerChatMessage() {
  if (!showOrHideChatGate()) return;
  const inp = document.getElementById('custChatInput'), txt = (inp?.value || '').trim();
  if (!txt) return;
  inp.value = '';
  const tid = await syncUnifiedThreadWithDb();
  await pushAutomatedChatNotice(tid, 'customer', state.customerProfile?.name || 'Mijoz', txt, null);
  await loadCustomerChatMessages();
}

async function handleCustomerChatPhotoSelected(file) {
  if (!file) return;
  const l = state.lang || 'ru', inp = document.getElementById('custChatPhotoInput');
  if (!hasValidCustomerProfile()) { showToast(l === 'uz' ? 'Avval ismingiz va telefoningizni kiriting!' : l === 'en' ? 'Please enter your name & phone first!' : 'Сначала введите имя и телефон!'); if (inp) inp.value = ''; return; }
  showToast(l === 'uz' ? '⏳ Rasm yuklanmoqda...' : l === 'en' ? '⏳ Uploading photo...' : '⏳ Загрузка фото...');
  try {
    const fmt = await detectRealMediaFormat(file), isStatic = !fmt.isVideo && fmt.ext !== 'gif';
    const blob = isStatic ? await compressImageFile(file) : new Blob([file], { type: fmt.mime });
    const imgUrl = await uploadMediaSmart(blob, 'chat', isStatic ? 'image/webp' : fmt.mime);
    const capEl = document.getElementById('custChatInput'), cap = (capEl?.value || '').trim(); if (capEl) capEl.value = '';
    await pushAutomatedChatNotice(getCustomerCanonicalThreadId(), 'customer', state.customerProfile?.name || 'Mijoz', cap || '📷 Фото', { type: 'chat_image', image_url: imgUrl });
    await loadCustomerChatMessages();
    showToast(t('savedSuccess'));
  } catch (e) { showToast('❌ ' + (e.message || 'Error')); } finally { if (inp) inp.value = ''; }
}

function clearCustomerOwnChatHistory() {
  const l = state.lang || 'ru';
  if (!confirm(l === 'uz' ? 'Chat tarixini o‘zingiz uchun tozalaysizmi?' : l === 'en' ? 'Clear chat history on your device?' : 'Очистить историю чата у себя?')) return;
  localStorage.setItem('cabani_customer_cleared_chat_at', new Date().toISOString());
  state.chatMessages = []; loadCustomerChatMessages(); showToast(t('deletedSuccess'));
}

async function editChatMsg(msgId, isAdminView) {
  const list = isAdminView ? (state.adminActiveChatMsgs || []) : (state.chatMessages || []);
  const found = list.find(x => String(x.id) === String(msgId)), l = state.lang || 'ru';
  const next = prompt(l === 'uz' ? 'Xabarni tahrirlash:' : l === 'en' ? 'Edit message:' : 'Редактировать сообщение:', found?.message_text || '');
  if (next === null || !next.trim()) return;
  await db.from('chat_messages').update({ message_text: next.trim(), is_edited: true }).eq('id', msgId);
  if (isAdminView && typeof window.openAdminChatThread === 'function') await window.openAdminChatThread(state.adminActiveThreadId);
  else await loadCustomerChatMessages();
}

async function deleteChatMsg(msgId, isAdminView) {
  const l = state.lang || 'ru';
  if (!confirm(l === 'uz' ? 'Xabarni o‘chirasizmi?' : l === 'en' ? 'Delete this message?' : 'Удалить сообщение?')) return;
  if (isAdminView) {
    const { error } = await db.rpc('admin_delete_chat_message', { p_msg_id: String(msgId) });
    if (error) await db.from('chat_messages').delete().eq('id', msgId);
    if (typeof window.openAdminChatThread === 'function') await window.openAdminChatThread(state.adminActiveThreadId);
  } else {
    const devId = getCustomerCanonicalThreadId();
    const { error } = await db.rpc('customer_soft_delete_chat_message', { p_msg_id: String(msgId), p_device_id: devId });
    if (error) await db.from('chat_messages').update({ deleted_by_customer: true, deleted_at: new Date().toISOString() }).eq('id', msgId).eq('device_id', devId);
    await loadCustomerChatMessages();
  }
}

async function pushAutomatedChatNotice(deviceId, senderRole, senderName, text, productCard = null) {
  if (!deviceId || (!text && !productCard)) return;
  const { data: ex } = await db.from('chat_threads').select('*').eq('device_id', deviceId).maybeSingle();
  const isAdm = senderRole === 'admin';
  const threadPayload = {
    device_id: deviceId, customer_name: ex?.customer_name || state.customerProfile?.name || 'Mijoz',
    customer_phone: ex?.customer_phone || state.customerProfile?.phone || '',
    customer_address: ex?.customer_address || state.customerProfile?.address || '',
    customer_lang: ex?.customer_lang || state.lang || 'ru',
    last_message: String(text || '📷').slice(0, 120),
    unread_by_admin: isAdm ? (Number(ex?.unread_by_admin) || 0) : ((Number(ex?.unread_by_admin) || 0) + 1),
    unread_by_customer: isAdm ? ((Number(ex?.unread_by_customer) || 0) + 1) : 0,
    updated_at: new Date().toISOString()
  };
  if (!isAdm) threadPayload.admin_hidden = false;
  await db.from('chat_threads').upsert([threadPayload], { onConflict: 'device_id' });
  await db.from('chat_messages').insert([{
    device_id: deviceId, sender_role: senderRole, sender_name: senderName,
    sender_lang: state.lang || 'ru', message_text: text || '', product_card: productCard
  }]);
}

async function respondToPurchaseOffer(msgId, decision) {
  const msg = (state.chatMessages || []).find(m => String(m.id) === String(msgId));
  if (!msg?.product_card) return;
  const pc = { ...msg.product_card }, L = getChatLocale(), devId = getCustomerCanonicalThreadId();
  const prodId = pc.productId || pc.id, p = getSourceProducts().find(x => x.id === prodId) || (state.allProducts || []).find(x => x.id === prodId);
  const unsized = (p && isUnsizedAccessory(p)) || isNoSizeToken(pc.size);
  const szVal = unsized ? ONE_SIZE_TOKEN : String(pc.size || p?.sizes?.[0] || '41');

  if (decision === 'yes') {
    pc.status = 'accepted';
    await db.from('chat_messages').update({ product_card: pc }).eq('id', msgId);
    await pushAutomatedChatNotice(devId, 'customer', state.customerProfile?.name || 'Mijoz', L.custClickedYesMsg, null);
    closeCustomerChatModal();
    openCheckoutForItems([{
      productId: prodId, product: p || null, productType: unsized ? 'accessory' : (p ? getProductMeta(p).product_type : 'shoes'),
      article: pc.article || p?.article || '', price: Number(pc.price) || Number(p?.price) || 0,
      colorId: pc.colorId || null, colorName: pc.color || '', size: szVal, qty: Math.max(1, Number(pc.qty) || 1),
      image: pc.photo || getExactColorPhotoUrl(p, pc.colorId, pc.color)
    }], false);
  } else if (decision === 'later') {
    pc.status = 'later';
    await db.from('chat_messages').update({ product_card: pc }).eq('id', msgId);
    const key = `${prodId}__${pc.colorId || pc.color || 'default'}__${szVal}`, qtyVal = Math.max(1, Number(pc.qty) || 1);
    const ex = state.cart.find(i => i.key === key);
    if (ex) { ex.qty += qtyVal; ex.checked = true; ex.addedAt = Date.now(); }
    else state.cart.unshift({
      key, productId: prodId, productType: unsized ? 'accessory' : (p ? getProductMeta(p).product_type : 'shoes'),
      title: pc.title || p?.name_ru || 'CABANI', article: pc.article || p?.article || '',
      price: Number(pc.price) || Number(p?.price) || 0, image: pc.photo || getExactColorPhotoUrl(p, pc.colorId, pc.color),
      colorId: pc.colorId || null, colorName: pc.color || '', colorHex: '#111111', size: szVal, qty: qtyVal, maxQty: 50, checked: true, addedAt: Date.now()
    });
    persistCartAndSaved90d();
    await pushAutomatedChatNotice(devId, 'customer', state.customerProfile?.name || 'Mijoz', L.custClickedLaterMsg, null);
    showToast(L.savedToCartToast); await loadCustomerChatMessages();
  }
}

async function pollCustomerUnreadMessagesV31() {
  try {
    const devId = getCustomerCanonicalThreadId();
    const { data: th } = await db.from('chat_threads').select('unread_by_customer').eq('device_id', devId).maybeSingle();
    const cnt = Math.max(0, Number(th?.unread_by_customer) || 0);
    const isOpen = document.getElementById('cabaniCustomerChatModal')?.classList.contains('open');
    const badge = document.getElementById('chatHeaderBadge');
    if (isOpen && cnt > 0) {
      await db.from('chat_threads').update({ unread_by_customer: 0 }).eq('device_id', devId).then(() => {}, () => {});
      if (badge) { badge.textContent = '0'; badge.classList.remove('show'); }
      lastKnownUnreadByCust = 0; await loadCustomerChatMessages(); return;
    }
    if (badge) { badge.textContent = cnt; badge.classList.toggle('show', cnt > 0); }
    if (cnt > lastKnownUnreadByCust && !isOpen) showToast(getChatLocale().newAdminMsgToast);
    lastKnownUnreadByCust = cnt;
  } catch (_) {}
}

// ============================================================================
// CABANI SHOES — 3_mijoz_client.js (v5 Clean Architecture — 15-BLOK / YAKUNIY)
// ============================================================================

// ================= FULLSCREEN LIGHTBOX, OVERLAYS & PRELOADER =================
const lbState = { open: false, images: [], index: 0, scale: 1, tx: 0, ty: 0, dragging: false, sx: 0, sy: 0, stx: 0, sty: 0, pDist: 0, pScale: 1, swX: 0, swY: 0, lastTap: 0 };
let lightboxBound = false;

function applyLbTx() {
  const img = document.getElementById('clbImg'), pct = document.getElementById('clbZoomPct');
  if (img) img.style.transform = `translate3d(${lbState.tx}px,${lbState.ty}px,0) scale(${lbState.scale})`;
  if (pct) pct.textContent = `${Math.round(lbState.scale * 100)}%`;
}
function setLightboxScale(next) {
  lbState.scale = Math.max(1, Math.min(4.5, Number(next) || 1));
  if (lbState.scale <= 1.01) { lbState.scale = 1; lbState.tx = 0; lbState.ty = 0; }
  applyLbTx();
}
function resetLightboxTransform() { lbState.scale = 1; lbState.tx = 0; lbState.ty = 0; applyLbTx(); }
function renderLbSlide() {
  const img = document.getElementById('clbImg'); if (!img || !lbState.images.length) return;
  img.src = lbState.images[lbState.index];
  const ctr = document.getElementById('clbCounter'); if (ctr) ctr.textContent = `${lbState.index + 1} / ${lbState.images.length}`;
  document.getElementById('clbPrevBtn')?.classList.toggle('show', lbState.images.length > 1);
  document.getElementById('clbNextBtn')?.classList.toggle('show', lbState.images.length > 1);
  resetLightboxTransform();
}
function stepLightbox(dir) { if (lbState.images.length > 1) { lbState.index = (lbState.index + dir + lbState.images.length) % lbState.images.length; renderLbSlide(); } }
function openLightbox(images, start) {
  if (!images?.length) return;
  initLightboxEvents();
  lbState.images = images; lbState.index = Math.max(0, Math.min(images.length - 1, start || 0)); lbState.open = true;
  renderLbSlide(); document.getElementById('cabaniLightbox')?.classList.add('open');
}
function closeLightbox() { document.getElementById('cabaniLightbox')?.classList.remove('open'); lbState.open = false; resetLightboxTransform(); }

function initLightboxEvents() {
  if (lightboxBound) return;
  const stage = document.getElementById('clbStage'); if (!stage) return;
  lightboxBound = true;
  document.getElementById('clbCloseBtn')?.addEventListener('click', closeLightbox);
  document.getElementById('clbPrevBtn')?.addEventListener('click', (e) => { e.stopPropagation(); stepLightbox(-1); });
  document.getElementById('clbNextBtn')?.addEventListener('click', (e) => { e.stopPropagation(); stepLightbox(1); });
  document.getElementById('clbZoomInBtn')?.addEventListener('click', (e) => { e.stopPropagation(); setLightboxScale(lbState.scale + 0.5); });
  document.getElementById('clbZoomOutBtn')?.addEventListener('click', (e) => { e.stopPropagation(); setLightboxScale(lbState.scale - 0.5); });
  document.getElementById('clbResetBtn')?.addEventListener('click', (e) => { e.stopPropagation(); resetLightboxTransform(); });
  stage.addEventListener('dblclick', (e) => { e.preventDefault(); lbState.scale > 1.05 ? resetLightboxTransform() : setLightboxScale(2.5); });
  stage.addEventListener('wheel', (e) => { e.preventDefault(); setLightboxScale(lbState.scale + (e.deltaY < 0 ? 0.35 : -0.35)); }, { passive: false });
  stage.addEventListener('mousedown', (e) => { if (lbState.scale <= 1) return; lbState.dragging = true; lbState.sx = e.clientX; lbState.sy = e.clientY; lbState.stx = lbState.tx; lbState.sty = lbState.ty; stage.classList.add('dragging'); });
  window.addEventListener('mousemove', (e) => { if (!lbState.open || !lbState.dragging) return; lbState.tx = lbState.stx + (e.clientX - lbState.sx); lbState.ty = lbState.sty + (e.clientY - lbState.sy); applyLbTx(); });
  window.addEventListener('mouseup', () => { lbState.dragging = false; stage.classList.remove('dragging'); });

  const dist = (t) => Math.hypot(t[0].clientX - t[1].clientX, t[0].clientY - t[1].clientY);
  stage.addEventListener('touchstart', (e) => {
    if (e.touches.length === 2) { lbState.dragging = false; lbState.pDist = dist(e.touches); lbState.pScale = lbState.scale; }
    else if (e.touches.length === 1) {
      const now = Date.now();
      if (now - lbState.lastTap < 280) { e.preventDefault(); lbState.scale > 1.05 ? resetLightboxTransform() : setLightboxScale(2.5); lbState.lastTap = 0; return; }
      lbState.lastTap = now; lbState.swX = e.touches[0].clientX; lbState.swY = e.touches[0].clientY;
      if (lbState.scale > 1) { lbState.dragging = true; lbState.sx = e.touches[0].clientX; lbState.sy = e.touches[0].clientY; lbState.stx = lbState.tx; lbState.sty = lbState.ty; }
    }
  }, { passive: false });
  stage.addEventListener('touchmove', (e) => {
    if (e.touches.length === 2 && lbState.pDist > 0) { e.preventDefault(); setLightboxScale(lbState.pScale * (dist(e.touches) / lbState.pDist)); }
    else if (e.touches.length === 1 && lbState.dragging && lbState.scale > 1) { e.preventDefault(); lbState.tx = lbState.stx + (e.touches[0].clientX - lbState.sx); lbState.ty = lbState.sty + (e.touches[0].clientY - lbState.sy); applyLbTx(); }
  }, { passive: false });
  stage.addEventListener('touchend', (e) => {
    if (e.touches.length < 2) lbState.pDist = 0;
    if (e.touches.length === 0) {
      if (!lbState.dragging && lbState.scale <= 1.02 && lbState.images.length > 1 && e.changedTouches.length === 1) {
        const dx = e.changedTouches[0].clientX - lbState.swX, dy = e.changedTouches[0].clientY - lbState.swY;
        if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.4) stepLightbox(dx < 0 ? 1 : -1);
      }
      lbState.dragging = false;
    }
  });
  document.getElementById('detailMediaTrack')?.addEventListener('click', (e) => {
    const img = e.target.closest('img'); if (!img) return;
    const all = Array.from(document.querySelectorAll('#detailMediaTrack .detail-slide img'));
    openLightbox(all.map(x => x.getAttribute('src')).filter(Boolean), Math.max(0, all.indexOf(img)));
  });
}

let preloaderHidden = false;
function hidePreloader() {
  if (preloaderHidden) return;
  preloaderHidden = true;
  const el = document.getElementById('cabaniPreloader');
  if (!el) return;
  el.classList.add('hidden');
  setTimeout(() => { try { el.remove(); } catch (_) {} }, 750);
}

function openSidebar() { ensureWhatsAppAlwaysVisible(); closeAllOverlays(); document.getElementById('overlay')?.classList.add('open'); document.getElementById('sidebar')?.classList.add('open'); }
function closeAllOverlays() {
  const payModal = document.getElementById('cabaniPaymentModal');
  const payLocked = payModal?.classList.contains('open') && payModal.getAttribute('data-locked') === 'true';
  document.getElementById('sidebar')?.classList.remove('open');
  document.querySelectorAll('.modal-sheet').forEach(m => {
    if (payLocked && m.id === 'cabaniPaymentModal') return;
    m.classList.remove('open');
  });
  if (!payLocked) document.getElementById('overlay')?.classList.remove('open');
}

document.addEventListener('click', (e) => {
  const wrap = document.getElementById('langDropdown');
  if (wrap && !wrap.contains(e.target)) wrap.classList.remove('open');
  document.querySelectorAll('.chat-react-popover.open').forEach(el => el.classList.remove('open'));
});

document.addEventListener('keydown', (e) => {
  if (lbState.open) {
    if (e.key === 'Escape') { closeLightbox(); return; }
    if (e.key === 'ArrowLeft') { stepLightbox(-1); return; }
    if (e.key === 'ArrowRight') { stepLightbox(1); return; }
  }
  if (e.key === 'Escape') {
    const payModal = document.getElementById('cabaniPaymentModal');
    if (payModal?.classList.contains('open') && payModal.getAttribute('data-locked') === 'true') return;
    if (document.getElementById('cabaniCustomerChatModal')?.classList.contains('open')) closeCustomerChatModal();
    else if (document.getElementById('cabaniCheckoutModal')?.classList.contains('open')) closeCheckoutModal();
    else if (document.getElementById('cabaniCartModal')?.classList.contains('open')) closeCabaniCartModal();
    else if (document.getElementById('cabaniMyOrdersModal')?.classList.contains('open')) closeMyOrdersModal();
    else if (document.getElementById('cabaniTryLookModal')?.classList.contains('open')) closeTryLookModal();
    else if (document.getElementById('cabaniSavedModal')?.classList.contains('open')) closeSavedModal();
    else if (document.getElementById('sizeChartModal')?.classList.contains('open')) closeSizeChartModal();
    else if (document.getElementById('productFormModal')?.classList.contains('open') && typeof window.closeProductFormModal === 'function') window.closeProductFormModal();
    else if (document.getElementById('productDetailModal')?.classList.contains('open')) closeProductDetail();
    else closeAllOverlays();
  }
});


// ============================================================================
// CABANI SHOES v6 — 3D ROTATING VITRINE & COMPLETE THE SET CAROUSEL
// ============================================================================
const showcase3dState = {
  index: 0,
  colorIndex: 0,
  items: [],
  bound: false
};

const homeSetState = {
  index: 0,
  sets: [],
  bound: false
};

function getShowcase3DProducts() {
  const real = (state.products || []).filter(p => p && p.is_active !== false);
  const pool = real.length > 0 ? real : DEMO_PRODUCTS;
  const featured = pool.filter(p => p.featured_3d === true);
  return (featured.length >= 3 ? featured : pool).slice(0, 12);
}

function getHomeSetsSource() {
  const realLooks = getActiveTryLooks();
  const raw = realLooks.length > 0 ? realLooks : DEMO_TRY_LOOKS;
  const allProdPool = [...(state.allProducts || []), ...DEMO_PRODUCTS];
  return raw.map(lk => {
    const items = (Array.isArray(lk.items) ? lk.items : []).map(it => {
      const pid = typeof it === 'string' ? it : (it.product_id || it.productId || it.id);
      const p = allProdPool.find(x => x.id === pid) || null;
      if (!p) return null;
      return {
        product: p,
        productId: p.id,
        slot: it.slot || 'accessory',
        cat: getCategoryLabel(p),
        title: getLoc(p, 'name'),
        price: Number(p.price) || 0,
        image: getExactColorPhotoUrl(p, null, null)
      };
    }).filter(Boolean);
    return {
      id: lk.id,
      title: getLoc(lk, 'title') || lk.title_ru || 'CABANI Set',
      coverImage: lk.cover_image || items[0]?.image || '',
      discountPct: Number(lk.discount_percent || 0),
      items
    };
  }).filter(s => s.items.length > 0);
}

function renderHero3DShowcase() {
  const sec = document.getElementById('showcase3dSection');
  const stage = document.getElementById('showcase3dStage');
  const rail = document.getElementById('verticalColorRail');
  const mediaBox = document.getElementById('showcase3dMedia');
  const slider = document.getElementById('rulerSlider');
  const prevBtn = document.getElementById('sc3dPrevBtn');
  const nextBtn = document.getElementById('sc3dNextBtn');
  if (!sec || !stage || !rail || !mediaBox) return;

  const items = getShowcase3DProducts();
  showcase3dState.items = items;
  if (!items.length) { sec.style.display = 'none'; return; }
  sec.style.display = 'flex';

  if (showcase3dState.index >= items.length) showcase3dState.index = 0;
  if (showcase3dState.index < 0) showcase3dState.index = 0;

  // Build slides once per item list refresh
  stage.innerHTML = items.map((p, i) => {
    const imgUrl = getExactColorPhotoUrl(p, null, null);
    const hasDisc = p.old_price && Number(p.old_price) > Number(p.price);
    const discTxt = hasDisc ? `-${p.discount_percent || Math.round(((p.old_price - p.price) / p.old_price) * 100)}%` : '';
    return `
      <div class="sc3d-item" data-sc3d-idx="${i}">
        ${discTxt ? `<span class="sc3d-badge">${discTxt}</span>` : ''}
        <img src="${escapeHtml(imgUrl)}" alt="${escapeHtml(getLoc(p, 'name'))}" draggable="false" />
      </div>`;
  }).join('');

  if (slider) {
    slider.min = 0;
    slider.max = Math.max(0, items.length - 1);
    slider.value = showcase3dState.index;
  }

  function updateShowcaseView() {
    const total = items.length;
    const activeIdx = showcase3dState.index;
    const isMobile = window.innerWidth < 640;
    const stepX = isMobile ? 165 : 235;

    stage.querySelectorAll('.sc3d-item').forEach((el, i) => {
      const offset = i - activeIdx; // Forward-backward (non-infinite, natural stops)
      const abs = Math.abs(offset);
      const tx = offset * stepX;
      const tz = -abs * 130;
      const ry = Math.max(-34, Math.min(34, -offset * 18));
      const scale = Math.max(0.56, 1 - abs * 0.18);
      const blur = abs === 0 ? 0 : Math.min(8, abs * 3.2);
      const opacity = abs > 2 ? 0 : Math.max(0.28, 1 - abs * 0.28);

      el.classList.toggle('is-active', offset === 0);
      el.style.transform = `translate3d(${tx}px, 0, ${tz}px) scale(${scale}) rotateY(${ry}deg)`;
      el.style.filter = `blur(${blur}px)`;
      el.style.opacity = String(opacity);
      el.style.zIndex = String(20 - abs);
      el.style.pointerEvents = abs > 2 ? 'none' : 'auto';
    });

    if (slider) slider.value = activeIdx;
    if (prevBtn) prevBtn.disabled = activeIdx <= 0;
    if (nextBtn) nextBtn.disabled = activeIdx >= total - 1;

    const activeProd = items[activeIdx];
    const cols = getProductColorsFor(activeProd);
    if (showcase3dState.colorIndex >= cols.length) showcase3dState.colorIndex = 0;
    const activeCol = cols[showcase3dState.colorIndex] || null;

    // Update centered item image if a specific color is selected
    const activeSlideEl = stage.querySelector(`.sc3d-item[data-sc3d-idx="${activeIdx}"]`);
    if (activeSlideEl && activeCol) {
      const colImg = getExactColorPhotoUrl(activeProd, activeCol.id, null);
      const imgEl = activeSlideEl.querySelector('img');
      if (imgEl && colImg && imgEl.getAttribute('src') !== colImg) {
        activeSlideEl.classList.add('is-switching');
        setTimeout(() => {
          imgEl.src = colImg;
          activeSlideEl.classList.remove('is-switching');
        }, 160);
      }
    }

    // Vertical Color Rail
    if (cols.length > 0) {
      rail.style.display = 'flex';
      rail.innerHTML = cols.map((c, cIdx) => {
        const cImg = getExactColorPhotoUrl(activeProd, c.id, null);
        const cName = getColorName(c);
        return `
          <button type="button" class="vcr-item ${cIdx === showcase3dState.colorIndex ? 'active' : ''}" data-vcr-idx="${cIdx}" title="${escapeHtml(cName)}">
            ${cImg ? `<img class="vcr-thumb" src="${escapeHtml(cImg)}" alt="${escapeHtml(cName)}" />` : `<span class="vcr-dot" style="background:${escapeHtml(c.hex || '#111')};"></span>`}
            <span class="vcr-label">${escapeHtml(cName)}</span>
          </button>`;
      }).join('');
      rail.querySelectorAll('.vcr-item').forEach(btn => {
        btn.onclick = () => {
          showcase3dState.colorIndex = parseInt(btn.dataset.vcrIdx, 10) || 0;
          updateShowcaseView();
        };
      });
    } else {
      rail.style.display = 'none';
      rail.innerHTML = '';
    }

    // Media & Info Card (with optional Video)
    const l = state.lang || 'ru';
    const hasDisc = activeProd.old_price && Number(activeProd.old_price) > Number(activeProd.price);
    const vids = getAllProductVideos(activeProd);
    const vidUrl = activeProd.video_url || vids[0] || '';
    const viewLbl = l === 'uz' ? 'Batafsil' : l === 'en' ? 'Details' : 'Подробнее';
    const addLbl = l === 'uz' ? 'Savatga +' : l === 'en' ? 'Add to Bag' : 'В корзину';

    mediaBox.innerHTML = `
      <div class="sc3d-cat-row">
        <span class="sc3d-cat-pill">${escapeHtml(getCategoryLabel(activeProd))}</span>
        <span class="sc3d-counter-pill">0${activeIdx + 1} / ${total < 10 ? '0' + total : total}</span>
      </div>
      <div class="sc3d-title">${escapeHtml(getLoc(activeProd, 'name'))}</div>
      <div class="sc3d-desc">${escapeHtml(getLoc(activeProd, 'desc') || t('noDescription'))}</div>
      <div class="sc3d-price-row">
        <span class="sc3d-price">${formatPrice(activeProd.price)}</span>
        ${hasDisc ? `<span class="sc3d-old-price">${formatPrice(activeProd.old_price)}</span>` : ''}
      </div>
      ${vidUrl ? `
        <div class="sc3d-video-wrap">
          <video src="${escapeHtml(vidUrl)}" autoplay muted loop playsinline preload="metadata"></video>
          <span class="sc3d-video-badge">▶ VIDEO</span>
        </div>` : ''}
      <div class="sc3d-actions">
        <button type="button" class="btn-outline" onclick="openProductDetail('${escapeHtml(activeProd.id)}')">${viewLbl}</button>
        <button type="button" class="btn-primary" id="sc3dQuickAddBtn">${addLbl}</button>
      </div>`;

    const quickAddBtn = document.getElementById('sc3dQuickAddBtn');
    if (quickAddBtn) {
      quickAddBtn.onclick = () => {
        const unsized = isUnsizedAccessory(activeProd);
        const sz = unsized ? ONE_SIZE_TOKEN : String(activeProd.sizes?.[0] || '41');
        const col = activeCol || cols[0] || null;
        const img = getExactColorPhotoUrl(activeProd, col?.id, null);
        const key = `${activeProd.id}__${col?.id || 'default'}__${sz}`;
        const ex = state.cart.find(c => c.key === key);
        if (ex) { ex.qty += 1; ex.checked = true; ex.addedAt = Date.now(); }
        else {
          state.cart.unshift({
            key, productId: activeProd.id, productType: getProductMeta(activeProd).product_type,
            title: getLoc(activeProd, 'name'), article: activeProd.article || '',
            price: Number(activeProd.price) || 0, image: img,
            colorId: col?.id || null, colorName: col ? getColorName(col) : '',
            colorHex: col?.hex || '#111111', size: sz, qty: 1, maxQty: 50, checked: true, addedAt: Date.now()
          });
        }
        saveCartToStorage();
        playFlyToBagAnimation(activeSlideEl, img);
        showToast(getCartText().addedToCart);
      };
    }
  }

  stage.querySelectorAll('.sc3d-item').forEach(el => {
    el.onclick = () => {
      const idx = parseInt(el.dataset.sc3dIdx, 10);
      if (idx === showcase3dState.index) openProductDetail(items[idx].id);
      else { showcase3dState.index = idx; showcase3dState.colorIndex = 0; updateShowcaseView(); }
    };
  });

  if (prevBtn) prevBtn.onclick = () => { if (showcase3dState.index > 0) { showcase3dState.index--; showcase3dState.colorIndex = 0; updateShowcaseView(); } };
  if (nextBtn) nextBtn.onclick = () => { if (showcase3dState.index < items.length - 1) { showcase3dState.index++; showcase3dState.colorIndex = 0; updateShowcaseView(); } };
  if (slider) slider.oninput = (e) => { showcase3dState.index = parseInt(e.target.value, 10) || 0; showcase3dState.colorIndex = 0; updateShowcaseView(); };

  if (!showcase3dState.bound) {
    showcase3dState.bound = true;
    let startX = 0;
    stage.addEventListener('pointerdown', e => { startX = e.clientX; });
    stage.addEventListener('pointerup', e => {
      const dx = e.clientX - startX;
      if (dx > 45 && showcase3dState.index > 0) { showcase3dState.index--; showcase3dState.colorIndex = 0; updateShowcaseView(); }
      else if (dx < -45 && showcase3dState.index < showcase3dState.items.length - 1) { showcase3dState.index++; showcase3dState.colorIndex = 0; updateShowcaseView(); }
    });
  }

  updateShowcaseView();
}

function renderHomeTryLookCarousel() {
  const sec = document.getElementById('homeTryLookSection');
  const stage = document.getElementById('setCarouselStage');
  const listEl = document.getElementById('setItemsList');
  const totalEl = document.getElementById('setTotalPrice');
  const addBtn = document.getElementById('setAddBundleBtn');
  const prevBtn = document.getElementById('setPrevBtn');
  const nextBtn = document.getElementById('setNextBtn');
  const counterEl = document.getElementById('setCounter');
  if (!sec || !stage || !listEl || !totalEl) return;

  const sets = getHomeSetsSource();
  homeSetState.sets = sets;
  if (!sets.length) { sec.style.display = 'none'; return; }
  sec.style.display = 'grid';

  if (homeSetState.index >= sets.length) homeSetState.index = 0;
  if (homeSetState.index < 0) homeSetState.index = 0;

  stage.innerHTML = sets.map((s, i) => `
    <div class="set-slide" data-set-idx="${i}">
      <img src="${escapeHtml(s.coverImage)}" alt="${escapeHtml(s.title)}" draggable="false" />
      <div class="set-slide-caption">${escapeHtml(s.title)}</div>
    </div>`).join('') + `<button type="button" class="set-view-btn" id="setCenterViewBtn">VIEW</button>`;

  function updateSetView() {
    const total = sets.length;
    const activeIdx = homeSetState.index;
    const isMobile = window.innerWidth < 640;
    const stepX = isMobile ? 165 : 225;

    stage.querySelectorAll('.set-slide').forEach((el, i) => {
      const offset = i - activeIdx;
      const abs = Math.abs(offset);
      const tx = offset * stepX;
      const scale = Math.max(0.62, 1 - abs * 0.17);
      const blur = abs === 0 ? 0 : Math.min(8, abs * 3.4);
      const opacity = abs > 2 ? 0 : Math.max(0.28, 1 - abs * 0.25);

      el.classList.toggle('is-active', offset === 0);
      el.style.transform = `translate3d(${tx}px, 0, ${-abs * 100}px) scale(${scale})`;
      el.style.filter = `blur(${blur}px)`;
      el.style.opacity = String(opacity);
      el.style.zIndex = String(15 - abs);
      el.style.pointerEvents = abs > 2 ? 'none' : 'auto';
    });

    if (prevBtn) prevBtn.disabled = activeIdx <= 0;
    if (nextBtn) nextBtn.disabled = activeIdx >= total - 1;

    if (counterEl) {
      counterEl.innerHTML = sets.map((_, i) =>
        `<span class="${i === activeIdx ? 'active' : ''}" data-set-dot="${i}">0${i + 1}</span>`
      ).join('');
      counterEl.querySelectorAll('[data-set-dot]').forEach(sp => {
        sp.onclick = () => { homeSetState.index = parseInt(sp.dataset.setDot, 10) || 0; updateSetView(); };
      });
    }

    const activeSet = sets[activeIdx];
    listEl.innerHTML = activeSet.items.map(it => `
      <div class="set-item-row" onclick="openProductDetail('${escapeHtml(it.productId)}')">
        <img src="${escapeHtml(it.image)}" alt="${escapeHtml(it.title)}" />
        <div class="set-item-meta">
          <span class="set-item-cat">${escapeHtml(it.cat)}</span>
          <span class="set-item-name">${escapeHtml(it.title)}</span>
          <span class="set-item-price">${formatPrice(it.price)}</span>
        </div>
      </div>`).join('');

    const rawSum = activeSet.items.reduce((s, it) => s + it.price, 0);
    const finalSum = activeSet.discountPct > 0 ? Math.round(rawSum * (1 - activeSet.discountPct / 100)) : rawSum;
    totalEl.textContent = formatPrice(finalSum);

    const viewBtn = document.getElementById('setCenterViewBtn');
    if (viewBtn) viewBtn.onclick = () => { if (activeSet.items[0]) openProductDetail(activeSet.items[0].productId); };

    if (addBtn) {
      addBtn.onclick = () => {
        const now = Date.now();
        activeSet.items.forEach(it => {
          const p = it.product;
          const cols = getProductColorsFor(p);
          const col = cols[0] || null;
          const unsized = isUnsizedAccessory(p);
          const sz = unsized ? ONE_SIZE_TOKEN : String(p.sizes?.[0] || '41');
          const unitPrice = activeSet.discountPct > 0 ? Math.round(it.price * (1 - activeSet.discountPct / 100)) : it.price;
          const key = `${p.id}__${col?.id || 'default'}__${sz}`;
          const ex = state.cart.find(c => c.key === key);
          if (ex) { ex.qty += 1; ex.checked = true; ex.addedAt = now; }
          else {
            state.cart.unshift({
              key, productId: p.id, productType: getProductMeta(p).product_type,
              title: it.title, article: p.article || '', price: unitPrice, image: it.image,
              colorId: col?.id || null, colorName: col ? getColorName(col) : '',
              colorHex: col?.hex || '#111111', size: sz, qty: 1, maxQty: 50, checked: true, addedAt: now
            });
          }
        });
        saveCartToStorage();
        const activeSlide = stage.querySelector(`.set-slide[data-set-idx="${activeIdx}"]`);
        playFlyToBagAnimation(activeSlide, activeSet.coverImage);
        const l = state.lang || 'ru';
        showToast(l === 'uz' ? '✅ To‘plam savatga qo‘shildi!' : l === 'en' ? '✅ Full set added to bag!' : '✅ Комплект добавлен в корзину!');
      };
    }
  }

  stage.querySelectorAll('.set-slide').forEach(el => {
    el.onclick = () => {
      const idx = parseInt(el.dataset.setIdx, 10);
      if (idx !== homeSetState.index) { homeSetState.index = idx; updateSetView(); }
    };
  });

  if (prevBtn) prevBtn.onclick = () => { if (homeSetState.index > 0) { homeSetState.index--; updateSetView(); } };
  if (nextBtn) nextBtn.onclick = () => { if (homeSetState.index < sets.length - 1) { homeSetState.index++; updateSetView(); } };

  if (!homeSetState.bound) {
    homeSetState.bound = true;
    let startX = 0;
    stage.addEventListener('pointerdown', e => { startX = e.clientX; });
    stage.addEventListener('pointerup', e => {
      const dx = e.clientX - startX;
      if (dx > 45 && homeSetState.index > 0) { homeSetState.index--; updateSetView(); }
      else if (dx < -45 && homeSetState.index < homeSetState.sets.length - 1) { homeSetState.index++; updateSetView(); }
    });
  }

  updateSetView();
}

Object.assign(window, {
  db, STORAGE_BUCKET, ALL_SIZES, ACC_SIZES_PRESET, CHAT_REACTIONS, NINETY_DAYS_MS, ONE_SIZE_TOKEN, SAMARKAND_BRANCHES,
  COLOR_PALETTE, SHOE_SPECS_CATALOG, CABANI_ACC_SPECS_CATALOG, SPEC_SVG_ICONS, DESIGN_TEMPLATES, HEADER_PRESETS, ACCENT_PRESETS, RADIUS_PRESETS, I18N,
  DEVICE_TOKEN, ActiveTimers, registerV31Interval, state, dState,
  t, getLoc, getColorName, formatDateTimeFull, formatDateDayOnly, formatPrice, escapeHtml, showToast, detectAutoSpecIcon,
  getRussianColorName, getExactColorPhotoUrl, isNoSizeToken, getVisibleProductSpecs, getProductMeta, isAccessoryProduct, isUnsizedAccessory,
  getProductDimText, getUnitLabel, getMixedUnitLabel, formatSizeDisplay, getAccessoryColorStock,
  translateSmart, autoTranslateTriplet, uploadMediaSmart, compressImageFile, deleteMediaFromStorage, detectRealMediaFormat, healBannerElement, renderSmartBannerMedia,
  syncVariantsFromProductsJson, fetchStorefrontData, getSourceProducts, getProductCatIds, getCategoryLabel, getProductColorsFor, getVariantsFor, getProductTotalAvailable, getLowStockInfo,
  applyBrandDesign, applyEffectiveDesign, setTheme, toggleLangMenu, applyLanguageUI, setLanguage, applySiteSettingsLinks,
  handleBrandTap, clearAdminState, restoreAdminSession, openAdminLoginModal, attemptAdminLogin,
  renderPromoBanner, handleBannerClick, dismissBanner, buildBannerEffectHtml, renderHeroSlider, onHeroScroll, goToHeroSlide, handleHeroBannerClick,
  getEffectiveDiscountPct, getStoreDiscountMinPct, renderCategories, selectCategory, openPersonalModal, savePersonalization, disablePersonalization, renderPersonalBar,
  openFilterModal, toggleFilterSize, applyFilters, resetFilters, toggleSearch, onSearchInput, clearSearch,
  renderProducts, onCardScroll, toggleDiscountDisplay, clearRecentlyViewed, renderRecentlyViewed, shareProduct, toggleDemoMode, resetAllToHome,
  renderDetail3DStage, selectDepthColor, openDetailVideoPreview, openDetailLightboxCurrent,
  openProductDetail, closeProductDetail, renderProductDetailContent, stepAccessoryDetailQty, onDetailGalleryScroll, goToDetailSlide, scrollDetailGallery,
  selectDetailColor, selectDetailSize, stepDetailComboQty, removeDetailCombo, toggleDetailDiscountDisplay, toggleDetailSave, shareDetailProduct, toggleCabaniAcc,
  openSizeChartModal, closeSizeChartModal, onFootCmInput, applyRecommendedSize,
  editSavedCommentAuthor, previewCommentImage, submitProductComment, editCommentItem, deleteCommentItem,
  toggleSave, openSavedModal, closeSavedModal, openSavedFromSidebar, clearSavedItems,
  openMyOrdersModal, closeMyOrdersModal, openMyOrdersFromSidebar, renderMyOrdersModal, restoreMyOrdersByPhone, hideMyOrderGroup, resumePaymentForOrder, fetchMyOrdersByDevice, updateMyOrdersBadges,
  DEMO_PRODUCTS, DEMO_TRY_LOOKS, renderHero3DShowcase, renderHomeTryLookCarousel, playFlyToBagAnimation, playAddToBagAnimation,
  addSelectedCombosToCart, openCabaniCartModal, closeCabaniCartModal, toggleCartItemCheck, toggleCartSelectAll, stepCartItemQty, removeCartItem, clearCabaniCart,
  openCheckoutForItems, closeCheckoutModal, setCheckoutDelivery, selectCheckoutBranch, enableCheckoutProfileEdit, checkTypedAddressOnMap, detectGpsLocationForCheckout, checkoutCheckedCartItems, submitTelegramOrder, finalizeCheckoutOrder,
  openPaymentModal, renderPaymentModalUI, copyPaymentField, showReceiptUploadStep, handleReceiptFileSelected, cancelUnpaidOrder, openChatWithOrderContext,
  renderTryLookEntry, openTryLookModal, closeTryLookModal, selectTryLookGender, selectTryLookCategory, selectTryLookOutfit, renderTryLookModal, addTryLookBundleToCart, askTryLookInChat,
  askProductInTelegram, openCustomerChatModal, closeCustomerChatModal, submitChatIntroGate, toggleReactionPopover, toggleChatReaction,
  renderCustomerChatMessages, sendCustomerChatMessage, handleCustomerChatPhotoSelected, clearCustomerOwnChatHistory, editChatMsg, deleteChatMsg, pushAutomatedChatNotice, respondToPurchaseOffer,
  hidePreloader, openSidebar, closeAllOverlays
});

async function initApp() {
  const startMs = Date.now();
  const safetyTimer = setTimeout(hidePreloader, 6500);
  try {
    renderSkeleton();
    applyLanguageUI();
    buildFilterSizesGrid();
    if (typeof window.buildPfColorPalette === 'function') window.buildPfColorPalette();
    updateSavedBadges();
    await restoreCartAndSaved90d();
    loadCustomerProfileFromDb();
    if (typeof window.purgeExpiredTrash === 'function') window.purgeExpiredTrash(false);
    await restoreAdminSession();
    await fetchStorefrontData();

    setTheme(state.theme || state.settings.default_theme || 'light', false);
    applyEffectiveDesign();
    applySiteSettingsLinks();
    if (state.personal?.enabled) applyPersonalToFilters();

    const deepId = new URLSearchParams(window.location.search).get('product');
    if (state.products.length === 0) state.demoMode = true;

    renderPromoBanner(); renderHeroSlider(); renderHero3DShowcase(); renderHomeTryLookCarousel(); renderTryLookEntry(); renderCategories(); renderPersonalBar();
    renderProducts(); renderRecentlyViewed(); renderCabaniSizeChart(); updateCartBadges();

    if (deepId) { const f = getSourceProducts().find(x => x.id === deepId); if (f) openProductDetail(f.id); }
    syncCartWithOrderStatuses();
    fetchMyOrdersByDevice();
    pollCustomerUnreadMessagesV31();
    registerV31Interval('customerUnreadPoll', pollCustomerUnreadMessagesV31, 4000);
    initLightboxEvents();

    const activePayTok = localStorage.getItem('cabani_active_pay_token');
    if (activePayTok) {
      try {
        const { data, error } = await db.rpc('customer_get_order_group_by_token', { p_access_token: activePayTok });
        const rows = Array.isArray(data) ? data : (Array.isArray(data?.items) ? data.items : (data ? [data] : []));
        const st = data?.status || rows[0]?.status || '';
        const pst = data?.payment_status || rows[0]?.payment_status || '';
        if (!error && data && st === 'awaiting_payment' && pst === 'unpaid') {
          setTimeout(() => openPaymentModal(activePayTok), 800);
        } else {
          localStorage.removeItem('cabani_active_pay_token');
          state.activePayToken = null;
        }
      } catch (_) {}
    }
  } catch (err) {
    console.error('initApp error:', err);
  } finally {
    clearTimeout(safetyTimer);
    const waitMs = Math.max(0, 650 - (Date.now() - startMs));
    setTimeout(hidePreloader, waitMs);
  }
}

window.addEventListener('DOMContentLoaded', initApp);

