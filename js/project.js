// Reads ?id=2 from the URL and shows that project.
document.addEventListener("DOMContentLoaded", function () {
  var box = document.getElementById("project-detail");
  var id = Number(new URLSearchParams(location.search).get("id"));
  var p = projects.find(function (item) { return item.id === id; });

  if (!p) {
    document.title = "Project not found | Mohamed";
    box.appendChild(el("h1", "", "Project not found"));
    box.appendChild(el("p", "", "No project matches that link. Pick one from the projects page."));
    return;
  }

  document.title = p.title + " | Mohamed";
  box.appendChild(el("h1", "", p.title));
  box.appendChild(el("p", "detail-meta", projectMeta(p) + " \u2022 " + p.tech.join(", ")));
  box.appendChild(el("p", "", p.details));
  if (p.link) {
    var a = el("a", "btn", "View repository on GitHub");
    a.href = p.link;
    box.appendChild(a);
  }

  // previous / next links
  var nav = el("p", "project-nav");
  var prev = projects.find(function (x) { return x.id === p.id - 1; });
  var next = projects.find(function (x) { return x.id === p.id + 1; });
  if (prev) { var pa = el("a", "", "Previous: " + prev.title); pa.href = "project.html?id=" + prev.id; nav.appendChild(pa); }
  if (prev && next) nav.appendChild(document.createTextNode("   "));
  if (next) { var na = el("a", "", "Next: " + next.title); na.href = "project.html?id=" + next.id; nav.appendChild(na); }
  box.appendChild(nav);
});
