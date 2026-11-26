const sloyPuzyrkov = document.getElementById('bubbleLayer');
const dannyePuzyrkov = [
  [5,4,13],[22,7,9],[48,3,15],[74,9,10],[91,14,13],[13,19,17],
  [36,22,10],[60,26,13],[84,31,9],[7,38,12],[28,43,18],[52,47,10],
  [77,53,14],[94,59,9],[17,65,11],[42,70,15],[68,76,10],[87,83,17],
  [9,90,12],[31,95,9],[57,88,13],[72,98,11],[96,43,14],[3,57,9],
  [45,34,11],[63,14,18],[25,79,10],[81,67,12]
];

const puzyrkiElementy = dannyePuzyrkov.map(([x, y, size], i) => {
  const el = document.createElement('i');
  el.className = 'puzyrek';
  el.style.cssText = `left:${x}%;top:${y}%;width:${size}px;height:${size}px;opacity:${.28 + (i % 4) * .12}`;
  el.dataset.depth = (i % 5 + 1) * 0.1;
  sloyPuzyrkov.appendChild(el);
  return el;
});

const maskotGeroya = document.getElementById('heroMascot');
const obnyatMaskota = document.getElementById('mascotWrap');
const blikiGlaz = [...document.querySelectorAll('.blik-glaz')];
const maskotONas = document.getElementById('aboutMascot');

let mouseX = 0;
let mouseY = 0;
let targetMouseX = 0;
let targetMouseY = 0;

document.addEventListener('pointermove', (event) => {
  targetMouseX = (event.clientX - window.innerWidth / 2) / (window.innerWidth / 2);
  targetMouseY = (event.clientY - window.innerHeight / 2) / (window.innerHeight / 2);

  const pryam = obnyatMaskota.getBoundingClientRect();
  const dx = Math.max(-1, Math.min(1, (event.clientX - (pryam.left + pryam.width / 2)) / (pryam.width / 2)));
  const dy = Math.max(-1, Math.min(1, (event.clientY - (pryam.top + pryam.height / 2)) / (pryam.height / 2)));
  blikiGlaz.forEach(glaz => {
    glaz.style.marginLeft = `${dx * 4}px`;
    glaz.style.marginTop = `${dy * 3}px`;
  });
}, { passive: true });

function animate() {
  mouseX += (targetMouseX - mouseX) * 0.05;
  mouseY += (targetMouseY - mouseY) * 0.05;

  const scrollY = window.scrollY || 0;
  const vh = window.innerHeight;

  const pryamGeroya = maskotGeroya.getBoundingClientRect();
  const progressGeroya = Math.max(-1, Math.min(1, (vh * .55 - pryamGeroya.top) / (vh + pryamGeroya.height)));
  maskotGeroya.style.transform = `translate3d(0, ${progressGeroya * 38}px, 0) rotate(${progressGeroya * 3.2}deg)`;

  blikiGlaz.forEach((glaz, index) => {
    glaz.style.transform = `translate3d(${progressGeroya * (index ? 2 : -2)}px, ${progressGeroya * 2}px, 0)`;
  });

  const pryamONas = maskotONas.getBoundingClientRect();
  const progressONas = Math.max(-1, Math.min(1, (vh * .6 - pryamONas.top) / (vh + pryamONas.height)));
  maskotONas.style.transform = `translate3d(0, ${progressONas * -22}px, 0) rotate(${progressONas * 2}deg)`;

  puzyrkiElementy.forEach((puzyrek) => {
    const glubina = Number(puzyrek.dataset.depth);
    const smeshcheniePoSkrollu = -scrollY * glubina * 0.5;
    const smeshcheniePoMyshiX = mouseX * (glubina * 100);
    const smeshcheniePoMyshiY = mouseY * (glubina * 100);

    puzyrek.style.transform = `translate3d(${smeshcheniePoMyshiX}px, ${smeshcheniePoSkrollu + smeshcheniePoMyshiY}px, 0)`;
  });

  requestAnimationFrame(animate);
}

requestAnimationFrame(animate);

const nablyudatel = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('vidno');
      nablyudatel.unobserve(entry.target);
    }
  });
}, { threshold: .12 });
document.querySelectorAll('.poyavlenie').forEach(el => nablyudatel.observe(el));

document.querySelectorAll('.knopka-voprosa').forEach(knopka => {
  knopka.addEventListener('click', () => {
    const vopros = knopka.closest('.vopros');
    const otkryt = vopros.classList.contains('otkryt');
    document.querySelectorAll('.vopros').forEach(drugoy => {
      drugoy.classList.remove('otkryt');
      drugoy.querySelector('.knopka-voprosa').setAttribute('aria-expanded', 'false');
    });
    if (!otkryt) {
      vopros.classList.add('otkryt');
      knopka.setAttribute('aria-expanded', 'true');
    }
  });
});

const lentaOtzyvov = document.getElementById('reviewTrack');
document.getElementById('reviewPrev').addEventListener('click', () => lentaOtzyvov.scrollBy({ left: -320, behavior: 'smooth' }));
document.getElementById('reviewNext').addEventListener('click', () => lentaOtzyvov.scrollBy({ left: 320, behavior: 'smooth' }));

// --- Бургер-меню ---
const burgerBtn = document.getElementById('burgerBtn');
const navMenu = document.getElementById('navMenu');

burgerBtn.addEventListener('click', () => {
  burgerBtn.classList.toggle('aktiv');
  navMenu.classList.toggle('aktiv');
});


navMenu.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    burgerBtn.classList.remove('aktiv');
    navMenu.classList.remove('aktiv');
  });
});
