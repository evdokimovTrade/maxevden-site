(function () {
  "use strict";
  var nav = document.getElementById("nav");
  var burger = document.getElementById("menuBtn");
  var drawer = document.getElementById("menu");
  var ovl = document.getElementById("ovl");
  function onScroll() { if (nav) nav.classList.toggle("scrolled", window.scrollY > 8); }
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
  function setOpen(open) {
    if (!burger || !drawer || !ovl) return;
    burger.setAttribute("aria-expanded", open ? "true" : "false");
    drawer.hidden = !open;
    ovl.hidden = !open;
    document.body.style.overflow = open ? "hidden" : "";
  }
  if (burger) burger.addEventListener("click", function () {
    setOpen(burger.getAttribute("aria-expanded") !== "true");
  });
  if (ovl) ovl.addEventListener("click", function () { setOpen(false); });
  Array.prototype.forEach.call(document.querySelectorAll("#menu a"), function (a) {
    a.addEventListener("click", function () { setOpen(false); });
  });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") setOpen(false); });
})();
