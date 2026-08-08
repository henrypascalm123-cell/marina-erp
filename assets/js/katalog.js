/* Katalog produk: render grid dari data/produk.json + filter kategori & LOA. */
(function () {
  "use strict";

  var esc = window.MIT_ESC;
  var grid = document.getElementById("grid-produk");
  var selKategori = document.getElementById("f-kategori");
  var selLoa = document.getElementById("f-loa");
  var jumlahEl = document.getElementById("jumlah-hasil");
  var kosongEl = document.getElementById("pesan-kosong");
  if (!grid || !selKategori || !selLoa) return;

  var DATA = null;

  function labelKategori(slug) {
    var lang = window.MIT_LANG();
    var k = DATA.meta.kategori.find(function (x) { return x.slug === slug; });
    if (!k) return slug;
    return lang === "en" && k.label_en ? k.label_en : k.label;
  }

  // LOA numerik dari spesifikasi; NaN bila masih placeholder "ISI:".
  function loaAngka(p) {
    var v = parseFloat(String(p.spesifikasi.loa_m).replace(",", "."));
    return isNaN(v) ? null : v;
  }

  function lolosFilter(p) {
    if (selKategori.value && p.kategori !== selKategori.value) return false;
    if (selLoa.value) {
      var batas = selLoa.value.split("-");
      var loa = loaAngka(p);
      if (loa === null) return false; // LOA belum diisi: hanya tampil pada "Semua panjang"
      if (loa < parseFloat(batas[0]) || loa >= parseFloat(batas[1])) return false;
    }
    return true;
  }

  function teks(kunci, baku) {
    var lang = window.MIT_LANG();
    if (lang === "id" || !window.MIT_DICT) return baku;
    return window.MIT_DICT[kunci] || baku;
  }

  function render() {
    var hasil = DATA.produk.filter(lolosFilter);
    var html = hasil.map(function (p) {
      var loa = loaAngka(p);
      var chipLoa = loa !== null
        ? "LOA " + esc(String(p.spesifikasi.loa_m)) + " m"
        : teks("katalog.loaBelum", "LOA: lihat detail");
      return (
        '<article class="card">' +
        '<a class="card-img" href="detail.html?id=' + encodeURIComponent(p.id) + '" tabindex="-1" aria-hidden="true">' +
        window.MIT_PICTURE(p.gambar[0] || {
          webp: "assets/img/produk/placeholder.svg",
          jpg: "assets/img/produk/placeholder.svg",
          alt: ""
        }) +
        "</a>" +
        '<div class="card-body">' +
        '<p class="kategori-label">' + esc(labelKategori(p.kategori)) + "</p>" +
        '<h3><a href="detail.html?id=' + encodeURIComponent(p.id) + '">' + esc(p.nama) + "</a></h3>" +
        '<p class="ringkas">' + esc(p.ringkasan) + "</p>" +
        '<div class="card-foot">' +
        '<span class="loa-chip">' + chipLoa + "</span>" +
        '<span class="badge-tkdn"><span class="angka">TKDN ' + esc(DATA.meta.tkdn_rentang) + "</span></span>" +
        "</div>" +
        "</div>" +
        "</article>"
      );
    }).join("");

    grid.innerHTML = html;
    kosongEl.hidden = hasil.length > 0;
    jumlahEl.textContent = hasil.length + " " +
      teks("katalog.jumlah", "dari " + DATA.produk.length + " produk ditampilkan");
  }

  function isiPilihanKategori() {
    DATA.meta.kategori.forEach(function (k) {
      var opt = document.createElement("option");
      opt.value = k.slug;
      opt.textContent = k.label;
      selKategori.appendChild(opt);
    });
    // Pra-pilih kategori dari query string (?kategori=...)
    var q = new URLSearchParams(location.search).get("kategori");
    if (q) selKategori.value = q;
  }

  window.MIT_PRODUK().then(function (data) {
    DATA = data;
    isiPilihanKategori();
    render();
  }).catch(function (e) {
    grid.innerHTML = '<p class="note">Gagal memuat data produk. Muat ulang halaman atau hubungi kami melalui halaman Kontak.</p>';
  });

  selKategori.addEventListener("change", render);
  selLoa.addEventListener("change", render);

  // Render ulang saat bahasa berganti (label kategori & jumlah hasil).
  document.addEventListener("mit:lang", function (ev) {
    window.MIT_DICT = ev.detail.dict;
    if (DATA) {
      // Perbarui juga label opsi kategori.
      Array.prototype.forEach.call(selKategori.options, function (opt) {
        if (!opt.value) return;
        var k = DATA.meta.kategori.find(function (x) { return x.slug === opt.value; });
        if (k) opt.textContent = ev.detail.lang === "en" && k.label_en ? k.label_en : k.label;
      });
      render();
    }
  });
})();
