const sloyPuzyrkov = document.getElementById('bubbleLayer');
const dannyePuzyrkov = [
  [5,4,45],[22,7,35],[48,3,50],[74,9,40],[91,14,45],[13,19,55],
  [36,22,38],[60,26,48],[84,31,35],[7,38,42],[28,43,60],[52,47,40],
  [77,53,50],[94,59,38],[17,65,45],[42,70,55],[68,76,40],[87,83,60],
  [9,90,42],[31,95,35],[57,88,48],[72,98,45],[96,43,50],[3,57,38],
  [45,34,40],[63,14,65],[25,79,45],[81,67,50]
];

const puzyrkiElementy = dannyePuzyrkov.map(([x, y, size], i) => {
  const el = document.createElement('i');
  el.className = 'puzyrek';
  el.style.cssText = `left:${x}%;top:${y}%;width:${size}px;height:${size}px;opacity:${.35 + (i % 4) * .15}`;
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
