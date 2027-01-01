// Keeps the footer copyright year current. The year in the page is the fallback.
document.querySelectorAll('[data-year]').forEach(function (el) {
  var now = new Date().getFullYear();
  if (now > Number(el.textContent)) el.textContent = now;
});
