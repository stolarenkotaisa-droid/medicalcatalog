// ============================================================
//  ДАНІ — список лікарень
// ============================================================
var CLINICS = [
  { name:"Сумська обласна клінічна лікарня", city:"Суми", address:"вул. Троїцька, 48", phone:"+380 (542) 66-58-28", desc:"Одна з найкращих лікарень Сумщини з сучасним діагностичним обладнанням та командою досвідчених фахівців.", image:"https://sokl.com.ua/wp-content/uploads/2023/05/foto-likarni-1024x496.jpg" },
  { name:"Сумська міська лікарня №5", city:"Суми", address:"вул. Марка Вовчка, 2", phone:"0 800 330 105", desc:"Багатопрофільна міська лікарня з широким спектром послуг і комфортними умовами перебування.", image:"https://cdn4.suspilne.media/images/resize/1040x1.78/ffd7d3cc4ff600e0.jpg" },
  { name:"Обласний медичний центр", city:"Суми", address:"вул. Куликівська, 43", phone:"(0542) 701972", desc:"Спеціалізований заклад із сучасними можливостями діагностики та лікування складних захворювань.", image:"https://narkosumy.lic.org.ua/wp-content/uploads/2018/10/golovnyj-korpus-768x460.jpg" },
  { name:"Стоматологічна поліклініка", city:"Суми", address:"вул. Привокзальна, 29", phone:"(0542) 78-10-12", desc:"Повний спектр стоматологічних послуг: лікування, протезування, ортодонтія. Прийом дорослих і дітей.", image:"https://wiki.sumy.ua/images/katalog/419/5e55844a4f99c-stomat-privokz1.jpg" },
  { name:"Охматдит", city:"Київ", address:"вул. Чорновола, 28/1", phone:"+380 (44) 236-69-42", desc:"Найбільша дитяча лікарня України. Весь спектр педіатричної допомоги від народження до 18 років.", image:"https://dn.h24.ua/portal-assets/asset/3916/asset/57723bd23a4e61e96b764f3c092861c7" },
  { name:"Інститут раку", city:"Київ", address:"вул. Ломоносова, 33/43", phone:"+380 (44) 257-20-00", desc:"Провідний онкологічний центр країни. Діагностика, хіміотерапія, хірургія, радіотерапія.", image:"https://nashigroshi.org/wp-content/uploads/2024/09/instytut-raku.jpg" },
  { name:"Лікарня Мечникова", city:"Дніпро", address:"пл. Соборна, 14", phone:"+380 (56) 713-51-62", desc:"Провідний центр екстреної медицини на сході. Травматологія, нейрохірургія, кардіохірургія.", image:"https://upload.wikimedia.org/wikipedia/commons/thumb/d/d6/%D0%91%D0%9E%D0%9B%D0%AC%D0%9D%D0%98%D0%A6%D0%90_%D0%9C%D0%95%D0%A7%D0%9D%D0%98%D0%9A%D0%9E%D0%92%D0%90_%D0%97%D0%90%D0%93%D0%A0.jpg/1280px-%D0%91%D0%9E%D0%9B%D0%AC%D0%9D%D0%98%D0%A6%D0%90_%D0%9C%D0%95%D0%A7%D0%9D%D0%98%D0%9A%D0%9E%D0%92%D0%90_%D0%97%D0%90%D0%93%D0%A0.jpg" },
  { name:"Харківська обласна лікарня", city:"Харків", address:"просп. Незалежності, 13", phone:"+380 (57) 705-02-11", desc:"Велика багатопрофільна лікарня з відділеннями кардіології, неврології, ортопедії та ін.", image:"https://kharkov.info/sites/default/files/styles/original_vatermark/public/images/places/foto-497.jpg" },
  { name:"Одеська обласна лікарня", city:"Одеса", address:"вул. Заболотного, 26", phone:"+380 (48) 750-23-23", desc:"Один із найбільших медичних центрів півдня України. Понад 20 спеціалізованих відділень.", image:"https://cdn4.suspilne.media/images/45c69f71f49e3e6a.jpg" },
  { name:"Добробут", city:"Київ", address:"вул. Ідзиковських, 3", phone:"0 800 500 003", desc:"Мережа приватних клінік. Понад 30 спеціалізацій, сучасне обладнання, запис онлайн і телемедицина.", image:"https://greenproject.com.ua/media/tz_portfolio_plus/article/cache/mc-dobrobut-lechebno-diagnosticheskiy-centr-22_o.jpg" }
];

// ============================================================
//  СТАН ПРОГРАМИ
// ============================================================
var bookings = [];       // масив записів користувача
var cityFilter = "all";  // активний фільтр міста
var currentIdx = null;   // індекс клініки у відкритому попапі

// ============================================================
//  АВТОРИЗАЦІЯ
// ============================================================
var USERS = [
  { login: "admin", password: "1234" },
  { login: "user",  password: "pass"  }
];

function doLogin() {
  var login = document.getElementById("loginInput").value;
  var pass  = document.getElementById("passInput").value;
  var err   = document.getElementById("loginError");

  // шукаємо користувача у списку
  var found = false;
  for (var i = 0; i < USERS.length; i++) {
    if (USERS[i].login === login && USERS[i].password === pass) {
      found = true; break;
    }
  }

  if (!found) {
    err.style.display = "block";
    document.getElementById("passInput").value = "";
    return;
  }

  // вхід успішний — ховаємо форму, показуємо сайт
  err.style.display = "none";
  document.getElementById("loginPage").style.display = "none";
  document.getElementById("mainContent").style.display = "block";
  document.getElementById("userLabel").textContent = "👤 " + login;

  init();
}

function doLogout() {
  if (!confirm("Вийти із системи?")) return;
  document.getElementById("loginPage").style.display = "flex";
  document.getElementById("mainContent").style.display = "none";
  document.getElementById("loginInput").value = "";
  document.getElementById("passInput").value = "";
}

function togglePass() {
  var inp  = document.getElementById("passInput");
  var icon = document.getElementById("eyeIcon");
  if (inp.type === "password") { inp.type = "text"; icon.textContent = "🙈"; }
  else                         { inp.type = "password"; icon.textContent = "👁"; }
}

// ============================================================
//  ІНІЦІАЛІЗАЦІЯ (викликається після входу)
// ============================================================
function init() {
  // завантажуємо збережені записи з localStorage
  try { bookings = JSON.parse(localStorage.getItem("med_bookings") || "[]"); }
  catch(e) { bookings = []; }

  // мінімальна дата у формі = сьогодні
  var d = new Date();
  var m = d.getMonth() + 1; if (m < 10) m = "0" + m;
  var day = d.getDate();     if (day < 10) day = "0" + day;
  document.getElementById("f-date").min = d.getFullYear() + "-" + m + "-" + day;

  buildPills();         // будуємо кнопки фільтрів міст
  renderCards(CLINICS); // відображаємо всі картки
  updateBadge();        // оновлюємо лічильник записів

  // закривати попап по клавіші Escape
  document.addEventListener("keydown", function(e) {
    if (e.key === "Escape") closePopup();
  });
}

// ============================================================
//  НАВІГАЦІЯ МІЖ СТОРІНКАМИ
// ============================================================
function showPage(id) {
  // ховаємо всі сторінки, показуємо потрібну
  document.querySelectorAll(".page").forEach(function(p) { p.classList.remove("active"); });
  document.getElementById(id).classList.add("active");

  // підсвічуємо активний пункт меню
  document.querySelectorAll(".nav-link").forEach(function(a) {
    a.classList.toggle("active", a.dataset.page === id);
  });

  if (id === "booking") renderBookings();
  if (id === "catalog") {
    if (!document.getElementById("catalogSearch").value) {
      cityFilter = "all"; syncPills(); renderCards(CLINICS);
    }
  }
  window.scrollTo({ top: 0, behavior: "smooth" });
}

// ============================================================
//  КАРТКИ КАТАЛОГУ
// ============================================================
function renderCards(list) {
  var grid  = document.getElementById("cardsGrid");
  var empty = document.getElementById("emptyMsg");

  if (list.length === 0) {
    grid.innerHTML = "";
    empty.style.display = "block";
    return;
  }
  empty.style.display = "none";

  // будуємо HTML для кожної картки
  var html = "";
  for (var i = 0; i < list.length; i++) {
    var c   = list[i];
    var idx = CLINICS.indexOf(c); // потрібен реальний індекс у масиві
    html += '<div class="card">';
    html +=   '<div class="card-img">';
    html +=     '<img src="' + c.image + '" alt="' + c.name + '" loading="lazy" onerror="this.src=\'https://placehold.co/600x300/e8edf3/8a9bb3?text=Фото+відсутнє\'">';
    html +=     '<span class="city-chip">' + c.city + '</span>';
    html +=   '</div>';
    html +=   '<div class="card-body">';
    html +=     '<h3>' + c.name + '</h3>';
    html +=     '<p class="card-desc">' + c.desc + '</p>';
    html +=     '<div class="card-actions">';
    html +=       '<button class="btn-outline" id="detBtn-' + idx + '" onclick="toggleDet(' + idx + ')">Детальніше</button>';
    html +=       '<button class="btn-fill" onclick="openPopup(' + idx + ')">Записатися</button>';
    html +=     '</div>';
    html +=     '<div class="details" id="det-' + idx + '"></div>';
    html +=   '</div>';
    html += '</div>';
  }
  grid.innerHTML = html;
}

// Показати / приховати деталі картки
function toggleDet(idx) {
  var block  = document.getElementById("det-" + idx);
  var btn    = document.getElementById("detBtn-" + idx);
  var isOpen = block.classList.contains("open");

  // закриваємо всі відкриті деталі
  document.querySelectorAll(".details.open").forEach(function(d) { d.classList.remove("open"); d.innerHTML = ""; });
  document.querySelectorAll(".btn-outline.open").forEach(function(b) { b.classList.remove("open"); b.textContent = "Детальніше"; });

  if (isOpen) return; // якщо вже було відкрито — просто закрили

  // відкриваємо деталі для цієї картки
  var c = CLINICS[idx];
  block.innerHTML = '<div class="det-inner"><div class="det-row">📍 ' + c.address + '</div><div class="det-row">📞 <a href="tel:' + c.phone + '">' + c.phone + '</a></div></div>';
  block.classList.add("open");
  btn.classList.add("open");
  btn.textContent = "Згорнути";
}

// ============================================================
//  ПОШУК І ФІЛЬТР
// ============================================================
function goCatalog() {
  var val = document.getElementById("heroInput").value.trim();
  showPage("catalog");
  document.getElementById("catalogSearch").value = val;
  cityFilter = "all"; syncPills();
  filterCatalog();
}

function filterCatalog() {
  var q = document.getElementById("catalogSearch").value.toLowerCase();

  // фільтруємо за містом і текстом пошуку
  var result = CLINICS.filter(function(c) {
    var matchCity   = (cityFilter === "all" || c.city === cityFilter);
    var matchSearch = (!q || c.name.toLowerCase().includes(q) || c.city.toLowerCase().includes(q) || c.desc.toLowerCase().includes(q));
    return matchCity && matchSearch;
  });
  renderCards(result);
}

// ============================================================
//  КНОПКИ ФІЛЬТРУ МІСТ (PILLS)
// ============================================================
function buildPills() {
  // збираємо унікальні міста
  var cities = ["all"];
  CLINICS.forEach(function(c) { if (!cities.includes(c.city)) cities.push(c.city); });

  var html = cities.map(function(city) {
    var label  = city === "all" ? "Всі міста" : city;
    var active = city === "all" ? " active" : "";
    return '<button class="pill' + active + '" onclick="setCity(\'' + city + '\')">' + label + '</button>';
  }).join("");
  document.getElementById("pills").innerHTML = html;
}

function setCity(city) {
  cityFilter = city; syncPills(); filterCatalog();
}

function syncPills() {
  // синхронізуємо клас active на кнопках
  document.querySelectorAll(".pill").forEach(function(btn) {
    var label = btn.textContent;
    var match = (label === "Всі міста" ? cityFilter === "all" : label === cityFilter);
    btn.classList.toggle("active", match);
  });
}

// ============================================================
//  POPUP — ФОРМА ЗАПИСУ
// ============================================================
function openPopup(idx) {
  var c = CLINICS[idx];
  currentIdx = idx;

  // заповнюємо попап даними клініки
  document.getElementById("p-img").src = c.image;
  document.getElementById("p-city").textContent = c.city;
  document.getElementById("p-name").textContent = c.name;
  document.getElementById("p-desc").textContent = c.desc;
  document.getElementById("p-addr").textContent = c.address;

  var phone = document.getElementById("p-phone");
  phone.textContent = c.phone;
  phone.href = "tel:" + c.phone.replace(/\D/g, "");

  // скидаємо форму
  document.getElementById("f-doctor").selectedIndex = 0;
  document.getElementById("f-date").value = "";
  document.getElementById("f-time").value = "";

  document.getElementById("popup").classList.add("open");
  document.body.style.overflow = "hidden"; // блокуємо скрол сторінки
}

function closePopup() {
  document.getElementById("popup").classList.remove("open");
  document.body.style.overflow = "";
}

// ============================================================
//  ПІДТВЕРДЖЕННЯ ЗАПИСУ
// ============================================================
function confirmBooking() {
  var doctor  = document.getElementById("f-doctor").value;
  var dateRaw = document.getElementById("f-date").value;
  var time    = document.getElementById("f-time").value;

  if (!dateRaw || !time) { toast("Оберіть дату і час ⬆"); return; }

  // форматуємо дату: 2026-03-20 → 20.03.2026
  var parts   = dateRaw.split("-");
  var dateFmt = parts[2] + "." + parts[1] + "." + parts[0];

  // додаємо новий запис у масив
  bookings.push({
    id:      Date.now(),
    clinic:  CLINICS[currentIdx].name,
    city:    CLINICS[currentIdx].city,
    doctor:  doctor,
    date:    dateFmt,
    rawDate: dateRaw,
    time:    time
  });

  // зберігаємо у localStorage щоб не загубилось після перезавантаження
  try { localStorage.setItem("med_bookings", JSON.stringify(bookings)); } catch(e) {}

  updateBadge();
  closePopup();
  toast("✓ Запис підтверджено — " + dateFmt + " о " + time);
}

// ============================================================
//  СТОРІНКА ЗАПИСІВ
// ============================================================
function renderBookings() {
  var list = document.getElementById("bookingList");

  if (bookings.length === 0) {
    list.innerHTML = '<div class="no-bookings"><span>🗓</span><p>Ще немає записів</p><button onclick="showPage(\'catalog\')">До каталогу</button></div>';
    return;
  }

  // сортуємо записи по даті (найближчі спочатку)
  var sorted = bookings.slice().sort(function(a, b) { return new Date(a.rawDate) - new Date(b.rawDate); });

  list.innerHTML = sorted.map(function(b) {
    return '<div class="booking-item">' +
      '<div class="bi-info">' +
        '<strong>' + b.clinic + '</strong>' +
        '<span>👨‍⚕️ ' + b.doctor + '</span>' +
        '<span>📅 ' + b.date + ' · ⏰ ' + b.time + ' · 📍 ' + b.city + '</span>' +
      '</div>' +
      '<button class="bi-del" onclick="deleteBooking(' + b.id + ')" title="Скасувати">✕</button>' +
    '</div>';
  }).join("");
}

function deleteBooking(id) {
  if (!confirm("Скасувати запис?")) return;
  bookings = bookings.filter(function(b) { return b.id !== id; });
  try { localStorage.setItem("med_bookings", JSON.stringify(bookings)); } catch(e) {}
  updateBadge();
  renderBookings();
  toast("Запис скасовано");
}

// ============================================================
//  BADGE (лічильник) ТА TOAST (повідомлення)
// ============================================================
function updateBadge() {
  var el = document.getElementById("badge");
  if (bookings.length > 0) {
    el.textContent = bookings.length;
    el.style.display = "inline-flex";
  } else {
    el.style.display = "none";
  }
}

var toastTimer;
function toast(msg, type) {
  var el = document.getElementById("toast");
  el.textContent = msg;
  el.className = "toast show" + (type === "err" ? " err" : "");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(function() { el.className = "toast"; }, 3200);
}
