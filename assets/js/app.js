/* CV Marina Indo Tani — skrip umum: navigasi, toggle bahasa ID/EN, utilitas.
   Tanpa dependensi eksternal. */
(function () {
  "use strict";

  // Akar relatif situs, diset per halaman lewat <body data-root=".."> atau ".".
  var ROOT = document.body.getAttribute("data-root") || ".";
  window.MIT_ROOT = ROOT;

  /* ---------- Navigasi mobile ---------- */
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("nav-utama");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  /* ---------- Bahasa (ID default, EN via data/i18n.json) ---------- */
  var I18N = null;

  function bahasaAktif() {
    try { return localStorage.getItem("mit-lang") || "id"; } catch (e) { return "id"; }
  }

  function simpanBahasa(lang) {
    try { localStorage.setItem("mit-lang", lang); } catch (e) { /* abaikan */ }
  }

  function terapkanKamus(dict) {
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var kunci = el.getAttribute("data-i18n");
      if (dict[kunci] !== undefined) el.textContent = dict[kunci];
    });
    document.querySelectorAll("[data-i18n-ph]").forEach(function (el) {
      var kunci = el.getAttribute("data-i18n-ph");
      if (dict[kunci] !== undefined) el.setAttribute("placeholder", dict[kunci]);
    });
  }

  function muatI18n() {
    if (I18N) return Promise.resolve(I18N);
    return fetch(ROOT + "/data/i18n.json")
      .then(function (r) { return r.json(); })
      .then(function (data) { I18N = data; return data; });
  }

  function setBahasa(lang) {
    muatI18n().then(function (data) {
      var dict = data[lang];
      if (!dict) return;
      terapkanKamus(dict);
      document.documentElement.setAttribute("lang", lang);
      simpanBahasa(lang);
      document.querySelectorAll(".lang-switch button").forEach(function (b) {
        b.setAttribute("aria-pressed", b.getAttribute("data-lang") === lang ? "true" : "false");
      });
      document.dispatchEvent(new CustomEvent("mit:lang", { detail: { lang: lang, dict: dict } }));
    }).catch(function () { /* offline dari i18n: biarkan teks bawaan (ID) */ });
  }

  document.querySelectorAll(".lang-switch button").forEach(function (b) {
    b.addEventListener("click", function () { setBahasa(b.getAttribute("data-lang")); });
  });

  var awal = bahasaAktif();
  if (awal !== "id") setBahasa(awal);

  window.MIT_LANG = bahasaAktif;
  window.MIT_I18N = muatI18n;

  /* ---------- Tahun berjalan di footer ---------- */
  var thn = document.getElementById("tahun-footer");
  if (thn) thn.textContent = String(new Date().getFullYear());

  /* ---------- Utilitas bersama ---------- */
  // Escape teks sebelum dimasukkan ke innerHTML.
  window.MIT_ESC = function (s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  };

  // Muat data/produk.json (sekali per halaman).
  var PRODUK = null;
  window.MIT_PRODUK = function () {
    if (PRODUK) return Promise.resolve(PRODUK);
    return fetch(ROOT + "/data/produk.json")
      .then(function (r) {
        if (!r.ok) throw new Error("Gagal memuat data produk (" + r.status + ")");
        return r.json();
      })
      .then(function (data) { PRODUK = data; return data; });
  };

  // Bangun elemen <picture> dengan WebP + fallback JPG + lazy-load.
  window.MIT_PICTURE = function (gambar, kelas) {
    var esc = window.MIT_ESC;
    var webp = ROOT + "/" + gambar.webp;
    var jpg = ROOT + "/" + gambar.jpg;
    var fallback = ROOT + "/assets/img/produk/placeholder.svg";
    return '<picture class="' + esc(kelas || "") + '">' +
      '<source type="image/webp" srcset="' + esc(webp) + '">' +
      '<img src="' + esc(jpg) + '" alt="' + esc(gambar.alt || "") + '" loading="lazy" decoding="async"' +
      " onerror=\"this.onerror=null;this.src='" + fallback + "'\">" +
      "</picture>";
  };

  // Nilai spesifikasi: tandai placeholder "ISI:" agar mudah terlihat.
  window.MIT_NILAI = function (v) {
    var esc = window.MIT_ESC;
    var s = String(v == null ? "" : v);
    if (s.indexOf("ISI:") === 0) {
      return '<span class="isi-placeholder">' + esc(s) + "</span>";
    }
    return esc(s);
  };
})();
