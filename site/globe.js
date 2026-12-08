/* Veil — 3D Dotted Earth Globe with Floating SVG Flag Cards & Stepped Transitions */
(() => {
  const canvas = document.getElementById("veil-globe");
  const stage = document.getElementById("globe-stage");
  const pinOriginEl = document.getElementById("pin-origin");
  const pinDestEl = document.getElementById("pin-dest");
  const destPillsEl = document.getElementById("globe-pills");
  if (!canvas || !stage) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const isMobile = window.matchMedia("(max-width: 767px)").matches;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const DEG = Math.PI / 180;

  // Crisp inline SVG flags (consistent across all OSes, unlike Unicode flag emojis)
  const FLAGS = {
    NL: '<svg viewBox="0 0 21 15"><rect width="21" height="5" fill="#AE1C28"/><rect y="5" width="21" height="5" fill="#FFF"/><rect y="10" width="21" height="5" fill="#21468B"/></svg>',
    DE: '<svg viewBox="0 0 21 15"><rect width="21" height="5" fill="#151515"/><rect y="5" width="21" height="5" fill="#DD0000"/><rect y="10" width="21" height="5" fill="#FFCE00"/></svg>',
    FI: '<svg viewBox="0 0 21 15"><rect width="21" height="15" fill="#FFF"/><rect x="6" width="3.6" height="15" fill="#003580"/><rect y="5.7" width="21" height="3.6" fill="#003580"/></svg>',
    SE: '<svg viewBox="0 0 21 15"><rect width="21" height="15" fill="#006AA7"/><rect x="6" width="3" height="15" fill="#FECC00"/><rect y="6" width="21" height="3" fill="#FECC00"/></svg>',
    JP: '<svg viewBox="0 0 21 15"><rect width="21" height="15" fill="#FFF"/><circle cx="10.5" cy="7.5" r="4.2" fill="#BC002D"/></svg>',
    US: '<svg viewBox="0 0 21 15"><rect width="21" height="15" fill="#B22234"/><path d="M0 2.3h21M0 5.3h21M0 8.3h21M0 11.3h21M0 14.3h21" stroke="#FFF" stroke-width="1.3"/><rect width="9.5" height="8" fill="#3C3B6E"/></svg>',
    GB: '<svg viewBox="0 0 21 15"><rect width="21" height="15" fill="#012169"/><path d="M0 0L21 15M21 0L0 15" stroke="#FFF" stroke-width="2.5"/><path d="M0 0L21 15M21 0L0 15" stroke="#C8102E" stroke-width="1.2"/><path d="M10.5 0V15M0 7.5H21" stroke="#FFF" stroke-width="4"/><path d="M10.5 0V15M0 7.5H21" stroke="#C8102E" stroke-width="2.2"/></svg>',
    SG: '<svg viewBox="0 0 21 15"><rect width="21" height="7.5" fill="#EF3340"/><rect y="7.5" width="21" height="7.5" fill="#FFF"/><circle cx="5.2" cy="3.8" r="2.2" fill="#FFF"/><circle cx="6.2" cy="3.8" r="1.9" fill="#EF3340"/></svg>',
    RU: '<svg viewBox="0 0 21 15"><rect width="21" height="5" fill="#FFF"/><rect y="5" width="21" height="5" fill="#0039A6"/><rect y="10" width="21" height="5" fill="#D52B1E"/></svg>',
    BY: '<svg viewBox="0 0 21 15"><rect width="21" height="10" fill="#D22730"/><rect y="10" width="21" height="5" fill="#009739"/><rect width="3" height="15" fill="#FFF"/></svg>',
    KZ: '<svg viewBox="0 0 21 15"><rect width="21" height="15" fill="#00AFCA"/><circle cx="10.5" cy="7.5" r="2.8" fill="#FEC50C"/></svg>',
    FR: '<svg viewBox="0 0 21 15"><rect width="7" height="15" fill="#002395"/><rect x="7" width="7" height="15" fill="#FFF"/><rect x="14" width="7" height="15" fill="#ED2939"/></svg>',
    PL: '<svg viewBox="0 0 21 15"><rect width="21" height="7.5" fill="#FFF"/><rect y="7.5" width="21" height="7.5" fill="#DC143C"/></svg>',
    TR: '<svg viewBox="0 0 21 15"><rect width="21" height="15" fill="#E30A17"/><circle cx="9.2" cy="7.5" r="3.4" fill="#FFF"/><circle cx="10.4" cy="7.5" r="2.7" fill="#E30A17"/></svg>',
    AE: '<svg viewBox="0 0 21 15"><rect width="21" height="5" fill="#00732F"/><rect y="5" width="21" height="5" fill="#FFF"/><rect y="10" width="21" height="5" fill="#151515"/><rect width="5.5" height="15" fill="#FF0000"/></svg>',
    UA: '<svg viewBox="0 0 21 15"><rect width="21" height="7.5" fill="#005BBB"/><rect y="7.5" width="21" height="7.5" fill="#FFD500"/></svg>',
    GE: '<svg viewBox="0 0 21 15"><rect width="21" height="15" fill="#FFF"/><rect x="9" width="3" height="15" fill="#FF0000"/><rect y="6" width="21" height="3" fill="#FF0000"/></svg>',
    XX: '<svg viewBox="0 0 21 15"><rect width="21" height="15" fill="#162226"/><circle cx="10.5" cy="7.5" r="4.5" fill="none" stroke="#59D3C2" stroke-width="1.3"/></svg>'
  };

  const LAND_POLYGONS = [
    [[-168,66],[-162,70],[-150,70],[-136,69],[-126,70],[-110,69],[-94,69],[-82,63],[-78,53],[-64,59],[-55,52],[-60,46],[-67,45],[-70,42],[-75,35],[-81,31],[-80,25],[-82,25],[-83,29],[-90,29],[-97,26],[-97,21],[-90,21],[-87,21],[-88,16],[-83,15],[-83,10],[-78,8],[-80,8],[-85,11],[-92,15],[-105,20],[-110,24],[-114,31],[-117,32],[-122,38],[-124,42],[-125,49],[-131,55],[-140,60],[-152,60],[-162,55],[-166,60]],
    [[-44,60],[-35,66],[-22,71],[-18,77],[-25,82],[-42,83],[-60,81],[-72,77],[-60,72],[-53,66]],
    [[-84,22],[-78,22],[-74,20],[-78,20],[-82,21]],
    [[-74,19],[-69,19],[-69,18],[-73,18]],
    [[-78,9],[-72,12],[-62,10],[-51,2],[-45,-2],[-35,-6],[-38,-14],[-41,-22],[-48,-26],[-53,-34],[-58,-38],[-65,-42],[-67,-50],[-68,-55],[-73,-53],[-75,-46],[-73,-37],[-71,-30],[-71,-18],[-77,-12],[-81,-5],[-80,1]],
    [[-9,37],[-9,43],[-2,43],[-4,48],[2,51],[8,54],[10,57],[12,55],[19,55],[21,59],[28,60],[22,63],[20,66],[25,65],[22,69],[30,70],[42,67],[50,69],[60,69],[68,72],[82,73],[104,77],[115,74],[130,72],[145,71],[162,70],[178,66],[172,62],[162,59],[157,51],[161,55],[152,60],[142,59],[136,54],[141,51],[135,44],[130,42],[128,35],[126,37],[124,40],[121,39],[118,39],[122,37],[120,34],[122,31],[120,27],[114,22],[108,21],[109,13],[105,10],[101,13],[100,8],[104,2],[100,5],[98,16],[94,16],[90,22],[85,20],[80,14],[77,8],[73,16],[70,22],[67,25],[60,25],[56,27],[50,30],[48,29],[52,24],[59,22],[54,17],[44,13],[43,13],[39,21],[35,28],[33,31],[36,36],[30,36],[26,40],[23,37],[20,40],[14,45],[16,41],[12,42],[9,44],[4,43],[0,39],[-5,36]],
    [[5,59],[5,62],[10,64],[14,68],[20,70],[28,71],[30,69],[24,65],[21,61],[18,59],[15,56],[12,56],[10,59]],
    [[-6,50],[-5,55],[-6,58],[-2,58],[1,53],[1,51]],
    [[-10,52],[-9,55],[-6,55],[-6,52]],
    [[-24,64],[-22,66],[-14,66],[-14,64]],
    [[-17,15],[-13,28],[-6,36],[3,37],[11,37],[12,33],[20,32],[25,31],[32,31],[35,24],[38,19],[43,12],[51,12],[49,6],[41,-1],[40,-10],[40,-16],[35,-24],[31,-30],[25,-34],[18,-34],[15,-26],[12,-17],[13,-9],[9,-1],[9,4],[3,6],[-4,5],[-8,4],[-13,9],[-16,12]],
    [[44,-25],[47,-25],[50,-15],[49,-12],[45,-17]],
    [[130,31],[132,34],[136,35],[140,36],[142,40],[141,42],[145,44],[141,45],[139,41],[137,37],[132,35],[130,33]],
    [[95,5],[100,2],[105,-5],[103,-6],[99,-1]],
    [[106,-6],[114,-8],[114,-7],[106,-7]],
    [[109,1],[115,6],[119,5],[117,-3],[111,-3]],
    [[120,18],[123,18],[126,10],[124,6],[121,10],[120,14]],
    [[132,-2],[141,-3],[150,-10],[147,-10],[140,-8],[135,-5]],
    [[114,-22],[122,-18],[131,-12],[136,-12],[137,-16],[142,-11],[146,-18],[153,-26],[151,-34],[147,-38],[140,-38],[136,-35],[130,-32],[122,-34],[115,-34],[113,-26]],
    [[173,-35],[178,-38],[175,-41],[171,-44],[167,-46],[169,-43],[174,-40]]
  ];

  const DESTINATIONS = [
    { id: "ams", code: "NL", ruCity: "Амстердам", enCity: "Amsterdam", ruCountry: "Нидерланды", enCountry: "Netherlands", lat: 52.37, lon: 4.89 },
    { id: "fra", code: "DE", ruCity: "Франкфурт", enCity: "Frankfurt", ruCountry: "Германия", enCountry: "Germany", lat: 50.11, lon: 8.68 },
    { id: "hel", code: "FI", ruCity: "Хельсинки", enCity: "Helsinki", ruCountry: "Финляндия", enCountry: "Finland", lat: 60.17, lon: 24.94 },
    { id: "sto", code: "SE", ruCity: "Стокгольм", enCity: "Stockholm", ruCountry: "Швеция", enCountry: "Sweden", lat: 59.33, lon: 18.07 },
    { id: "lon", code: "GB", ruCity: "Лондон", enCity: "London", ruCountry: "Великобритания", enCountry: "United Kingdom", lat: 51.51, lon: -0.13 },
    { id: "tok", code: "JP", ruCity: "Токио", enCity: "Tokyo", ruCountry: "Япония", enCountry: "Japan", lat: 35.68, lon: 139.69 },
    { id: "nyc", code: "US", ruCity: "Нью-Йорк", enCity: "New York", ruCountry: "США", enCountry: "United States", lat: 40.71, lon: -74.01 }
  ];

  const TZ_REGIONS = {
    "Europe/Moscow": { lat: 55.7, lon: 37.6, code: "RU", ruCity: "Москва", enCity: "Moscow", ruCountry: "Россия", enCountry: "Russia" },
    "Europe/Samara": { lat: 53.2, lon: 50.1, code: "RU", ruCity: "Самара", enCity: "Samara", ruCountry: "Россия", enCountry: "Russia" },
    "Asia/Yekaterinburg": { lat: 56.8, lon: 60.6, code: "RU", ruCity: "Екатеринбург", enCity: "Yekaterinburg", ruCountry: "Россия", enCountry: "Russia" },
    "Asia/Novosibirsk": { lat: 55.0, lon: 82.9, code: "RU", ruCity: "Новосибирск", enCity: "Novosibirsk", ruCountry: "Россия", enCountry: "Russia" },
    "Asia/Krasnoyarsk": { lat: 56.0, lon: 92.8, code: "RU", ruCity: "Красноярск", enCity: "Krasnoyarsk", ruCountry: "Россия", enCountry: "Russia" },
    "Asia/Irkutsk": { lat: 52.3, lon: 104.3, code: "RU", ruCity: "Иркутск", enCity: "Irkutsk", ruCountry: "Россия", enCountry: "Russia" },
    "Asia/Vladivostok": { lat: 43.1, lon: 131.9, code: "RU", ruCity: "Владивосток", enCity: "Vladivostok", ruCountry: "Россия", enCountry: "Russia" },
    "Europe/Kaliningrad": { lat: 54.7, lon: 20.5, code: "RU", ruCity: "Калининград", enCity: "Kaliningrad", ruCountry: "Россия", enCountry: "Russia" },
    "Europe/Minsk": { lat: 53.9, lon: 27.6, code: "BY", ruCity: "Минск", enCity: "Minsk", ruCountry: "Беларусь", enCountry: "Belarus" },
    "Asia/Almaty": { lat: 43.2, lon: 76.9, code: "KZ", ruCity: "Алматы", enCity: "Almaty", ruCountry: "Казахстан", enCountry: "Kazakhstan" },
    "Asia/Tbilisi": { lat: 41.7, lon: 44.8, code: "GE", ruCity: "Тбилиси", enCity: "Tbilisi", ruCountry: "Грузия", enCountry: "Georgia" },
    "Asia/Dubai": { lat: 25.2, lon: 55.3, code: "AE", ruCity: "Дубай", enCity: "Dubai", ruCountry: "ОАЭ", enCountry: "UAE" },
    "Europe/Istanbul": { lat: 41.0, lon: 29.0, code: "TR", ruCity: "Стамбул", enCity: "Istanbul", ruCountry: "Турция", enCountry: "Turkey" },
    "Europe/Kyiv": { lat: 50.4, lon: 30.5, code: "UA", ruCity: "Киев", enCity: "Kyiv", ruCountry: "Украина", enCountry: "Ukraine" },
    "Europe/Warsaw": { lat: 52.2, lon: 21.0, code: "PL", ruCity: "Варшава", enCity: "Warsaw", ruCountry: "Польша", enCountry: "Poland" },
    "Europe/Berlin": { lat: 52.5, lon: 13.4, code: "DE", ruCity: "Берлин", enCity: "Berlin", ruCountry: "Германия", enCountry: "Germany" },
    "Europe/Paris": { lat: 48.9, lon: 2.3, code: "FR", ruCity: "Париж", enCity: "Paris", ruCountry: "Франция", enCountry: "France" },
    "Europe/London": { lat: 51.5, lon: -0.1, code: "GB", ruCity: "Лондон", enCity: "London", ruCountry: "Великобритания", enCountry: "UK" },
    "Europe/Amsterdam": { lat: 52.4, lon: 4.9, code: "NL", ruCity: "Амстердам", enCity: "Amsterdam", ruCountry: "Нидерланды", enCountry: "Netherlands" },
    "Europe/Stockholm": { lat: 59.3, lon: 18.1, code: "SE", ruCity: "Стокгольм", enCity: "Stockholm", ruCountry: "Швеция", enCountry: "Sweden" },
    "Europe/Helsinki": { lat: 60.2, lon: 24.9, code: "FI", ruCity: "Хельсинки", enCity: "Helsinki", ruCountry: "Финляндия", enCountry: "Finland" },
    "America/New_York": { lat: 40.7, lon: -74.0, code: "US", ruCity: "Нью-Йорк", enCity: "New York", ruCountry: "США", enCountry: "USA" },
    "America/Los_Angeles": { lat: 34.0, lon: -118.2, code: "US", ruCity: "Лос-Анджелес", enCity: "Los Angeles", ruCountry: "США", enCountry: "USA" },
    "Asia/Tokyo": { lat: 35.7, lon: 139.7, code: "JP", ruCity: "Токио", enCity: "Tokyo", ruCountry: "Япония", enCountry: "Japan" },
    "Asia/Singapore": { lat: 1.3, lon: 103.8, code: "SG", ruCity: "Сингапур", enCity: "Singapore", ruCountry: "Сингапур", enCountry: "Singapore" }
  };

  function pointInPolygon(lon, lat, poly) {
    let inside = false;
    for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
      const xi = poly[i][0], yi = poly[i][1];
      const xj = poly[j][0], yj = poly[j][1];
      const intersect = (yi > lat) !== (yj > lat) &&
        lon < ((xj - xi) * (lat - yi)) / (yj - yi + 1e-9) + xi;
      if (intersect) inside = !inside;
    }
    return inside;
  }

  function isLand(lon, lat) {
    for (let i = 0; i < LAND_POLYGONS.length; i++) {
      if (pointInPolygon(lon, lat, LAND_POLYGONS[i])) return true;
    }
    return false;
  }

  function latLonToVec(lat, lon) {
    const phi = (90 - lat) * DEG;
    const theta = (lon + 180) * DEG;
    return [
      -Math.sin(phi) * Math.cos(theta),
      Math.cos(phi),
      Math.sin(phi) * Math.sin(theta)
    ];
  }

  function angleDelta(from, to) {
    let d = (to - from) % (Math.PI * 2);
    if (d > Math.PI) d -= Math.PI * 2;
    if (d < -Math.PI) d += Math.PI * 2;
    return d;
  }

  function easeOutCubic(t) {
    return 1 - Math.pow(1 - t, 3);
  }

  function lonToRotY(lon) {
    return (lon + 90) * DEG;
  }

  const LAND_DOTS = [];
  const TOTAL_SAMPLES = isMobile ? 8400 : 22000;
  const GOLDEN_ANGLE = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < TOTAL_SAMPLES; i++) {
    const y = 1 - (i / (TOTAL_SAMPLES - 1)) * 2;
    const r = Math.sqrt(Math.max(0, 1 - y * y));
    const theta = GOLDEN_ANGLE * i;
    const x = Math.cos(theta) * r;
    const z = Math.sin(theta) * r;
    const lat = Math.asin(y) / DEG;
    const lon = ((Math.atan2(z, -x) / DEG - 180 + 540) % 360) - 180;
    if (isLand(lon, lat)) LAND_DOTS.push({ x, y, z });
  }

  function initOrigin() {
    try {
      const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
      if (tz && TZ_REGIONS[tz]) return { ...TZ_REGIONS[tz] };
    } catch {
      // fall through
    }
    return { lat: 55.7, lon: 37.6, code: "XX", ruCity: "Ваш регион", enCity: "Your region", ruCountry: "Точка входа", enCountry: "Entry point" };
  }

  let origin = initOrigin();
  let routeIndex = 1; // Frankfurt
  let prevRouteIndex = -1;
  let prevFade = 0;

  const CYCLE_MS = 6400;
  let cycleMs = reducedMotion ? 2200 : 0;
  let paused = reducedMotion;
  let inViewport = true;
  let tabVisible = !document.hidden;

  function targetAnglesForRoute(idx) {
    const dest = DESTINATIONS[idx];
    const dLon = ((dest.lon - origin.lon + 540) % 360) - 180;
    const midLon = origin.lon + dLon * 0.48;
    const midLat = origin.lat * 0.52 + dest.lat * 0.48;
    return {
      y: lonToRotY(midLon),
      x: Math.max(-0.55, Math.min(0.62, midLat * DEG * 0.55))
    };
  }

  const initA = targetAnglesForRoute(routeIndex);
  let rotY = initA.y;
  let rotX = initA.x;

  let animActive = false;
  let animStartY = rotY;
  let animStartX = rotX;
  let animEndY = rotY;
  let animEndX = rotX;
  let animElapsed = 0;
  const ANIM_DURATION = 900;

  const DRIFT_SPEED = (Math.PI * 2) / 95;
  let isDragging = false;
  let dragStartX = 0;
  let dragStartY = 0;
  let baseRotYOnDrag = 0;
  let baseRotXOnDrag = 0;

  function lang() {
    return (window.VeilSite && window.VeilSite.getLang()) || "en";
  }

  function renderPinCard(el, node, isEntry) {
    if (!el) return;
    const l = lang();
    const flag = FLAGS[node.code] || FLAGS.XX;
    const city = l === "ru" ? node.ruCity : node.enCity;
    const country = l === "ru" ? node.ruCountry : node.enCountry;
    el.innerHTML = `
      <span class="pin-flag" aria-hidden="true">${flag}</span>
      <span class="pin-meta">
        <span class="pin-city">${city}</span>
        <span class="pin-country">${country}</span>
      </span>
      <span class="pin-dot ${isEntry ? "origin" : "dest"}" aria-hidden="true"></span>
    `;
  }

  function renderDestinationPills() {
    if (!destPillsEl) return;
    const l = lang();
    destPillsEl.innerHTML = DESTINATIONS.map((d, i) => {
      const flag = FLAGS[d.code] || FLAGS.XX;
      const city = l === "ru" ? d.ruCity : d.enCity;
      return `
        <button class="globe-pill ${i === routeIndex ? "active" : ""}" type="button" data-route-idx="${i}">
          <span class="pill-flag" aria-hidden="true">${flag}</span>
          <span>${city}</span>
        </button>
      `;
    }).join("");
  }

  function updatePinContents(animate = false) {
    renderPinCard(pinOriginEl, origin, true);
    renderPinCard(pinDestEl, DESTINATIONS[routeIndex], false);

    if (destPillsEl) {
      destPillsEl.querySelectorAll(".globe-pill").forEach((b, i) => {
        b.classList.toggle("active", i === routeIndex);
      });
    }

    if (animate && pinDestEl && !reducedMotion) {
      pinDestEl.classList.remove("pop");
      void pinDestEl.offsetWidth;
      pinDestEl.classList.add("pop");
    }

    const cap = document.getElementById("globe-caption");
    if (cap) {
      const l = lang();
      const d = DESTINATIONS[routeIndex];
      const fromCity = l === "ru" ? origin.ruCity : origin.enCity;
      const toCity = l === "ru" ? d.ruCity : d.enCity;
      const text = `${fromCity} → ${toCity}`;
      if (animate && !reducedMotion) {
        cap.classList.add("switching");
        setTimeout(() => {
          cap.textContent = text;
          cap.classList.remove("switching");
        }, 140);
      } else {
        cap.textContent = text;
      }
    }
  }

  function startStepTransition(targetY, targetX) {
    animStartY = rotY;
    animStartX = rotX;
    animEndY = rotY + angleDelta(rotY, targetY);
    animEndX = targetX;
    animElapsed = 0;
    animActive = !reducedMotion;
    if (reducedMotion) {
      rotY = animEndY;
      rotX = animEndX;
    }
  }

  function jumpToRoute(idx) {
    if (idx === routeIndex) return;
    prevRouteIndex = routeIndex;
    prevFade = 1;
    routeIndex = (idx + DESTINATIONS.length) % DESTINATIONS.length;
    cycleMs = paused ? 2200 : 0;
    const target = targetAnglesForRoute(routeIndex);
    startStepTransition(target.y, target.x);
    updatePinContents(true);
    drawFrame();
  }

  function stepRoute(dir = 1) {
    jumpToRoute(routeIndex + dir);
  }

  if (destPillsEl) {
    destPillsEl.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-route-idx]");
      if (!btn) return;
      jumpToRoute(Number(btn.dataset.routeIdx));
    });
  }

  const pauseBtn = document.getElementById("globe-pause");
  const nextBtn = document.getElementById("globe-next");
  const refineBtn = document.getElementById("globe-refine");
  const geoNote = document.getElementById("globe-geo-note");

  function syncPauseButton() {
    if (!pauseBtn) return;
    const l = lang();
    pauseBtn.setAttribute("aria-pressed", String(paused));
    pauseBtn.textContent = paused
      ? (l === "ru" ? "Продолжить" : "Resume")
      : (l === "ru" ? "Пауза" : "Pause");
  }

  if (pauseBtn) {
    pauseBtn.addEventListener("click", () => {
      paused = !paused;
      syncPauseButton();
      if (!paused) lastTs = performance.now();
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener("click", () => stepRoute(1));
  }

  if (refineBtn) {
    refineBtn.addEventListener("click", () => {
      const l = lang();
      if (!("geolocation" in navigator)) {
        if (geoNote) {
          geoNote.textContent = l === "ru"
            ? "Геолокация недоступна в этом браузере."
            : "Geolocation is unavailable in this browser.";
        }
        return;
      }
      if (geoNote) {
        geoNote.textContent = l === "ru"
          ? "Координаты округляются в браузере, не сохраняются и никуда не отправляются."
          : "Coordinates are rounded in memory, never saved, and never sent anywhere.";
      }
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          origin = {
            ...origin,
            lat: Math.round(pos.coords.latitude * 10) / 10,
            lon: Math.round(pos.coords.longitude * 10) / 10
          };
          const target = targetAnglesForRoute(routeIndex);
          startStepTransition(target.y, target.x);
          updatePinContents(true);
          drawFrame();
        },
        () => {
          if (geoNote) {
            geoNote.textContent = l === "ru"
              ? "Доступ не выдан — используется часовой пояс браузера."
              : "Permission declined — using browser timezone.";
          }
        },
        { enableHighAccuracy: false, timeout: 6000, maximumAge: 600000 }
      );
    });
  }

  // Non-inverted stepped horizontal swipe/drag
  canvas.addEventListener("pointerdown", (e) => {
    isDragging = true;
    animActive = false;
    dragStartX = e.clientX;
    dragStartY = e.clientY;
    baseRotYOnDrag = rotY;
    baseRotXOnDrag = rotX;
    canvas.setPointerCapture(e.pointerId);
  });

  canvas.addEventListener("pointermove", (e) => {
    if (!isDragging) return;
    const dx = e.clientX - dragStartX;
    const dy = e.clientY - dragStartY;
    const offY = Math.max(-0.52, Math.min(0.52, -dx * 0.0026));
    const offX = Math.max(-0.2, Math.min(0.2, dy * 0.0014));
    rotY = baseRotYOnDrag + offY;
    rotX = Math.max(-0.72, Math.min(0.72, baseRotXOnDrag + offX));
    drawFrame();
  });

  const finishDrag = (e) => {
    if (!isDragging) return;
    isDragging = false;
    const dx = e.clientX - dragStartX;
    if (Math.abs(dx) >= 34) {
      stepRoute(dx < 0 ? 1 : -1);
    } else {
      const target = targetAnglesForRoute(routeIndex);
      startStepTransition(target.y, target.x);
    }
    lastTs = performance.now();
  };
  canvas.addEventListener("pointerup", finishDrag);
  canvas.addEventListener("pointercancel", finishDrag);

  if ("IntersectionObserver" in window) {
    new IntersectionObserver((entries) => {
      inViewport = entries[0]?.isIntersecting ?? true;
    }, { threshold: 0.05 }).observe(stage);
  }
  document.addEventListener("visibilitychange", () => {
    tabVisible = !document.hidden;
    if (tabVisible) lastTs = performance.now();
  });

  let width = 0;
  let height = 0;
  let dpr = Math.min(window.devicePixelRatio || 1, 1.5);

  function resize() {
    const rect = stage.getBoundingClientRect();
    width = Math.max(240, rect.width);
    height = Math.max(240, rect.height);
    dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    drawFrame();
  }

  function rotatePoint(x, y, z, cosY, sinY, cosX, sinX) {
    const x1 = x * cosY - z * sinY;
    const z1 = x * sinY + z * cosY;
    const y2 = y * cosX - z1 * sinX;
    const z2 = y * sinX + z1 * cosX;
    return [x1, y2, z2];
  }

  function slerpVec(a, b, t) {
    let dot = a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
    dot = Math.max(-1, Math.min(1, dot));
    const omega = Math.acos(dot);
    if (omega < 0.0001) return a;
    const sinO = Math.sin(omega);
    const w1 = Math.sin((1 - t) * omega) / sinO;
    const w2 = Math.sin(t * omega) / sinO;
    return [a[0] * w1 + b[0] * w2, a[1] * w1 + b[1] * w2, a[2] * w1 + b[2] * w2];
  }

  function positionPin(el, px, py, z, offsetX, offsetY, extraAlpha = 1) {
    if (!el) return;
    const vis = z > 0.02 ? Math.min(1, (z - 0.02) / 0.35) * extraAlpha : 0;
    const cardW = el.offsetWidth || 156;
    const cardH = el.offsetHeight || 42;
    const clampedX = Math.max(12, Math.min(width - cardW - 12, px + offsetX));
    const clampedY = Math.max(14, Math.min(height - cardH - 14, py + offsetY));
    el.style.opacity = vis.toFixed(3);
    el.style.transform = `translate3d(${clampedX.toFixed(1)}px, ${clampedY.toFixed(1)}px, 0) scale(${(0.92 + vis * 0.08).toFixed(3)})`;
  }

  function drawArc(aVec, bVec, revealT, fadeAlpha, pulseT, radius, cx, cy, cosY, sinY, cosX, sinX) {
    const steps = 52;
    const pts = [];
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const v = slerpVec(aVec, bVec, t);
      const lift = 1 + Math.sin(t * Math.PI) * 0.25;
      const [rx, ry, rz] = rotatePoint(v[0] * lift, v[1] * lift, v[2] * lift, cosY, sinY, cosX, sinX);
      pts.push({ x: cx + rx * radius, y: cy - ry * radius, z: rz, t });
    }

    ctx.lineWidth = 1.5;
    for (let i = 0; i < steps; i++) {
      const p0 = pts[i];
      const p1 = pts[i + 1];
      if (p0.t > revealT) break;
      const depth = (p0.z + p1.z) * 0.5;
      const vis = depth > -0.15 ? Math.min(1, (depth + 0.15) / 0.85) : 0.06;
      const alpha = 0.65 * vis * fadeAlpha;
      if (alpha < 0.01) continue;
      ctx.strokeStyle = `rgba(89, 211, 194, ${alpha.toFixed(3)})`;
      ctx.beginPath();
      ctx.moveTo(p0.x, p0.y);
      ctx.lineTo(p1.x, p1.y);
      ctx.stroke();
    }

    if (pulseT >= 0 && pulseT <= 1) {
      const headIdx = Math.min(steps - 1, Math.floor(pulseT * steps));
      const tailLen = 9;
      for (let k = tailLen; k >= 0; k--) {
        const idx = headIdx - k;
        if (idx < 0) continue;
        const p = pts[idx];
        if (p.z < -0.15) continue;
        const ratio = 1 - k / (tailLen + 1);
        const r = k === 0 ? 10.5 : 3.8 * ratio;
        const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, r);
        g.addColorStop(0, `rgba(235, 250, 248, ${(0.95 * ratio * fadeAlpha).toFixed(3)})`);
        g.addColorStop(0.45, `rgba(89, 211, 194, ${(0.58 * ratio * fadeAlpha).toFixed(3)})`);
        g.addColorStop(1, "rgba(89, 211, 194, 0)");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }

  function drawFrame() {
    if (!width || !height) return;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, width, height);

    const radius = Math.min(width, height) * 0.45;
    const cx = width * 0.5;
    const cy = height * 0.5;

    ctx.fillStyle = "rgba(15, 21, 24, 0.36)";
    ctx.beginPath();
    ctx.arc(cx, cy, radius, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = "rgba(231, 237, 238, 0.065)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(cx, cy, radius, 0, Math.PI * 2);
    ctx.stroke();

    const cosY = Math.cos(rotY);
    const sinY = Math.sin(rotY);
    const cosX = Math.cos(rotX);
    const sinX = Math.sin(rotX);

    for (let i = 0; i < LAND_DOTS.length; i++) {
      const d = LAND_DOTS[i];
      const [rx, ry, rz] = rotatePoint(d.x, d.y, d.z, cosY, sinY, cosX, sinX);
      const px = cx + rx * radius;
      const py = cy - ry * radius;
      if (rz < 0) {
        const backA = Math.max(0, (rz + 0.85) * 0.055);
        if (backA < 0.01) continue;
        ctx.fillStyle = `rgba(166, 177, 180, ${backA.toFixed(3)})`;
        ctx.fillRect(px, py, 1, 1);
      } else {
        const alpha = 0.17 + rz * 0.58;
        const size = isMobile ? 1.15 : 1.05 + rz * 0.46;
        ctx.fillStyle = `rgba(210, 226, 228, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(px, py, size, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    const originVec = latLonToVec(origin.lat, origin.lon);
    if (prevRouteIndex >= 0 && prevFade > 0.02) {
      const prevDest = DESTINATIONS[prevRouteIndex];
      drawArc(originVec, latLonToVec(prevDest.lat, prevDest.lon), 1, prevFade * 0.45, -1, radius, cx, cy, cosY, sinY, cosX, sinX);
    }

    const revealT = Math.min(1, cycleMs / 520);
    const pulseT = cycleMs >= 480 && cycleMs <= 2200 ? (cycleMs - 480) / 1720 : -1;
    const fadeAlpha = cycleMs > CYCLE_MS - 650 ? Math.max(0, (CYCLE_MS - cycleMs) / 650) : 1;
    const dest = DESTINATIONS[routeIndex];
    const destVec = latLonToVec(dest.lat, dest.lon);

    drawArc(originVec, destVec, revealT, fadeAlpha, pulseT, radius, cx, cy, cosY, sinY, cosX, sinX);

    let destPos = { x: cx, y: cy, z: -1 };
    for (let i = 0; i < DESTINATIONS.length; i++) {
      const n = DESTINATIONS[i];
      const v = latLonToVec(n.lat, n.lon);
      const [rx, ry, rz] = rotatePoint(v[0], v[1], v[2], cosY, sinY, cosX, sinX);
      const px = cx + rx * radius;
      const py = cy - ry * radius;
      const active = i === routeIndex;
      if (active) destPos = { x: px, y: py, z: rz };
      if (rz < -0.05) continue;

      if (active) {
        const ringT = (cycleMs % 2400) / 2400;
        const ringR = 4 + ringT * 15;
        ctx.strokeStyle = `rgba(89, 211, 194, ${((1 - ringT) * 0.58 * fadeAlpha).toFixed(3)})`;
        ctx.lineWidth = 1.25;
        ctx.beginPath();
        ctx.arc(px, py, ringR, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = `rgba(89, 211, 194, ${(0.98 * fadeAlpha).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(px, py, 3.8, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.fillStyle = `rgba(166, 177, 180, ${(0.24 + rz * 0.3).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(px, py, 1.9, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    const [ox, oy, oz] = rotatePoint(originVec[0], originVec[1], originVec[2], cosY, sinY, cosX, sinX);
    const origPos = { x: cx + ox * radius, y: cy - oy * radius, z: oz };
    if (oz > -0.15) {
      const oRingT = ((cycleMs + 1000) % 2800) / 2800;
      ctx.strokeStyle = `rgba(231, 237, 238, ${((1 - oRingT) * 0.45).toFixed(3)})`;
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.arc(origPos.x, origPos.y, 4.5 + oRingT * 11, 0, Math.PI * 2);
      ctx.stroke();

      ctx.fillStyle = "#E7EDEE";
      ctx.beginPath();
      ctx.arc(origPos.x, origPos.y, 4, 0, Math.PI * 2);
      ctx.fill();
    }

    // Smart non-overlapping floating flag cards (with vertical split on narrow screens)
    const destRightOfOrigin = destPos.x >= origPos.x;
    const isNarrow = width < 420;
    let origOffX = destRightOfOrigin ? (isNarrow ? -124 : -168) : 12;
    let origOffY = 14;
    let destOffX = destRightOfOrigin ? 12 : (isNarrow ? -128 : -172);
    let destOffY = -54;

    if (isNarrow && Math.abs(origPos.y - destPos.y) < 56 && Math.abs(origPos.x - destPos.x) < 160) {
      origOffY = 18;
      destOffY = -56;
    }

    positionPin(pinOriginEl, origPos.x, origPos.y, origPos.z, origOffX, origOffY, 1);
    positionPin(pinDestEl, destPos.x, destPos.y, destPos.z, destOffX, destOffY, Math.max(0.25, fadeAlpha));
  }

  let lastTs = performance.now();
  const minFrameMs = isMobile ? 1000 / 30 : 0;

  function tick(now) {
    requestAnimationFrame(tick);
    if (!inViewport || !tabVisible) return;
    const deltaMs = now - lastTs;
    if (minFrameMs && deltaMs < minFrameMs) return;
    lastTs = now;
    const dtMs = Math.min(80, deltaMs);

    let needsDraw = false;

    if (animActive && !isDragging) {
      animElapsed += dtMs;
      const t = Math.min(1, animElapsed / ANIM_DURATION);
      const e = easeOutCubic(t);
      rotY = animStartY + (animEndY - animStartY) * e;
      rotX = animStartX + (animEndX - animStartX) * e;
      if (t >= 1) animActive = false;
      needsDraw = true;
    }

    if (prevFade > 0) {
      prevFade = Math.max(0, prevFade - dtMs / 850);
      needsDraw = true;
    }

    if (!paused && !isDragging) {
      if (!animActive) rotY -= DRIFT_SPEED * (dtMs / 1000);
      cycleMs += dtMs;
      if (cycleMs >= CYCLE_MS) stepRoute(1);
      needsDraw = true;
    }

    if (needsDraw) drawFrame();
  }

  window.addEventListener("resize", resize);
  window.addEventListener("veil:langchange", () => {
    renderDestinationPills();
    updatePinContents(false);
    syncPauseButton();
  });

  renderDestinationPills();
  updatePinContents(false);
  syncPauseButton();
  resize();
  stage.classList.add("ready");
  requestAnimationFrame(tick);
})();
