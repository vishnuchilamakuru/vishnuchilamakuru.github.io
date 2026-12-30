const themeBtn = document.querySelector(".theme");
const paint = () => {
  applyTheme();
  const dark = document.documentElement.dataset.theme === "dark";
  themeBtn.textContent = dark ? "☀" : "☾";
  themeBtn.setAttribute("aria-label", `Switch to ${dark ? "light" : "dark"} mode`);
  document.querySelector('meta[name="theme-color"]').content = dark ? "#161513" : "#fdfcf9";
};
themeBtn.addEventListener("click", () => {
  const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  try { localStorage.setItem("theme", next); } catch {}
  paint();
  // Storage blocked: still honour the click for this visit.
  if (document.documentElement.dataset.theme !== next) document.documentElement.dataset.theme = next;
});
sysDark.addEventListener("change", paint);
paint();
