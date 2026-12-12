const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .15 });
document.querySelectorAll('.rv').forEach((el, i) => { el.style.transitionDelay = (i % 3) * 90 + 'ms'; io.observe(el); });

const hd = document.querySelector('header'), bg = document.getElementById('burger');
const menu = on => { hd.classList.toggle('open', on); document.documentElement.classList.toggle('lock', on); bg.setAttribute('aria-expanded', on); };
bg.addEventListener('click', () => menu(!hd.classList.contains('open')));
hd.querySelectorAll('nav a').forEach(a => a.addEventListener('click', () => menu(false)));
addEventListener('scroll', () => hd.classList.toggle('solid', scrollY > 40), { passive: true });

// small depth on the hero: the word and the photo drift apart with the mouse
const giant = document.getElementById('giant'), me = document.getElementById('me');
if (giant && me && matchMedia('(pointer: fine) and (min-width: 901px) and (prefers-reduced-motion: no-preference)').matches) {
  addEventListener('pointermove', e => {
    const x = e.clientX / innerWidth - .5, y = e.clientY / innerHeight - .5;
    giant.style.transform = `translate(${x * -26}px, ${y * -14}px)`;
    me.style.transform = `translateX(-50%) translate(${x * 14}px, ${y * 6}px)`;
  });
}
