// Loads Google Analytics 4 only when window.GA_ID is set in index.html,
// and records clicks on app / extension links as "outbound_click" events.
(function () {
  var id = window.GA_ID;
  if (!id) return;

  var s = document.createElement('script');
  s.async = true;
  s.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(id);
  document.head.appendChild(s);

  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { window.dataLayer.push(arguments); };
  gtag('js', new Date());
  gtag('config', id);

  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[data-track]');
    if (!a) return;
    gtag('event', 'outbound_click', {
      link_id: a.getAttribute('data-track'),
      link_url: a.href,
      transport_type: 'beacon'
    });
  });
})();
