/* ==========================================================================
   Mini Linktree  -  script.js
   Renders the page from config data and handles the light/dark toggle.
   ========================================================================== */

(() => {
  "use strict";

  // Private override (config.local.js) wins over the public sample (config.js)
  const data = typeof CONFIG_LOCAL !== "undefined" ? CONFIG_LOCAL : CONFIG;

  const $ = (id) => document.getElementById(id);
  const root = document.documentElement;
  const THEME_KEY = "linktree-theme";

  /* ---------- Profile ---------- */
  const initials = (name) =>
    name.split(/\s+/).map((w) => w[0] || "").join("").slice(0, 2).toUpperCase();

  function avatarSrc() {
    if (data.photo) return data.photo;
    const svg =
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">` +
      `<rect width="100" height="100" fill="#1e3328"/>` +
      `<text x="50" y="62" font-size="38" text-anchor="middle" fill="#e8efe9" ` +
      `font-family="Georgia,serif">${initials(data.name)}</text></svg>`;
    return "data:image/svg+xml," + encodeURIComponent(svg);
  }

  document.title = data.name;
  $("name").textContent = data.name;
  $("bio").textContent = data.bio;
  $("avatar").src = avatarSrc();
  $("avatar").alt = data.name;

  /* ---------- Links ---------- */
  data.links.forEach(({ icon, title, url }) => {
    const li = document.createElement("li");
    const a = document.createElement("a");
    const ico = document.createElement("span");

    a.className = "link";
    a.href = url;
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    ico.className = "ico";
    ico.textContent = icon;

    a.append(ico, document.createTextNode(title));
    li.append(a);
    $("list").append(li);
  });

  /* ---------- Theme toggle ---------- */
  const isDark = () =>
    root.dataset.theme
      ? root.dataset.theme === "dark"
      : matchMedia("(prefers-color-scheme: dark)").matches;

  const syncLabel = () => ($("theme").textContent = isDark() ? "Light mode" : "Dark mode");

  try {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved) root.dataset.theme = saved;
  } catch (e) { /* storage blocked: ignore */ }
  syncLabel();

  $("theme").addEventListener("click", () => {
    const next = isDark() ? "light" : "dark";
    root.dataset.theme = next;
    try { localStorage.setItem(THEME_KEY, next); } catch (e) { /* ignore */ }
    syncLabel();
  });
})();
