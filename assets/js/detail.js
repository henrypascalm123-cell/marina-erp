/* Halaman detail produk: render dari data/produk.json berdasarkan ?id=,
   tombol salin spesifikasi, unduh PDF, permintaan penawaran WhatsApp,
   dan JSON-LD Product. */
(function () {
  "use strict";

  var esc = window.MIT_ESC;
  var nilai = window.MIT_NILAI;
  var wadah = document.getElementById("konten-produk");
  if (!wadah) return;

  // Label spesifikasi [ID, EN, satuan-jika-numerik]
  var LABEL = {
    loa_m: ["Panjang keseluruhan (LOA)", "Length overall (LOA)", "m"],
    lwl_m: ["Panjang garis air (LWL)", "Length at waterline (LWL)", "m"],
    breadth_m: ["Lebar (breadth)", "Breadth", "m"],
    depth_m: ["Tinggi geladak (depth)", "Depth", "m"],
    draft_m: ["Sarat air (draft)", "Draft", "m"],
    material_lambung: ["Material lambung", "Hull material", ""],
    tebal_laminasi_mm: ["Tebal laminasi lambung", "Hull laminate thickness", "mm"],
    kapasitas_penumpang: ["Kapasitas penumpang/awak", "Passenger/crew capacity", ""],
    kapasitas_palka_ton: ["Kapasitas palka/muatan", "Hold/cargo capacity", "ton"],
    mesin_rekomendasi: ["Mesin rekomendasi", "Recommended engine", ""],
    daya_hp: ["Daya mesin", "Engine power", "HP"],
    kecepatan_maks_knot: ["Kecepatan maksimum", "Maximum speed", "knot"],
    kecepatan_jelajah_knot: ["Kecepatan jelajah", "Cruising speed", "knot"],
    kapasitas_bbm_liter: ["Kapasitas tangki BBM", "Fuel tank capacity", "liter"],
    kapasitas_air_tawar_liter: ["Kapasitas air tawar", "Fresh water capacity", "liter"],
    jangkauan_nm: ["Jangkauan operasi", "Operational range", "NM"],
    berat_kosong_ton: ["Berat kosong", "Lightweight", "ton"],
    standar_acuan: ["Standar acuan", "Reference standard", ""]
  };

  var T = {
    id: {
      spek: "Spesifikasi Teknis",
      opsi: "Opsi Kustomisasi",
      aplikasi: "Aplikasi / Peruntukan",
      catatan: "Catatan Teknis",
      unduh: "Unduh Spesifikasi (PDF)",
      penawaran: "Minta Penawaran (WhatsApp)",
      salin: "Salin Tabel Spesifikasi",
      tersalin: "Tabel spesifikasi tersalin ke clipboard.",
      gagalSalin: "Gagal menyalin otomatis. Silakan blok tabel lalu salin manual.",
      tkdnProduk: "TKDN tipe ini",
      takKetemu: "Produk tidak ditemukan. Kembali ke katalog untuk melihat seluruh tipe.",
      parameter: "Parameter",
      nilaiKolom: "Nilai",
      waPesan: function (p) {
        return "Halo CV Marina Indo Tani, saya ingin meminta penawaran untuk produk: " +
          p.nama + " (ID: " + p.id + "). Mohon informasi spesifikasi, waktu pengerjaan, dan harga.";
      }
    },
    en: {
      spek: "Technical Specifications",
      opsi: "Customization Options",
      aplikasi: "Applications",
      catatan: "Technical Notes",
      unduh: "Download Specification (PDF)",
      penawaran: "Request a Quotation (WhatsApp)",
      salin: "Copy Specification Table",
      tersalin: "Specification table copied to clipboard.",
      gagalSalin: "Automatic copy failed. Please select the table and copy manually.",
      tkdnProduk: "TKDN of this type",
      takKetemu: "Product not found. Return to the catalogue to browse all types.",
      parameter: "Parameter",
      nilaiKolom: "Value",
      waPesan: function (p) {
        return "Hello CV Marina Indo Tani, I would like to request a quotation for: " +
          p.nama + " (ID: " + p.id + "). Please share the specification, lead time, and price.";
      }
    }
  };

  var DATA = null;
  var PRODUK = null;

  function t() { return T[window.MIT_LANG()] || T.id; }

  function labelSpek(kunci) {
    var lang = window.MIT_LANG();
    var l = LABEL[kunci];
    if (!l) return kunci;
    return lang === "en" ? l[1] : l[0];
  }

  function nilaiDenganSatuan(kunci, v) {
    var s = String(v == null ? "" : v);
    var satuan = (LABEL[kunci] || [])[2];
    var numerik = /^[0-9]+([.,][0-9]+)?$/.test(s.trim());
    return numerik && satuan ? s + " " + satuan : s;
  }

  function render() {
    var p = PRODUK;
    var d = t();
    var kat = DATA.meta.kategori.find(function (k) { return k.slug === p.kategori; });
    var labelKat = kat ? (window.MIT_LANG() === "en" && kat.label_en ? kat.label_en : kat.label) : p.kategori;

    document.title = p.nama + " — CV Marina Indo Tani";
    var meta = document.getElementById("meta-deskripsi");
    if (meta) meta.setAttribute("content", p.ringkasan);
    document.getElementById("judul-produk").textContent = p.nama;
    document.getElementById("crumb-nama").textContent = p.nama;
    document.getElementById("kategori-produk").textContent = labelKat;

    var galeri = p.gambar.map(function (g) {
      return "<figure>" + window.MIT_PICTURE(g) + "<figcaption>" + esc(g.alt) + "</figcaption></figure>";
    }).join("");

    var barisSpek = Object.keys(LABEL).map(function (kunci) {
      var v = p.spesifikasi[kunci];
      return '<tr><th scope="row">' + esc(labelSpek(kunci)) + "</th><td>" +
        nilai(nilaiDenganSatuan(kunci, v)) + "</td></tr>";
    }).join("");
    barisSpek += '<tr><th scope="row">' + esc(d.tkdnProduk) + "</th><td>" + nilai(p.tkdn_persen) + "</td></tr>";

    var daftar = function (arr) {
      return '<ul class="tanda">' + arr.map(function (x) { return "<li>" + nilai(x) + "</li>"; }).join("") + "</ul>";
    };

    var waNomor = DATA.meta.kontak.whatsapp;
    var waUrl = "https://wa.me/" + encodeURIComponent(waNomor) + "?text=" + encodeURIComponent(d.waPesan(p));
    var pdfUrl = window.MIT_ROOT + "/" + p.file_spesifikasi_pdf;

    wadah.innerHTML =
      '<div class="detail-layout">' +
      '<div class="galeri">' + galeri + "</div>" +
      "<div>" +
      '<p class="ringkas" style="font-size:1.05rem">' + esc(p.ringkasan) + "</p>" +
      '<div class="detail-aksi">' +
      '<a class="btn btn-primary" id="btn-wa" href="' + esc(waUrl) + '" rel="noopener">' + esc(d.penawaran) + "</a>" +
      '<a class="btn btn-outline" href="' + esc(pdfUrl) + '" download>' + esc(d.unduh) + "</a>" +
      '<button type="button" class="btn btn-outline" id="btn-salin">' + esc(d.salin) + "</button>" +
      '<span class="copy-status" id="status-salin" role="status" aria-live="polite"></span>' +
      "</div>" +
      '<div class="table-scroll"><table class="tabel" id="tabel-spek">' +
      "<caption>" + esc(d.spek) + " — " + esc(p.nama) + "</caption>" +
      "<thead><tr><th scope=\"col\">" + esc(d.parameter) + "</th><th scope=\"col\">" + esc(d.nilaiKolom) + "</th></tr></thead>" +
      "<tbody>" + barisSpek + "</tbody>" +
      "</table></div>" +
      "<h2>" + esc(d.opsi) + "</h2>" + daftar(p.opsi_kustomisasi) +
      "<h2>" + esc(d.aplikasi) + "</h2>" + daftar(p.aplikasi) +
      "<h2>" + esc(d.catatan) + "</h2><p>" + nilai(p.catatan_teknis) + "</p>" +
      "</div>" +
      "</div>";

    document.getElementById("btn-salin").addEventListener("click", salinSpek);
    suntikJsonLd(p);
  }

  /* Format teks rapi untuk ditempel ke dokumen KAK/HPS. */
  function teksSpek() {
    var p = PRODUK;
    var d = t();
    var lebar = 0;
    var baris = Object.keys(LABEL).map(function (kunci) {
      var label = labelSpek(kunci);
      if (label.length > lebar) lebar = label.length;
      return [label, nilaiDenganSatuan(kunci, p.spesifikasi[kunci])];
    });
    baris.push([d.tkdnProduk, String(p.tkdn_persen)]);
    if (d.tkdnProduk.length > lebar) lebar = d.tkdnProduk.length;

    var garis = new Array(lebar + 40).join("-");
    var isi = baris.map(function (b) {
      var pad = b[0] + new Array(lebar - b[0].length + 1).join(" ");
      return pad + " : " + b[1];
    }).join("\n");

    return d.spek.toUpperCase() + "\n" +
      p.nama + " (ID: " + p.id + ")\n" +
      "CV Marina Indo Tani — Luwuk, Kabupaten Banggai, Sulawesi Tengah\n" +
      garis + "\n" + isi + "\n" + garis + "\n" +
      "TKDN " + DATA.meta.tkdn_rentang + " (" + DATA.meta.tkdn_acuan + ")\n";
  }

  function salinSpek() {
    var status = document.getElementById("status-salin");
    var d = t();
    var teks = teksSpek();
    function sukses() { status.textContent = d.tersalin; setTimeout(function () { status.textContent = ""; }, 4000); }
    function gagal() { status.textContent = d.gagalSalin; }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(teks).then(sukses, function () { salinFallback(teks) ? sukses() : gagal(); });
    } else {
      salinFallback(teks) ? sukses() : gagal();
    }
  }

  function salinFallback(teks) {
    var ta = document.createElement("textarea");
    ta.value = teks;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.left = "-9999px";
    document.body.appendChild(ta);
    ta.select();
    var ok = false;
    try { ok = document.execCommand("copy"); } catch (e) { ok = false; }
    document.body.removeChild(ta);
    return ok;
  }

  function suntikJsonLd(p) {
    var lama = document.getElementById("jsonld-produk");
    if (lama) lama.remove();
    var data = {
      "@context": "https://schema.org",
      "@type": "Product",
      "name": p.nama,
      "sku": p.id,
      "description": p.ringkasan,
      "category": p.kategori,
      "brand": { "@type": "Brand", "name": "CV Marina Indo Tani" },
      "manufacturer": {
        "@type": "Organization",
        "name": "CV Marina Indo Tani",
        "address": {
          "@type": "PostalAddress",
          "addressLocality": "Luwuk",
          "addressRegion": "Sulawesi Tengah",
          "addressCountry": "ID"
        }
      }
    };
    var s = document.createElement("script");
    s.type = "application/ld+json";
    s.id = "jsonld-produk";
    s.textContent = JSON.stringify(data);
    document.head.appendChild(s);
  }

  var id = new URLSearchParams(location.search).get("id");
  window.MIT_PRODUK().then(function (data) {
    DATA = data;
    PRODUK = data.produk.find(function (p) { return p.id === id; });
    if (!PRODUK) {
      wadah.innerHTML = '<p class="note">' + esc(t().takKetemu) + "</p>";
      return;
    }
    render();
  }).catch(function () {
    wadah.innerHTML = '<p class="note">Gagal memuat data produk. Muat ulang halaman atau hubungi kami melalui halaman Kontak.</p>';
  });

  document.addEventListener("mit:lang", function () {
    if (PRODUK) render();
  });
})();
