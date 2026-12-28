// Renders shop name, support email, product cards and buy buttons from store-config.js.
(function () {
  var S = window.STORE, root = document.documentElement.getAttribute('data-root') || '';
  document.querySelectorAll('[data-shop-name]').forEach(function (e) { e.textContent = S.shopName; });
  document.querySelectorAll('[data-support-email]').forEach(function (e) {
    e.textContent = S.supportEmail;
    if (S.supportEmail.indexOf('@') > 0) e.href = 'mailto:' + S.supportEmail;
  });
  var O = S.offer, offerOn = !!(O && O.enabled && O.checkout && S.providers.polar.enabled && Date.now() < Date.parse(O.ends));
  function byId(id) { return S.products.filter(function (x) { return x.id === id; })[0]; }
  document.querySelectorAll('[data-offer]').forEach(function (e) {
    var id = e.getAttribute('data-offer');
    if (!offerOn) return;
    if (id === O.productId) e.innerHTML = '<div class="offer"><b>' + O.title + '</b><br>' + O.text + '<br><b>Until ' + O.endsText + '.</b></div>';
    if (id === O.pointerId) e.innerHTML = '<div class="offer"><b>Until ' + O.endsText + ':</b> ' + O.pointerText + ' <a href="' + root + byId(O.productId).page + '">See the offer</a></div>';
  });
  function buttons(p) {
    var html = '';
    if (offerOn && p.id === O.productId) return '<a class="btn" href="' + O.checkout + '" rel="noopener">' + O.buyLabel + ' · ' + p.price + '</a><span class="paynote">' + S.providers.polar.note + '</span>';
    Object.keys(S.providers).forEach(function (k) {
      var pr = S.providers[k], url = p.checkout[k];
      if (pr.enabled && url) html += '<a class="btn" href="' + url + '" rel="noopener">' + pr.label + ' · ' + p.price + '</a><span class="paynote">' + pr.note + '</span>';
    });
    return html || '<span class="soon">Coming soon — checkout opens shortly.</span>';
  }
  document.querySelectorAll('[data-buy]').forEach(function (e) {
    var p = S.products.filter(function (x) { return x.id === e.getAttribute('data-buy'); })[0];
    if (p) e.innerHTML = buttons(p);
  });
  var grid = document.querySelector('[data-product-grid]');
  if (grid) grid.innerHTML = S.products.map(function (p) {
    return '<div class="card product"><a href="' + root + p.page + '"><img src="' + root + p.image + '" alt="' + p.title + '"></a>' +
      '<h3><a href="' + root + p.page + '">' + p.title + '</a></h3>' + (offerOn && p.id === O.productId ? '<p class="offer"><b>' + O.badge + '</b></p>' : '') + '<p>' + p.short + '</p><p class="price">' + p.price + '</p>' +
      '<p><a class="btn" href="' + root + p.page + '">See what\'s inside</a> <a class="btn alt" href="' + root + p.freeSample + '">Free sample</a></p></div>';
  }).join('');
})();
