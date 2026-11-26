const sloyPuzyrkov = document.getElementById('bubbleLayer');
const dannyePuzyrkov = [
  [5,4,45],[22,7,35],[48,3,50],[74,9,40],[91,14,45],[13,19,55],
  [36,22,38],[60,26,48],[84,31,35],[7,38,42],[28,43,60],[52,47,40],
  [77,53,50],[94,59,38],[17,65,45],[42,70,55],[68,76,40],[87,83,60],
  [9,90,42],[31,95,35],[57,88,48],[72,98,45],[96,43,50],[3,57,38],
  [45,34,40],[63,14,65],[25,79,45],[81,67,50]
];

const puzyrkiElementy = sloyPuzyrkov ? dannyePuzyrkov.map(([x, y, size], i) => {
  const el = document.createElement('i');
  el.className = 'puzyrek';
  el.style.cssText = `left:${x}%;top:${y}%;width:${size}px;height:${size}px;opacity:${.35 + (i % 4) * .15}`;
  el.dataset.depth = (i % 5 + 1) * 0.1;
  sloyPuzyrkov.appendChild(el);
  return el;
}) : [];

const maskotGeroya = document.getElementById('heroMascot');
const obnyatMaskota = document.getElementById('mascotWrap');
const blikiGlaz = [...document.querySelectorAll('.blik-glaz')];
const maskotONas = document.getElementById('aboutMascot');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

let mouseX = 0;
let mouseY = 0;
let targetMouseX = 0;
let targetMouseY = 0;

if (obnyatMaskota) {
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
}

function animate() {
  if (!reducedMotion) {
    mouseX += (targetMouseX - mouseX) * 0.05;
    mouseY += (targetMouseY - mouseY) * 0.05;

    const scrollY = window.scrollY || 0;
    const vh = window.innerHeight;

    if (maskotGeroya) {
      const pryamGeroya = maskotGeroya.getBoundingClientRect();
      const progressGeroya = Math.max(-1, Math.min(1, (vh * .55 - pryamGeroya.top) / (vh + pryamGeroya.height)));
      maskotGeroya.style.transform = `translate3d(0, ${progressGeroya * 38}px, 0) rotate(${progressGeroya * 3.2}deg)`;
      blikiGlaz.forEach((glaz, index) => {
        glaz.style.transform = `translate3d(${progressGeroya * (index ? 2 : -2)}px, ${progressGeroya * 2}px, 0)`;
      });
    }

    if (maskotONas) {
      const pryamONas = maskotONas.getBoundingClientRect();
      const progressONas = Math.max(-1, Math.min(1, (vh * .6 - pryamONas.top) / (vh + pryamONas.height)));
      maskotONas.style.transform = `translate3d(0, ${progressONas * -22}px, 0) rotate(${progressONas * 2}deg)`;
    }

    puzyrkiElementy.forEach((puzyrek) => {
      const glubina = Number(puzyrek.dataset.depth);
      const smeshcheniePoSkrollu = -scrollY * glubina * 0.5;
      const smeshcheniePoMyshiX = mouseX * (glubina * 100);
      const smeshcheniePoMyshiY = mouseY * (glubina * 100);
      puzyrek.style.transform = `translate3d(${smeshcheniePoMyshiX}px, ${smeshcheniePoSkrollu + smeshcheniePoMyshiY}px, 0)`;
    });
  }

  requestAnimationFrame(animate);
}

if (!reducedMotion) requestAnimationFrame(animate);

const nablyudatel = 'IntersectionObserver' in window ? new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('vidno');
      nablyudatel.unobserve(entry.target);
    }
  });
}, { threshold: .12 }) : null;

document.querySelectorAll('.poyavlenie').forEach(el => {
  if (nablyudatel) nablyudatel.observe(el);
  else el.classList.add('vidno');
});

document.querySelectorAll('.knopka-voprosa').forEach(knopka => {
  knopka.addEventListener('click', () => {
    const vopros = knopka.closest('.vopros');
    if (!vopros) return;
    const otkryt = vopros.classList.contains('otkryt');
    document.querySelectorAll('.vopros').forEach(drugoy => {
      drugoy.classList.remove('otkryt');
      const drugayaKnopka = drugoy.querySelector('.knopka-voprosa');
      if (drugayaKnopka) drugayaKnopka.setAttribute('aria-expanded', 'false');
    });
    if (!otkryt) {
      vopros.classList.add('otkryt');
      knopka.setAttribute('aria-expanded', 'true');
    }
  });
});

const burgerBtn = document.getElementById('burgerBtn');
const navMenu = document.getElementById('navMenu');

if (burgerBtn && navMenu) {
  burgerBtn.addEventListener('click', () => {
    const aktiv = burgerBtn.classList.toggle('aktiv');
    navMenu.classList.toggle('aktiv', aktiv);
    burgerBtn.setAttribute('aria-expanded', String(aktiv));
  });

  navMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      burgerBtn.classList.remove('aktiv');
      navMenu.classList.remove('aktiv');
      burgerBtn.setAttribute('aria-expanded', 'false');
    });
  });
}


const lentaOtzyvov = document.getElementById('reviewTrack');

if (lentaOtzyvov) {
  const sekciyaOtzyvov = lentaOtzyvov.closest('.otzyvy');
  const shapkaOtzyvov = sekciyaOtzyvov?.querySelector('.shapka-otzyvov');

  if (shapkaOtzyvov && lentaOtzyvov.children.length > 1) {
    const upravlenie = document.createElement('div');
    upravlenie.className = 'upravlenie-otzyvami';

    const nazad = document.createElement('button');
    nazad.className = 'knopka-listaniya-otzyvov';
    nazad.type = 'button';
    nazad.setAttribute('aria-label', 'Предыдущие отзывы');
    nazad.innerHTML = '&#8592;';

    const vpered = document.createElement('button');
    vpered.className = 'knopka-listaniya-otzyvov';
    vpered.type = 'button';
    vpered.setAttribute('aria-label', 'Следующие отзывы');
    vpered.innerHTML = '&#8594;';

    upravlenie.append(nazad, vpered);
    shapkaOtzyvov.appendChild(upravlenie);

    const shagLenty = () => {
      const kartochka = lentaOtzyvov.querySelector('.otzyv');
      if (!kartochka) return lentaOtzyvov.clientWidth;
      const gap = parseFloat(getComputedStyle(lentaOtzyvov).columnGap) || 0;
      return kartochka.getBoundingClientRect().width + gap;
    };

    const obnovitKnopki = () => {
      const maxScroll = lentaOtzyvov.scrollWidth - lentaOtzyvov.clientWidth;
      nazad.disabled = lentaOtzyvov.scrollLeft <= 2;
      vpered.disabled = maxScroll <= 2;
    };

    const listat = (napravlenie) => {
      const maxScroll = lentaOtzyvov.scrollWidth - lentaOtzyvov.clientWidth;
      if (maxScroll <= 2) return;
      if (napravlenie > 0 && lentaOtzyvov.scrollLeft >= maxScroll - 4) {
        lentaOtzyvov.scrollTo({ left: 0, behavior: 'smooth' });
      } else if (napravlenie < 0 && lentaOtzyvov.scrollLeft <= 2) {
        lentaOtzyvov.scrollTo({ left: maxScroll, behavior: 'smooth' });
      } else {
        lentaOtzyvov.scrollBy({ left: shagLenty() * napravlenie, behavior: 'smooth' });
      }
    };

    nazad.addEventListener('click', () => listat(-1));
    vpered.addEventListener('click', () => listat(1));
    lentaOtzyvov.addEventListener('scroll', obnovitKnopki, { passive: true });
    window.addEventListener('resize', obnovitKnopki);
    requestAnimationFrame(obnovitKnopki);

    const reducedMotionCarousel = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let timerOtzyvov = null;
    let pauzaOtzyvov = false;

    const zapustitAvtoprokrutku = () => {
      if (reducedMotionCarousel || timerOtzyvov) return;
      timerOtzyvov = window.setInterval(() => {
        if (!pauzaOtzyvov && document.visibilityState === 'visible') listat(1);
      }, 4500);
    };

    const ostanovitAvtoprokrutku = () => {
      if (timerOtzyvov) {
        window.clearInterval(timerOtzyvov);
        timerOtzyvov = null;
      }
    };

    sekciyaOtzyvov.addEventListener('mouseenter', () => { pauzaOtzyvov = true; });
    sekciyaOtzyvov.addEventListener('mouseleave', () => { pauzaOtzyvov = false; });
    sekciyaOtzyvov.addEventListener('focusin', () => { pauzaOtzyvov = true; });
    sekciyaOtzyvov.addEventListener('focusout', (event) => {
      if (!sekciyaOtzyvov.contains(event.relatedTarget)) pauzaOtzyvov = false;
    });
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'hidden') ostanovitAvtoprokrutku();
      else zapustitAvtoprokrutku();
    });

    zapustitAvtoprokrutku();
  }
}
