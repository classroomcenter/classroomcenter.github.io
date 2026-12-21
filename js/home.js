(() => {
  const input = document.querySelector('#game-search');
  const grid = document.querySelector('#game-grid');
  const popular = document.querySelector('#popular-games');
  const count = document.querySelector('#game-count');
  const noGames = document.querySelector('#no-games');
  const status = document.querySelector('#search-status');
  const cards = Array.from(grid.querySelectorAll('.catalog-cell'));
  const normalized = value => value.toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
  const update = () => {
    const value = normalized(input.value);
    const terms = value.split(' ').filter(Boolean);
    let visible = 0;
    for (const cell of cards) {
      const card = cell.querySelector('.catalog-card');
      const name = normalized(card.dataset.name);
      const slug = normalized(card.getAttribute('href').split('/').pop().replace('.html',''));
      const matches = terms.every(term => (name + ' ' + slug).includes(term));
      cell.hidden = !matches;
      if (matches) visible++;
    }
    popular.hidden = !!value;
    count.textContent = visible + (visible === 1 ? ' game' : ' games');
    status.textContent = value ? count.textContent + ' found' : '';
    noGames.hidden = visible !== 0;
  };
  input.addEventListener('input', update);
  input.addEventListener('keydown', e => { if(e.key === 'Escape'){input.value='';update();} });
  document.querySelectorAll('.catalog-thumb img').forEach(img => {
    const fallback = () => { if (!img.classList.contains('thumbnail-fallback')) { img.classList.add('thumbnail-fallback'); img.src='./images/logo.png'; }};
    img.addEventListener('error', fallback);
    if (img.complete && !img.naturalWidth) fallback();
  });
  update();
})();
