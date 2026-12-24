(() => {
  const main = document.querySelector('.review-main');
  const requirements = document.getElementById('requirements-view');
  const staticPages = document.getElementById('static-pages-view');
  function showView(requested) {
    const view = ['requirements', 'static-pages'].includes(requested) ? requested : 'prototype';
    main.dataset.reviewView = view;
    if (view !== 'prototype') {
      document.getElementById('content-base').contentWindow?.postMessage(
        {channel:'miaochuang101', action:'rating-cancel'}, '*');
    }
    requirements.hidden = view !== 'requirements';
    staticPages.hidden = view !== 'static-pages';
    if (view === 'static-pages') window.mountStaticPages();
    if (view !== 'prototype') {
      for (const item of document.querySelectorAll('[data-iteration-page][aria-current]')) {
        item.classList.remove('active');
        item.removeAttribute('aria-current');
      }
    }

    for (const entry of document.querySelectorAll('.review-sidebar button[data-review-view]')) {
      const current = entry.dataset.reviewView === requested;
      entry.classList.toggle('active', current);
      if (current) entry.setAttribute('aria-current', 'page');
      else entry.removeAttribute('aria-current');
    }
  }

  function navigate(view) {
    showView(view);
    const hash = view === 'prototype' ? '' : '#' + view;
    history.replaceState(null, '', location.pathname + location.search + hash);
  }

  const fromHash = () => showView(location.hash.slice(1));
  document.addEventListener('click', event => {
    const switcher = event.target.closest('button[data-review-view]');
    const entry = event.target.closest('[data-iteration-page]');
    if (entry) {
      navigate('prototype');
      for (const item of document.querySelectorAll('[data-iteration-page]')) {
        item.classList.toggle('active', item === entry);
        if (item === entry) item.setAttribute('aria-current', 'page');
        else item.removeAttribute('aria-current');
      }
    } else if (switcher) navigate(switcher.dataset.reviewView);
    else if (event.target.closest('[data-scene], [data-preview], [data-control]')) {
      if (main.dataset.reviewView !== 'prototype') navigate('prototype');
    }
  });
  window.addEventListener('hashchange', fromHash);
  fromHash();
})();
