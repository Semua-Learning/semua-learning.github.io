(function () {
  var s = window.SITE;
  document.querySelectorAll("[data-name]").forEach(function (e) { e.textContent = s.name; });
  document.title = s.name + " | Early learning, maths and Language Arts";
  document.querySelectorAll("[data-until]").forEach(function (e) {
    if (Date.now() >= Date.parse(e.dataset.until)) e.hidden = true;
  });
  // Menu links: scroll in place, because following "#..." blanks the page in some preview windows.
  document.querySelectorAll('a[href^="#"]').forEach(function (a) {
    a.addEventListener("click", function (e) {
      var t = document.querySelector(a.getAttribute("href"));
      if (t) { e.preventDefault(); t.scrollIntoView(); }
    });
  });
  // Home screen: hide the tip once it's added; show a one-tap button where the phone offers it.
  var keep = document.getElementById("keep"), add = document.getElementById("add"), offer;
  if (matchMedia("(display-mode: standalone)").matches || navigator.standalone) keep.hidden = true;
  addEventListener("beforeinstallprompt", function (e) { e.preventDefault(); offer = e; add.hidden = false; });
  add.onclick = function () { if (offer) { offer.prompt(); offer = null; add.hidden = true; } };
  addEventListener("appinstalled", function () { keep.hidden = true; });
  var ok = /^\d{10,15}$/.test(s.whatsapp);
  document.querySelectorAll("[data-wa]").forEach(function (a) {
    if (ok) {
      a.href = "https://wa.me/" + s.whatsapp + "?text=" + encodeURIComponent(a.dataset.wa);
      a.target = "_blank"; a.rel = "noopener";
    } else { a.removeAttribute("href"); a.setAttribute("aria-disabled", "true"); }
  });
  document.querySelectorAll("[data-wa-note]").forEach(function (e) { e.hidden = ok; });
  [["tiktok", "https://www.tiktok.com/@"], ["instagram", "https://www.instagram.com/"]].forEach(function (p) {
    var a = document.querySelector("[data-social=" + p[0] + "]"), h = s[p[0]];
    if (/^[A-Za-z0-9._]+$/.test(h)) { a.href = p[1] + h; a.rel = "noopener"; a.target = "_blank"; } else { a.hidden = true; }
  });
})();
