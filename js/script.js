document.getElementById('year').textContent = new Date().getFullYear();

  const navLinks = document.querySelectorAll('nav a, [data-page]');
  const pages = document.querySelectorAll('.page');
  const navList = document.getElementById('navList');

  function showPage(name){
    pages.forEach(p => p.classList.toggle('active', p.id === 'page-' + name));
    document.querySelectorAll('nav a').forEach(a => a.classList.toggle('active', a.dataset.page === name));
    window.scrollTo({top:0, behavior:'instant'});
    navList.classList.remove('open');
  }

  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      showPage(link.dataset.page);
    });
  });

  document.getElementById('navToggle').addEventListener('click', () => {
    navList.classList.toggle('open');
  });