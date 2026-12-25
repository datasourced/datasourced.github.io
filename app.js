// Content comes from local JSON files and is inserted with textContent, never innerHTML.
const el = (tag, attrs = {}, text) => { const n = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) n.setAttribute(k, v); if (text != null) n.textContent = text; return n; };
fetch("gallery.json").then(r => r.json()).then(items => {
  const g = document.getElementById("gallery");
  items.forEach(it => { const f = el("figure");
    const media = it.video
      ? el("video", {src: it.video, poster: it.src, muted: "", loop: "", playsinline: "", controls: "",
                     preload: "none", width: 540, height: 960, "aria-label": it.alt})
      : el("img", {src: it.src, alt: it.alt, loading: "lazy", width: 540, height: 960});
    f.append(media, el("figcaption", {}, it.alt)); g.append(f); });
}).catch(() => {});
fetch("datasets.json").then(r => r.json()).then(rows => {
  const tb = document.getElementById("datasets"); tb.textContent = "";
  if (!rows.length) { const tr = el("tr"); tr.append(el("td", {colspan: 5}, "No datasets published yet.")); tb.append(tr); }
  rows.forEach(d => { const tr = el("tr");
    const t = el("td"); if (d.source_url && /^https:\/\//.test(d.source_url)) { const a = el("a", {href: d.source_url,
      rel: "noopener", target: "_blank"}, d.title); t.append(a); } else t.textContent = d.title;
    tr.append(t, el("td", {}, d.source), el("td", {}, d.license || "—"),
      el("td", {class: "num"}, (d.rows || 0).toLocaleString("en")), el("td", {}, d.latest_period || "—"));
    tb.append(tr); });
}).catch(() => { document.getElementById("datasets").textContent = ""; });
