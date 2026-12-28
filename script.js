(function () {
  var header = document.querySelector("header");
  var btn = header && header.querySelector(".menu-toggle");
  var nav = document.getElementById("site-nav");
  if (!header || !btn || !nav) return;

  function setOpen(open) {
    header.classList.toggle("is-open", open);
    document.body.classList.toggle("menu-open", open);
    btn.setAttribute("aria-expanded", open ? "true" : "false");
    btn.setAttribute("aria-label", open ? "關閉選單" : "開啟選單");
  }

  btn.addEventListener("click", function () {
    setOpen(!header.classList.contains("is-open"));
  });

  // 點選單裡的連結後自動收合
  nav.addEventListener("click", function (e) {
    if (e.target.closest("a")) setOpen(false);
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") setOpen(false);
  });

  // 拉回桌機寬度時，重設選單狀態
  window.matchMedia("(min-width: 1181px)").addEventListener("change", function (e) {
    if (e.matches) setOpen(false);
  });
})();
