const toggle = document.getElementById('menuToggle');
const nav = document.getElementById('navigation');

toggle.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded', String(isOpen));
  toggle.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  toggle.setAttribute('aria-expanded', 'false');
  toggle.setAttribute('aria-label', 'Open navigation');
}));

// Menu category filters
document.querySelectorAll('.filter').forEach(button => {
  button.addEventListener('click', () => {
    document.querySelectorAll('.filter').forEach(item => item.classList.remove('active'));
    button.classList.add('active');
    const category = button.dataset.filter;
    document.querySelectorAll('.menu-card').forEach(card => {
      card.hidden = category !== 'all' && card.dataset.category !== category;
    });
  });
});

// Interactive waffle wheel
const wheel = document.getElementById('waffleWheel');
const ctx = wheel.getContext('2d');
const spinButton = document.getElementById('spinButton');
const spinHint = document.getElementById('spinHint');
const resultCard = document.getElementById('resultCard');
const resultName = document.getElementById('resultName');
const resultDescription = document.getElementById('resultDescription');
const resultOrder = document.getElementById('resultOrder');

const waffleOptions = [
  { name: 'Triple Chocolate', short: 'TRIPLE\\nCHOCO', description: 'The owner’s bestseller. Triple the chocolate, triple the happiness.' },
  { name: 'Rocky Rocks', short: 'ROCKY\\nROCKS', description: 'A crunchy, chocolatey treat for a serious sweet tooth.' },
  { name: 'Cookies & Cream', short: 'COOKIES\\n& CREAM', description: 'Cookie-loaded waffle goodness. A proper classic.' },
  { name: 'Lotus Biscoff', short: 'LOTUS\\nBISCOFF', description: 'Caramelised biscuit indulgence has entered the chat.' },
  { name: 'Kunafa', short: 'KUNAFA', description: 'A special waffle for when you want to go all out.' },
  { name: 'Oreo', short: 'OREO', description: 'Crunchy cookies and warm waffle. You cannot go wrong.' },
  { name: 'Nutella', short: 'NUTELLA', description: 'A rich hazelnut-chocolate classic.' },
  { name: 'Strawberry', short: 'STRAW-\\nBERRY', description: 'A fruity little twist for your waffle break.' }
];
const wheelColors = ['#2f83c7','#f7c85d','#4e2b20','#8fc7ef','#d76e4b','#f2a9bf','#17446e','#f2dfbb'];
const TAU = Math.PI * 2;
const slice = TAU / waffleOptions.length;
let currentRotation = 0;
let isSpinning = false;

function drawWheel() {
  const size = wheel.width;
  const center = size / 2;
  const radius = center - 8;
  ctx.clearRect(0, 0, size, size);
  waffleOptions.forEach((item, index) => {
    const start = -Math.PI / 2 + index * slice;
    const end = start + slice;
    ctx.beginPath();
    ctx.moveTo(center, center);
    ctx.arc(center, center, radius, start, end);
    ctx.closePath();
    ctx.fillStyle = wheelColors[index];
    ctx.fill();
    ctx.lineWidth = 5;
    ctx.strokeStyle = '#fff';
    ctx.stroke();

    const mid = start + slice / 2;
    ctx.save();
    ctx.translate(center + Math.cos(mid) * radius * 0.66, center + Math.sin(mid) * radius * 0.66);
    ctx.rotate(mid + Math.PI / 2);
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    const lines = item.short.split('\\n');
    ctx.fillStyle = index === 1 || index === 3 || index === 5 || index === 7 ? '#173c65' : '#fff';
    ctx.font = '800 25px "DM Sans", sans-serif';
    lines.forEach((line, lineIndex) => {
      ctx.fillText(line, 0, (lineIndex - (lines.length - 1) / 2) * 29);
    });
    ctx.restore();
  });
  ctx.beginPath();
  ctx.arc(center, center, radius, 0, TAU);
  ctx.lineWidth = 12;
  ctx.strokeStyle = '#fff';
  ctx.stroke();
}
drawWheel();

function normalise(degrees) {
  return ((degrees % 360) + 360) % 360;
}

spinButton.addEventListener('click', () => {
  if (isSpinning) return;
  isSpinning = true;
  spinButton.disabled = true;
  resultCard.hidden = true;
  spinHint.textContent = 'Spinning up a little waffle magic…';

  const winnerIndex = Math.floor(Math.random() * waffleOptions.length);
  // Each segment is 45°. Align the selected segment's centre with the pointer at 12 o'clock.
  const targetMod = normalise(360 - (winnerIndex + 0.5) * (360 / waffleOptions.length));
  const currentMod = normalise(currentRotation);
  const extraToTarget = normalise(targetMod - currentMod);
  currentRotation += 360 * 6 + extraToTarget;
  wheel.style.transform = `rotate(${currentRotation}deg)`;

  window.setTimeout(() => {
    const winner = waffleOptions[winnerIndex];
    resultName.textContent = winner.name;
    resultDescription.textContent = winner.description;
    const message = `Hi Moon and Bucks Cafe! The waffle wheel picked ${winner.name} for me. Is it available?`;
    resultOrder.href = `https://wa.me/918800147472?text=${encodeURIComponent(message)}`;
    resultCard.hidden = false;
    spinHint.textContent = 'A very important decision has been made. Enjoy! ✦';
    spinButton.disabled = false;
    isSpinning = false;
  }, 5550);
});

document.getElementById('year').textContent = new Date().getFullYear();
