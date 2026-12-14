// Small helpers shared by every template.
(function () {
  const P = window.PORTFOLIO;
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const a = (url, label, cls) => `<a href="${esc(url)}"${cls ? ` class="${cls}"` : ""}>${esc(label)}</a>`;
  const ordinal = n => {
    const s = ["th", "st", "nd", "rd"], v = n % 100;
    return n + (s[(v - 20) % 10] || s[v] || s[0]);
  };
  const num = n => n.toLocaleString("en-US");
  const links = () => [
    ...P.links,
    ...(P.linkedin ? [{ label: "LinkedIn", url: P.linkedin }] : []),
    ...(P.email ? [{ label: "Email", url: "mailto:" + P.email }] : [])
  ];
  const teamContests = () => P.contests.filter(c => c.team !== "Individual").length;
  window.U = { esc, a, ordinal, num, links, teamContests };

  // "All templates" button: hidden in gallery previews and once a home template is chosen.
  if (window.self === window.top && !P.home) {
    const b = document.createElement("a");
    b.href = "index.html";
    b.textContent = "All templates";
    b.style.cssText = "position:fixed;right:16px;bottom:16px;z-index:50;background:#fff;color:#111;border:2px solid #111;border-radius:999px;padding:10px 18px;font:600 14px system-ui,sans-serif;text-decoration:none";
    document.body.appendChild(b);
  }
})();
