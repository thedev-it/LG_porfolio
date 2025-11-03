// Navbar shrink on scroll
window.addEventListener('scroll', () => {
  const navbar = document.getElementById('navbar');
  if (window.scrollY > 60) {
    navbar.classList.add('shadow-md', 'bg-purple-50');
  } else {
    navbar.classList.remove('shadow-md', 'bg-purple-50');
  }
});

// Menu burger
const burger = document.getElementById('burger');
const mobileMenu = document.getElementById('mobileMenu');

burger.addEventListener('click', () => {
  burger.classList.toggle('open');
  if (burger.classList.contains('open')) {
    mobileMenu.classList.remove('translate-x-full');
    mobileMenu.classList.add('translate-x-0');
  } else {
    mobileMenu.classList.add('translate-x-full');
    mobileMenu.classList.remove('translate-x-0');
  }
});

// Fermer le menu au clic sur un lien
document.querySelectorAll('#mobileMenu a').forEach(link => {
  link.addEventListener('click', () => {
    burger.classList.remove('open');
    mobileMenu.classList.add('translate-x-full');
  });
});

// Animation des stats
const statsSection = document.getElementById('stats');
const counters = document.querySelectorAll('.counter');
let statsPlayed = false;

const observer = new IntersectionObserver(entries => {
  if (entries[0].isIntersecting && !statsPlayed) {
    statsPlayed = true;
    statsSection.classList.remove('opacity-0', 'translate-y-10');

    counters.forEach((counter, index) => {
      const target = +counter.getAttribute('data-target');
      let count = 0;
      const speed = 40 + index * 20;

      const updateCount = () => {
        if (count < target) {
          count += 1;
          counter.textContent = count;
          setTimeout(updateCount, speed);
        } else {
          counter.textContent = target + (target > 4 ? "+" : "");
        }
      };
      setTimeout(updateCount, index * 150);
    });
  }
}, { threshold: 0.4 });

observer.observe(statsSection);




