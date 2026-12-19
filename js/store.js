// Renders shop name, support email, product cards and buy buttons from store-config.js.
(function () {
  var S = window.STORE, root = document.documentElement.getAttribute('data-root') || '';
  document.querySelectorAll('[data-shop-name]').forEach(function (e) { e.textContent = S.shopName; });
  document.querySelectorAll('[data-support-email]').forEach(function (e) {
    e.textContent = S.supportEmail;
    if (S.supportEmail.indexOf('@') > 0) e.href = 'mailto:' + S.supportEmail;
  });
  function buttons(p) {
    var html = '';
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
      '<h3><a href="' + root + p.page + '">' + p.title + '</a></h3><p>' + p.short + '</p><p class="price">' + p.price + '</p>' +
      '<p><a class="btn" href="' + root + p.page + '">See what\'s inside</a> <a class="btn alt" href="' + root + p.freeSample + '">Free sample</a></p></div>';
  }).join('');
})();
