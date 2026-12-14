// Apply saved theme right away (this script loads in <head>) to avoid a flash.
(function () {
  var saved = null;
  try { saved = localStorage.getItem("theme"); } catch (e) {}
  document.documentElement.setAttribute("data-theme", saved || "dark");
})();

function el(tag, className, text) {
  var node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function projectMeta(p) {
  return p.account + (p.forkOf ? " \u2022 Forked from " + p.forkOf : "");
}

function projectRow(p) {
  var li = el("li", "project-row");
    var body = el("div");
  var h3 = el("h3");
  var a = el("a", "", p.title);
  a.href = "project.html?id=" + p.id;
  h3.appendChild(a);
  body.appendChild(el("p", "meta", projectMeta(p)));
  body.appendChild(h3);
  body.appendChild(el("p", "", p.summary));
  var tags = el("ul", "tags");
  p.tech.forEach(function (t) { tags.appendChild(el("li", "", t)); });
  body.appendChild(tags);
  var more = el("a", "card-link", "View project \u2192");
  more.href = "project.html?id=" + p.id;
  more.setAttribute("aria-label", "View project: " + p.title);
  body.appendChild(more);
  li.appendChild(body);
  return li;
}

function renderList(container, items) {
  container.innerHTML = "";
  items.forEach(function (p) { container.appendChild(projectRow(p)); });
}

document.addEventListener("DOMContentLoaded", function () {
  // theme toggle
  var btn = document.getElementById("theme-toggle");
  var root = document.documentElement;
  function sync() {
    var dark = root.getAttribute("data-theme") === "dark";
    btn.textContent = dark ? "Light mode" : "Dark mode";
    btn.setAttribute("aria-pressed", String(dark));
  }
  if (btn) {
    sync();
    btn.addEventListener("click", function () {
      var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      try { localStorage.setItem("theme", next); } catch (e) {}
      sync();
    });
  }

  // mark current page in nav
  var file = location.pathname.split("/").pop() || "index.html";
  if (file === "project.html") file = "projects.html";
  document.querySelectorAll(".site-nav a").forEach(function (a) {
    if (a.getAttribute("href") === file) a.setAttribute("aria-current", "page");
  });

  // footer year
  var yr = document.getElementById("year");
  if (yr) yr.textContent = new Date().getFullYear();

  // dynamic project lists
  if (typeof projects !== "undefined") {
    var all = document.getElementById("project-list");
    if (all) renderList(all, projects);
    var featured = document.getElementById("featured");
    if (featured) renderList(featured, projects.slice(0, 3));
  }
});
