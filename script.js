
// ── LOADER ──
var loaderEl = document.getElementById('loader');
var barEl = document.getElementById('loaderBar');
var pct = 0;
var loaderInt = setInterval(function() {
  pct += Math.random() * 18;
  if (pct >= 100) { pct = 100; clearInterval(loaderInt); barEl.style.width = '100%';
    setTimeout(function(){ loaderEl.classList.add('hidden'); startTypewriter(); }, 400); }
  barEl.style.width = pct + '%';
}, 80);

// ── BLACK ARROW + SPOTLIGHT CURSOR ──
var arrowCursor = document.getElementById('arrow-cursor');
var spotlight   = document.getElementById('spotlight');
// Arrow follows mouse directly (no lag) for precision feel
// Spotlight lags behind for a smooth glow trail
var mx = 0, my = 0;
var sx = 0, sy = 0; // spotlight smooth pos

document.addEventListener('mousemove', function(e) {
  mx = e.clientX; my = e.clientY;
  // Arrow: instant position at tip
  arrowCursor.style.left = mx + 'px';
  arrowCursor.style.top  = my + 'px';
  arrowCursor.classList.add('visible');
  spotlight.classList.add('visible');
});
document.addEventListener('mouseleave', function() {
  arrowCursor.classList.remove('visible');
  spotlight.classList.remove('visible');
});
document.addEventListener('mousedown', function() { arrowCursor.classList.add('clicking'); });
document.addEventListener('mouseup',   function() { arrowCursor.classList.remove('clicking'); });

document.querySelectorAll('a, button, .project-card, .stat-card, .testi-card, .cert-card, .cf-btn').forEach(function(el) {
  el.addEventListener('mouseenter', function() {
    arrowCursor.classList.add('hovering');
    spotlight.classList.add('hovering');
  });
  el.addEventListener('mouseleave', function() {
    arrowCursor.classList.remove('hovering');
    spotlight.classList.remove('hovering');
  });
});

// Spotlight smoothly lags behind
(function animSpot() {
  sx += (mx - sx) * 0.10;
  sy += (my - sy) * 0.10;
  spotlight.style.left = sx + 'px';
  spotlight.style.top  = sy + 'px';
  requestAnimationFrame(animSpot);
})();

// ── TYPEWRITER ──
var phrases = ['Web Developer','UI/UX Designer','Python Developer','Java Programmer'];
var pi = 0, ci = 0, deleting = false;
var typeEl = document.getElementById('typeText');
function startTypewriter(){
  if(!typeEl) return;
  var current = phrases[pi];
  if(!deleting){ typeEl.textContent = current.slice(0,ci+1); ci++;
    if(ci === current.length){ deleting = true; setTimeout(tick, 1800); return; }
  } else { typeEl.textContent = current.slice(0,ci-1); ci--;
    if(ci === 0){ deleting = false; pi = (pi+1)%phrases.length; }
  }
  setTimeout(tick, deleting ? 55 : 90);
}
function tick(){ startTypewriter(); }

// ── NAV SCROLL ──
window.addEventListener('scroll', function(){
  var nav = document.getElementById('navbar');
  if(window.scrollY > 40) nav.classList.add('scrolled'); else nav.classList.remove('scrolled');
  var btt = document.getElementById('btt');
  if(window.scrollY > 300) btt.classList.add('show'); else btt.classList.remove('show');
});

// ── DARK/LIGHT TOGGLE ──
var dark = true;
document.getElementById('modeBtn').onclick = function(){
  dark = !dark;
  document.body.classList.toggle('light', !dark);
  this.textContent = dark ? '☀ Light' : '🌙 Dark';
};

// ── HAMBURGER ──
document.getElementById('hamburger').onclick = function(){
  document.getElementById('mobileMenu').classList.toggle('open');
};
function closeMobile(){ document.getElementById('mobileMenu').classList.remove('open'); }

// ── SKILLS ──
var skills = [
  {name:'HTML',pct:90},{name:'CSS',pct:85},{name:'JavaScript',pct:80},
  {name:'Python',pct:82},{name:'Java',pct:75},{name:'UI/UX Design',pct:78}
];
var grid = document.getElementById('skillsGrid');
skills.forEach(function(s){
  var div = document.createElement('div');
  div.className = 'skill-item reveal';
  div.innerHTML = '<div class="skill-header"><span class="skill-name">'+s.name+'</span><span class="skill-pct">'+s.pct+'%</span></div>'
    +'<div class="skill-track"><div class="skill-bar" data-pct="'+s.pct+'"></div></div>';
  grid.appendChild(div);
});

// ── INTERSECTION OBSERVER ──
var io = new IntersectionObserver(function(entries){
  entries.forEach(function(e){
    if(e.isIntersecting){
      e.target.classList.add('visible');
      // skill bars
      if(e.target.classList.contains('skill-item')){
        var bar = e.target.querySelector('.skill-bar');
        if(bar) setTimeout(function(){ bar.style.width = bar.dataset.pct + '%'; }, 150);
      }
      // stat counters
      if(e.target.classList.contains('stat-card')){
        var numEl = e.target.querySelector('.stat-num');
        var target = parseInt(numEl.dataset.target);
        var start = 0;
        var step = Math.ceil(target / 40);
        var t = setInterval(function(){
          start = Math.min(start + step, target);
          numEl.textContent = start + (target > 10 ? '' : '');
          if(start >= target){ numEl.textContent = target + (target >= 10 ? '+' : ''); clearInterval(t); }
        }, 35);
        io.unobserve(e.target);
      }
    }
  });
}, {threshold: 0.15});
document.querySelectorAll('.reveal').forEach(function(el){ io.observe(el); });

// ── FORM VALIDATION ──
function submitForm(){
  var name = document.getElementById('fname');
  var email = document.getElementById('femail');
  var msg = document.getElementById('fmsg');
  var ok = true;
  ['name','email','msg'].forEach(function(f){
    document.getElementById(f+'Err').textContent = '';
    document.getElementById('f'+f).classList.remove('err');
  });
  if(!name.value.trim()){ name.classList.add('err'); document.getElementById('nameErr').textContent='Please enter your name.'; ok=false; }
  if(!email.value.trim() || email.value.indexOf('@') < 0 || email.value.indexOf('.') < 0){
    email.classList.add('err'); document.getElementById('emailErr').textContent='Enter a valid email address.'; ok=false; }
  if(!msg.value.trim()){ msg.classList.add('err'); document.getElementById('msgErr').textContent='Please write a message.'; ok=false; }
  if(ok){
    name.value=''; email.value=''; msg.value='';
    document.getElementById('successMsg').style.display='block';
    setTimeout(function(){ document.getElementById('successMsg').style.display='none'; },5000);
  }
}

// ── CERTIFICATE FILTER ──
function filterCerts(cat, btn) {
  document.querySelectorAll('.cf-btn').forEach(function(b){ b.classList.remove('active'); });
  btn.classList.add('active');
  document.querySelectorAll('.cert-card').forEach(function(card){
    if(cat === 'all' || card.dataset.cat === cat) card.classList.remove('hidden');
    else card.classList.add('hidden');
  });
}
// ── LIGHTBOX ──
function openLightbox(src, title, issuer){
  document.getElementById('lbImg').src = src;
  document.getElementById('lbTitle').textContent = title;
  document.getElementById('lbIssuer').textContent = issuer;
  document.getElementById('lightbox').classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeLightbox(){
  document.getElementById('lightbox').classList.remove('open');
  document.getElementById('lbImg').src = '';
  document.body.style.overflow = '';
}
document.addEventListener('keydown', function(e){ if(e.key==='Escape') closeLightbox(); });

