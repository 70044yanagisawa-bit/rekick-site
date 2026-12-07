// note-data.js の記事リストから、noteページのカードを作る
(() => {
  const list = Array.isArray(window.NOTE_ARTICLES) ? window.NOTE_ARTICLES : [];
  const grid = document.getElementById("note-grid");
  const empty = document.getElementById("note-empty");
  const more = document.getElementById("note-more");
  if (!grid) return;

  const el = (tag, cls, text) => {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text) e.textContent = text;
    return e;
  };

  list.forEach((a) => {
    const card = el("a", "note-card reveal");
    card.href = a.url || "#";
    card.target = "_blank";
    card.rel = "noopener";

    const fig = el("div", "note-img");
    if (a.image) {
      const img = el("img");
      img.src = a.image;
      img.alt = "";
      img.loading = "lazy";
      fig.appendChild(img);
    }
    card.appendChild(fig);

    const body = el("div", "note-body");
    if (a.date) body.appendChild(el("p", "note-date", a.date));
    body.appendChild(el("p", "note-text", a.text || ""));
    body.appendChild(el("span", "note-go", "noteで読む"));
    card.appendChild(body);

    grid.appendChild(card);
  });

  if (!list.length) empty.hidden = false;
  if (window.NOTE_PROFILE_URL) {
    more.hidden = false;
    more.querySelector("a").href = window.NOTE_PROFILE_URL;
  }
})();
