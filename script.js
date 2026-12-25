const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

// Name appears letter by letter
const title = document.querySelector('h1');
let n = 0;
title.innerHTML = title.textContent.split(' ').map(word =>
  '<span class="word" aria-hidden="true">' + [...word].map(c =>
    `<span class="ch" style="animation-delay:${0.8 + n++ * 0.06}s">${c}</span>`).join('') + '</span>'
).join(' ');

// Bio rows slide in one after another
document.querySelectorAll('dl div').forEach((row, i) => row.style.animationDelay = `${0.9 + i * 0.12}s`);

// Photo tilts towards the mouse or finger
const arch = document.querySelector('.arch');
if (!calm) {
  arch.addEventListener('pointermove', e => {
    const r = arch.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    arch.style.transform = `perspective(700px) rotateY(${x * 14}deg) rotateX(${-y * 14}deg)`;
  });
  arch.addEventListener('pointerleave', () => arch.style.transform = '');
}

// Falling flower petals
const canvas = document.getElementById('petals');
const ctx = canvas.getContext('2d');
const resize = () => { canvas.width = innerWidth; canvas.height = innerHeight; };
addEventListener('resize', resize);
resize();

const petals = Array.from({ length: 28 }, () => ({
  x: Math.random() * innerWidth, y: Math.random() * innerHeight,
  s: 4 + Math.random() * 5, v: 0.4 + Math.random() * 0.8, a: Math.random() * 6,
  color: Math.random() > 0.5 ? '#ffffff' : '#e58aa0'
}));

function fall() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  for (const p of petals) {
    p.y += p.v; p.a += 0.02; p.x += Math.sin(p.a) * 0.6;
    if (p.y > canvas.height + 10) { p.y = -10; p.x = Math.random() * canvas.width; }
    ctx.fillStyle = p.color;
    ctx.beginPath();
    ctx.ellipse(p.x, p.y, p.s, p.s / 2, p.a, 0, Math.PI * 2);
    ctx.fill();
  }
  requestAnimationFrame(fall);
}
if (!calm) fall();