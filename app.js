/* =========================================================
   BLUSH HOUR — app logic
   ========================================================= */
'use strict';

/* ---------------- Data ---------------- */
const PRODUCTS = [
  {
    id: 'p01',
    name: '소프트 크롭 케이블 니트',
    category: '상의',
    price: 39200,
    original: 49000,
    badge: 'NEW',
    colors: [
      { name: '베이비 핑크', hex: '#F0B7CB' },
      { name: '크림', hex: '#F3EADC' },
      { name: '버터', hex: '#F2DCA5' }
    ],
    sizes: [{ label: 'S' }, { label: 'M' }, { label: 'L' }],
    rating: 4.9, reviews: 128, popularity: 98, added: 20261205,
    image: 'assets/images/p01-knit.webp',
    zoom: 'assets/images/p01-knit-zoom.webp',
    desc: '부드러운 케이블 조직과 살짝 짧은 크롭 기장으로 허리 라인을 자연스럽게 살려주는 니트. 이너로, 단독으로 모두 잘 어울려요.',
    material: '울 30%, 나일론 70%',
    care: '드라이클리닝 권장 · 단독 세탁 · 낮은 온도 다림질',
    tags: ['니트', '크롭', '케이블', '베이직', '데일리']
  },
  {
    id: 'p02',
    name: '클래식 오버핏 싱글 자켓',
    category: '아우터',
    price: 151200,
    original: 189000,
    badge: 'BEST',
    colors: [
      { name: '크림', hex: '#F1E9DC' },
      { name: '샌드', hex: '#DBC9B3' },
      { name: '블랙', hex: '#242427' }
    ],
    sizes: [{ label: 'S' }, { label: 'M' }, { label: 'L' }],
    rating: 4.8, reviews: 94, popularity: 92, added: 20261118,
    image: 'assets/images/p02-jacket.webp',
    zoom: 'assets/images/p02-jacket-zoom.webp',
    desc: '힘을 뺀 오버핏 실루엣과 정돈된 라펠이 돋보이는 싱글 자켓. 니트 위에 걸치면 이번 시즌 가장 사랑받는 실루엣이 완성돼요.',
    material: '폴리에스터 62%, 레이온 33%, 스판 5%',
    care: '드라이클리닝 권장 · 직사광선 건조 금지',
    tags: ['자켓', '블레이저', '오버핏', '아우터', '출근룩']
  },
  {
    id: 'p03',
    name: '와이드 데님 팬츠',
    category: '하의',
    price: 55200,
    original: 69000,
    badge: null,
    colors: [
      { name: '라이트 블루', hex: '#B8CCE2' },
      { name: '미디엄 블루', hex: '#7E9DC0' },
      { name: '블랙', hex: '#2A2A2E' }
    ],
    sizes: [{ label: '25' }, { label: '26' }, { label: '27' }, { label: '28' }],
    rating: 4.7, reviews: 210, popularity: 90, added: 20261110,
    image: 'assets/images/p03-denim.webp',
    zoom: 'assets/images/p03-denim-zoom.webp',
    desc: '허리부터 발목까지 떨어지는 깔끔한 와이드 핏. 데님 특유의 탄탄함으로 오래 입어도 실루엣이 무너지지 않아요.',
    material: '코튼 100%',
    care: '찬물 단독 세탁 · 뒤집어서 건조 · 표백제 사용 금지',
    tags: ['데님', '와이드', '팬츠', '청바지', '데일리']
  },
  {
    id: 'p04',
    name: '버터 미니 숄더백',
    category: '가방·잡화',
    price: 71200,
    original: 89000,
    badge: 'NEW',
    colors: [
      { name: '버터', hex: '#EFE0BA' },
      { name: '로지 핑크', hex: '#E9B9C9' },
      { name: '블랙', hex: '#26262A' }
    ],
    sizes: [{ label: 'FREE' }],
    rating: 4.9, reviews: 76, popularity: 88, added: 20261207,
    image: 'assets/images/p04-bag.webp',
    zoom: 'assets/images/p04-bag-zoom.webp',
    desc: '부드러운 레더 소재에 짧은 스트랩을 더한 미니 숄더백. 휴대폰과 카드는 물론 작은 파우치까지 넉넉히 들어가요.',
    material: '합성피혁 100% / 안감 폴리에스터',
    care: '물기와 마찰 주의 · 가죽 전용 크림 사용',
    tags: ['가방', '숄더백', '미니백', '레더', '버터']
  },
  {
    id: 'p05',
    name: '실버 체인 볼드 네크리스',
    category: '액세서리',
    price: 44250,
    original: 59000,
    badge: 'BEST',
    colors: [{ name: '실버', hex: '#C9CDD4' }],
    sizes: [{ label: 'FREE' }],
    rating: 5.0, reviews: 64, popularity: 86, added: 20261122,
    image: 'assets/images/p05-necklace.webp',
    zoom: 'assets/images/p05-necklace-zoom.webp',
    desc: '굵직한 체인 링크가 단연 돋보이는 네크리스. 단독으로 착용하면 룩의 중심이 되고, 레이어드하면 더 풍성해져요.',
    material: '실버 925 도금 / 스테인리스 스틸',
    care: '착용 후 부드러운 천으로 닦아 보관 · 향수 직접 분사 금지',
    tags: ['네크리스', '목걸이', '실버', '체인', '주얼리']
  },
  {
    id: 'p06',
    name: '로즈 새틴 슬립 원피스',
    category: '원피스',
    price: 63200,
    original: 79000,
    badge: 'NEW',
    colors: [
      { name: '로즈', hex: '#D9A0AE' },
      { name: '샴페인', hex: '#E9DCC6' },
      { name: '블랙', hex: '#1F1F22' }
    ],
    sizes: [{ label: 'S', soldOut: true }, { label: 'M' }, { label: 'L' }],
    rating: 4.8, reviews: 41, popularity: 84, added: 20261209,
    image: 'assets/images/p06-dress.webp',
    zoom: 'assets/images/p06-dress-zoom.webp',
    desc: '흐르는 듯한 새틴 소재와 가는 스트랩이 우아한 슬립 원피스. 단독으로도, 니트 위에 레이어드해도 멋스러워요.',
    material: '폴리에스터 97%, 스판 3%',
    care: '손세탁 또는 드라이클리닝 · 낮은 온도 다림질',
    tags: ['원피스', '슬립', '새틴', '드레스', '파티룩']
  },
  {
    id: 'p07',
    name: '스트라이프 피케 카디건',
    category: '상의',
    price: 55200,
    original: 69000,
    badge: 'NEW',
    colors: [
      { name: '핑크 스트라이프', hex: '#F2C4D3' },
      { name: '민트 스트라이프', hex: '#C9E0D6' }
    ],
    sizes: [{ label: 'S' }, { label: 'M' }, { label: 'L' }],
    rating: 4.7, reviews: 58, popularity: 80, added: 20261206,
    image: 'assets/images/p07-cardigan.webp',
    zoom: 'assets/images/p07-cardigan-zoom.webp',
    desc: '산뜻한 스트라이프와 피케 조직이 사랑스러운 반팔 카디건. 단추를 모두 잠그면 티셔츠처럼, 열면 가벼운 아우터처럼.',
    material: '코튼 78%, 나일론 22%',
    care: '찬물 손세탁 · 눕혀서 건조',
    tags: ['카디건', '스트라이프', '피케', '반팔', '니트']
  },
  {
    id: 'p08',
    name: '스웨이드 미니 스커트',
    category: '하의',
    price: 63200,
    original: 79000,
    badge: null,
    colors: [
      { name: '모카', hex: '#9C7A5D' },
      { name: '카멜', hex: '#C6A177' },
      { name: '블랙', hex: '#2A2724' }
    ],
    sizes: [{ label: 'S' }, { label: 'M' }, { label: 'L' }],
    rating: 4.6, reviews: 33, popularity: 74, added: 20261128,
    image: 'assets/images/p08-skirt.webp',
    zoom: 'assets/images/p08-skirt-zoom.webp',
    desc: '보송한 스웨이드 감촉과 A라인 실루엣의 미니 스커트. 타이츠와 부츠를 매치하면 겨울 데일리 룩이 완성돼요.',
    material: '겉감 폴리에스터 90%, 스판 10% / 안감 폴리에스터',
    care: '드라이클리닝 권장 · 물세탁 금지',
    tags: ['스커트', '미니스커트', '스웨이드', '하의', '겨울']
  },
  {
    id: 'p09',
    name: '청키 클라우드 스니커즈',
    category: '가방·잡화',
    price: 103200,
    original: 129000,
    badge: 'BEST',
    colors: [
      { name: '화이트', hex: '#F4F2EE' },
      { name: '크림', hex: '#E7DFD0' }
    ],
    sizes: [{ label: '230' }, { label: '240' }, { label: '250', soldOut: true }],
    rating: 4.8, reviews: 152, popularity: 82, added: 20261115,
    image: 'assets/images/p09-sneakers.webp',
    zoom: 'assets/images/p09-sneakers-zoom.webp',
    desc: '구름처럼 가벼운 쿠셔닝과 볼륨감 있는 아웃솔. 어떤 룩에도 자연스럽게 어울리는 데일리 스니커즈예요.',
    material: '겉감 합성피혁 100% / 고무 아웃솔',
    care: '부드러운 솔로 건식 세척 · 세탁기 사용 금지',
    tags: ['스니커즈', '운동화', '청키', '슈즈', '데일리']
  },
  {
    id: 'p10',
    name: '포근 포근 머플러',
    category: '가방·잡화',
    price: 31200,
    original: 39000,
    badge: 'NEW',
    colors: [
      { name: '핑크', hex: '#EFC2D1' },
      { name: '아이보리', hex: '#F0E8D9' },
      { name: '그레이', hex: '#B9B6B2' }
    ],
    sizes: [{ label: 'FREE' }],
    rating: 4.9, reviews: 27, popularity: 70, added: 20261210,
    image: 'assets/images/p10-muffler.webp',
    zoom: 'assets/images/p10-muffler-zoom.webp',
    desc: '도톰한 파일 조직으로 목을 포근하게 감싸주는 머플러. 코트 위에 두르면 그 자체로 포인트가 돼요.',
    material: '아크릴 65%, 울 35%',
    care: '드라이클리닝 권장 · 보풀은 전용 브러시로 정리',
    tags: ['머플러', '목도리', '겨울', '핑크', '잡화']
  },
  {
    id: 'p11',
    name: '벨티드 트렌치 코트',
    category: '아우터',
    price: 207200,
    original: 259000,
    badge: 'BEST',
    colors: [
      { name: '샌드', hex: '#D6C4AC' },
      { name: '카키', hex: '#ADA68C' }
    ],
    sizes: [{ label: 'S' }, { label: 'M', soldOut: true }, { label: 'L' }],
    rating: 4.9, reviews: 61, popularity: 91, added: 20261112,
    image: 'assets/images/p11-trench.webp',
    zoom: 'assets/images/p11-trench-zoom.webp',
    desc: '클래식한 더블 버튼과 벨트로 허리 라인을 잡아주는 트렌치 코트. 긴 기장이지만 가벼워서 하루 종일 편안해요.',
    material: '코튼 68%, 폴리에스터 32% / 안감 폴리에스터',
    care: '드라이클리닝 권장 · 옷걸이 보관',
    tags: ['트렌치', '코트', '아우터', '벨트', '겨울']
  },
  {
    id: 'p12',
    name: '펄 드롭 이어링 세트',
    category: '액세서리',
    price: 33750,
    original: 45000,
    badge: 'NEW',
    colors: [
      { name: '실버', hex: '#C9CDD4' },
      { name: '골드', hex: '#D9BE8A' }
    ],
    sizes: [{ label: 'FREE' }],
    rating: 4.8, reviews: 39, popularity: 72, added: 20261208,
    image: 'assets/images/p12-earrings.webp',
    zoom: 'assets/images/p12-earrings-zoom.webp',
    desc: '작은 펄이 사랑스럽게 떨어지는 드롭 이어링 세트. 데일리로 부담 없이, 특별한 날에는 포인트로.',
    material: '실버 925 · 큐빅 · 인조 진주',
    care: '착용 후 마른 천으로 닦아 개별 보관',
    tags: ['이어링', '귀걸이', '펄', '주얼리', '세트']
  }
];

const CATEGORIES = ['전체', '상의', '아우터', '가방·잡화', '액세서리', '하의', '원피스'];
const FREE_SHIPPING = 50000;
const SHIPPING_FEE = 3000;
const COUPON_CODE = 'PINK10';
const COUPON_RATE = 0.1;

const LS_CART = 'blushhour.cart.v1';
const LS_WISH = 'blushhour.wish.v1';

/* ---------------- Helpers ---------------- */
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
const won = (n) => Number(n).toLocaleString('ko-KR');
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const pctOf = (p) => Math.round((1 - p.price / p.original) * 100);
const byId = (id) => PRODUCTS.find((p) => p.id === id);

const ICONS = {
  heart: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20s-7.4-4.6-7.4-9.8C4.6 6.9 7 5 9.7 5c1.4 0 2.3.7 2.3 1.6C12 5.7 12.9 5 14.3 5 17 5 19.4 6.9 19.4 10.2 19.4 15.4 12 20 12 20z"/></svg>',
  bag: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5.5 8.5h13l-1 11.5h-11z"/><path d="M9 8.5V7a3 3 0 0 1 6 0v1.5"/></svg>',
  plus: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>',
  minus: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14"/></svg>',
  close: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>',
  check: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
  truck: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2.5 7.5h11v9h-11zM13.5 10.5h4l3 3v3h-7z"/><circle cx="6.5" cy="18" r="1.6"/><circle cx="17" cy="18" r="1.6"/></svg>',
  star: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.8l2.5 5.1 5.6.8-4 4 .9 5.6-5-2.7-5 2.7.9-5.6-4-4 5.6-.8z"/></svg>'
};

function safeParse(v) {
  try { return JSON.parse(v); } catch { return null; }
}

function loadState() {
  let cart = [];
  let wish = [];
  try {
    cart = safeParse(localStorage.getItem(LS_CART)) || [];
    wish = safeParse(localStorage.getItem(LS_WISH)) || [];
  } catch { /* storage unavailable */ }
  return {
    cart: Array.isArray(cart) ? cart.filter((it) => byId(it.id)) : [],
    wish: new Set(Array.isArray(wish) ? wish : [])
  };
}

/* ---------------- State ---------------- */
const saved = loadState();
const state = {
  cat: '전체',
  sort: 'recommend',
  q: '',
  wishOnly: false,
  cart: saved.cart,
  wish: saved.wish,
  coupon: null,
  couponMsg: null,
  drawerView: 'cart',
  lastOrder: null,
  modal: null // { id, color, size, qty, img }
};

function persist() {
  try {
    localStorage.setItem(LS_CART, JSON.stringify(state.cart));
    localStorage.setItem(LS_WISH, JSON.stringify(Array.from(state.wish)));
  } catch { /* ignore */ }
}

/* ---------------- Elements ---------------- */
const el = {
  grid: $('#productGrid'),
  empty: $('#emptyState'),
  result: $('#resultCount'),
  reset: $('#resetFilters'),
  chips: $$('.chip'),
  search: $('#searchInput'),
  searchHeader: $('#searchInputHeader'),
  headerSearch: $('#headerSearch'),
  searchToggle: $('#searchToggle'),
  cartDrawer: $('#cartDrawer'),
  cartBody: $('#cartBody'),
  cartCount: $('#cartCount'),
  wishCount: $('#wishCount'),
  wishToggle: $('#wishToggle'),
  overlay: $('#overlay'),
  modal: $('#productModal'),
  modalShell: $('#modalShell'),
  toast: $('#toast'),
  menu: $('#menuPanel'),
  header: $('#siteHeader')
};

/* ---------------- Toast ---------------- */
let toastTimer;
function toast(msg) {
  $('.toast-text', el.toast).textContent = msg;
  el.toast.classList.add('is-open');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.toast.classList.remove('is-open'), 2400);
}

/* ---------------- Grid ---------------- */
function filteredProducts() {
  const q = state.q.trim().toLowerCase();
  let list = PRODUCTS.filter((p) => {
    if (state.cat !== '전체' && p.category !== state.cat) return false;
    if (state.wishOnly && !state.wish.has(p.id)) return false;
    if (!q) return true;
    const hay = [p.name, p.category, ...(p.tags || []), ...p.colors.map((c) => c.name)]
      .join(' ').toLowerCase();
    return hay.includes(q);
  });

  switch (state.sort) {
    case 'new': list.sort((a, b) => b.added - a.added); break;
    case 'low': list.sort((a, b) => a.price - b.price); break;
    case 'high': list.sort((a, b) => b.price - a.price); break;
    case 'discount': list.sort((a, b) => pctOf(b) - pctOf(a)); break;
    default: list.sort((a, b) => b.popularity - a.popularity);
  }
  return list;
}

function cardHTML(p) {
  const on = state.wish.has(p.id);
  const badge = p.badge
    ? `<span class="badge ${p.badge.toLowerCase()}">${p.badge}</span>`
    : '';
  const swatches = p.colors.slice(0, 4).map(
    (c) => `<span class="swatch" style="background:${c.hex}" title="${c.name}"></span>`
  ).join('') + (p.colors.length > 4 ? `<span class="swatch more">+${p.colors.length - 4}</span>` : '');

  return `
    <article class="card" data-id="${p.id}">
      <div class="card-media">
        <a class="media-link" href="#product" data-open="${p.id}" aria-label="${p.name} 상세 보기"></a>
        <img src="${p.image}" alt="${p.name}" width="860" height="1075" loading="lazy" decoding="async" />
        <div class="badges">${badge}</div>
        <button class="wish-btn ${on ? 'is-on' : ''}" data-wish="${p.id}" aria-pressed="${on}" aria-label="${p.name} 위시리스트 ${on ? '해제' : '추가'}">${ICONS.heart}</button>
        <button class="quick-add" data-quick="${p.id}">${ICONS.bag} 장바구니 담기</button>
      </div>
      <div class="card-info">
        <div class="card-top">
          <span class="cat">${p.category}</span>
          <span class="rating"><span class="star">★</span> ${p.rating.toFixed(1)} <i>(${p.reviews})</i></span>
        </div>
        <h3><a href="#product" data-open="${p.id}" tabindex="-1">${p.name}</a></h3>
        <div class="price-row">
          <span class="pct">${pctOf(p)}%</span>
          <span class="price">${won(p.price)}원</span>
          <del>${won(p.original)}원</del>
        </div>
        <div class="swatches">${swatches}</div>
      </div>
    </article>`;
}

function renderGrid() {
  const list = filteredProducts();
  el.grid.innerHTML = list.map(cardHTML).join('');
  el.grid.hidden = list.length === 0;
  el.empty.hidden = list.length !== 0;

  // stagger entrance
  $$('.card', el.grid).forEach((c, i) => {
    c.style.animationDelay = `${Math.min(i * 35, 280)}ms`;
  });

  const label = state.q.trim()
    ? `‘${esc(state.q.trim())}’ 검색 결과 <b>${list.length}</b>개`
    : state.cat === '전체'
      ? `총 <b>${list.length}</b>개 상품`
      : `${state.cat} <b>${list.length}</b>개 상품`;
  el.result.innerHTML = state.wishOnly ? `위시리스트 <b>${list.length}</b>개` : label;

  const filtered = state.cat !== '전체' || state.q.trim() || state.wishOnly;
  el.reset.hidden = !filtered;

  $$('.chip').forEach((chip) => {
    const active = !state.wishOnly && chip.dataset.cat === state.cat;
    chip.classList.toggle('is-active', active);
    chip.setAttribute('aria-selected', String(active));
  });
  el.wishToggle.classList.toggle('is-active', state.wishOnly);
  el.wishToggle.setAttribute('aria-pressed', String(state.wishOnly));
}

/* ---------------- Counters ---------------- */
function cartQty() {
  return state.cart.reduce((n, it) => n + it.qty, 0);
}
function updateCounters(bump = null) {
  const q = cartQty();
  el.cartCount.textContent = q;
  el.cartCount.classList.toggle('is-on', q > 0);
  el.wishCount.textContent = state.wish.size;
  el.wishCount.classList.toggle('is-on', state.wish.size > 0);
  if (bump) {
    const target = bump === 'cart' ? el.cartCount : el.wishCount;
    target.classList.remove('is-bump');
    void target.offsetWidth;
    target.classList.add('is-bump');
  }
}

/* ---------------- Wishlist ---------------- */
function toggleWish(id) {
  if (state.wish.has(id)) {
    state.wish.delete(id);
    toast('위시리스트에서 삭제했어요');
  } else {
    state.wish.add(id);
    toast('위시리스트에 저장했어요 ♡');
  }
  persist();
  updateCounters('wish');
  $$(`[data-wish="${id}"]`).forEach((btn) => {
    const on = state.wish.has(id);
    btn.classList.toggle('is-on', on);
    btn.setAttribute('aria-pressed', String(on));
    if (btn.classList.contains('wish-btn')) {
      btn.setAttribute('aria-label', `${byId(id).name} 위시리스트 ${on ? '해제' : '추가'}`);
    }
  });
  const modalWish = $('.wish-square');
  if (modalWish && state.modal && state.modal.id === id) modalWish.classList.toggle('is-on', state.wish.has(id));

  if (state.wishOnly) renderGrid();
}

/* ---------------- Cart ---------------- */
function cartTotals() {
  const subtotal = state.cart.reduce((n, it) => n + byId(it.id).price * it.qty, 0);
  const discount = state.coupon ? Math.round(subtotal * COUPON_RATE) : 0;
  const shipping = state.cart.length === 0 || subtotal - discount >= FREE_SHIPPING ? 0 : SHIPPING_FEE;
  return { subtotal, discount, shipping, total: subtotal - discount + shipping };
}

function addToCart(id, colorIndex, size, qty) {
  const p = byId(id);
  if (!p) return;
  const key = `${id}|${colorIndex}|${size}`;
  const found = state.cart.find((it) => it.key === key);
  if (found) {
    found.qty = Math.min(found.qty + qty, 9);
  } else {
    state.cart.push({ key, id, colorIndex, size, qty: Math.min(qty, 9) });
  }
  persist();
  updateCounters('cart');
  renderCart();
  toast(`${p.name}${size !== 'FREE' ? ` / ${size}` : ''} · 장바구니에 담았어요`);
}

function changeQty(key, delta) {
  const it = state.cart.find((x) => x.key === key);
  if (!it) return;
  it.qty = Math.max(1, Math.min(9, it.qty + delta));
  persist();
  updateCounters();
  renderCart();
}

function removeItem(key) {
  state.cart = state.cart.filter((x) => x.key !== key);
  persist();
  updateCounters();
  renderCart();
  toast('장바구니에서 삭제했어요');
}

function cartListHTML() {
  return state.cart.map((it) => {
    const p = byId(it.id);
    const color = p.colors[it.colorIndex] || p.colors[0];
    return `
      <div class="cart-item">
        <div class="cart-thumb"><img src="${p.image}" alt="${p.name}" width="80" height="100" loading="lazy" /></div>
        <div class="cart-item-main">
          <h4>${p.name}</h4>
          <span class="cart-opt">${color.name}${it.size !== 'FREE' ? ` · ${it.size}` : ''}</span>
          <span class="cart-price">${won(p.price * it.qty)}원 <del>${won(p.original * it.qty)}원</del></span>
          <div class="cart-item-foot">
            <div class="qty">
              <button data-qty="-1" data-key="${it.key}" aria-label="수량 줄이기" ${it.qty <= 1 ? 'disabled' : ''}>${ICONS.minus}</button>
              <span aria-label="수량 ${it.qty}">${it.qty}</span>
              <button data-qty="1" data-key="${it.key}" aria-label="수량 늘리기" ${it.qty >= 9 ? 'disabled' : ''}>${ICONS.plus}</button>
            </div>
            <button class="remove-btn" data-remove="${it.key}">삭제</button>
          </div>
        </div>
      </div>`;
  }).join('');
}

function renderCart() {
  const count = cartQty();
  $('#drawerCount').textContent = `(${count})`;

  if (state.drawerView === 'done' && state.lastOrder) {
    el.cartBody.innerHTML = orderDoneHTML(state.lastOrder);
    return;
  }

  if (state.cart.length === 0) {
    el.cartBody.innerHTML = `
      <div class="cart-empty">
        <div class="bag-ico">${ICONS.bag}</div>
        <h3>장바구니가 비어 있어요</h3>
        <p>마음에 드는 아이템을 담아보세요.<br />5만원 이상 구매 시 무료배송이에요.</p>
        <button class="btn btn-dark" data-close-cart>쇼핑하러 가기</button>
      </div>`;
    return;
  }

  const t = cartTotals();
  const remaining = Math.max(0, FREE_SHIPPING - t.subtotal);
  const progress = Math.min(100, Math.round((t.subtotal / FREE_SHIPPING) * 100));
  const shipLine = remaining > 0
    ? `<b>${won(remaining)}원</b> 더 담으면 무료배송!`
    : `무료배송 혜택이 적용됐어요 🎉`;

  el.cartBody.innerHTML = `
    <div class="ship-progress ${remaining === 0 ? 'is-done' : ''}">
      <p>${shipLine}</p>
      <div class="bar"><i style="width:${progress}%"></i></div>
    </div>

    <div class="cart-list">${cartListHTML()}</div>

    <div class="coupon">
      <label for="couponInput">할인 코드</label>
      ${state.coupon ? `
        <div class="coupon-applied">
          <span><b>${state.coupon}</b> · 10% 할인 적용됨</span>
          <button data-coupon-remove>해제</button>
        </div>` : `
        <div class="coupon-row">
          <input id="couponInput" type="text" placeholder="PINK10" autocomplete="off" aria-label="할인 코드 입력" />
          <button data-coupon-apply>적용</button>
        </div>
        <p class="coupon-msg ${state.couponMsg ? state.couponMsg.type : ''}">${state.couponMsg ? state.couponMsg.text : ''}</p>`}
    </div>

    <div class="summary">
      <div class="summary-row"><span>상품 금액</span><span>${won(t.subtotal)}원</span></div>
      ${t.discount ? `<div class="summary-row discount"><span>쿠폰 할인 (${state.coupon})</span><span>-${won(t.discount)}원</span></div>` : ''}
      <div class="summary-row"><span>배송비</span><span>${t.shipping === 0 ? '무료' : `${won(t.shipping)}원`}</span></div>
      <div class="summary-row total"><span>결제 예정 금액</span><strong>${won(t.total)}<small>원</small></strong></div>
    </div>

    <div class="drawer-actions">
      <button class="btn btn-rose btn-block" data-checkout>주문하기 · ${won(t.total)}원</button>
      <p class="drawer-note">데모 사이트로 실제 결제는 이루어지지 않아요.<br />30일 무료 반품 · 평일 오후 2시 이전 당일 출고</p>
    </div>`;
}

function orderDoneHTML(order) {
  return `
    <div class="order-done">
      <div class="done-check">${ICONS.check}</div>
      <h3>주문이 완료됐어요!</h3>
      <p>${order.name}님, 사랑스러운 선택 감사해요 ♡</p>

      <div class="order-box">
        <div class="order-no"><span>주문번호</span><b>${order.no}</b></div>
        <ul class="order-items">
          ${order.items.map((it) => `
            <li>
              <img src="${it.image}" alt="" />
              <div><b>${it.name}</b>${it.option} · ${it.qty}개</div>
            </li>`).join('')}
        </ul>
        <div class="summary-row"><span>상품 금액</span><span>${won(order.subtotal)}원</span></div>
        ${order.discount ? `<div class="summary-row discount"><span>쿠폰 할인</span><span>-${won(order.discount)}원</span></div>` : ''}
        <div class="summary-row"><span>배송비</span><span>${order.shipping === 0 ? '무료' : `${won(order.shipping)}원`}</span></div>
        <div class="summary-row total"><span>결제 금액</span><strong>${won(order.total)}<small>원</small></strong></div>
      </div>

      <div class="delivery-note">
        <b>배송 안내</b><br />
        ${order.deliveryDate} 도착 예정 · CJ대한통운<br />
        송장번호는 출고 후 문자로 보내드려요.
      </div>

      <button class="btn btn-dark btn-block" data-close-cart>계속 쇼핑하기</button>
    </div>`;
}

function checkout() {
  const t = cartTotals();
  if (state.cart.length === 0) return;
  const d = new Date();
  const arrival = new Date(d.getTime() + 2 * 86400000);
  const deliveryDate = `${arrival.getMonth() + 1}월 ${arrival.getDate()}일 (${'일월화수목금토'[arrival.getDay()]})`;
  state.lastOrder = {
    no: `BH-${String(d.getFullYear()).slice(2)}${String(d.getMonth() + 1).padStart(2, '0')}${String(d.getDate()).padStart(2, '0')}-${String(Math.floor(Math.random() * 9000) + 1000)}`,
    name: '영준',
    items: state.cart.map((it) => {
      const p = byId(it.id);
      const color = p.colors[it.colorIndex] || p.colors[0];
      return {
        name: p.name,
        image: p.image,
        option: `${color.name}${it.size !== 'FREE' ? ` / ${it.size}` : ''}`,
        qty: it.qty
      };
    }),
    subtotal: t.subtotal,
    discount: t.discount,
    shipping: t.shipping,
    total: t.total,
    deliveryDate
  };
  state.cart = [];
  state.coupon = null;
  state.couponMsg = null;
  state.drawerView = 'done';
  persist();
  updateCounters();
  renderCart();
  toast('주문이 완료됐어요! (데모)');
}

/* ---------------- Drawer ---------------- */
function openCart() {
  closeModal(false);
  state.drawerView = 'cart';
  renderCart();
  el.overlay.hidden = false;
  requestAnimationFrame(() => el.overlay.classList.add('is-open'));
  el.cartDrawer.classList.add('is-open');
  el.cartDrawer.setAttribute('aria-hidden', 'false');
  lockBody();
  setTimeout(() => $('#cartClose').focus(), 250);
}
function closeCart() {
  el.cartDrawer.classList.remove('is-open');
  el.cartDrawer.setAttribute('aria-hidden', 'true');
  if (!el.modal.classList.contains('is-open') && !el.menu.classList.contains('is-open')) {
    el.overlay.classList.remove('is-open');
    setTimeout(() => { if (!el.overlay.classList.contains('is-open')) el.overlay.hidden = true; }, 350);
    unlockBody();
  }
}

/* ---------------- Modal ---------------- */
function openProduct(id) {
  const p = byId(id);
  if (!p) return;
  state.modal = {
    id,
    color: 0,
    size: p.sizes.length === 1 ? p.sizes[0].label : null,
    qty: 1,
    img: 0
  };
  renderModal();
  closeCart();
  el.modal.hidden = false;
  el.overlay.hidden = false;
  requestAnimationFrame(() => {
    el.overlay.classList.add('is-open');
    el.modal.classList.add('is-open');
  });
  lockBody();
  setTimeout(() => $('.modal-close')?.focus(), 200);
}

function modalPriceHTML() {
  const p = byId(state.modal.id);
  const total = p.price * state.modal.qty;
  return `${won(total)}<small>원</small>`;
}

function renderModal() {
  const p = byId(state.modal.id);
  const m = state.modal;
  const color = p.colors[m.color];
  const on = state.wish.has(p.id);
  const imgs = [p.image, p.zoom];
  const sizes = p.sizes.map((s) => `
    <button class="size-btn ${m.size === s.label ? 'is-active' : ''}" data-size="${s.label}" ${s.soldOut ? 'disabled title="품절"' : ''} aria-label="${s.label}${s.soldOut ? ' 품절' : ''}" aria-pressed="${m.size === s.label}">
      ${s.label}
    </button>`).join('');
  const colors = p.colors.map((c, i) => `
    <button class="color-dot ${i === m.color ? 'is-active' : ''}" style="background:${c.hex}" data-color="${i}" title="${c.name}" aria-label="색상 ${c.name}" aria-pressed="${i === m.color}"></button>`).join('');

  el.modalShell.innerHTML = `
    <button class="modal-close" data-close-modal aria-label="상세 닫기">${ICONS.close}</button>

    <div class="modal-gallery">
      <div class="gallery-main"><img id="galleryMain" src="${imgs[m.img]}" alt="${p.name} 이미지" width="860" height="1075" /></div>
      <div class="gallery-thumbs">
        ${imgs.map((src, i) => `
          <button class="${i === m.img ? 'is-active' : ''}" data-img="${i}" aria-label="이미지 ${i + 1}">
            <img src="${src}" alt="" />
          </button>`).join('')}
      </div>
    </div>

    <div class="modal-info">
      <div class="modal-eyebrow">
        <span class="cat">${p.category}</span>
        ${p.badge ? `<span class="badge ${p.badge.toLowerCase()}">${p.badge}</span>` : ''}
      </div>
      <h2 id="modalTitle">${p.name}</h2>
      <div class="modal-rating">
        <span class="stars">★★★★★</span>
        <span><b>${p.rating.toFixed(1)}</b> / 5</span>
        <span class="divider"></span>
        <span>리뷰 ${p.reviews}개</span>
      </div>

      <div class="modal-price">
        <span class="pct">${pctOf(p)}%</span>
        <strong>${won(p.price)}원</strong>
        <del>${won(p.original)}원</del>
        <span class="save">${won(p.original - p.price)}원 할인</span>
      </div>

      <p style="font-size:13px;line-height:1.85;color:var(--ink-3);margin-bottom:24px">${p.desc}</p>

      <div class="option-block">
        <div class="option-head"><h3>색상 <b>${color.name}</b></h3></div>
        <div class="color-row">${colors}</div>
      </div>

      <div class="option-block">
        <div class="option-head">
          <h3>사이즈 ${m.size ? `<b>${m.size}</b>` : ''}</h3>
          <button data-sizeguide>사이즈 가이드</button>
        </div>
        <div class="size-row" id="sizeRow">${sizes}</div>
      </div>

      <div class="qty-line">
        <span>수량</span>
        <div class="qty">
          <button data-mqty="-1" aria-label="수량 줄이기" ${m.qty <= 1 ? 'disabled' : ''}>${ICONS.minus}</button>
          <span>${m.qty}</span>
          <button data-mqty="1" aria-label="수량 늘리기" ${m.qty >= 9 ? 'disabled' : ''}>${ICONS.plus}</button>
        </div>
      </div>
      <div class="total-line"><span>총 상품 금액</span><strong>${modalPriceHTML()}</strong></div>

      <div class="modal-actions">
        <button class="btn btn-dark" data-modal-add>장바구니 담기</button>
        <button class="wish-square ${on ? 'is-on' : ''}" data-wish="${p.id}" aria-label="위시리스트" aria-pressed="${on}">${ICONS.heart}</button>
      </div>
      <p class="modal-note">${ICONS.truck} 5만원 이상 무료배송 · 평일 2시 이전 당일 출고</p>

      <div class="accordions">
        <details class="accordion" open>
          <summary>상품 정보</summary>
          <div class="acc-body">
            <b>소재</b> · ${p.material}<br />
            <b>세탁</b> · ${p.care}<br />
            <b>제조국</b> · 대한민국
          </div>
        </details>
        <details class="accordion">
          <summary>배송 · 교환 · 반품</summary>
          <div class="acc-body">
            평일 오후 2시 이전 결제 시 당일 출고되며, 평균 1~3일 내 도착합니다.<br />
            받은 날부터 30일 이내 무료 반품 가능 (택 1회 제공).<br />
            단, 착용 흔적이나 라벨 제거 시 교환·반품이 제한될 수 있어요.
          </div>
        </details>
        <details class="accordion" id="sizeAcc">
          <summary>사이즈 가이드</summary>
          <div class="acc-body">
            S · 총장 52 / 어깨 38 / 가슴 44 cm<br />
            M · 총장 54 / 어깨 40 / 가슴 46 cm<br />
            L · 총장 56 / 어깨 42 / 가슴 48 cm<br />
            <span style="color:var(--muted)">측정 방법에 따라 1~2cm 오차가 있을 수 있어요.</span>
          </div>
        </details>
      </div>
    </div>`;
}

function closeModal(restoreOverlay = true) {
  if (!el.modal.classList.contains('is-open')) return;
  el.modal.classList.remove('is-open');
  setTimeout(() => {
    el.modal.hidden = true;
    el.modalShell.innerHTML = '';
  }, 320);
  state.modal = null;
  if (restoreOverlay && !el.cartDrawer.classList.contains('is-open') && !el.menu.classList.contains('is-open')) {
    el.overlay.classList.remove('is-open');
    setTimeout(() => { if (!el.overlay.classList.contains('is-open')) el.overlay.hidden = true; }, 350);
    unlockBody();
  }
}

/* ---------------- Overlay / body lock ---------------- */
function lockBody() { document.body.classList.add('is-locked'); }
function unlockBody() {
  if (!el.cartDrawer.classList.contains('is-open') &&
      !el.modal.classList.contains('is-open') &&
      !el.menu.classList.contains('is-open')) {
    document.body.classList.remove('is-locked');
  }
}

/* ---------------- Header / menu ---------------- */
function closeMenu() {
  el.menu.classList.remove('is-open');
  el.menu.setAttribute('aria-hidden', 'true');
  $('#menuOpen').setAttribute('aria-expanded', 'false');
  if (!el.cartDrawer.classList.contains('is-open') && !el.modal.classList.contains('is-open')) {
    el.overlay.classList.remove('is-open');
    setTimeout(() => { if (!el.overlay.classList.contains('is-open')) el.overlay.hidden = true; }, 350);
    unlockBody();
  }
}

function openMenu() {
  closeModal(false);
  closeCart();
  el.overlay.hidden = false;
  requestAnimationFrame(() => el.overlay.classList.add('is-open'));
  el.menu.classList.add('is-open');
  el.menu.setAttribute('aria-hidden', 'false');
  $('#menuOpen').setAttribute('aria-expanded', 'true');
  lockBody();
}

function setCategory(cat, sort) {
  state.cat = CATEGORIES.includes(cat) ? cat : '전체';
  state.wishOnly = false;
  if (sort) {
    state.sort = sort;
    $('#sortSelect').value = sort;
  }
  renderGrid();
}

function scrollToShop() {
  $('#shop').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

/* ---------------- Events ---------------- */
/* grid interactions */
el.grid.addEventListener('click', (e) => {
  const wishBtn = e.target.closest('[data-wish]');
  if (wishBtn) { e.stopPropagation(); toggleWish(wishBtn.dataset.wish); return; }
  const quick = e.target.closest('[data-quick]');
  if (quick) {
    e.stopPropagation();
    const p = byId(quick.dataset.quick);
    if (p.sizes.length > 1) { openProduct(p.id); return; }
    addToCart(p.id, 0, p.sizes[0].label, 1);
    return;
  }
  const opener = e.target.closest('[data-open]');
  if (opener) { e.preventDefault(); openProduct(opener.dataset.open); }
});

/* chips */
$('.chips').addEventListener('click', (e) => {
  const chip = e.target.closest('.chip');
  if (!chip) return;
  state.cat = chip.dataset.cat;
  state.wishOnly = false;
  renderGrid();
});

/* sort */
$('#sortSelect').addEventListener('change', (e) => {
  state.sort = e.target.value;
  renderGrid();
});

/* search (toolbar + header) */
function onSearch(value, source) {
  state.q = value;
  if (source !== 'header') el.searchHeader.value = value;
  if (source !== 'toolbar') el.search.value = value;
  renderGrid();
}
el.search.addEventListener('input', (e) => onSearch(e.target.value, 'toolbar'));
el.searchHeader.addEventListener('input', (e) => onSearch(e.target.value, 'header'));

el.searchToggle.addEventListener('click', () => {
  el.headerSearch.classList.toggle('is-open');
  const open = el.headerSearch.classList.contains('is-open');
  el.searchToggle.setAttribute('aria-expanded', String(open));
  el.searchToggle.classList.toggle('is-active', open);
  if (open) setTimeout(() => el.searchHeader.focus(), 120);
});
$('#searchClose').addEventListener('click', () => {
  el.headerSearch.classList.remove('is-open');
  el.searchToggle.setAttribute('aria-expanded', 'false');
  el.searchToggle.classList.remove('is-active');
});

/* reset */
function resetFilters() {
  state.cat = '전체';
  state.q = '';
  state.wishOnly = false;
  state.sort = 'recommend';
  el.search.value = '';
  el.searchHeader.value = '';
  $('#sortSelect').value = 'recommend';
  renderGrid();
}
el.reset.addEventListener('click', resetFilters);
$('#emptyReset').addEventListener('click', resetFilters);

/* nav / footer category links */
document.addEventListener('click', (e) => {
  const catLink = e.target.closest('a[data-cat]');
  if (catLink) {
    e.preventDefault();
    setCategory(catLink.dataset.cat, catLink.dataset.sort);
    closeMenu();
    scrollToShop();
    return;
  }
  const info = e.target.closest('[data-info]');
  if (info) {
    e.preventDefault();
    toast('데모 사이트예요. 실제 안내는 준비 중이에요 :)');
    return;
  }
  const join = e.target.closest('[data-join]');
  if (join) {
    e.preventDefault();
    closeMenu();
    document.querySelector('#clubEmail').scrollIntoView({ behavior: 'smooth', block: 'center' });
    setTimeout(() => document.querySelector('#clubEmail').focus(), 500);
    return;
  }
});

/* header cart / wishlist */
$('#cartToggle').addEventListener('click', openCart);
$('#cartClose').addEventListener('click', closeCart);
el.wishToggle.addEventListener('click', () => {
  state.wishOnly = !state.wishOnly;
  if (state.wishOnly) state.cat = '전체';
  renderGrid();
  if (state.wishOnly) {
    scrollToShop();
    if (state.wish.size === 0) toast('아직 담아둔 아이템이 없어요');
  }
});

/* menu */
$('#menuOpen').addEventListener('click', openMenu);
$('#menuClose').addEventListener('click', closeMenu);
$$('.menu-nav a').forEach((a) => a.addEventListener('click', () => closeMenu()));

/* footer editorial link smooth handled by anchor */

/* overlay */
el.overlay.addEventListener('click', () => {
  if (el.modal.classList.contains('is-open')) { closeModal(); return; }
  if (el.cartDrawer.classList.contains('is-open')) { closeCart(); return; }
  if (el.menu.classList.contains('is-open')) closeMenu();
});

/* modal interactions */
el.modalShell.addEventListener('click', (e) => {
  const m = state.modal;
  if (!m) return;

  if (e.target.closest('[data-close-modal]')) { closeModal(); return; }

  const imgBtn = e.target.closest('[data-img]');
  if (imgBtn) {
    m.img = Number(imgBtn.dataset.img);
    $('#galleryMain').src = [byId(m.id).image, byId(m.id).zoom][m.img];
    $$('.gallery-thumbs button').forEach((b) => b.classList.toggle('is-active', b === imgBtn));
    return;
  }

  const colorBtn = e.target.closest('[data-color]');
  if (colorBtn) {
    m.color = Number(colorBtn.dataset.color);
    $$('.color-dot').forEach((b) => b.classList.toggle('is-active', b === colorBtn));
    const p = byId(m.id);
    $('.option-head h3').innerHTML = `색상 <b>${p.colors[m.color].name}</b>`;
    return;
  }

  const sizeBtn = e.target.closest('[data-size]');
  if (sizeBtn && !sizeBtn.disabled) {
    m.size = sizeBtn.dataset.size;
    $$('.size-btn').forEach((b) => {
      b.classList.toggle('is-active', b === sizeBtn);
      b.setAttribute('aria-pressed', String(b === sizeBtn));
    });
    const head = $$('.option-head h3')[1];
    if (head) head.innerHTML = `사이즈 <b>${m.size}</b>`;
    return;
  }

  const mqty = e.target.closest('[data-mqty]');
  if (mqty) {
    m.qty = Math.max(1, Math.min(9, m.qty + Number(mqty.dataset.mqty)));
    const qtyBox = $('.qty-line .qty');
    qtyBox.innerHTML = `
      <button data-mqty="-1" aria-label="수량 줄이기" ${m.qty <= 1 ? 'disabled' : ''}>${ICONS.minus}</button>
      <span>${m.qty}</span>
      <button data-mqty="1" aria-label="수량 늘리기" ${m.qty >= 9 ? 'disabled' : ''}>${ICONS.plus}</button>`;
    $('.total-line strong').innerHTML = modalPriceHTML();
    return;
  }

  if (e.target.closest('[data-modal-add]')) {
    if (!m.size) {
      toast('사이즈를 선택해 주세요');
      $('#sizeRow').scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }
    addToCart(m.id, m.color, m.size, m.qty);
    closeModal();
    openCart();
    return;
  }

  if (e.target.closest('[data-sizeguide]')) {
    const acc = $('#sizeAcc');
    if (acc) {
      acc.open = true;
      acc.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
    return;
  }

  const wish = e.target.closest('[data-wish]');
  if (wish) { toggleWish(wish.dataset.wish); return; }
});

/* cart interactions */
el.cartBody.addEventListener('click', (e) => {
  const mqty = e.target.closest('[data-qty]');
  if (mqty) { changeQty(mqty.dataset.key, Number(mqty.dataset.qty)); return; }

  const rm = e.target.closest('[data-remove]');
  if (rm) { removeItem(rm.dataset.remove); return; }

  if (e.target.closest('[data-checkout]')) { checkout(); return; }

  if (e.target.closest('[data-close-cart]')) {
    closeCart();
    scrollToShop();
    return;
  }

  if (e.target.closest('[data-coupon-apply]')) {
    const input = $('#couponInput');
    const code = (input?.value || '').trim().toUpperCase();
    if (!code) {
      state.couponMsg = { type: 'err', text: '할인 코드를 입력해 주세요.' };
      renderCart();
      $('#couponInput')?.focus();
      return;
    }
    if (code === COUPON_CODE) {
      state.coupon = COUPON_CODE;
      state.couponMsg = null;
      renderCart();
      toast('PINK10 쿠폰이 적용됐어요 · 10% 할인');
    } else {
      state.couponMsg = { type: 'err', text: '사용할 수 없는 코드예요. (힌트: PINK10)' };
      renderCart();
      $('#couponInput')?.focus();
    }
    return;
  }

  const removeCoupon = e.target.closest('[data-coupon-remove]');
  if (removeCoupon) {
    state.coupon = null;
    state.couponMsg = null;
    renderCart();
    toast('쿠폰을 해제했어요');
  }
});

/* coupon input enter */
el.cartBody.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' && e.target.id === 'couponInput') {
    e.preventDefault();
    $('[data-coupon-apply]')?.click();
  }
});

/* club form */
$('#clubForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const input = $('#clubEmail');
  const value = input.value.trim();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)) {
    toast('올바른 이메일 주소를 입력해 주세요');
    input.focus();
    return;
  }
  input.value = '';
  toast('가입 완료! 10% 쿠폰을 보내드렸어요 (데모)');
});

/* hero look tag */
document.getElementById('heroTag')?.addEventListener('click', () => openProduct('p01'));

/* editorial shop button */
document.querySelector('[data-shop-look]')?.addEventListener('click', () => {
  setCategory('전체', 'new');
  scrollToShop();
});

/* keyboard */
document.addEventListener('keydown', (e) => {
  if (e.key !== 'Escape') return;
  if (el.headerSearch.classList.contains('is-open')) {
    el.headerSearch.classList.remove('is-open');
    el.searchToggle.setAttribute('aria-expanded', 'false');
    el.searchToggle.classList.remove('is-active');
  }
  if (el.modal.classList.contains('is-open')) { closeModal(); return; }
  if (el.cartDrawer.classList.contains('is-open')) { closeCart(); return; }
  if (el.menu.classList.contains('is-open')) closeMenu();
});

/* header scroll state */
let lastY = window.scrollY;
window.addEventListener('scroll', () => {
  el.header.classList.toggle('is-scrolled', window.scrollY > 8);
  lastY = window.scrollY;
}, { passive: true });

/* reveal sections */
const revealTargets = $$('.shop-head, .toolbar, .editorial-media, .editorial-copy, .club-inner, .trust-inner');
revealTargets.forEach((t) => t.classList.add('reveal'));
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px' });
  revealTargets.forEach((t) => io.observe(t));
} else {
  revealTargets.forEach((t) => t.classList.add('in'));
}

/* ---------------- Init ---------------- */
updateCounters();
renderGrid();
renderCart();
