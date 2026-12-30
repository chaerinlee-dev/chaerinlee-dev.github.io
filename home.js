// Keeps visitors who came in through finance.html on the finance home page.
(function () {
  try {
    var s = sessionStorage, p = "";
    try { var u = new URL(document.referrer); if (u.host === location.host) p = u.pathname; } catch (e) {}
    if (/\/finance\.html$/.test(p)) s.setItem("home", "finance");
    else if (/(\/|\/index\.html)$/.test(p)) s.setItem("home", "index");
    if (s.getItem("home") === "finance") {
      var links = document.querySelectorAll('a[href="index.html"]');
      for (var i = 0; i < links.length; i++) links[i].setAttribute("href", "finance.html");
      // cv.pdf is the academic CV; the finance side does not link to it.
      var cv = document.querySelectorAll('.runhead a[href="cv.pdf"]');
      for (var k = 0; k < cv.length; k++) cv[k].parentNode.removeChild(cv[k]);
    }
  } catch (e) {}
})();
