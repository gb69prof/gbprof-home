const printButton = document.querySelector('[data-print]');
printButton.hidden = false;
printButton.addEventListener('click', () => window.print());

function revealTarget() {
  const target = document.getElementById(location.hash.slice(1));
  const module = target?.closest('details.module');
  if (module && !module.open) {
    module.open = true;
    target.scrollIntoView({block: 'start'});
  }
}
window.addEventListener('hashchange', revealTarget);
revealTarget();

const contents = document.querySelector('.toc details');
if (contents && matchMedia('(max-width: 820px)').matches) contents.open = false;
let closedBeforePrint = [];
window.addEventListener('beforeprint', () => {
  closedBeforePrint = [...document.querySelectorAll('main details:not([open])')];
  closedBeforePrint.forEach(element => { element.open = true; });
});
window.addEventListener('afterprint', () => {
  closedBeforePrint.forEach(element => { element.open = false; });
});

function openTheme() {
  const target = document.getElementById(location.hash.slice(1));
  if (target?.matches('details.theme')) target.open = true;
}
window.addEventListener('hashchange', openTheme);
openTheme();
