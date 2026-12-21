/* ============================================================
   3. SITE CODE
   ============================================================ */
const $ = s => document.querySelector(s);
const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const ini = n => n.split(/\s+/).filter(Boolean).slice(0,2).map(w => w[0]).join("").toUpperCase();
const roleLine = p => p.org ? `${p.role}, ${p.org}` : p.role;
const hasStory = p => p.transcript && p.transcript.length > 0;

document.title = SITE.name;
$("#mark").innerHTML = esc(SITE.name) + "<span>" + esc(SITE.tagline) + "</span>";
$("#credit").innerHTML = esc(SITE.credits) +
  ' Contact: <a href="mailto:' + esc(SITE.email) + '">' + esc(SITE.email) + '</a>';

function shot(p, cls){
  return `<div class="${cls || "shot"}${p.image && p.logo ? " logo" : ""}">` +
    (p.image ? `<img src="${esc(p.image)}" alt="${esc(p.org)}">` : esc(ini(p.name))) + `</div>`;
}

function cardHTML(p){
  return `<a class="pcard" href="#p-${esc(p.id)}">
    ${shot(p)}
    <div class="pbody">
      <h3>${esc(p.name)}</h3>
      <p class="prole">${esc(roleLine(p))}</p>
      ${hasStory(p) ? "" : `<p class="prole soon" style="margin-top:8px">Interview coming soon.</p>`}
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
        <div class="labels" id="labels"></div>
        <button class="hubbtn" id="spin">SPIN</button>
      </div>
      <p class="wheelhint" id="hint">Land on someone you have never heard of.</p>
    </div>
  </div></div></div>
  <main class="wrap" id="browse"><div class="grid" id="grid"></div></main>`;

  buildWheel();
  $("#grid").innerHTML = PEOPLE.map(cardHTML).join("");
}

/* ---------- wheel ----------
   The disc turns. The names ride around with their slice but stay
   horizontal, so they are readable at every moment of the spin. */
let rotation = 0, wheelSet = [], spinning = false, pool = [];

function buildWheel(){
  wheelSet = PEOPLE.slice(0, 8);
  pool = [];
  rotation = 0;
  const disc = $("#disc");
  const n = wheelSet.length;
  if (!disc || !n) return;
  const seg = 360 / n;
  const colors = ["#4B35C4","#6B57DE","#D97A16","#E8973F","#2F7F6E","#3E9B87","#B8386F","#D05A8A"];
  disc.style.background = "conic-gradient(" +
    wheelSet.map((p,i) => `${colors[i % colors.length]} ${i*seg}deg ${(i+1)*seg}deg`).join(",") + ")";
  $("#labels").innerHTML = wheelSet.map(p =>
    `<span>${p.name.split(/\s+/).filter(Boolean).map(w => esc(w)).join("<br>")}</span>`).join("");
  place(0);
}

/* put each name where its slice currently sits, text always upright */
function place(deg){
  const wheel = $("#disc");
  const box = $("#labels");
  if (!wheel || !box || !wheelSet.length) return;
  const seg = 360 / wheelSet.length;
  const radius = (wheel.clientWidth || 290) * 0.33;
  [...box.children].forEach((el, i) => {
    const rad = (i*seg + seg/2 + deg - 90) * Math.PI / 180;
    const x = Math.cos(rad) * radius;
    const y = Math.sin(rad) * radius;
    el.style.transform = `translate(calc(-50% + ${x.toFixed(1)}px), calc(-50% + ${y.toFixed(1)}px))`;
  });
}

function turn(deg){
  rotation = deg;
  $("#disc").style.transform = `rotate(${deg}deg)`;
  place(deg);
}

window.addEventListener("resize", () => { if ($("#disc")) place(rotation); });

function spin(){
  const n = wheelSet.length;
  if (!n || spinning) return;
  const btn = $("#spin"), hint = $("#hint");
  const seg = 360 / n;

  /* everyone comes up once before anyone repeats */
  if (!pool.length) pool = wheelSet.map((_, i) => i);
  const pick = pool.splice(Math.floor(Math.random() * pool.length), 1)[0];
  const seen = n - pool.length;

  const from = rotation;
  const target = from + 360*4 + (360 - (pick*seg + seg/2)) - (((from % 360) + 360) % 360);
  const dur = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 4200;

  spinning = true;
  btn.disabled = true;
  if (hint) hint.textContent = "Spinning...";

  const start = performance.now();
  function frame(now){
    const t = dur ? Math.min((now - start) / dur, 1) : 1;
    const eased = 1 - Math.pow(1 - t, 4);
    turn(from + (target - from) * eased);
    if (t < 1) return requestAnimationFrame(frame);
    spinning = false;
    btn.disabled = false;
    if (hint) hint.textContent = pool.length
      ? `${seen} of ${n} seen. Spin for someone new.`
      : "That is everyone. The next spin starts the list over.";
    openModal(wheelSet[pick]);
  }
  requestAnimationFrame(frame);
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
        <div class="modalbtns">
          <a class="btn" href="#p-${esc(p.id)}" id="goto">${hasStory(p) ? "Read the interview" : "Open their page"}</a>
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
    <div class="interview">
      ${hasStory(p)
                ? p.transcript.map(t => `<div class="qa"><h2>${esc(t.q)}</h2>${t.a.split("\n\n").map(x => `<p>${esc(x)}</p>`).join("")}</div>`).join("")
        : `<p class="soon">We are writing this interview up now. Check back soon.</p>`}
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
