const papers = [...document.querySelectorAll('.paper')];
const buttons = [...document.querySelectorAll('[data-filter]')];
buttons.forEach(button => button.addEventListener('click', () => {
  const filter = button.dataset.filter;
  buttons.forEach(item => {
    const selected = item === button;
    item.classList.toggle('selected', selected);
    item.setAttribute('aria-pressed', String(selected));
  });
  papers.forEach(paper => { paper.hidden = filter !== 'all' && paper.dataset.group !== filter; });
  document.querySelector('#filter-status').textContent = `${papers.filter(paper => !paper.hidden).length} publications shown.`;
}));
document.querySelectorAll('[data-email]').forEach(link => {
  link.href = 'mailto:' + ['yushi.wang', 'smail.nju.edu.cn'].join(String.fromCharCode(64));
});
if ('IntersectionObserver' in window) {
  const links = [...document.querySelectorAll('nav a')];
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      links.forEach(link => {
        const active = link.hash === '#' + entry.target.id;
        link.classList.toggle('active', active);
        if (active) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      });
    });
  }, { rootMargin: '-10% 0px -60% 0px', threshold: 0 });
  document.querySelectorAll('main > section[id]').forEach(section => observer.observe(section));
}
