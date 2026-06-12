const cursor     = document.getElementById('cursor');
const cursorRing = document.getElementById('cursor-ring');
let mx = 0, my = 0, rx = 0, ry = 0;

document.addEventListener('mousemove', e => {
  mx = e.clientX;
  my = e.clientY;
  cursor.style.left = mx + 'px';
  cursor.style.top  = my + 'px';
  document.documentElement.style.setProperty('--mx', (mx / window.innerWidth  * 100) + '%');
  document.documentElement.style.setProperty('--my', (my / window.innerHeight * 100) + '%');
});

function animateRing() {
  rx += (mx - rx) * 0.10;
  ry += (my - ry) * 0.10;
  cursorRing.style.left = rx + 'px';
  cursorRing.style.top  = ry + 'px';
  requestAnimationFrame(animateRing);
}
animateRing();

document.querySelectorAll('a, button, .skill-card, h1, h2').forEach(el => {
  el.addEventListener('mouseenter', () => {
    cursor.classList.add('expand');
    cursorRing.classList.add('expand');
  });
  el.addEventListener('mouseleave', () => {
    cursor.classList.remove('expand');
    cursorRing.classList.remove('expand');
  });
});

const canvas = document.getElementById('particles');
const ctx    = canvas.getContext('2d');

function resizeCanvas() {
  canvas.width  = window.innerWidth;
  canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

class Particle {
  constructor() { this.reset(true); }
  reset(initial = false) {
    this.x       = Math.random() * canvas.width;
    this.y       = initial ? Math.random() * canvas.height : canvas.height + 10;
    this.size    = Math.random() * 2 + 0.5;
    this.speedY  = -(Math.random() * 0.6 + 0.2);
    this.speedX  = (Math.random() - 0.5) * 0.3;
    this.life    = 0;
    this.maxLife = Math.random() * 300 + 200;
    this.color   = Math.random() > 0.75 ? 'rgba(201,168,76,' : 'rgba(192,21,42,';
  }
  draw() {
    const alpha = Math.sin((this.life / this.maxLife) * Math.PI) * 0.7;
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fillStyle   = this.color + alpha + ')';
    ctx.shadowBlur  = 6;
    ctx.shadowColor = this.color + '0.5)';
    ctx.fill();
    ctx.shadowBlur  = 0;
  }
  update() {
    this.x += this.speedX;
    this.y += this.speedY;
    this.life++;
    if (this.life >= this.maxLife || this.y < -10) this.reset();
  }
}

const particles = [];
for (let i = 0; i < 55; i++) particles.push(new Particle());

function animateParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles.forEach(p => { p.update(); p.draw(); });
  requestAnimationFrame(animateParticles);
}
animateParticles();

const parallaxHero  = document.getElementById('parallax-hero');
const parallaxPhilo = document.getElementById('parallax-philosophy');
const parallaxFinal = document.getElementById('parallax-final');

function getCenter(el) {
  const rect = el.closest('section').getBoundingClientRect();
  return rect.top + rect.height / 2;
}

function applyParallax() {
  const vy = window.innerHeight / 2;
  if (parallaxHero)  parallaxHero.style.transform  = `scale(1.12) translateY(${(getCenter(parallaxHero)  - vy) * 0.12}px)`;
  if (parallaxPhilo) parallaxPhilo.style.transform = `rotate(12deg) scale(1.3) translateY(${(getCenter(parallaxPhilo) - vy) * 0.10}px)`;
  if (parallaxFinal) parallaxFinal.style.transform = `rotate(12deg) scale(1.3) translateY(${(getCenter(parallaxFinal) - vy) * 0.08}px)`;
}
window.addEventListener('scroll', applyParallax, { passive: true });
applyParallax();

const reveals = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      e.target.querySelectorAll('.skill-card').forEach((card, i) => {
        card.style.opacity   = '0';
        card.style.transform = 'translateY(30px)';
        setTimeout(() => {
          card.style.transition = 'opacity 0.6s ease, transform 0.6s ease, background 0.3s ease';
          card.style.opacity    = '1';
          card.style.transform  = 'translateY(0)';
        }, i * 80 + 100);
      });
    }
  });
}, { threshold: 0.12 });
reveals.forEach(r => revealObserver.observe(r));

const orb = document.getElementById('orb');
let orbX = window.innerWidth / 2, orbY = window.innerHeight / 2;
let targetOrbX = orbX, targetOrbY = orbY;

document.addEventListener('mousemove', e => {
  targetOrbX = e.clientX;
  targetOrbY = e.clientY;
});

function animateOrb() {
  orbX += (targetOrbX - orbX) * 0.04;
  orbY += (targetOrbY - orbY) * 0.04;
  if (orb) { orb.style.left = orbX + 'px'; orb.style.top = orbY + 'px'; }
  requestAnimationFrame(animateOrb);
}
animateOrb();

const overlay = document.createElement('div');
overlay.className = 'cursed-overlay';
document.body.appendChild(overlay);