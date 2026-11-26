/* ============================================================
   EDIT ONLY THE CONFIG BLOCK BELOW TO CUSTOMIZE YOUR SITE
   ============================================================ */
const CONFIG = {
  name: "XAURAV.PC",
  handle: "xaurav.pc",
  tagline: "Tech, desk setups & honest product reviews.",
  bio: "I'm a tech creator who gets a little too excited about desk setups and gadgets. On Instagram I share setup tours, product reviews and the gear I actually use, no fluff, just honest takes.",
  email: "gk722133@gmail.com",          // <-- your Gmail
  formEndpoint: "https://api.web3forms.com/submit", // <-- Web3Forms endpoint
  skills: ["Desk Setups", "Product Reviews", "Tech", "Reels"],
  links: [
    { label: "Instagram", sub: "Setup tours, product reviews & daily tech", handle: "@xaurav.pc", url: "https://www.instagram.com/xaurav.pc/", icon: "instagram" },
    { label: "YouTube",   sub: "Longer reviews & full setup breakdowns",   handle: "@Xaurav.pc09", url: "https://www.youtube.com/@Xaurav.pc09",  icon: "youtube" },
    { label: "Free Wallpapers", sub: "Free desktop & phone wallpapers, download anytime", handle: "Free download", url: "https://free-wallpaper-vault-xauravpc.gk722133.workers.dev",        icon: "image" },
    { label: "My Gear List", sub: "Everything in my setup, with links",        handle: "Shop my setup", url: "gear.html", icon: "globe" },
    { label: "Email me",  sub: "For collaborations & business enquiries", handle: "gk722133@gmail.com",   url: "mailto:gk722133@gmail.com",     icon: "mail" }
  ]
};

/* ---- icons ---- */
const ICONS = {
  instagram:'<svg viewBox="0 0 24 24"><path d="M12 7.2A4.8 4.8 0 1 0 12 16.8 4.8 4.8 0 0 0 12 7.2zm0 7.9a3.1 3.1 0 1 1 0-6.2 3.1 3.1 0 0 1 0 6.2zM17.3 6.1a1.1 1.1 0 1 0 0 2.2 1.1 1.1 0 0 0 0-2.2zM12 2.2c-2.7 0-3 0-4.1.1-1.1 0-1.8.2-2.5.5-.7.3-1.2.6-1.8 1.200-.6.6-.9 1.100-1.200 1.800-.3.7-.4 1.400-.5 2.500C2 9.400 2 9.700 2 12s0 2.600.1 3.700c.1 1.100.2 1.800.5 2.500.3.7.6 1.200 1.200 1.800.6.6 1.100.9 1.800 1.200.7.3 1.400.4 2.500.5 1.100.1 1.400.1 4.100.1s3 0 4.100-.1c1.100-.1 1.800-.2 2.500-.5.7-.3 1.200-.6 1.800-1.200.6-.6.9-1.100 1.200-1.800.3-.7.4-1.400.5-2.500.1-1.100.1-1.400.1-4.100s0-3-.1-4.100c-.1-1.100-.2-1.800-.5-2.500-.3-.7-.6-1.200-1.200-1.800-.6-.6-1.100-.9-1.800-1.200-.7-.3-1.400-.4-2.500-.5C15 2.200 14.700 2.200 12 2.200zm0 1.800c2.700 0 3 0 4 .1.9 0 1.400.2 1.800.3.500.2.800.4 1.100.8.4.3.6.7.8 1.100.1.3.3.900.3 1.800.1 1 .1 1.300.1 4s0 3-.1 4c0 .9-.2 1.400-.3 1.800-.2.500-.4.800-.8 1.100-.3.400-.7.600-1.100.8-.3.100-.9.300-1.800.3-1 .1-1.300.1-4 .1s-3 0-4-.1c-.9 0-1.400-.2-1.800-.3-.5-.2-.8-.4-1.100-.8-.4-.3-.6-.7-.8-1.100-.1-.4-.3-.9-.3-1.800C4 15 4 14.700 4 12s0-3 .1-4c0-.9.2-1.400.3-1.800.2-.5.4-.8.8-1.100.3-.4.7-.6 1.100-.8.4-.1.9-.3 1.800-.3 1-.1 1.300-.1 4-.1z"/></svg>',
  youtube:'<svg viewBox="0 0 24 24"><path d="M23 7.200a2.800 2.800 0 0 0-2-2C19.200 4.700 12 4.700 12 4.700s-7.200 0-9 .5a2.800 2.800 0 0 0-2 2C.5 9 .5 12 .5 12s0 3 .5 4.800a2.800 2.800 0 0 0 2 2c1.800.5 9 .5 9 .5s7.200 0 9-.5a2.800 2.800 0 0 0 2-2c.5-1.800.5-4.800.5-4.800s0-3-.5-4.800zM9.800 15.200V8.800l5.900 3.200-5.900 3.200z"/></svg>',
  x:'<svg viewBox="0 0 24 24"><path d="M18.200 2.300h3.300l-7.200 8.300 8.500 11.200h-6.700l-5.200-6.800-6 6.800H1.600l7.700-8.800L1.200 2.300H8l4.700 6.200 5.500-6.200zm-1.200 17.500h1.800L7.100 4.200H5.100l11.900 15.600z"/></svg>',
  globe:'<svg viewBox="0 0 24 24"><path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm6.900 9h-3a15.600 15.600 0 0 0-1.300-5.700A8 8 0 0 1 18.900 11zM12 4c.8 1.100 1.600 3.100 1.900 7h-3.800C10.400 7.100 11.200 5.100 12 4zM4.300 13h3a15.600 15.600 0 0 0 1.300 5.700A8 8 0 0 1 4.300 13zm3-2h-3a8 8 0 0 1 4.300-5.700A15.600 15.600 0 0 0 7.300 11zM12 20c-.8-1.100-1.600-3.100-1.900-7h3.800c-.3 3.900-1.100 5.900-1.900 7zm2.400-1.300A15.600 15.600 0 0 0 15.700 13h3a8 8 0 0 1-4.300 5.700z"/></svg>',
  mail:'<svg viewBox="0 0 24 24"><path d="M2 5h20v14H2V5zm2 2v.5l8 5.500 8-5.500V7H4zm16 3-8 5.500L4 10v7h16v-7z"/></svg>',
  linkedin:'<svg viewBox="0 0 24 24"><path d="M4.500 3A2 2 0 1 0 4.500 7 2 2 0 0 0 4.500 3zM3 8.500h3V21H3V8.500zm6 0h2.900v1.700h.1c.4-.8 1.400-1.900 3.100-1.900 3.300 0 3.900 2.200 3.900 5V21h-3v-6.800c0-1.600 0-3.600-2.200-3.600s-2.500 1.700-2.500 3.500V21H9V8.500z"/></svg>',
  discord:'<svg viewBox="0 0 24 24"><path d="M20.300 4.400A19 19 0 0 0 15.600 3l-.2.400a17 17 0 0 0-6.800 0L8.400 3a19 19 0 0 0-4.700 1.400C.7 8.900-.1 13.300.3 17.600a19 19 0 0 0 5.800 2.900l1.200-2c-.7-.2-1.300-.5-1.900-.9l.5-.4a13.500 13.500 0 0 0 11.600 0l.5.400c-.6.400-1.200.7-1.900.9l1.200 2a19 19 0 0 0 5.800-2.900c.5-5-.8-9.300-3.100-13.200zM8.500 15c-1.100 0-2-1-2-2.200s.9-2.200 2-2.200 2 1 2 2.200-.9 2.200-2 2.200zm7 0c-1.100 0-2-1-2-2.200s.9-2.200 2-2.200 2 1 2 2.200-.9 2.200-2 2.200z"/></svg>'
};

/* clean, simple icon shapes (override) */
Object.assign(ICONS,{
  instagram:'<svg viewBox="0 0 24 24"><path fill-rule="evenodd" d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5zm0 2a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3H7zm5 3a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6zm5.500-3.200a1.200 1.200 0 1 1 0 2.400 1.200 1.200 0 0 1 0-2.400z"/></svg>',
  youtube:'<svg viewBox="0 0 24 24"><path fill-rule="evenodd" d="M4 5h16a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3H4a3 3 0 0 1-3-3V8a3 3 0 0 1 3-3zm6 3.500v7l6-3.500-6-3.500z"/></svg>',
  x:'<svg viewBox="0 0 24 24"><path d="M3 3h5l4.500 6L18 3h3l-7 8.500L21.500 21h-5l-5-6.500L6 21H3l7.500-9L3 3z"/></svg>',
  globe:'<svg viewBox="0 0 24 24"><path fill-rule="evenodd" d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm0 2a8 8 0 1 1 0 16 8 8 0 0 1 0-16zM11 4h2v16h-2zM4 11h16v2H4z"/></svg>',
  mail:'<svg viewBox="0 0 24 24"><path fill-rule="evenodd" d="M2 5h20v14H2V5zm2.500 2L12 12.500 19.500 7h-15z"/></svg>'
});

ICONS.image='<svg viewBox="0 0 24 24"><path fill-rule="evenodd" d="M3 3h18a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1zm1 2v9l4-4 4 4 3-3 5 5V5H4zm11 1.500a1.500 1.500 0 1 1 0 3 1.500 1.500 0 0 1 0-3z"/></svg>';

/* ---- fill the page from CONFIG ---- */
const $ = id => document.getElementById(id);
document.title = CONFIG.handle + " — Tech Creator";
$("nameText").textContent = CONFIG.name;
$("taglineText").textContent = CONFIG.tagline;
$("bioText").textContent = CONFIG.bio;
$("footHandle").textContent = "@" + CONFIG.handle;
$("year").textContent = new Date().getFullYear();
$("mailDirect").textContent = CONFIG.email;
$("mailDirect").href = "mailto:" + CONFIG.email;

/* logo: drop a logo.png next to index.html and it shows up automatically */
(function(){
  const img = new Image();
  img.onload = () => { $("logoFallback").replaceWith(img); };
  img.alt = "logo"; img.src = "logo.png";
})();

/* nav social dots (first 3 links) */
CONFIG.links.filter(l => l.icon !== "mail").slice(0,3).forEach(l=>{
  const a = document.createElement("a");
  a.className="dot"; a.href=l.url; a.target="_blank"; a.rel="noopener"; a.title=l.label;
  a.innerHTML = ICONS[l.icon] || ICONS.globe;
  $("navSocials").appendChild(a);
});

/* skill chips */
const chipClasses = ["c-y","c-g","c-p","c-b"];
CONFIG.skills.forEach((s,i)=>{
  const d=document.createElement("div");
  d.className="chip "+chipClasses[i%4]; d.textContent=s; $("chips").appendChild(d);
});

/* link cards */
CONFIG.links.forEach((l,i)=>{
  const a=document.createElement("a");
  a.className="lcard k"+(i%6); a.href=l.url;
  if(/^https?:\/\//.test(l.url)){a.target="_blank";a.rel="noopener";}
  a.innerHTML = `
    <div class="tab mono">✦ Link ${String(i+1).padStart(2,"0")}</div>
    <div>
      <div class="date mono">${l.handle||""}</div>
      <h3>${l.label}</h3>
      <p>${l.sub||""}</p>
      <span class="view mono">Open ↗</span>
    </div>
    <div class="art">${ICONS[l.icon]||ICONS.globe}</div>`;
  $("stack").appendChild(a);
});

/* ---- collab form ---- */
$("collabForm").addEventListener("submit", async e=>{
  e.preventDefault();
  const f=e.target, msg=$("formMsg"), btn=f.querySelector("button[type='submit']");
  if(f.botcheck && f.botcheck.checked) return; // bot
  const name=f.name.value.trim(), email=f.email.value.trim(), message=f.message.value.trim();
  if(!name||!email||!message){
    msg.textContent="please fill in name, email and message 🙏"; return;
  }
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){
    msg.textContent="please enter a valid email address 🙏"; return;
  }
  const data = new FormData(f);
  if(CONFIG.formEndpoint){
    msg.textContent="sending…";
    if(btn) btn.disabled=true;
    try{
      const r = await fetch(CONFIG.formEndpoint,{method:"POST",body:data,headers:{Accept:"application/json"}});
      const res = await r.json().catch(()=>null);
      if(r.ok && (!res || res.success !== false)){
        f.reset();
        msg.textContent="sent! i'll get back to you soon ✨";
      } else throw 0;
    }catch(_){
      msg.textContent="oops, something broke — email me directly below 👇";
    }finally{
      if(btn) btn.disabled=false;
    }
  } else {
    // fallback if formEndpoint is empty: opens the visitor's email app
    const body = `Name: ${name}\nBrand: ${f.brand.value}\nEmail: ${email}\nNeed: ${f.type.value}\n\n${message}`;
    location.href = `mailto:${CONFIG.email}?subject=${encodeURIComponent("Collab enquiry from "+name)}&body=${encodeURIComponent(body)}`;
    msg.textContent="opening your email app…";
  }
});

/* ---- active nav highlight on scroll ---- */
(function(){
  const navLinks = Array.from(document.querySelectorAll("nav a.nl[href^='#']"));
  const targets = navLinks.map(a => document.querySelector(a.getAttribute("href"))).filter(Boolean);
  if (!targets.length) return;
  const setActive = id => {
    navLinks.forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#" + id));
  };
  let ticking = false;
  const update = () => {
    ticking = false;
    if (window.scrollY < 40) { setActive(targets[0].id); return; }
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40) {
      setActive(targets[targets.length - 1].id); return;
    }
    const offset = 140;
    let current = targets[0].id;
    for (const el of targets) {
      if (el.getBoundingClientRect().top <= offset) current = el.id;
    }
    setActive(current);
  };
  window.addEventListener("scroll", () => {
    if (!ticking) { ticking = true; requestAnimationFrame(update); }
  }, { passive: true });
  navLinks.forEach(a => a.addEventListener("click", () => setActive(a.getAttribute("href").slice(1))));
  update();
})();
