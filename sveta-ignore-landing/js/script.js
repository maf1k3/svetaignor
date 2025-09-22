// Smooth scroll for in-page anchors
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const id = a.getAttribute('href');
    if (id.length > 1){
      e.preventDefault();
      document.querySelector(id)?.scrollIntoView({behavior:'smooth', block:'start'});
    }
  });
});

// Countdown timer until local midnight
function updateCountdown(){
  const now = new Date();
  const end = new Date();
  end.setHours(23,59,59,999);
  const diff = end - now;
  if (diff <= 0){ document.getElementById('countdown').textContent = '00:00:00'; return; }
  const h = String(Math.floor(diff/3.6e6)).padStart(2,'0');
  const m = String(Math.floor((diff%3.6e6)/6e4)).padStart(2,'0');
  const s = String(Math.floor((diff%6e4)/1000)).padStart(2,'0');
  document.getElementById('countdown').textContent = `${h}:${m}:${s}`;
}
setInterval(updateCountdown, 1000); updateCountdown();

// Seats / progress bar (satire)
const total = 300; const left = 3;
const progress = ((total - left) / total * 100).toFixed(1) + '%';
document.getElementById('progressFill').style.setProperty('--progress', progress);
document.getElementById('seatsLabel').innerHTML = `Осталось мест: ${left}&nbsp;/&nbsp;${total}`;

// IntersectionObserver reveal
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting){ entry.target.classList.add('reveal--visible'); observer.unobserve(entry.target); }
  });
},{ threshold: .12 });
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// ---- Robust auto-load for user photos ----
const candidates = (basename) => {
  const exts = ['jpg','jpeg','webp','png'];
  const names = exts.flatMap(ext => [
    `img/${basename}.${ext}`,
    `img/${basename.toUpperCase()}.${ext}`,
    `img/${basename}.${ext.toUpperCase()}`
  ]);
  return names;
};

function trySwap(id, basenames){
  const el = document.getElementById(id);
  if (!el) return;
  const bust = `?v=${Date.now()}`;

  let idx = 0;
  const list = basenames.flatMap(b => candidates(b));
  const tryNext = () => {
    if (idx >= list.length){ console.warn('[photos]', id, 'no candidate found'); return; }
    const path = list[idx++] + bust;
    const probe = new Image();
    probe.onload = () => { el.src = path; console.info('[photos]', id, 'loaded', path); };
    probe.onerror = () => { tryNext(); };
    probe.src = path;
  };
  tryNext();
}

// Preferred base names (no extensions — we try several automatically)
trySwap('heroPhoto', ['sveta-hero', 'hero', 'sveta_main']);
trySwap('ph1', ['sveta-1', 'sveta_1']);
trySwap('ph2', ['sveta-2', 'sveta_2']);
trySwap('ph3', ['sveta-3', 'sveta_3']);
trySwap('ph4', ['sveta-4', 'sveta_4']);
trySwap('ph5', ['sveta-5', 'sveta_5']);
