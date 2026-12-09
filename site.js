/* Alliance IV Therapy MD: design concept. Shared page wiring for every page. */
(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];

  // Footer year
  $$('[data-year]').forEach(el => { el.textContent = new Date().getFullYear(); });

  // Mobile menu
  const menu = $('.menu-btn'), nav = $('#nav');
  if (menu && nav) {
    const close = () => { nav.classList.remove('open'); menu.setAttribute('aria-expanded', 'false'); menu.textContent = 'Menu'; };
    menu.onclick = () => { const o = nav.classList.toggle('open'); menu.setAttribute('aria-expanded', o); menu.textContent = o ? 'Close' : 'Menu'; };
    $$('a', nav).forEach(a => a.addEventListener('click', close));
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && nav.classList.contains('open')) { close(); menu.focus(); } });
    matchMedia('(min-width:981px)').addEventListener('change', e => { if (e.matches) close(); });
  }

  // Highlight today's row in opening-hours lists (dt text starts with the day name)
  const today = new Date().toLocaleDateString('en-US', { weekday: 'long' });
  $$('.hours dt').forEach(dt => { if (dt.textContent.trim().startsWith(today)) { dt.classList.add('today'); dt.nextElementSibling?.classList.add('today'); } });

  // Generic tab list: [role=tablist][data-tabs] with buttons [role=tab]; onSelect via event
  window.makeTabs = (list, onSelect, vertical = false) => {
    const tabs = $$('[role=tab]', list);
    const select = (i, focus) => {
      tabs.forEach((t, n) => { t.setAttribute('aria-selected', n === i); t.tabIndex = n === i ? 0 : -1; });
      if (focus) tabs[i].focus();
      onSelect(i, tabs[i]);
    };
    tabs.forEach((t, i) => {
      t.addEventListener('click', () => select(i));
      t.addEventListener('keydown', e => {
        const d = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
        if (e.key === 'Home') { e.preventDefault(); select(0, true); }
        else if (e.key === 'End') { e.preventDefault(); select(tabs.length - 1, true); }
        else if (d) { e.preventDefault(); select((i + d + tabs.length) % tabs.length, true); }
      });
    });
    select(0);
    return select;
  };

  // Gallery dialog
  const dlg = $('#photo');
  if (dlg) {
    const img = $('img', dlg), cap = $('#photo-cap');
    $$('.shot').forEach(s => s.addEventListener('click', () => {
      const i = $('img', s); img.src = i.dataset.full || i.src; img.alt = i.alt;
      cap.textContent = $('span', s)?.textContent || ''; dlg.showModal();
    }));
    $('#photo-close').onclick = () => dlg.close();
    dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });
  }

  // Demo-only forms: never connected to anything
  $$('form[data-demo]').forEach(form => {
    const status = $('.status', form);
    form.addEventListener('submit', e => {
      e.preventDefault(); status.hidden = false;
      if (!form.checkValidity()) { status.textContent = 'Please fill in the required fields.'; $(':invalid', form)?.focus(); return; }
      status.textContent = 'Demo only: this form is not connected, so nothing was sent. Please call the clinic to book.';
    });
  });
})();
