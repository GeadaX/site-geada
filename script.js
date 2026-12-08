const menu = document.getElementById('menu');
const links = document.getElementById('navlinks');
menu.addEventListener('click', () => links.classList.toggle('open'));
links.querySelectorAll('a').forEach(a => a.addEventListener('click', () => links.classList.remove('open')));
document.getElementById('year').textContent = new Date().getFullYear();


// ANIMACOES AO ROLAR A PAGINA
document.addEventListener('DOMContentLoaded', () => {
  const elementos = document.querySelectorAll('.reveal');

  if (!('IntersectionObserver' in window)) {
    elementos.forEach((elemento) => elemento.classList.add('active'));
    return;
  }

  const observer = new IntersectionObserver((entries, observerAtual) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        observerAtual.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  elementos.forEach((elemento) => observer.observe(elemento));
});
