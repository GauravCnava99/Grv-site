/* ============================================================
   EDIT ONLY THE GEAR_LIST ARRAY BELOW TO ADD YOUR PRODUCT NAMES & LINKS
   ============================================================ */
const GEAR_LIST = [
  { category: "CPU",                 name: "Add your CPU model",                 note: "Processor",               url: "" },
  { category: "GPU",                 name: "Add your GPU model",                 note: "Graphics card",           url: "" },
  { category: "MOTHERBOARD",         name: "Add your Motherboard model",         note: "Mainboard",               url: "" },
  { category: "RAM",                 name: "Add your RAM kit",                   note: "Memory",                  url: "" },
  { category: "AIO / LIQUID COOLER", name: "Add your AIO / Liquid Cooler",       note: "CPU cooling",             url: "" },
  { category: "MOUSE",               name: "Add your Mouse model",               note: "Main gaming & desk mouse",url: "" },
  { category: "KEYBOARD",            name: "Add your Keyboard model",            note: "Custom / mechanical",     url: "" },
  { category: "GLASS PAD",           name: "Add your Glass Pad model",           note: "Glass mousepad",          url: "" },
  { category: "MOUSEPAD",            name: "Add your Mousepad model",            note: "Cloth / desk mat",        url: "" },
  { category: "O-LED MONITOR",       name: "Add your O-LED Monitor",             note: "Primary display",         url: "" },
  { category: "IPS MONITOR",         name: "Add your IPS Monitor",               note: "Secondary display",       url: "" },
  { category: "PHONE",               name: "Add your Phone model",               note: "Daily driver & filming",  url: "" },
  { category: "HEADPHONE",           name: "Add your Headphone model",           note: "Audio & editing",         url: "" }
];

const NAV_SOCIALS = [
  { label: "Instagram", url: "https://www.instagram.com/xaurav.pc/", icon: '<svg viewBox="0 0 24 24"><path fill-rule="evenodd" d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5zm0 2a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3H7zm5 3a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6zm5.500-3.200a1.200 1.200 0 1 1 0 2.400 1.200 1.200 0 0 1 0-2.400z"/></svg>' },
  { label: "YouTube",   url: "https://www.youtube.com/@Xaurav.pc09", icon: '<svg viewBox="0 0 24 24"><path fill-rule="evenodd" d="M4 5h16a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3H4a3 3 0 0 1-3-3V8a3 3 0 0 1 3-3zm6 3.500v7l6-3.500-6-3.500z"/></svg>' },
  { label: "Free Wallpapers", url: "https://free-wallpaper-vault-xauravpc.gk722133.workers.dev", icon: '<svg viewBox="0 0 24 24"><path fill-rule="evenodd" d="M3 3h18a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1zm1 2v9l4-4 4 4 3-3 5 5V5H4zm11 1.500a1.500 1.500 0 1 1 0 3 1.500 1.500 0 0 1 0-3z"/></svg>' }
];

document.getElementById("year").textContent = new Date().getFullYear();

(function(){
  const img = new Image();
  img.onload = () => { document.getElementById("logoFallback").replaceWith(img); };
  img.alt = "logo"; img.src = "logo.png";
})();

const navSocials = document.getElementById("navSocials");
NAV_SOCIALS.forEach(s => {
  const a = document.createElement("a");
  a.className = "dot"; a.href = s.url; a.target = "_blank"; a.rel = "noopener"; a.title = s.label;
  a.innerHTML = s.icon;
  navSocials.appendChild(a);
});

const accents = ["ga-y", "ga-g", "ga-p", "ga-b", "ga-o"];
const listEl = document.getElementById("gearList");

GEAR_LIST.forEach((item, i) => {
  const row = document.createElement("div");
  row.className = "gear-row " + accents[i % accents.length];

  const hasUrl = Boolean(item.url && item.url.trim());
  const btn = document.createElement("a");
  btn.className = "gear-btn mono" + (hasUrl ? "" : " is-empty");
  btn.href = hasUrl ? item.url : "#";
  if (hasUrl) {
    btn.target = "_blank";
    btn.rel = "noopener";
  } else {
    btn.title = "Add product URL in gear.js";
    btn.addEventListener("click", e => {
      e.preventDefault();
      btn.textContent = "Link soon";
      setTimeout(() => { btn.textContent = "View Product ↗"; }, 1400);
    });
  }
  btn.textContent = "View Product ↗";

  row.innerHTML = `
    <div class="gear-info">
      <div class="gear-meta">
        <span class="gear-cat mono">${String(i + 1).padStart(2, "0")} · ${item.category}</span>
        ${item.note ? `<span class="gear-note hand">${item.note}</span>` : ""}
      </div>
      <h3>${item.name}</h3>
    </div>`;
  row.appendChild(btn);
  listEl.appendChild(row);
});
