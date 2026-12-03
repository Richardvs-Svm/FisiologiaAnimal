'use strict';

// Solo comportamiento: el contenido se edita directamente en index.html.
(() => {
  const controls = document.querySelector('[data-controls]');
  const search = controls?.querySelector('input[type="search"]');
  const buttons = controls?.querySelectorAll('[data-filter]');
  const status = document.querySelector('.result-status');
  const noResults = document.querySelector('.no-results');
  if (!controls || !search || !buttons?.length || !status || !noResults) return;

  const normalize = text => text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/\s+/g, ' ').toLowerCase();
  let filter = 'all';

  function applyFilter() {
    const query = normalize(search.value.trim());
    let matches = 0;

    // Lee los temas y enlaces del HTML, sin listas de contenido duplicadas.
    document.querySelectorAll('.topic-grid .topic-card').forEach(card => {
      const heading = card.querySelector('.card-heading')?.textContent || '';
      const activities = [...card.querySelectorAll('.activity-link')];
      const topicLabel = card.querySelector('.eyebrow')?.textContent || '';
      const shortLabel = topicLabel.replace(/\b0+(\d+)/g, '$1');
      const searchableText = normalize([heading, shortLabel, ...activities.map(link => link.textContent)].join(' '));
      const visible = (!query || searchableText.includes(query)) && (filter === 'all' || activities.length > 0);
      card.hidden = !visible;
      if (visible) matches++;
    });

    noResults.hidden = matches > 0;
    status.textContent = matches + (matches === 1 ? ' tema encontrado' : ' temas encontrados');
  }

  search.addEventListener('input', applyFilter);
  buttons.forEach(button => button.addEventListener('click', () => {
    filter = button.dataset.filter;
    buttons.forEach(other => other.setAttribute('aria-pressed', String(other === button)));
    applyFilter();
  }));

  controls.hidden = false;
  applyFilter();
})();
