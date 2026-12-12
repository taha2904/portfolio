const clock = document.querySelector('#clock');
const london = new Intl.DateTimeFormat('en-GB', {
  timeZone:'Europe/London', hour:'2-digit', minute:'2-digit', timeZoneName:'short'
});
function showTime() {
  clock.textContent = london.format(new Date());
}
showTime();
setInterval(showTime, 10000);

const menu = document.querySelector('#menu');
const links = document.querySelector('#links');
function toggleMenu(open) {
  links.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', String(open));
}
menu.onclick = () => toggleMenu(!links.classList.contains('open'));
document.addEventListener('click', event => {
  if (!menu.contains(event.target)) toggleMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && links.classList.contains('open')) {
    toggleMenu(false);
    menu.focus();
  }
});

const forms = ['a trefoil knot', 'a figure of eight', 'a twisted ring'];
const sculpture = document.querySelector('#sculpture');
let index = 0;
document.querySelectorAll('[data-step]').forEach(button => {
  button.onclick = () => {
    index = (index + Number(button.dataset.step) + forms.length) % forms.length;
    sculpture.src = 'assets/form' + index + '.webp';
    sculpture.alt = 'An orange ribbed sculpture looping into ' + forms[index];
    document.querySelector('#counter').textContent = '0' + (index + 1) + ' / 03';
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
      sculpture.animate([{opacity:0, translate:'0 10px'}, {opacity:1, translate:'0 0'}], {duration:400});
    }
  };
});

const roles = document.querySelectorAll('.roles details');
roles.forEach(role => {
  role.querySelector('summary').onclick = event => {
    event.preventDefault();
    roles.forEach(item => item.open = item === role);
    if (role.getBoundingClientRect().top < 0) role.scrollIntoView({block:'start'});
  };
});

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.replace('waiting', 'reached');
      observer.unobserve(entry.target);
    }
  }, {threshold:0.25});
  document.querySelectorAll('.purple,.map,.flow,.uni').forEach(panel => {
    panel.classList.add('waiting');
    observer.observe(panel);
  });
}
