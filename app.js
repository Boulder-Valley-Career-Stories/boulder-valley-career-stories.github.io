/* ============================================================
   3. SITE CODE
   ============================================================ */
const $ = s => document.querySelector(s);
const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const ini = n => n.split(/\s+/).filter(Boolean).slice(0,2).map(w => w[0]).join("").toUpperCase();
const roleLine = p => p.org ? `${p.role}, ${p.org}` : p.role;
const SOON = "Interview coming soon.";

document.title = SITE.name;
$("#mark").innerHTML = esc(SITE.name) + "<span>" + esc(SITE.tagline) + "</span>";
$("#credit").innerHTML = esc(SITE.credits) +
  ' Contact: <a href="mailto:' + esc(SITE.email) + '">' + esc(SITE.email) + '</a>';

function shot(p, cls){
  return `<div class="${cls || "shot"}">` +
    (p.image ? `<img src="${esc(p.image)}" alt="${esc(p.org)}">` : esc(ini(p.name))) + `</div>`;
}

function cardHTML(p){
  return `<a class="pcard" href="#p-${esc(p.id)}">
    ${shot(p)}
    <div class="pbody">
      <h3>${esc(p.name)}</h3>
      <p class="prole">${esc(roleLine(p))}</p>
      <p class="phook${p.hook ? "" : " soon"}">${esc(p.hook || SOON)}</p>
    </div></a>`;
}

/* ---------- home ---------- */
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
        <button class="hubbtn" id="spin">SPIN</button>
      </div>
      <p class="wheelhint" id="hint">Land on someone you have never heard of.</p>
    </div>
  </div></div></div>
  <main class="wrap" id="browse"><div class="grid" id="grid"></div></main>`;

  buildWheel();
  $("#grid").innerHTML = PEOPLE.map(cardHTML).join("");
}

/* ---------- wheel ---------- */
let spinAngle = 0, wheelSet = [], spinning = false, pool = [];

function buildWheel(){
  wheelSet = PEOPLE.slice(0, 8);
  pool = [];
  const disc = $("#disc");
  const n = wheelSet.length;
  if (!disc || !n) return;
  const seg = 360 / n;
  const colors = ["#4B35C4","#6B57DE","#D97A16","#E8973F","#2F7F6E","#3E9B87","#B8386F","#D05A8A"];
  disc.style.background = "conic-gradient(" +
    wheelSet.map((p,i) => `${colors[i % colors.length]} ${i*seg}deg ${(i+1)*seg}deg`).join(",") + ")";
  drawLabels();
}

/* labels live inside the disc, so they turn with their slice */
function drawLabels(){
  const disc = $("#disc");
  if (!disc || !wheelSet.length) return;
  const seg = 360 / wheelSet.length;
  const radius = (disc.clientWidth || 290) * 0.33;
  disc.innerHTML = wheelSet.map((p,i) => {
    const a = i*seg + seg/2;
    const parts = p.name.split(/\s+/).filter(Boolean);
    const label = parts.map(w => esc(w)).join("<br>");
    return `<span style="transform:rotate(${a}deg) translate(0,-${radius}px) rotate(${-a}deg) translate(-50%,-50%)">${label}</span>`;
  }).join("");
}
window.addEventListener("resize", () => { if ($("#disc")) drawLabels(); });

function spin(){
  const n = wheelSet.length;
  if (!n || spinning) return;
  const disc = $("#disc"), btn = $("#spin"), hint = $("#hint");
  const seg = 360 / n;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* everyone comes up once before anyone repeats */
  const starting = pool.length === 0;
  if (starting) pool = wheelSet.map((_, i) => i);
  const pick = pool.splice(Math.floor(Math.random() * pool.length), 1)[0];
  const seen = n - pool.length;

  spinning = true;
  btn.disabled = true;
  if (hint) hint.textContent = "Spinning...";
  spinAngle += 360*4 + (360 - (pick*seg + seg/2)) - (spinAngle % 360);
  disc.style.transform = `rotate(${spinAngle}deg)`;

  window.setTimeout(() => {
    spinning = false;
    btn.disabled = false;
    if (hint) hint.textContent = pool.length
      ? `${seen} of ${n} seen. Spin for someone new.`
      : `That is everyone. The next spin starts the list over.`;
    openModal(wheelSet[pick]);
  }, reduce ? 50 : 4300);
}

/* ---------- popup ---------- */
function closeModal(){
  $("#modalhost").innerHTML = "";
  document.removeEventListener("keydown", onEsc);
}
function onEsc(e){ if (e.key === "Escape") closeModal(); }

function openModal(p){
  $("#modalhost").innerHTML = `
  <div class="backdrop" id="backdrop">
    <div class="modal" role="dialog" aria-modal="true" aria-label="${esc(p.name)}">
      <button class="closex" id="closex" aria-label="Close">&times;</button>
      ${shot(p, "shot")}
      <div class="inner">
        <h3>${esc(p.name)}</h3>
        <p class="role">${esc(roleLine(p))}</p>
        <p class="hook${p.hook ? "" : " soon"}">${esc(p.hook || SOON)}</p>
        <div class="modalbtns">
          <a class="btn" href="#p-${esc(p.id)}" id="goto">Read their story</a>
          <button class="btn ghost" id="again">Spin again</button>
        </div>
      </div>
    </div>
  </div>`;
  $("#closex").onclick = closeModal;
  $("#goto").onclick = closeModal;
  $("#again").onclick = () => { closeModal(); spin(); };
  $("#backdrop").onclick = e => { if (e.target.id === "backdrop") closeModal(); };
  document.addEventListener("keydown", onEsc);
  $("#closex").focus();
}

/* ---------- one person ---------- */
function renderPerson(id){
  const p = PEOPLE.find(x => x.id === id);
  if (!p) return renderHome();
  $("#app").innerHTML = `<main class="wrap">
    <a class="back" href="#">&larr; All stories</a>
    ${shot(p, "banner")}
    <div class="phead">
      <h1>${esc(p.name)}</h1>
      <p class="role">${esc(p.org ? p.role + " at " + p.org : p.role)}</p>
    </div>
    <div class="cols">
      <div class="bodytext">
        ${p.summary ? `<h2>The job</h2>${p.summary.split("\n\n").map(t => `<p>${esc(t)}</p>`).join("")}` : ""}
        ${p.advice ? `<blockquote class="pull">${esc(p.advice)}<cite>${esc(p.name)}</cite></blockquote>` : ""}
        ${p.path && p.path.length ? `<h2>The path</h2>
        <ul class="route">
          ${p.path.map(s => `<li><span class="yr">${esc(s.yr)}</span><b>${esc(s.label)}</b><small>${esc(s.detail)}</small></li>`).join("")}
        </ul>` : ""}
        ${p.transcript && p.transcript.length ? `<details class="tx">
          <summary>Read the full interview</summary>
          ${p.transcript.map(t => `<div class="qa"><b>${esc(t.q)}</b><p>${esc(t.a)}</p></div>`).join("")}
        </details>` : `<p class="soon">We are writing this interview up now. Check back soon.</p>`}
      </div>
      ${(p.required || p.firstStep) ? `<aside class="side">
        ${p.required ? `<h3>What it takes</h3><p>${esc(p.required)}</p>` : ""}
        ${p.firstStep ? `<h3>Where to start now</h3><p>${esc(p.firstStep)}</p>` : ""}
      </aside>` : ""}
    </div>
  </main>`;
  window.scrollTo(0,0);
}

/* ---------- router ---------- */
function route(){
  const h = location.hash.replace(/^#/, "");
  closeModal();
  if (h.startsWith("p-")) return renderPerson(h.slice(2));
  renderHome();
  if (h === "browse") document.getElementById("browse").scrollIntoView();
}
window.addEventListener("hashchange", route);
document.addEventListener("click", e => {
  if (e.target && e.target.id === "spin") spin();
});
route();
