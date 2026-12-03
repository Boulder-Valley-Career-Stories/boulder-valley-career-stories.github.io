const $ = s => document.querySelector(s);
const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const ini = n => n.split(/\s+/).filter(Boolean).slice(0,2).map(w => w[0]).join("").toUpperCase();

document.title = SITE.name;
$("#mark").innerHTML = esc(SITE.name) + "<span>" + esc(SITE.tagline) + "</span>";
$("#credit").innerHTML = esc(SITE.credits) + ' Contact: <a href="mailto:' + esc(SITE.email) + '">' + esc(SITE.email) + '</a>';

const state = { fields:new Set(), paths:new Set() };

function shot(p, cls){
  return `<div class="${cls||"shot"}">` +
    (p.image ? `<img src="${esc(p.image)}" alt="${esc(p.org)}">` : esc(ini(p.name))) + `</div>`;
}
function matches(p){
  if (state.fields.size && !state.fields.has(p.field)) return false;
  if (state.paths.size && !state.paths.has(p.pathType)) return false;
  return true;
}
function cardHTML(p){
  return `<a class="pcard" href="#/p/${esc(p.id)}">
    ${shot(p)}
    <div class="pbody">
      <h3>${esc(p.name)}</h3>
      <p class="prole">${esc(p.role)}, ${esc(p.org)}</p>
      <p class="phook">${esc(p.hook)}</p>
      <div class="badges">
        <span class="bdg">${esc(p.field)}</span>
        <span class="bdg path">${esc(p.pathType)}</span>
      </div>
    </div></a>`;
}

function renderHome(){
  $("#app").innerHTML = `
  <div class="hero"><div class="wrap"><div class="herogrid">
    <div>
      <h1>${esc(SITE.heroTitle)}</h1>
      <p class="lede">${esc(SITE.heroLede)}</p>
      <a class="btn" href="#browse">Browse everyone</a>
    </div>
    <div class="wheelbox">
      <div class="wheel">
        <div class="pointer"></div>
        <div class="disc" id="disc"></div>
        <div class="labels" id="labels"></div>
        <button class="hubbtn" id="spin">SPIN</button>
      </div>
      <p class="wheelhint">Land on someone you have never heard of.</p>
    </div>
  </div></div></div>

  <div class="filters"><div class="wrap">
    <p class="flabel">Field</p>
    <div class="chips" id="fieldChips" role="group" aria-label="Filter by field"></div>
    <p class="flabel">How they got there</p>
    <div class="chips" id="pathChips" role="group" aria-label="Filter by path"></div>
    <p class="count" id="count"></p>
  </div></div>

  <main class="wrap" id="browse"><div class="grid" id="grid"></div></main>`;

  buildChips("fieldChips", FIELDS, state.fields);
  buildChips("pathChips", PATHS, state.paths);
  buildWheel();
  renderGrid();
}

function buildChips(id, list, set){
  const box = $("#" + id);
  list.forEach(name => {
    const b = document.createElement("button");
    b.className = "chip"; b.type = "button"; b.textContent = name;
    b.setAttribute("aria-pressed", set.has(name));
    b.onclick = () => {
      set.has(name) ? set.delete(name) : set.add(name);
      b.setAttribute("aria-pressed", set.has(name));
      renderGrid();
    };
    box.appendChild(b);
  });
}

function renderGrid(){
  const shown = PEOPLE.filter(matches);
  $("#grid").innerHTML = shown.length
    ? shown.map(cardHTML).join("")
    : `<div class="empty" style="grid-column:1/-1">Nobody matches that yet. Clear a filter to see everyone.</div>`;
  $("#count").innerHTML = shown.length === PEOPLE.length
    ? `${PEOPLE.length} stories.`
    : `${shown.length} of ${PEOPLE.length} stories. <button type="button" id="clear">Clear filters</button>`;
  const c = $("#clear");
  if (c) c.onclick = () => { state.fields.clear(); state.paths.clear(); renderHome(); };
}

let spinAngle = 0, wheelSet = [];
function buildWheel(){
  wheelSet = PEOPLE.slice(0, 8);
  const n = wheelSet.length;
  if (!n) return;
  const seg = 360 / n;
  const colors = ["#4B35C4","#6B57DE","#D97A16","#E8973F","#2F7F6E","#3E9B87","#B8386F","#D05A8A"];
  $("#disc").style.background = "conic-gradient(" +
    wheelSet.map((p,i) => `${colors[i % colors.length]} ${i*seg}deg ${(i+1)*seg}deg`).join(",") + ")";
  $("#labels").innerHTML = wheelSet.map((p,i) => {
    const a = i*seg + seg/2;
    return `<span style="transform:rotate(${a}deg) translate(0,-116px) rotate(${-a}deg) translate(-50%,-50%)">${esc(p.name.split(" ")[0])}</span>`;
  }).join("");
  $("#spin").onclick = spin;
}

function spin(){
  const n = wheelSet.length;
  if (!n) return;
  const seg = 360 / n;
  const pick = Math.floor(Math.random() * n);
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  spinAngle += 360*4 + (360 - (pick*seg + seg/2)) - (spinAngle % 360);
  $("#disc").style.transform = `rotate(${spinAngle}deg)`;
  $("#spin").disabled = true;
  setTimeout(() => {
    $("#spin").disabled = false;
    openModal(wheelSet[pick]);
  }, reduce ? 0 : 4300);
}

function openModal(p){
  $("#modalhost").innerHTML = `
  <div class="backdrop" id="backdrop">
    <div class="modal" role="dialog" aria-modal="true" aria-label="${esc(p.name)}">
      ${shot(p, "shot")}
      <div class="inner">
        <h3>${esc(p.name)}</h3>
        <p class="role">${esc(p.role)}, ${esc(p.org)}</p>
        <p class="hook">${esc(p.hook)}</p>
        <div class="modalbtns">
          <a class="btn" href="#/p/${esc(p.id)}" id="goto">Read their story</a>
          <button class="btn ghost" id="again">Spin again</button>
        </div>
      </div>
    </div>
  </div>`;
  const close = () => { $("#modalhost").innerHTML = ""; };
  $("#goto").onclick = close;
  $("#again").onclick = () => { close(); spin(); };
  $("#backdrop").onclick = e => { if (e.target.id === "backdrop") close(); };
  document.addEventListener("keydown", function k(e){
    if (e.key === "Escape"){ close(); document.removeEventListener("keydown", k); }
  });
  $("#again").focus();
}

function renderPerson(id){
  const p = PEOPLE.find(x => x.id === id);
  if (!p) return renderHome();
  $("#app").innerHTML = `<main class="wrap">
    <a class="back" href="#">&larr; All stories</a>
    ${shot(p, "banner")}
    <div class="phead">
      <h1>${esc(p.name)}</h1>
      <p class="role">${esc(p.role)} at ${esc(p.org)}</p>
      <div class="badges">
        <span class="bdg">${esc(p.field)}</span>
        <span class="bdg path">${esc(p.pathType)}</span>
      </div>
    </div>
    <div class="cols">
      <div class="body">
        <h2>The job</h2>
        <p>${esc(p.summary)}</p>
        <blockquote class="pull">${esc(p.advice)}<cite>${esc(p.name)}</cite></blockquote>
        <h2>The path</h2>
        <ul class="route">
          ${p.path.map(s => `<li><span class="yr">${esc(s.yr)}</span><b>${esc(s.label)}</b><small>${esc(s.detail)}</small></li>`).join("")}
        </ul>
        <details class="tx">
          <summary>Read the full interview</summary>
          ${p.transcript.map(t => `<div class="qa"><b>${esc(t.q)}</b><p>${esc(t.a)}</p></div>`).join("")}
        </details>
      </div>
      <aside class="side">
        <h3>What you need</h3><p>${esc(p.required)}</p>
        <h3>Where to start now</h3><p>${esc(p.firstStep)}</p>
      </aside>
    </div>
  </main>`;
  window.scrollTo(0,0);
}

function renderAbout(){
  const fields = new Set(PEOPLE.map(p => p.field)).size;
  const noDeg = PEOPLE.filter(p => p.pathType !== "4-year degree").length;
  $("#app").innerHTML = `<main class="wrap"><section>
    <div class="sechead"><h2>About this project</h2></div>
    <p style="font-size:20px;max-width:60ch">${esc(SITE.mission)}</p>
    <p style="max-width:66ch">We are students at ${esc(SITE.org)}. We interview people around Boulder Valley who like what they do, and we publish how they got there. Not job listings. Just real paths, including the ones that skipped college.</p>
    <p style="max-width:66ch">Know someone worth interviewing, or want your own story added? Email <a href="mailto:${esc(SITE.email)}">${esc(SITE.email)}</a>. Interviews take about twenty minutes and you approve everything before it goes up.</p>
    <div class="numbers">
      <div><b>${PEOPLE.length}</b><span>stories published</span></div>
      <div><b>${fields}</b><span>fields covered</span></div>
      <div><b>${noDeg}</b><span>paths without a 4-year degree</span></div>
    </div>
  </section></main>`;
  window.scrollTo(0,0);
}

function route(){
  const h = location.hash.replace(/^#/, "");
  $("#modalhost").innerHTML = "";
  if (h.startsWith("/p/")) return renderPerson(h.slice(3));
  if (h === "/about") return renderAbout();
  renderHome();
  if (h === "browse") document.getElementById("browse")?.scrollIntoView();
}
window.addEventListener("hashchange", route);
route();
