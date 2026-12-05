(function () {
  var C = window.CONFIG, $ = function (id) { return document.getElementById(id); };

  // Ambil nilai dari CONFIG dengan path seperti "gate.judul"
  function get(path) { return path.split(".").reduce(function (o, k) { return o && o[k]; }, C); }
  function fill(s) { return String(s || "").replace(/\{penerima\}/g, C.penerima).replace(/\{pengirim\}/g, C.pengirim); }

  // Isi semua teks
  document.querySelectorAll("[data-text]").forEach(function (el) { el.textContent = fill(get(el.dataset.text)); });
  $("close").textContent = C.surat.tombolTutup;

  // Pasang media (gambar/GIF atau video); kalau path kosong, gambar bawaan tetap dipakai
  document.querySelectorAll("[data-media]").forEach(function (box) {
    var src = get(box.dataset.media + ".media");
    if (!src) return;
    var el;
    if (/\.(mp4|webm|ogg)(\?.*)?$/i.test(src)) {
      el = document.createElement("video");
      el.src = src; el.autoplay = true; el.loop = true; el.muted = true; el.playsInline = true;
      el.setAttribute("playsinline", "");
    } else {
      el = document.createElement("img");
      el.src = src; el.alt = "";
    }
    var fallback = box.innerHTML;
    el.onerror = function () { box.innerHTML = fallback; };   // file tidak ditemukan: balik ke bawaan
    box.innerHTML = ""; box.appendChild(el);
  });

  // Isi surat
  var t = $("text");
  C.surat.paragraf.forEach(function (s) { var p = document.createElement("p"); p.textContent = fill(s); t.appendChild(p); });
  var sg = document.createElement("p");
  sg.appendChild(document.createTextNode(fill(C.surat.penutup))); sg.appendChild(document.createElement("br"));
  var nm = document.createElement("span"); nm.className = "sign"; nm.textContent = C.pengirim;
  sg.appendChild(nm); t.appendChild(sg);

  // Navigasi antar layar
  var order = ["gate", "please", "bunga", "note"], bars = document.querySelectorAll(".bar b");
  function go(name) {
    order.forEach(function (s) { $(s).classList.toggle("on", s === name); });
    var step = (name === "gate" || name === "please") ? 0 : name === "bunga" ? 1 : 2;
    bars.forEach(function (b, i) { b.classList.toggle("on", i <= step); });
  }

  var audio = C.musik ? new Audio(C.musik) : null;
  if (audio) audio.loop = true;

  $("yes").onclick = function () { go("bunga"); if (audio) audio.play().catch(function () {}); };
  $("no").onclick = function () { go("please"); };
  $("back").onclick = function () { go("gate"); };
  $("open").onclick = function () { go("note"); t.scrollTop = 0; };
  $("close").onclick = function () { go("bunga"); };

  // Hati melayang
  var h = $("hearts");
  for (var i = 0; i < 14; i++) {
    var e = document.createElement("i"); e.textContent = "♥";
    e.style.left = Math.random() * 100 + "%"; e.style.fontSize = (10 + Math.random() * 18) + "px";
    e.style.animationDuration = (9 + Math.random() * 10) + "s"; e.style.animationDelay = (-Math.random() * 14) + "s";
    h.appendChild(e);
  }
})();
