(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const CL = window.CL;

  /* Older iPhones and Android take the colour of the camera strip from this tag: keep it equal to the top bar */
  const paintTop = () => {
    const bar = $('.bar'), tag = $('meta[name=theme-color]');
    if (bar && tag) tag.content = getComputedStyle(bar).backgroundColor;
  };

  /* Opening screen: hide the small logo and match the sidebar colour while it is in view */
  const hero = $('[data-hero]');
  if (hero) {
    const light = hero.classList.contains('hero--light');
    const bar = $('.bar');
    const place = () => {
      const phone = getComputedStyle(bar).display !== 'none', left = hero.getBoundingClientRect().bottom;
      const on = left > (phone ? 0 : 52); // laptop: the white has reached the logo. Phones: it has passed the whole bar
      const edge = Math.min(Math.max(left, 0), bar.offsetHeight);
      if (phone && place.edge !== edge) {
        place.edge = edge;
        bar.style.setProperty('--edge', `${edge}px`);
        document.body.classList.toggle('at-edge', edge > 0 && edge < bar.offsetHeight);
      }
      if (document.body.classList.contains('at-hero') === on && document.body.classList.contains('at-hero-light') === (on && light)) return;
      document.body.classList.toggle('at-hero', on);
      document.body.classList.toggle('at-hero-light', on && light);
      paintTop();
    };
    addEventListener('scroll', place, { passive: true });
    addEventListener('scroll', () => { if (scrollY > 8) $('.hint', hero)?.classList.add('is-done'); }, { passive: true });
    addEventListener('resize', place);
    place();
  }

  /* Big name: blue fills a letter from the point of entry and drains towards the point of exit.
     Every letter keeps its own timers, so letting go of one never touches the next. */
  /* Only the drawn shape of a letter reacts, not the empty box around it. The shape is read once from a hidden drawing.
     Openings count as part of the letter: a point is on it when ink lies on both sides of it, across or up and down. */
  const shapes = {}, EM = 200, PAD = 40;
  const shapeOf = (char, font) => shapes[char] ??= (() => {
    const c = document.createElement('canvas'), size = EM * 1.4 + PAD * 2;
    c.width = c.height = size;
    const g = c.getContext('2d', { willReadFrequently: true });
    g.font = `${font.fontWeight} ${EM}px ${font.fontFamily}`;
    g.fillText(char, PAD, PAD + EM);
    const m = g.measureText(char), px = g.getImageData(0, 0, size, size).data, rows = [], cols = [];
    for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
      if (px[(y * size + x) * 4 + 3] < 100) continue;
      (rows[y] ??= [x, x])[1] = x;
      (cols[x] ??= [y, y])[1] = y;
    }
    const between = (r, v) => !!r && v >= r[0] && v <= r[1];
    return { up: m.fontBoundingBoxAscent, down: m.fontBoundingBoxDescent, has: (x, y) => between(rows[Math.round(y)], x) || between(cols[Math.round(x)], y) };
  })();
  const onLetter = (el, e, reach) => {
    const font = getComputedStyle(el), b = el.getBoundingClientRect(), k = EM / parseFloat(font.fontSize), shape = shapeOf(el.dataset.l, font);
    const down = font.writingMode !== 'horizontal-tb'; // phones: the name is turned a quarter to the right
    const base = ((down ? b.width : b.height) * k - shape.up - shape.down) / 2 + shape.up; // from the top of the line to the baseline
    const x = (down ? e.clientY - b.top : e.clientX - b.left) * k + PAD;
    const y = (down ? b.right - e.clientX : e.clientY - b.top) * k - base + PAD + EM;
    const r = reach * k, d = r * .7;
    return shape.has(x, y) || (r > 0 && [[r, 0], [-r, 0], [0, r], [0, -r], [d, d], [d, -d], [-d, d], [-d, -d]].some(([i, j]) => shape.has(x + i, y + j)));
  };
  const FILL = 800; // a little longer than the fill in base.css
  $$('.wordmark').forEach((word) => {
    let now = null;
    const at = (el, e) => {
      const b = el.getBoundingClientRect();
      el.style.setProperty('--x', `${Math.min(Math.max(e.clientX - b.left, 0), b.width)}px`);
      el.style.setProperty('--y', `${Math.min(Math.max(e.clientY - b.top, 0), b.height)}px`);
    };
    const fill = (el, e) => {
      clearTimeout(el.drain);
      if (el.classList.contains('is-blue')) return;
      const shape = getComputedStyle(el, '::after');
      if (shape.clipPath.startsWith('circle(0')) {
        el.classList.add('is-set');
        at(el, e);
        void shape.clipPath; // place the empty circle before it grows
        el.classList.remove('is-set');
      }
      el.classList.add('is-blue');
      el.since = performance.now();
      el.full = setTimeout(() => el.classList.add('is-full'), FILL);
    };
    const drain = (el, e) => {
      clearTimeout(el.full);
      if (el.classList.contains('is-full')) { // only a full letter may drain elsewhere; a half-filled circle would jump
        el.classList.add('is-set');
        at(el, e);
        el.classList.remove('is-full');
        void getComputedStyle(el, '::after').clipPath;
        el.classList.remove('is-set');
      }
      el.classList.remove('is-blue');
    };
    const go = (next, e) => {
      if (next === now) return;
      if (now) drain(now, e);
      now = next;
      if (now) fill(now, e);
    };
    const letters = $$('.wordmark__l', word);
    const move = (e) => {
      const near = e.pointerType === 'mouse' ? 0 : 4; // a finger is less exact than a mouse, and must not lose its letter by trembling
      if (now && onLetter(now, e, near * 3 + 2) && !letters.some((l) => l !== now && onLetter(l, e, 0))) return;
      go(letters.find((l) => onLetter(l, e, 0)) || letters.find((l) => near && onLetter(l, e, near)) || null, e);
    };
    word.addEventListener('pointerdown', move);
    word.addEventListener('pointermove', move);
    word.addEventListener('pointerleave', (e) => go(null, e));
    // A finger lets go, or the phone takes over to scroll: the letter still fills up, then drains
    ['pointerup', 'pointercancel'].forEach((n) => word.addEventListener(n, (e) => {
      if (e.pointerType === 'mouse' || !now) return;
      const el = now;
      now = null;
      el.drain = setTimeout(() => drain(el, e), Math.max(FILL + 100 - (performance.now() - el.since), 250));
    }));
  });

  /* The logo folds the sidebar menu away */
  const fold = $('[data-fold]');
  if (fold) fold.addEventListener('click', () => {
    const folded = fold.closest('.side').classList.toggle('side--folded');
    fold.setAttribute('aria-expanded', String(!folded));
  });

  /* Photos on the cards go round: a copy of the last photo waits before the first and a copy of the first after the last.
     Once a copy has come to rest it is swapped for the real photo, which looks the same. */
  const slide = (box) => Math.round(box.scrollLeft / box.children[1].offsetLeft);
  const rest = (box, i) => { box.at = i; box.step = box.children[1].offsetLeft; box.scrollLeft = box.children[i].offsetLeft; };
  const real = (box, i) => { const n = box.children.length - 2; return i < 1 ? n : i > n ? 1 : i; };
  const settle = (box) => {
    if (!box.clientWidth) return;
    if (box.step !== box.children[1].offsetLeft) return rest(box, box.at); // the screen was turned: stay on the same photo
    const i = slide(box);
    if (Math.abs(box.scrollLeft - box.children[i].offsetLeft) > 2) return; // still on its way
    if (box.goal === i) delete box.goal;
    if (real(box, i) !== i) rest(box, real(box, i));
    box.at = real(box, i);
  };
  const resized = new ResizeObserver((all) => all.forEach(({ target: box }) => {
    if (!box.clientWidth) box.step = 0; // hidden: browsers may forget the position
    else if (box.step !== box.children[1].offsetLeft) rest(box, box.at);
  }));
  const nearby = new IntersectionObserver((all) => all.forEach(({ target: box, isIntersecting }) => {
    if (!isIntersecting) return;
    nearby.unobserve(box);
    const photos = $$('img', box);
    if (photos.length < 2) return;
    const copy = (img) => { const c = img.cloneNode(); c.alt = ''; return c; };
    box.prepend(copy(photos[photos.length - 1]));
    box.append(copy(photos[0]));
    $$('img', box).forEach((img) => { img.decoding = 'sync'; });
    box.dataset.loop = '';
    rest(box, 1);
    resized.observe(box);
  }), { rootMargin: '400px' });
  const findCards = () => $$('[data-photos]:not([data-seen])').forEach((box) => { box.dataset.seen = ''; nearby.observe(box); });
  findCards();
  new MutationObserver(findCards).observe(document.body, { childList: true, subtree: true });
  document.addEventListener('scroll', (e) => {
    const box = e.target;
    if (!box.matches?.('[data-loop]')) return;
    const n = box.children.length - 2, at = box.scrollLeft / box.children[1].offsetLeft - 1;
    const line = $('.card__line', box.closest('.card'));
    line.style.setProperty('--at', at / n);
    line.style.setProperty('--round', at / n + (at < 0 ? 1 : -1)); // the part that comes back in on the other side
    if ('onscrollend' in window) return;
    clearTimeout(box.still);
    box.still = setTimeout(settle, 120, box);
  }, { capture: true, passive: true });
  document.addEventListener('scrollend', (e) => { if (e.target.matches?.('[data-loop]')) settle(e.target); }, true);
  // A quick next swipe may start before the copy has been swapped
  document.addEventListener('touchstart', (e) => {
    const box = e.target.closest?.('[data-loop]');
    if (box && real(box, slide(box)) !== slide(box)) rest(box, real(box, slide(box)));
  }, { passive: true });
  // The other photos load once someone reaches for a card
  ['pointerover', 'touchstart'].forEach((n) => document.addEventListener(n, (e) => {
    const card = e.target.closest?.('.card:not([data-ready])');
    if (!card || !$('[data-loop]', card)) return;
    card.dataset.ready = '';
    $$('[data-photos] img', card).forEach((img) => { img.loading = 'eager'; });
  }, { passive: true }));
  document.addEventListener('click', (e) => {
    const arrow = e.target.closest('[data-step]');
    const box = arrow && $('[data-loop]', arrow.closest('.card'));
    if (!box) return;
    let from = box.goal ?? slide(box); // quick clicks count from where the last one was heading
    if (real(box, from) !== from) rest(box, from = real(box, from));
    box.goal = from + Number(arrow.dataset.step);
    clearTimeout(box.timer);
    box.timer = setTimeout(() => { delete box.goal; }, 700);
    box.scrollTo({ left: box.children[box.goal].offsetLeft, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  });

  /* The focus frame is for people using the keyboard; after a tap or click it stays away */
  addEventListener('pointerdown', () => document.documentElement.classList.add('by-hand'), true);
  addEventListener('keydown', (e) => { if (/^(Tab|Arrow)/.test(e.key)) document.documentElement.classList.remove('by-hand'); }, true);

  /* Lights: swaps black and white, remembered in this browser */
  const page = document.documentElement;
  const paintLights = () => $$('[data-lights]').forEach((b) => { b.textContent = page.classList.contains('night') ? b.dataset.on : b.dataset.off; }, paintTop());
  document.addEventListener('click', (e) => {
    if (!e.target.closest('[data-lights]')) return;
    const night = page.classList.toggle('night');
    try { localStorage.setItem('camellion-lights', night ? 'off' : 'on'); } catch { /* storage blocked */ }
    paintLights();
  });
  paintLights();

  if (!CL) return;

  let toastTimer;
  const toast = (text) => {
    const el = $('#toast');
    el.textContent = text;
    el.classList.add('is-on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('is-on'), 2600);
  };

  /* Dialogs */
  const open = (id) => {
    const d = document.getElementById(id);
    if (!d || d.open) return;
    $$('dialog[open]').forEach((x) => x.close());
    d.showModal();
    if (id === 'search') $('#search-input').focus();
  };

  /* Saved pieces, kept in this browser */
  const KEY = 'camellion-saved';
  const read = () => { try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch { return []; } };
  const paintSaved = () => {
    const list = read();
    $$('[data-saved-count]').forEach((el) => { el.textContent = list.length || ''; });
    $$('[data-save]').forEach((b) => {
      const on = list.includes(b.dataset.save);
      b.setAttribute('aria-pressed', on);
    });
  };
  const section = async (url) => {
    const res = await fetch(url);
    if (!res.ok) throw new Error(res.status);
    return new DOMParser().parseFromString(await res.text(), 'text/html');
  };
  const root = CL.routes.root.replace(/\/$/, '');
  const savedList = $('[data-saved-list]');
  const loadSaved = async () => {
    if (!savedList) return;
    const cards = await Promise.all(read().map((h) =>
      section(`${root}/products/${encodeURIComponent(h)}?section_id=saved-card`).then((d) => $('.card', d)).catch(() => null)));
    savedList.replaceChildren(...cards.filter(Boolean).map((c) => { const li = document.createElement('li'); li.append(c); return li; }));
    $('[data-saved-empty]').hidden = savedList.children.length > 0;
    paintSaved();
  };

  /* Bag */
  const buyButtons = () => $$('button[name=add], [data-buybar] .btn');
  const inBag = () => {
    const form = $('[data-buy]');
    const id = form && new FormData(form).get('id');
    return !!id && $('[data-bag]').dataset.ids.split(',').includes(id);
  };
  const paintBuy = () => {
    const text = inBag() ? CL.text.inBag : CL.text.add;
    buyButtons().forEach((b) => { b.textContent = text; b.removeAttribute('aria-busy'); });
  };
  const refreshBag = async () => {
    const doc = await section(`${CL.routes.cart}?section_id=cart-drawer`);
    const fresh = $('[data-bag]', doc);
    $('[data-bag]').replaceWith(fresh);
    const n = +fresh.dataset.count;
    $$('[data-cart-count]').forEach((el) => { el.textContent = n || ''; });
    paintBuy();
  };
  const post = (url, body) => fetch(`${url}.js`, {
    method: 'POST',
    headers: { Accept: 'application/json', ...(body instanceof FormData ? {} : { 'Content-Type': 'application/json' }) },
    body: body instanceof FormData ? body : JSON.stringify(body)
  }).then(async (r) => { const j = await r.json(); if (!r.ok) throw new Error(j.description || j.message); return j; });

  document.addEventListener('submit', async (e) => {
    const form = e.target;
    if (form.matches('[data-buy]')) {
      e.preventDefault();
      if (inBag()) { open('bag'); return; }
      if ($('button[name=add][aria-busy]')) return;
      const err = $('[data-error]', form);
      err.hidden = true;
      buyButtons().forEach((b) => { b.textContent = CL.text.adding; b.setAttribute('aria-busy', 'true'); });
      try {
        // At least half a second, so the step is seen before the bag slides in
        await Promise.all([post(CL.routes.add, new FormData(form)), new Promise((r) => { setTimeout(r, 500); })]);
        await refreshBag();
        open('bag');
      } catch (x) {
        err.textContent = x.message || CL.text.error;
        err.hidden = false;
        err.scrollIntoView({ block: 'nearest' });
        paintBuy();
      }
    } else if (form.matches('[data-filters]')) {
      e.preventDefault();
      go(form);
    }
  });

  /* Filters and sort without a full reload */
  let ticket = 0;
  const load = async (url, push = true) => {
    const box = $('[data-results]');
    const mine = ++ticket;
    const openPanel = $('[data-keep]', box)?.open;
    const active = document.activeElement;
    const focus = active?.name ? [active.name, active.value] : null;
    box.classList.add('is-loading');
    try {
      const u = new URL(url, location.origin);
      u.searchParams.set('section_id', box.dataset.results);
      const fresh = $('[data-results]', await section(u));
      if (mine !== ticket) return;
      const panel = $('[data-keep]', fresh);
      if (panel) panel.open = !!openPanel;
      box.replaceWith(fresh);
      if (push) history.pushState({ cl: 1 }, '', url);
      if (focus) $$('[name]', fresh).find((x) => x.name === focus[0] && (x.type !== 'checkbox' || x.value === focus[1]))?.focus({ preventScroll: true });
      paintSaved();
    } catch { location.href = url; }
  };
  const go = (form) => {
    const q = new URLSearchParams();
    for (const [k, v] of new FormData(form)) if (v !== '') q.append(k, v);
    load(`${form.getAttribute('action')}?${q}`);
  };
  if ($('[data-results]')) addEventListener('popstate', () => load(location.href, false));

  document.addEventListener('change', (e) => {
    const t = e.target;
    if (t.matches('[data-autosubmit]')) t.form.submit();
    else if (t.form?.matches('[data-buy]')) paintBuy();
    else if (t.form?.matches('[data-filters]')) go(t.form);
  });

  document.addEventListener('click', async (e) => {
    const t = e.target;
    if (t.matches('dialog, #zoom img')) { t.closest('dialog').close(); return; }
    if (t.closest('[data-close]')) { t.closest('dialog').close(); return; }

    const opener = t.closest('[data-open]');
    if (opener && !e.metaKey && !e.ctrlKey) { e.preventDefault(); open(opener.dataset.open); return; }

    const save = t.closest('[data-save]');
    if (save) {
      const h = save.dataset.save;
      const list = read();
      const on = !list.includes(h);
      try { localStorage.setItem(KEY, JSON.stringify(on ? [h, ...list] : list.filter((x) => x !== h))); } catch { /* storage blocked */ }
      paintSaved();
      toast(on ? CL.text.saved : CL.text.unsaved);
      if (!on && savedList) loadSaved();
      return;
    }

    const remove = t.closest('[data-remove]');
    if (remove) {
      e.preventDefault();
      remove.closest('.line').classList.add('is-leaving');
      try {
        await post(CL.routes.change, { id: remove.dataset.remove, quantity: 0 });
        if ($('[data-cartpage]')) { location.reload(); return; }
        await refreshBag();
        $('#bag [data-close]').focus({ preventScroll: true });
      } catch { location.href = remove.href; }
      return;
    }

    const chip = t.closest('[data-filter-link]');
    if (chip) { e.preventDefault(); load(chip.getAttribute('href')); return; }

    const unit = t.closest('[data-unit]');
    if (unit) {
      const box = unit.closest('[data-measure]');
      $$('[data-unit]', box).forEach((b) => b.setAttribute('aria-pressed', b === unit));
      $$('[data-cm]', box).forEach((td) => {
        td.textContent = unit.dataset.unit === 'cm'
          ? `${td.dataset.cm} cm`
          : `${td.dataset.cm.replace(/\d+([.,]\d+)?/g, (n) => (parseFloat(n.replace(',', '.')) / 2.54).toFixed(1))} in`;
      });
      return;
    }

    const toDetails = t.closest('[data-open-details]');
    if (toDetails) $(toDetails.getAttribute('href')).open = true;

    const zoom = t.closest('[data-zoom]');
    if (zoom && !e.metaKey && !e.ctrlKey) {
      e.preventDefault();
      const z = $('#zoom');
      const img = $('img', z);
      img.removeAttribute('width');
      img.removeAttribute('height');
      // Open on the spot that was clicked, or the middle from the keyboard
      const b = zoom.getBoundingClientRect();
      const spot = e.detail ? [(e.clientX - b.left) / b.width, (e.clientY - b.top) / b.height] : [.5, .5];
      const aim = () => z.scrollTo(spot[0] * z.scrollWidth - z.clientWidth / 2, spot[1] * z.scrollHeight - z.clientHeight / 2);
      img.onload = aim;
      img.src = zoom.href;
      img.alt = $('img', zoom)?.alt || '';
      z.showModal();
      if (img.complete) aim();
      return;
    }
    if (t.closest('[data-share]')) navigator.share({ title: document.title, url: location.href }).catch(() => {});
  });

  /* Search suggestions */
  const input = $('[data-predictive]');
  let wait;
  let seq = 0;
  input?.addEventListener('input', () => {
    clearTimeout(wait);
    const q = input.value.trim();
    const out = $('#search-results');
    if (q.length < 2) { seq++; out.replaceChildren(); return; }
    wait = setTimeout(async () => {
      const mine = ++seq;
      const p = new URLSearchParams({
        q,
        section_id: 'predictive-search',
        'resources[type]': 'product,collection',
        'resources[limit]': '6',
        'resources[options][unavailable_products]': 'last'
      });
      try {
        const doc = await section(`${CL.routes.suggest}?${p}`);
        if (mine === seq) out.replaceChildren(...($('.shopify-section', doc) || doc.body).childNodes);
      } catch { /* the form still submits normally */ }
    }, 220);
  });

  /* Product page */
  const gallery = $('[data-gallery]');
  const now = $('[data-gallery-now]');
  if (gallery && now) gallery.addEventListener('scroll', () => {
    now.textContent = Math.round(gallery.scrollLeft / gallery.clientWidth) + 1;
  }, { passive: true });
  const bar = $('[data-buybar]');
  const add = $('button[name=add]');
  if (bar && add) new IntersectionObserver(([e]) => { bar.hidden = e.isIntersecting; }).observe(add);
  const share = $('[data-share]');
  if (share && navigator.share) share.hidden = false;
  const rec = $('[data-recommend]');
  if (rec) section(rec.dataset.recommend).then((d) => {
    const fresh = $('[data-recommend]', d);
    if (fresh?.children.length) { rec.replaceChildren(...fresh.childNodes); paintSaved(); }
  }).catch(() => {});

  $$('[data-from-url]').forEach((el) => { el.value = new URLSearchParams(location.search).get(el.dataset.fromUrl) || ''; });
  addEventListener('storage', paintSaved);
  addEventListener('pageshow', (e) => { if (e.persisted) refreshBag(); });
  paintSaved();
  paintBuy();
  loadSaved();
})();
