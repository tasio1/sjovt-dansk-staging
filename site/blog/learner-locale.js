/* Only explicit article navigation writes the existing learner support preference.
   Static locale routes are authoritative, even with JS/storage disabled. No redirect. */
(function () {
  "use strict";
  document.addEventListener("click", function (event) {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    var link = event.target && event.target.closest && event.target.closest("a[data-blog-locale]");
    if (!link || link.target === "_blank") return;
    var value = link.getAttribute("data-blog-locale");
    if (["da","en","uk","pl"].indexOf(value) === -1) return;
    // Explicit link activation is the user's language choice. Never modify any game-progress key.
    try { localStorage.setItem("sd.locale.v1", value); } catch (_) { /* Static links work without storage. */ }
  });
})();