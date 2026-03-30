/* ===========================
   LOADER
=========================== */
window.addEventListener('load', () => {
  setTimeout(() => {
    document.getElementById('loader').classList.add('hidden');
    triggerReveal();
  }, 2000);
});

/* ===========================
   SCROLL REVEAL
=========================== */
function triggerReveal() {
  const reveals = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.12 });
  reveals.forEach(el => observer.observe(el));
}

/* ===========================
   PARTICLES
=========================== */
const canvas = document.getElementById('particles');
const ctx = canvas.getContext('2d');
let particles = [];

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

function createParticle() {
  return {
    x: Math.random() * canvas.width,
    y: canvas.height + 10,
    vx: (Math.random() - 0.5) * 0.4,
    vy: -(Math.random() * 0.6 + 0.3),
    size: Math.random() * 2.5 + 0.5,
    opacity: Math.random() * 0.5 + 0.1,
    color: Math.random() > 0.5
      ? `rgba(245, 200, 66, `
      : `rgba(244, 114, 182, `
  };
}

for (let i = 0; i < 60; i++) {
  const p = createParticle();
  p.y = Math.random() * canvas.height;
  particles.push(p);
}

function animateParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles.forEach((p, i) => {
    p.x += p.vx;
    p.y += p.vy;
    if (p.y < -10) {
      particles[i] = createParticle();
    }
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
    ctx.fillStyle = p.color + p.opacity + ')';
    ctx.fill();
  });
  requestAnimationFrame(animateParticles);
}
animateParticles();

/* ===========================
   CANDLE INTERACTION
=========================== */
const candles = document.querySelectorAll('.candle');
let blownCount = 0;

candles.forEach(candle => {
  candle.addEventListener('click', () => {
    if (!candle.classList.contains('blown')) {
      candle.classList.add('blown');
      blownCount++;
      if (blownCount === candles.length) {
        setTimeout(() => {
          launchConfetti();
          document.querySelector('.blow-hint').textContent = '🎉 Selamat Ulang Tahun, Diah! 🎉';
          document.querySelector('.blow-hint').style.color = '#f5c842';
        }, 300);
      }
    }
  });
});

/* ===========================
   CONFETTI
=========================== */
const confettiCanvas = document.getElementById('confetti-canvas');
const confCtx = confettiCanvas.getContext('2d');
let confettiPieces = [];

function resizeConfetti() {
  confettiCanvas.width = window.innerWidth;
  confettiCanvas.height = window.innerHeight;
}
resizeConfetti();
window.addEventListener('resize', resizeConfetti);

function launchConfetti() {
  confettiPieces = [];
  const colors = ['#f5c842','#f472b6','#a78bfa','#34d399','#60a5fa','#fb923c','#fff'];
  for (let i = 0; i < 200; i++) {
    confettiPieces.push({
      x: Math.random() * confettiCanvas.width,
      y: -10 - Math.random() * 200,
      vx: (Math.random() - 0.5) * 4,
      vy: Math.random() * 3 + 2,
      size: Math.random() * 8 + 4,
      color: colors[Math.floor(Math.random() * colors.length)],
      rotation: Math.random() * 360,
      rotSpeed: (Math.random() - 0.5) * 6,
      shape: Math.random() > 0.5 ? 'rect' : 'circle',
      opacity: 1
    });
  }
  animateConfetti();
}

function animateConfetti() {
  confCtx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
  let alive = false;
  confettiPieces.forEach(p => {
    p.x += p.vx;
    p.y += p.vy;
    p.vy += 0.08;
    p.rotation += p.rotSpeed;
    p.opacity -= 0.005;

    if (p.opacity > 0 && p.y < confettiCanvas.height + 20) {
      alive = true;
      confCtx.save();
      confCtx.translate(p.x, p.y);
      confCtx.rotate((p.rotation * Math.PI) / 180);
      confCtx.globalAlpha = Math.max(p.opacity, 0);
      confCtx.fillStyle = p.color;
      if (p.shape === 'rect') {
        confCtx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2);
      } else {
        confCtx.beginPath();
        confCtx.arc(0, 0, p.size / 2, 0, Math.PI * 2);
        confCtx.fill();
      }
      confCtx.restore();
    }
  });
  if (alive) requestAnimationFrame(animateConfetti);
  else confCtx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
}

/* ===========================
   MODAL
=========================== */
const modal = document.getElementById('wishModal');
const openBtn = document.getElementById('openWish');
const closeBtn = document.getElementById('closeWish');

openBtn.addEventListener('click', () => {
  modal.classList.add('open');
  launchConfetti();
});
closeBtn.addEventListener('click', () => modal.classList.remove('open'));
modal.addEventListener('click', (e) => {
  if (e.target === modal) modal.classList.remove('open');
});
