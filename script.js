/* ------------------------------------------------------------------
   로스트사가 쿨감표 원본 데이터
   "이름 포인트 쿨타임, 포인트 쿨타임, ..." 형태의 줄을 그대로 옮겨두고
   아래 parseLine() 에서 파싱합니다. "(고정)" 이 붙은 줄은 고정 쿨타임입니다.
------------------------------------------------------------------- */
const RAW_DATA = {
  "무기": `
메피무 231 15, 195 16, 147 17, 125 18, 89 19, 76 20, 51 21
미낫무 214 17, 186 18, 143 19, 124 20
사신무진 266 18, 201 19, 179 20, 141 21
스트무 241 19, 210 20, 167 21, 148 22
엑자일 235 14, 168 15, 143 16, 99 17, 84 18, 56 19, 44 20, 21 21
오멘무 245 18, 186 19, 165 20, 128 21, 111 22, 84 23
태을무 266 18, 201 19, 179 20, 141 21
티르무 241 16, 178 17, 156 18, 115 19
프슈무 241 16, 178 17, 156 18, 115 19
한조무 252 13, 208 14, 150 15, 126 16
헤클무 214 17, 186 18, 143 19, 124 20
패러무 228 12, 156 13, 128 14, 85 15, 67 16
글키무 231 15, 195 16, 147 17, 125 18, 89 19, 76 20, 51 21
강림무 258 17, 223 18, 172 19, 152 20, 115 21
공병무 245 18, 186 19, 165 20, 128 21, 111 22, 84 23
김윤성 236 17, 202 18, 158 19, 138 20, 102 21
나메무 231 15, 195 16, 147 17, 125 18, 89 19, 76 20, 51 21
나타무 214 17, 186 18, 143 19, 124 20
네피림 254 15, 214 16, 164 17, 143 18, 91 19
뉴클무 280 13, 235 14, 168 15, 143 16
닼시무 241 16, 178 17, 156 18, 115 19
라메무 228 12, 156 13, 128 14, 84 15, 67 16
라비아타 262 14, 186 15, 160 16, 115 17, 96 18, 67 19, 54 20, 31 21
리무기 241 16, 178 17, 156 18, 115 19
마그네틱 258 17, 223 18, 172 19, 152 20, 115 21
마피아무 167 7, 77 8
무림무 98 15
메딕무 11 (고정)
방탄무 214 17, 186 18, 143 19, 124 20
복서무 252 13, 208 14, 150 15, 127 16
빅디무 256 10, 199 11, 130 12, 80 13, 61 14
빨망무 250 16, 186 17, 164 18, 124 19
사이즈 262 14, 186 15, 160 16, 115 17, 96 18, 67 19, 54 20, 31 21
서퍼무 226 21, 199 22, 162 23, 130 24
쉐레무 231 15, 195 16, 147 17, 125 18, 89 19, 76 20, 51 21
아메무 256 10, 199 11, 130 12, 80 13, 61 14
암주무 214 17, 186 18, 143 19
어스메이지무 214 17, 186 18, 143 19
얼신무 214 17, 186 18, 143 19, 124 20
연금무 241 16, 178 17, 156 18, 115 19, 97 20, 71 21
오딘무 84 15
유령무 231 15, 195 16, 147 17, 125 18, 89 19, 76 20, 51 21
음양무 248 20, 193 21, 174 22, 140 23
제갈무 241 16, 178 17, 156 18
제우스 214 17, 186 18, 143 19
티메무 241 16, 178 17, 156 18, 115 19, 97 20, 71 21
트헌무 256 10, 199 11, 130 12, 80 13, 61 14
카게무 256 10, 199 11, 130 12, 80 13, 61 14
카포무 262 14, 186 15, 160 16, 115 17, 96 18, 67 19, 54 20, 31 21
크로우무 231 15, 195 16, 147 17, 125 18, 89 19, 76 20, 51 21
파메무 228 12, 156 13, 128 14, 85 15, 67 16
파파라치 290 14, 205 15, 178 16, 131 17
펜리르 231 15, 195 16, 147 17, 125 18, 89 19, 76 20, 51 21
풍신무 241 16, 178 17, 156 18, 115 19, 97 20, 71 21
하루 에스티아 231 15, 195 16, 147 17, 125 18, 89 19, 76 20, 51 21
화학무 258 17, 223 18, 172 19, 152 20, 115 21
`,
  "갑옷": `
기슈갑 241 16, 178 17, 156 18, 115 19
스렌갑 258 17, 223 18, 172 19, 152 20, 115 21
오멘갑 280 13, 235 14, 168 15, 143 16
청룡갑 241 19, 210 20, 167 21, 148 22
카르나 249 20, 193 21, 174 22, 139 23
티르갑 241 16, 178 17, 156 18, 115 19
바리갑 258 17, 223 18, 172 19, 152 20, 115 21
패러갑 241 16, 178 17, 156 18, 115 19
헤클갑 223 13, 186 14, 133 15, 109 16, 75 17
크로노갑 196 20, 158 21, 96 22
여포갑 258 17, 223 18, 172 19, 152 20, 115 21
고쉐갑 262 14, 186 15, 160 16, 115 17, 96 18, 67 19, 54 20, 31 21
기계갑 262 14, 186 15, 160 16, 115 17, 96 18, 67 19, 54 20, 31 21
그래플러갑 258 17, 223 18, 172 19, 152 20, 115 21
드라갑 262 14, 186 15, 160 16, 115 17
메전갑 241 16, 178 17, 156 18, 115 19
삐에로갑 258 17, 223 18, 172 19, 152 20, 115 21
사제갑 221 24, 181 25, 150 26, 135 27
서큐갑 262 14, 186 15, 160 16, 115 17, 96 18, 67 19, 54 20, 31 21
스카디갑 241 16, 178 17, 156 18, 115 19
스카하크갑 266 18, 201 19, 179 20, 141 21
수도승갑 262 14, 186 15, 160 16, 115 17, 96 18, 67 19, 54 20, 31 21
시간지기갑 287 20, 226 21, 199 22, 162 23, 146 24
시즈갑 228 12, 156 13, 128 14, 85 15, 67 16
신농갑 231 15, 195 16, 147 17, 125 18, 89 19, 76 20, 51 21
아맨갑 223 13, 186 14, 133 15, 109 16, 75 17
아르고스갑 252 13, 208 14, 150 15, 127 16
아서갑 16 (고정)
어스메이지갑 228 12, 156 13, 128 14
엘라임갑 280 13, 235 14, 168 15, 143 16
이브갑 258 17, 223 18, 172 19, 152 20, 115 21
염제갑 241 16, 178 17, 156 18, 115 19
요술갑 214 17, 186 18, 148 19
은신 256 10, 199 11, 130 12, 80 13, 61 14
이클갑 241 19, 210 20, 167 21, 148 22
인형사 84 15
인퀴갑 228 12, 156 13, 128 14, 85 15, 67 16
임팩갑 258 17, 223 18, 172 19, 152 20, 115 21
중력갑 204 8, 115 9, 84 10
초능갑 205 15, 178 16, 131 17
초시공갑 262 14, 186 15, 160 16, 115 17, 96 18, 67 19, 54 20, 31 21
초월갑 241 16, 178 17, 156 18
크로우갑 244 21, 216 22, 178 23
크루세이더갑 252 13, 208 14, 150 15, 127 16
타강갑 258 17, 223 18, 172 19, 152 20, 115 21
트리니티갑 262 14, 186 15, 160 16, 115 17, 96 18, 67 19, 54 20, 31 21
파계갑 205 15, 178 16, 131 17
패트갑 228 12, 156 13, 128 14, 85 15, 67 16
퓨리갑 262 14, 186 15, 160 16, 115 17, 96 18, 67 19, 54 20, 31 21
`,
  "투구": `
데몬모 241 19, 210 20, 167 21, 148 22
스렌모 214 17, 186 18, 143 19
스트모 258 17, 223 18, 172 19, 152 20, 115 21
메피뿔 266 18, 201 19, 179 20, 141 21
엑자모 252 13, 208 14, 150 15, 126 16
헤클모 235 14, 168 15, 143 16, 99 17, 84 18, 56 19, 44 20, 21 21
글키모 205 15, 178 16, 131 17
한조모 262 14, 186 15, 160 16, 115 17, 96 18, 67 19, 54 20, 31 21
크로노모 196 13, 167 14, 115 15, 94 16
여포모 228 12, 156 13, 128 14
가드너모 262 14, 186 15, 160 16, 115 17, 96 18, 67 19, 54 20, 31 21
가디언모 241 16, 178 17, 156 18
갈포드모 258 17, 223 18, 172 19, 152 20, 115 21
강령모 214 17, 186 18, 143 19, 124 20
고쉐모 241 16, 178 17, 156 18
귀무사모 241 16, 178 17, 156 18, 115 19
대모달모 233 22, 186 23, 169 24, 137 25
드루모 266 18, 201 19, 179 20, 140 21
로빈모 269 11, 175 12, 115 13, 91 14, 56 15
레이져모 186 10, 148 11, 88 12, 48 13
릴리모 262 14, 186 15, 160 16, 115 17, 96 18, 67 19, 54 20, 31 21
메딕모 233 22, 186 23, 169 24, 137 25
메스텔레포트 256 10, 199 11, 130 12, 80 13, 61 14
바터모 241 16, 178 17, 156 18, 115 19
발키리모 258 17, 223 18, 172 19, 152 20, 115 21
방탄모 196 13, 167 14, 115 15, 94 16
벅스모 262 14, 186 15, 160 16, 115 17, 96 18, 67 19, 54 20, 31 21
뱀파모 258 17, 223 18, 172 19, 152 20, 115 21
배본모 241 16, 178 17, 156 18, 115 19
보호막 256 10, 199 11, 130 12, 80 13, 61 14
브알모 262 14, 186 15, 160 16, 115 17, 96 18, 67 19, 54 20, 31 21
사제모 262 14, 186 15, 160 16, 115 17, 96 18, 67 19, 54 20, 31 21
사티모 262 14, 186 15, 160 16, 115 17, 96 18, 67 19, 54 20, 31 21
스카하크모 214 17, 186 18, 143 19
신농뿔 258 17, 223 18, 172 19, 152 20, 115 21
실랏모 231 15, 195 16, 147 17
아맨모 228 12, 156 13, 128 14
연금모 262 14, 186 15, 160 16, 115 17, 96 18, 67 19, 54 20, 31 21
요귀 265 16, 194 17, 171 18, 129 19, 69 22
요술모 231 15, 195 16, 147 17, 125 18, 89 19, 76 20, 51 21
인퀴모 231 15, 195 16, 147 17, 125 18, 89 19, 76 20, 51 21
윈드가드 252 13, 208 14, 150 15, 127 16
전우치모 258 17, 223 18, 172 19, 152 20, 115 21
조자룡모 262 14, 186 15, 160 16, 115 17, 96 18, 67 19, 54 20, 31 21
칼리모 214 17, 186 18, 143 19
크루세이더모 214 17, 186 18, 143 19, 124 20
타강모 266 18, 201 19, 179 20, 140 21
티메모 214 17, 186 18, 143 19, 124 20
파계모 186 10, 148 11, 88 12, 48 13
패트모 231 15, 195 16, 147 17, 125 18, 89 19, 76 20, 51 21
페르소나모 258 17, 223 18, 172 19, 152 20, 115 21
호크모 228 12, 156 13, 128 14
후크모 280 19, 248 20, 193 21, 174 22, 139 23
`,
  "망토": `
메피망 241 19, 210 20, 167 21, 131 22, 115 23
미낫망 258 17, 223 18, 172 19, 152 20, 115 21
엑자망 236 17, 202 18, 158 19, 138 20, 102 21
체인지망 231 15, 195 16, 147 17, 125 18, 89 19, 76 20, 51 21
티르망 80 13
현무망 231 15, 195 16, 147 17, 125 18, 89 19, 76 20, 51 21
글키망 258 17, 223 18, 172 19, 152 20, 115 21
크로노망 228 12, 156 13, 128 14, 85 15, 67 16
강림망 241 19, 210 20, 167 21, 148 22
격장 231 15, 195 16, 147 17, 125 18, 89 19, 76 20, 51 21
결계도승 231 15, 195 16, 147 17, 125 18, 89 19, 76 20, 51 21
고쉐망 214 17, 186 18, 143 19
고위사제망 25 (고정)
공학폭파병 280 19, 248 20, 193 21, 174 22, 139 23
권왕망 228 12, 156 13, 128 14, 85 15, 67 16
기공사망 20 (고정)
낚시대 252 13, 208 14, 150 15, 126 16
대모달망 216 16, 162 17
데미갓 276 14, 226 15, 204 16, 164 17, 147 18, 116 19
도술사망 241 16, 178 17, 156 18
독병 231 15, 195 16, 147 17, 125 18, 89 19, 76 20, 51 21
드루망 241 16, 178 17, 156 18
매블망 196 13, 167 14, 115 15, 94 16
메가배트 256 10, 199 11, 130 12, 80 13, 61 14
메전망 194 17, 171 18, 129 19, 69 22
메딕망 258 17, 223 18, 172 19, 152 20, 115 21
방사포 241 16, 178 17, 156 18
버망 256 10, 199 11, 130 12, 80 13, 61 14
벅스윙 252 13, 208 14, 150 15, 126 16, 87 17
복서망 266 18, 201 19, 179 20, 141 21
비급 265 32, 245 33, 209 34, 194 35, 182 36, 171 37, 149 38
사이버망 241 16, 178 17, 156 18, 115 19
사제망 258 17, 223 18, 172 19, 152 20, 115 21
스카디망 266 18, 201 19, 179 20, 141 21, 123 22, 93 23
스파망 256 10, 199 11, 130 12, 80 13, 61 14
슬래셔망 258 17, 223 18, 172 19, 152 20, 115 21
아맨망 266 18, 201 19, 179 20, 141 21
아복망 252 13, 208 14, 150 15, 126 16, 87 17
아서망 186 10, 148 11, 88 12, 48 13
악도망 231 15, 195 16, 147 17, 125 18, 89 19, 76 20, 51 21
얼음저항 223 9, 133 10
에연망 233 22, 186 23, 169 24, 137 25
연막탄 241 16, 178 17, 156 18, 115 19
일섬검 231 15, 195 16, 147 17, 125 18, 89 19, 76 20, 51 21
임페망 262 14, 186 15, 160 16, 115 17
제우스망 214 17, 186 18, 143 19, 124 20
초시공망 196 13, 167 14, 115 15, 94 16
조자룡망 186 10, 148 11, 88 12, 48 13
크로우망 266 18, 201 19, 179 20, 141 21
크루세이더망 196 13, 167 14, 115 15, 94 16
투우사망 147 17
트리니티망 252 13, 208 14, 150 15, 126 16, 87 17
티메망 204 8, 115 9, 84 10
팅커벨 266 18, 201 19, 179 20, 141 21
파괴자망 258 17, 223 18, 172 19, 152 20, 115 21
파라오망 241 16, 178 17, 156 18
풍신망 262 14, 186 15, 160 16, 115 17, 96 18, 67 19, 54 20, 31 21
하루망 235 14, 168 15, 143 16, 99 17, 84 18, 56 19, 44 20, 21 21
현판 221 24
`
};

/* ------------------------------------------------------------------
   파싱: "이름 포인트 쿨타임, 포인트 쿨타임 ..." -> { name, category, breakpoints }
   "(고정)" 이 포함된 줄은 -> { name, category, fixed }
------------------------------------------------------------------- */
function parseLine(line, category) {
  const trimmed = line.trim();
  if (!trimmed) return null;

  const nameMatch = trimmed.match(/^([^\d]+)/);
  if (!nameMatch) return null;

  const name = nameMatch[1].trim();
  const rest = trimmed.slice(nameMatch[0].length);

  if (rest.includes("고정")) {
    const num = rest.match(/\d+/);
    return { name, category, fixed: num ? parseInt(num[0], 10) : null };
  }

  const nums = (rest.match(/\d+/g) || []).map(n => parseInt(n, 10));
  const breakpoints = [];
  for (let i = 0; i + 1 < nums.length; i += 2) {
    breakpoints.push({ p: nums[i], cd: nums[i + 1] });
  }
  if (breakpoints.length === 0) return null;

  breakpoints.sort((a, b) => b.p - a.p);
  return { name, category, breakpoints };
}

function buildItems() {
  const items = [];
  Object.keys(RAW_DATA).forEach(category => {
    RAW_DATA[category].split("\n").forEach(line => {
      const item = parseLine(line, category);
      if (item) items.push(item);
    });
  });
  return items;
}

const ITEMS = buildItems();

/* ------------------------------------------------------------------
   카테고리 아이콘 (인라인 SVG, currentColor 사용)
------------------------------------------------------------------- */
const CATEGORY_ICONS = {
  "무기": `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14.5 3.5 L20.5 9.5 L11 19 L7 19 L7 15 Z"/><path d="M7 15 L4 18"/><path d="M13 5 L19 11"/></svg>`,
  "갑옷": `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M12 2 L20 5 V11 C20 16 16.5 20 12 22 C7.5 20 4 16 4 11 V5 Z"/></svg>`,
  "투구": `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M4 14 C4 7 8 3 12 3 C16 3 20 7 20 14 L20 16 L4 16 Z"/><path d="M4 16 L4 18 C4 19 5 20 6 20 L8 20 L8 16"/><path d="M16 16 L16 20 L18 20 C19 20 20 19 20 18 L20 16"/><line x1="12" y1="3" x2="12" y2="16"/></svg>`,
  "망토": `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"><path d="M9 3 H15 L17 6 L20 20 L14 17 L12 20 L10 17 L4 20 L7 6 Z"/></svg>`
};

/* ------------------------------------------------------------------
   배경 이펙트: 떠오르는 불꽃 파티클
------------------------------------------------------------------- */
function spawnParticles() {
  const container = document.getElementById("particles");
  if (!container) return;
  const count = 26;
  for (let i = 0; i < count; i++) {
    const ember = document.createElement("span");
    ember.className = "ember";
    const size = 3 + Math.random() * 4;
    const duration = 8 + Math.random() * 10;
    const delay = -Math.random() * duration;
    ember.style.left = `${Math.random() * 100}%`;
    ember.style.width = `${size}px`;
    ember.style.height = `${size}px`;
    ember.style.animationDuration = `${duration}s`;
    ember.style.animationDelay = `${delay}s`;
    container.appendChild(ember);
  }
}

/* ------------------------------------------------------------------
   상태 & DOM
------------------------------------------------------------------- */
let state = {
  category: "전체",
  query: "",
  selected: null
};

const itemListEl = document.getElementById("itemList");
const itemCountEl = document.getElementById("itemCount");
const detailPanelEl = document.getElementById("detailPanel");
const searchInputEl = document.getElementById("searchInput");
const categoryTabsEl = document.getElementById("categoryTabs");

function getFilteredItems() {
  return ITEMS.filter(item => {
    const matchesCategory = state.category === "전체" || item.category === state.category;
    const matchesQuery = item.name.toLowerCase().includes(state.query.toLowerCase());
    return matchesCategory && matchesQuery;
  });
}

function renderList() {
  const filtered = getFilteredItems();
  itemCountEl.textContent = `${filtered.length}개 장비`;

  if (filtered.length === 0) {
    itemListEl.innerHTML = `<li class="empty-msg">검색 결과가 없습니다.</li>`;
    return;
  }

  itemListEl.innerHTML = filtered.map(item => {
    const isSelected = state.selected && state.selected.name === item.name && state.selected.category === item.category;
    const fixedClass = item.fixed !== undefined ? "fixed-item" : "";
    return `
      <li data-name="${item.name}" data-category="${item.category}"
          class="${isSelected ? "selected" : ""} ${fixedClass}">
        <span>${item.name}</span>
        <span class="cat-tag">${CATEGORY_ICONS[item.category] || ""}${item.category}</span>
      </li>
    `;
  }).join("");

  itemListEl.querySelectorAll("li[data-name]").forEach(li => {
    li.addEventListener("click", () => {
      const name = li.getAttribute("data-name");
      const category = li.getAttribute("data-category");
      const item = ITEMS.find(i => i.name === name && i.category === category);
      selectItem(item);
    });
  });
}

function selectItem(item) {
  state.selected = item;
  renderList();
  renderDetail(item);
}

function renderDetail(item) {
  if (!item) {
    detailPanelEl.innerHTML = `
      <div class="placeholder">
        <p>왼쪽 목록에서 장비를 선택하면</p>
        <p>포인트에 따른 쿨타임을 확인할 수 있습니다.</p>
      </div>
    `;
    return;
  }

  if (item.fixed !== undefined) {
    detailPanelEl.innerHTML = `
      <div class="item-header">
        <h2 class="item-title">${item.name}</h2>
        <span class="item-category">${CATEGORY_ICONS[item.category] || ""}${item.category}</span>
      </div>
      <div class="fixed-box">
        <div class="fixed-label">포인트와 무관한 고정 쿨타임입니다</div>
        <div class="fixed-value">${item.fixed}<span>초</span></div>
      </div>
    `;
    return;
  }

  const breakpoints = item.breakpoints; // sorted desc by points
  const maxP = breakpoints[0].p;
  const initialP = maxP;

  detailPanelEl.innerHTML = `
    <div class="item-header">
      <h2 class="item-title">${item.name}</h2>
      <span class="item-category">${CATEGORY_ICONS[item.category] || ""}${item.category}</span>
    </div>

    <div class="slider-section">
      <div class="slider-row">
        <label for="pointSlider">포인트</label>
        <input type="range" id="pointSlider" min="0" max="${maxP}" value="${initialP}" step="1">
        <input type="number" id="pointNumber" min="0" max="${maxP}" value="${initialP}">
      </div>
      <div class="slider-scale">
        <span>0</span>
        <span>${maxP}</span>
      </div>
    </div>

    <div class="cooldown-display">
      <div class="cd-label">현재 쿨타임</div>
      <div id="cooldownWrap">
        <span class="cooldown-number" id="cooldownNumber">--</span><span class="cooldown-unit" id="cooldownUnit"></span>
      </div>
    </div>

    <table class="breakpoint-table">
      <thead>
        <tr><th>필요 포인트</th><th>쿨타임</th></tr>
      </thead>
      <tbody id="breakpointBody">
        ${breakpoints.map(bp => `
          <tr data-p="${bp.p}">
            <td>${bp.p}</td>
            <td>${bp.cd}초</td>
          </tr>
        `).join("")}
      </tbody>
    </table>
  `;

  const slider = document.getElementById("pointSlider");
  const number = document.getElementById("pointNumber");

  function update(value) {
    let v = Math.max(0, Math.min(maxP, value));
    slider.value = v;
    number.value = v;

    const cooldownNumberEl = document.getElementById("cooldownNumber");
    const cooldownUnitEl = document.getElementById("cooldownUnit");
    const rows = document.querySelectorAll("#breakpointBody tr");
    rows.forEach(row => row.classList.remove("active-row"));

    const active = breakpoints.find(bp => v >= bp.p);
    if (active) {
      cooldownNumberEl.textContent = active.cd;
      cooldownNumberEl.classList.remove("no-reduction");
      cooldownUnitEl.textContent = "초";
      const row = document.querySelector(`#breakpointBody tr[data-p="${active.p}"]`);
      if (row) row.classList.add("active-row");
    } else {
      cooldownNumberEl.textContent = "쿨타임 감소 없음";
      cooldownNumberEl.classList.add("no-reduction");
      cooldownUnitEl.textContent = "";
    }

    cooldownNumberEl.classList.remove("pulse");
    void cooldownNumberEl.offsetWidth; // reflow to restart animation
    cooldownNumberEl.classList.add("pulse");
  }

  slider.addEventListener("input", () => update(parseInt(slider.value, 10)));
  number.addEventListener("input", () => update(parseInt(number.value, 10) || 0));

  update(initialP);
}

/* ------------------------------------------------------------------
   이벤트 바인딩
------------------------------------------------------------------- */
searchInputEl.addEventListener("input", () => {
  state.query = searchInputEl.value;
  renderList();
});

categoryTabsEl.querySelectorAll(".tab-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    categoryTabsEl.querySelectorAll(".tab-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    state.category = btn.getAttribute("data-category");
    renderList();
  });
});

renderList();
spawnParticles();
