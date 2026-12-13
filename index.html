const KEY = "callsheet.v1";

const blank = () => ({ date: "", location: "", generalCall: "", scenes: [], cast: [] });

let sheet = blank();
let readOnly = false;

const $ = (id) => document.getElementById(id);

/* ---------- helpers ---------- */
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);

function esc(s) {
  return String(s ?? "").replace(/[&<>"']/g, (c) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])
  );
}

// "14:30" -> "2:30 PM"
function fmtTime(t) {
  if (!t) return "TBC";
  const [h, m] = t.split(":").map(Number);
  const ampm = h >= 12 ? "PM" : "AM";
  return `${h % 12 || 12}:${String(m).padStart(2, "0")} ${ampm}`;
}

// "2026-12-20" -> "Sunday, 20 December 2026"
function fmtDate(d) {
  if (!d) return "Date to be confirmed";
  const [y, m, day] = d.split("-").map(Number);
  return new Date(y, m - 1, day).toLocaleDateString("en-GB", {
    weekday: "long", day: "numeric", month: "long", year: "numeric",
  });
}

// items with no time go last; "HH:MM" strings sort correctly as text
const byTime = (key) => (a, b) => (a[key] || "99:99").localeCompare(b[key] || "99:99");

/* ---------- save / load ---------- */
function save() {
  try { localStorage.setItem(KEY, JSON.stringify(sheet)); } catch (e) {}
}

function normalise(obj) {
  const s = { ...blank(), ...(obj || {}) };
  if (!Array.isArray(s.scenes)) s.scenes = [];
  if (!Array.isArray(s.cast)) s.cast = [];
  return s;
}

function loadLocal() {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) return normalise(JSON.parse(raw));
  } catch (e) {}
  return blank();
}

/* ---------- share link: the whole sheet lives in the URL #hash ---------- */
function encode(obj) {
  const bytes = new TextEncoder().encode(JSON.stringify(obj));
  let bin = "";
  bytes.forEach((b) => (bin += String.fromCharCode(b)));
  return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function decode(str) {
  const b64 = str.replace(/-/g, "+").replace(/_/g, "/");
  const bin = atob(b64);
  const bytes = Uint8Array.from(bin, (c) => c.charCodeAt(0));
  return JSON.parse(new TextDecoder().decode(bytes));
}

function shareUrl() {
  return location.href.split("#")[0] + "#" + encode(sheet);
}

/* ---------- render ---------- */
function renderSheet() {
  const scenes = [...sheet.scenes].sort(byTime("time"));
  const cast = [...sheet.cast].sort(byTime("call"));

  const sceneRows = scenes.length
    ? scenes.map((s) => `
        <li>
          <time>${fmtTime(s.time)}</time>
          <div>${s.number ? `<span class="tag">Sc ${esc(s.number)}</span>` : ""}${esc(s.description)}</div>
        </li>`).join("")
    : `<li><p class="none">No scenes added yet.</p></li>`;

  const castRows = cast.length
    ? cast.map((c) => `
        <li>
          <time>${fmtTime(c.call)}</time>
          <div><strong>${esc(c.name)}</strong>${c.character ? ` <span class="sub">as ${esc(c.character)}</span>` : ""}</div>
        </li>`).join("")
    : `<li><p class="none">No cast added yet.</p></li>`;

  $("sheet").innerHTML = `
    <p class="kicker">Call sheet</p>
    <h2 class="date">${esc(fmtDate(sheet.date))}</h2>
    <p class="loc">${sheet.location ? "📍 " + esc(sheet.location) : "Location to be confirmed"}</p>
    <div class="general"><span>General call</span><strong>${fmtTime(sheet.generalCall)}</strong></div>
    <h3>Schedule</h3>
    <ul class="rows">${sceneRows}</ul>
    <h3>Cast calls</h3>
    <ul class="rows">${castRows}</ul>
  `;
}

function renderLists() {
  const scenes = [...sheet.scenes].sort(byTime("time"));
  const cast = [...sheet.cast].sort(byTime("call"));

  $("sceneList").innerHTML = scenes.length
    ? scenes.map((s) => `
        <li>
          <span class="t">${fmtTime(s.time)}</span>
          <span class="d">${s.number ? "<strong>Sc " + esc(s.number) + "</strong> · " : ""}${esc(s.description)}</span>
          <button class="x" data-del="scene" data-id="${s.id}" aria-label="Delete scene">×</button>
        </li>`).join("")
    : `<li class="empty">No scenes yet.</li>`;

  $("castList").innerHTML = cast.length
    ? cast.map((c) => `
        <li>
          <span class="t">${fmtTime(c.call)}</span>
          <span class="d"><strong>${esc(c.name)}</strong>${c.character ? " as " + esc(c.character) : ""}</span>
          <button class="x" data-del="cast" data-id="${c.id}" aria-label="Delete cast member">×</button>
        </li>`).join("")
    : `<li class="empty">No cast yet.</li>`;
}

function renderInputs() {
  $("date").value = sheet.date;
  $("location").value = sheet.location;
  $("generalCall").value = sheet.generalCall;
}

function refresh() {
  save();
  renderLists();
  renderSheet();
}

/* ---------- events ---------- */
["date", "location", "generalCall"].forEach((field) => {
  $(field).addEventListener("input", (e) => {
    sheet[field] = e.target.value;
    save();
    renderSheet();
  });
});

$("sceneForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const description = $("sceneDesc").value.trim();
  if (!description) return;
  sheet.scenes.push({
    id: uid(),
    number: $("sceneNumber").value.trim(),
    description,
    time: $("sceneTime").value,
  });
  e.target.reset();
  $("sceneNumber").focus();
  refresh();
});

$("castForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const name = $("castName").value.trim();
  if (!name) return;
  sheet.cast.push({
    id: uid(),
    name,
    character: $("castChar").value.trim(),
    call: $("castCall").value,
  });
  e.target.reset();
  $("castName").focus();
  refresh();
});

// delete buttons (event delegation)
document.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-del]");
  if (!btn) return;
  const list = btn.dataset.del === "scene" ? "scenes" : "cast";
  sheet[list] = sheet[list].filter((item) => item.id !== btn.dataset.id);
  refresh();
});

$("shareBtn").addEventListener("click", async () => {
  const url = shareUrl();
  try {
    await navigator.clipboard.writeText(url);
    $("shareBtn").textContent = "Link copied ✓";
    setTimeout(() => ($("shareBtn").textContent = "Copy share link"), 2000);
  } catch (err) {
    window.prompt("Copy this link:", url);
  }
});

$("printBtn").addEventListener("click", () => window.print());
$("viewPrintBtn").addEventListener("click", () => window.print());

$("sampleBtn").addEventListener("click", () => {
  sheet = {
    date: "2026-12-20",
    location: "Cubbon Park, Bengaluru",
    generalCall: "07:00",
    scenes: [
      { id: uid(), number: "12", description: "EXT. PARK – Meera chases the thief", time: "09:30" },
      { id: uid(), number: "7", description: "EXT. GATE – Meera meets Dev", time: "08:00" },
      { id: uid(), number: "15", description: "EXT. LAKE – Final confrontation", time: "13:30" },
    ],
    cast: [
      { id: uid(), name: "Asha Rao", character: "Meera", call: "07:30" },
      { id: uid(), name: "Kiran Shah", character: "Dev", call: "07:45" },
      { id: uid(), name: "Vikram Nair", character: "The Thief", call: "09:00" },
    ],
  };
  renderInputs();
  refresh();
});

$("clearBtn").addEventListener("click", () => {
  if (!confirm("Clear everything and start a new call sheet?")) return;
  sheet = blank();
  renderInputs();
  refresh();
});

// "Edit a copy" on a shared link: save it locally and open the editor
$("copyBtn").addEventListener("click", () => {
  save();
  history.replaceState(null, "", location.href.split("#")[0]);
  location.reload();
});

/* ---------- start ---------- */
function init() {
  const hash = location.hash.slice(1);
  if (hash) {
    try {
      sheet = normalise(decode(hash));
      readOnly = true;
    } catch (e) {
      sheet = loadLocal();
    }
  } else {
    sheet = loadLocal();
  }

  if (readOnly) {
    document.body.classList.add("view-only");
    $("viewBar").hidden = false;
  }

  renderInputs();
  renderLists();
  renderSheet();
}

init();