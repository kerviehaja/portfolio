/* =========================================================================
   CS 412 Portfolio · rendering + interactions
   Reads content from js/data.js (STUDENT, MODULES, OUTPUTS, LABS, SKILLS).
   ========================================================================= */
{
  const $ = (sel, root = document) => root.querySelector(sel);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const byId = id => OUTPUTS.find(o => o.id === id);
  const modTitle = n => (MODULES.find(m => m.n === n) || {}).title || '';
  const docHref = f => (USE_LOCAL_DOCS ? f.local : f.drive);

  const assessments = OUTPUTS.filter(o => o.type === 'assessment');
  const assignments = OUTPUTS.filter(o => o.type === 'assignment');

  /* ---------- Hero stats + waveform ---------- */
  $('#statPA').textContent = assessments.length;
  $('#statAsg').textContent = assignments.length;
  $('#year').textContent = new Date().getFullYear();

  const wave = $('#wave');
  if (wave) {
    const bars = [];
    for (let i = 0; i < 62; i++) {
      const x = 40 + i * 7.8;
      const env = Math.sin((i / 61) * Math.PI);            // swell in the middle
      const h = 10 + env * (26 + 22 * Math.abs(Math.sin(i * 1.7)) + 10 * Math.abs(Math.cos(i * .63)));
      bars.push(`<rect x="${x.toFixed(1)}" y="${(260 - h / 2).toFixed(1)}" width="4.2" height="${h.toFixed(1)}" rx="2.1"/>`);
    }
    wave.innerHTML = bars.join('');
  }

  /* ---------- Social links (desktop header) ---------- */
  const socialHTML = SOCIAL.map(x => `
    <a class="btn btn-outline-light btn-icon social-link" href="${esc(x.url)}" target="_blank" rel="noopener noreferrer" aria-label="${esc(x.name)}" title="${esc(x.name)}">
      <i class="bi ${esc(x.icon)}" aria-hidden="true"></i>
    </a>`).join('');
  $('#socialLinks').innerHTML = socialHTML;   // desktop header
  $('#footSocial').innerHTML = socialHTML;    // footer (phones / tablets)

  /* ---------- Course overview cards ---------- */
  $('#courseCards').innerHTML = MODULES.map(m => `
    <div class="col-sm-6 col-lg">
      <a class="card course-card h-100 text-decoration-none" href="#mod-${m.id}" data-open-module="${m.id}">
        <div class="card-body d-flex flex-column">
          <div class="d-flex justify-content-between align-items-start">
            <span class="num">${m.n}</span><i class="bi ${m.icon} fs-4" aria-hidden="true"></i>
          </div>
          <h3 class="card-title">${esc(m.title)}</h3>
          <p class="card-text"><span class="badge rounded-pill text-bg-secondary-soft">${OUTPUTS.filter(o => o.module === m.n && o.type === 'assessment').length} progress assessments</span></p>
          <span class="go mt-auto">Open module <i class="bi bi-arrow-right"></i></span>
        </div>
      </a>
    </div>`).join('');

  /* ---------- Module accordion ---------- */
  const stepsHTML = s => s ? `
    <ol class="steps">${s.items.map(i => `<li>${esc(i)}</li>`).join('')}</ol>
    <p class="steps-cap">${esc(s.label)}</p>` : '';

  // Module explorer: module list (Bootstrap nav-pills) + detail panel (tab-content)
  const outCount = n => OUTPUTS.filter(o => o.module === n).length;
  $('#moduleExplorer').innerHTML = `
    <div class="col-lg-4 col-xl-3">
      <div class="nav nav-pills flex-lg-column module-nav" role="tablist" aria-label="Modules" aria-orientation="vertical">
        ${MODULES.map((m, i) => `
        <button class="nav-link${i ? '' : ' active'}" id="tab-${m.id}" data-bs-toggle="pill" data-bs-target="#mod-${m.id}" type="button" role="tab" aria-controls="mod-${m.id}" aria-selected="${i ? 'false' : 'true'}">
          <span class="mn-num">${String(m.n).padStart(2, '0')}</span>
          <span class="mn-text"><small>Module ${m.n}</small>${esc(m.title)}</span>
          <span class="badge rounded-pill mn-count">${outCount(m.n)}</span>
        </button>`).join('')}
      </div>
    </div>
    <div class="col-lg-8 col-xl-9">
      <div class="tab-content">
        ${MODULES.map((m, i) => {
          const outs = OUTPUTS.filter(o => o.module === m.n);
          return `
        <div class="tab-pane fade${i ? '' : ' show active'}" id="mod-${m.id}" role="tabpanel" aria-labelledby="tab-${m.id}" tabindex="0">
          <article class="card module-card">
            <header class="module-hero">
              <div class="d-flex align-items-start gap-3">
                <span class="module-icon"><i class="bi ${m.icon}" aria-hidden="true"></i></span>
                <div class="min-w-0">
                  <p class="module-kicker mb-1">Module ${m.n} of ${MODULES.length}</p>
                  <h3 class="module-title">${esc(m.title)}</h3>
                </div>
              </div>
              <p class="module-intro">${esc(m.intro)}</p>
              <div class="module-stats">
                <div><span class="n">${outs.length}</span><span class="l">outputs</span></div>
                <div><span class="n">${m.topics.length}</span><span class="l">topics</span></div>
                <div><span class="n">0</span><span class="l">lab activities linked</span></div>
              </div>
            </header>
            <div class="card-body module-body">
              <div class="row g-4">
                <div class="col-xl-7">
                  <h4 class="mod-h">Topics covered</h4>
                  <ul class="topic-check list-unstyled">
                    ${m.topics.map(t => `<li><i class="bi bi-check2-circle" aria-hidden="true"></i><span>${esc(t)}</span></li>`).join('')}
                  </ul>
                  ${m.steps ? `<h4 class="mod-h">At a glance</h4>${stepsHTML(m.steps)}` : ''}
                  <div class="gained-box">
                    <i class="bi bi-mortarboard" aria-hidden="true"></i>
                    <div><p class="gained-h mb-1">Knowledge gained</p><p class="mb-0">${esc(m.gained)}</p></div>
                  </div>
                </div>
                <div class="col-xl-5">
                  <h4 class="mod-h">Outputs in this module</h4>
                  <div class="list-group out-list">
                    ${outs.map(o => `
                    <button type="button" class="list-group-item list-group-item-action d-flex justify-content-between align-items-center gap-3" data-output="${o.id}">
                      <span><small class="d-block text-body-secondary">${esc(o.label)}</small>${esc(o.title)}</span>
                      <i class="bi bi-chevron-right" aria-hidden="true"></i>
                    </button>`).join('')}
                  </div>
                  <p class="lab-note"><i class="bi bi-info-circle" aria-hidden="true"></i>No laboratory activity in the available records is linked to this module.</p>
                </div>
              </div>
            </div>
          </article>
        </div>`;
        }).join('')}
      </div>
    </div>`;

  /* ---------- Assessment grid + filters ---------- */
  const filters = [{ v: 'all', t: 'All modules', c: assessments.length },
    ...MODULES.map(m => ({ v: String(m.n), t: `Module ${m.n}`, c: assessments.filter(o => o.module === m.n).length }))];
  $('#paFilters').innerHTML = filters.map((f, i) =>
    `<button type="button" class="btn btn-outline-secondary rounded-pill filter-btn${i === 0 ? ' active' : ''}" data-filter="${f.v}" aria-pressed="${i === 0}">${f.t}<span class="badge rounded-pill ms-2">${f.c}</span></button>`).join('');

  const renderPA = f => {
    const list = assessments.filter(o => f === 'all' || String(o.module) === f);
    $('#paGrid').innerHTML = list.map(o => {
      const m = MODULES.find(x => x.n === o.module);
      const num = o.label.replace('Progress Assessment ', '');
      return `
      <div class="col-md-6 col-wide-3">
        <article class="card pa-card h-100">
          <div class="card-header pa-head d-flex align-items-center gap-3">
            <span class="pa-icon"><i class="bi ${m.icon}" aria-hidden="true"></i></span>
            <div class="flex-grow-1 min-w-0">
              <p class="pa-mod mb-0">Module ${o.module}</p>
              <p class="pa-modname mb-0">${esc(m.title)}</p>
            </div>
            <span class="badge rounded-pill pa-num" title="${esc(o.label)}">PA ${esc(num)}</span>
          </div>
          <div class="card-body">
            <h3 class="card-title pa-title">${esc(o.title)}</h3>
            <p class="card-text pa-sum">${esc(o.summary)}</p>
          </div>
          <div class="card-footer pa-foot">
            <button type="button" class="btn btn-outline-primary w-100 stretched-link" data-output="${o.id}" aria-label="Read submission: ${esc(o.title)}">Read submission<i class="bi bi-arrow-right"></i></button>
          </div>
        </article>
      </div>`;
    }).join('');
    $('#paCount').textContent = `Showing ${list.length} of ${assessments.length} progress assessments`;
  };
  renderPA('all');
  $('#paFilters').addEventListener('click', e => {
    const b = e.target.closest('[data-filter]');
    if (!b) return;
    document.querySelectorAll('#paFilters .filter-btn').forEach(c => { c.setAttribute('aria-pressed', c === b); c.classList.toggle('active', c === b); });
    renderPA(b.dataset.filter);
  });

  /* ---------- Labs ---------- */
  const labHTML = l => `
    <div class="col-md-6">
      <article class="card lab-card h-100"><div class="card-body">
        <div class="d-flex justify-content-between align-items-start gap-2">
          <h3 class="card-title mb-0">${esc(l.title)}</h3><span class="badge rounded-pill text-bg-primary">${esc(l.status)}</span>
        </div>
        <dl>
          <dt>Related module</dt><dd>${l.module ? `Module ${l.module} – ${esc(modTitle(l.module))}` : 'Not identified in the available records'}</dd>
          <dt>Submitted file</dt><dd>${esc(l.fileName)}</dd>
          <dt>Source</dt><dd>${esc(l.source)}</dd>
          ${l.objective ? `<dt>Objective</dt><dd>${esc(l.objective)}</dd>` : ''}
          ${l.procedure ? `<dt>Procedure</dt><dd>${esc(l.procedure)}</dd>` : ''}
          ${l.results ? `<dt>Results</dt><dd>${esc(l.results)}</dd>` : ''}
          ${l.reflection ? `<dt>Reflection</dt><dd>${esc(l.reflection)}</dd>` : ''}
        </dl>
        ${l.screenshots.length ? `<div class="lab-gallery mt-3">${l.screenshots.map(s => `<img src="${esc(s.src)}" alt="${esc(s.alt)}">`).join('')}</div>` : ''}
        ${l.missing ? `<div class="alert alert-info-soft small mt-3 mb-0 d-flex gap-2" role="note"><i class="bi bi-info-circle"></i><span>${esc(l.missing)}</span></div>` : ''}
      </div></article>
    </div>`;
  $('#labGrid').innerHTML = LABS.map(labHTML).join('') + `
    <div class="col-md-6">
      <div class="card lab-empty h-100"><div class="card-body d-flex flex-column justify-content-center">
        <i class="bi bi-plus-square-dotted" aria-hidden="true"></i>
        <p class="mb-1"><strong style="color:#fff">More activities will appear here.</strong></p>
        <p class="small mb-0">The class tracker shows no other laboratory submissions under this name yet.</p>
      </div></div>
    </div>`;

  /* ---------- Assignments ---------- */
  $('#asgList').innerHTML = assignments.map(o => `
    <article class="card asg-card"><div class="card-body asg">
      <div>
        <p class="pa-meta mb-1">${esc(o.label)} · ${esc(o.topic || '')}</p>
        <h3>${esc(o.title)}</h3>
        <p>${esc(o.summary)}</p>
        <div class="d-flex flex-wrap gap-2 mt-3">
          <button type="button" class="btn btn-primary" data-output="${o.id}">Read the submission<i class="bi bi-arrow-right"></i></button>
          <a class="btn btn-outline-secondary" href="${esc(docHref(o.file))}" target="_blank" rel="noopener"><i class="bi bi-file-earmark-pdf"></i>Original PDF<i class="bi bi-box-arrow-up-right ext"></i></a>
        </div>
      </div>
      <ul class="list-group list-group-flush q-list">
        <li class="list-group-item"><strong>The “Invisible Manager” concept.</strong> How the OS makes several programs appear to run at once, and what happens without it.</li>
        <li class="list-group-item"><strong>Defining the boundary.</strong> Where hardware ends and the OS begins, and why programs need an OS to be portable.</li>
        <li class="list-group-item"><strong>Resource competition.</strong> Two print jobs, one printer: who goes first, and by what criteria.</li>
      </ul>
    </div></article>`).join('');

  /* ---------- Skills: one row per skill, with the outputs that show it ---------- */
  const evLabel = o => o.type === 'assignment' ? 'Assignment' : `M${o.module} · PA ${o.label.replace('Progress Assessment ', '')}`;
  $('#skillGrid').innerHTML = SKILLS.map((s, i) => {
    const ev = s.evidence.map(byId).filter(Boolean);
    return `
    <div class="list-group-item skill-row">
      <div class="row g-3 align-items-center">
        <div class="col-lg-5">
          <div class="d-flex gap-3 align-items-start">
            <span class="skill-icon"><i class="bi ${s.icon}" aria-hidden="true"></i></span>
            <div class="min-w-0">
              <p class="skill-no mb-1">Skill ${String(i + 1).padStart(2, '0')}</p>
              <h3 class="skill-name">${esc(s.name)}</h3>
              <p class="skill-text mb-0">${esc(s.text)}</p>
            </div>
          </div>
        </div>
        <div class="col-lg-5">
          <p class="ev-label mb-2">Demonstrated in</p>
          <div class="ev d-flex flex-wrap gap-2">
            ${ev.map(o => `<button type="button" class="btn btn-sm btn-light" data-output="${o.id}" title="${esc(o.title)}"><i class="bi bi-file-earmark-text"></i>${esc(evLabel(o))}</button>`).join('')}
          </div>
        </div>
        <div class="col-lg-2">
          <div class="skill-count"><span class="n">${ev.length}</span><span class="l">${ev.length === 1 ? 'output' : 'outputs'}</span></div>
        </div>
      </div>
    </div>`;
  }).join('');
  $('#skillStats').innerHTML = [
    [SKILLS.length, 'skill areas'], [assessments.length, 'progress assessments'], [assignments.length, assignments.length === 1 ? 'assignment' : 'assignments']
  ].map(([n, l]) => `<div class="stat-pill"><span class="n">${n}</span><span class="l">${l}</span></div>`).join('');

  /* ---------- Output viewer (modal) ---------- */
  const modalEl = $('#outputModal');
  const modal = new bootstrap.Modal(modalEl);
  let current = 0;

  const blockHTML = b => typeof b === 'string'
    ? `<p>${b}</p>`                                   // trusted content from data.js (may hold <strong>/<em>)
    : `<ol>${b.list.map(li => `<li>${li}</li>`).join('')}</ol>`;

  const fillModal = i => {
    current = i;
    const o = OUTPUTS[i];
    const m = MODULES.find(x => x.n === o.module);
    $('#outputKicker').textContent = o.type === 'assignment'
      ? `Assignment · ${o.topic || ''}`
      : `Module ${o.module} – ${modTitle(o.module)} · ${o.label}`;
    $('#outputTitle').textContent = o.title;

    // Outputs whose answer is the source of the module's step strip
    const showSteps = m && m.steps && ['m1-pa2', 'm3-pa3', 'm4-pa4', 'm5-pa1'].includes(o.id);

    $('#outputBody').innerHTML = `
      <div class="note-box">
        <p class="tag"><i class="bi bi-pencil-square"></i> Portfolio note: written for this website, not part of the submission</p>
        <div class="cao">
          <div><h4>The challenge</h4><p>${esc(o.note.challenge)}</p></div>
          <div><h4>The approach</h4><p>${esc(o.note.approach)}</p></div>
          <div><h4>The outcome</h4><p>${esc(o.note.outcome)}</p></div>
        </div>
      </div>
      ${showSteps ? `<div class="modal-steps">${stepsHTML(m.steps)}</div>` : ''}
      <div class="orig-head">
        <p class="orig-tag"><i class="bi bi-file-earmark-text"></i> Original submission</p>
        <a class="btn btn-sm btn-outline-secondary" href="${esc(docHref(o.file))}" target="_blank" rel="noopener">
          <i class="bi bi-file-earmark-pdf"></i>Open original PDF<i class="bi bi-box-arrow-up-right ext"></i></a>
      </div>
      <div class="orig">
        ${o.submission.map(s => `${s.q ? `<p class="q">${esc(s.q)}</p>` : ''}${s.a.map(blockHTML).join('')}`).join('')}
      </div>
      <p class="fidelity">Reproduced from <em>${esc(o.file.name)}</em> as submitted by Kervie H. Haja. Only line breaks and list numbering lost in the PDF were restored; wording is unchanged.</p>`;
    $('#outputCount').textContent = `${i + 1} of ${OUTPUTS.length}`;
    $('#prevOutput').disabled = i === 0;
    $('#nextOutput').disabled = i === OUTPUTS.length - 1;
    $('#outputBody').scrollTop = 0;
  };

  document.addEventListener('click', e => {
    const t = e.target.closest('[data-output]');
    if (!t) return;
    const i = OUTPUTS.findIndex(o => o.id === t.dataset.output);
    if (i < 0) return;
    fillModal(i);
    modal.show();
  });
  $('#prevOutput').addEventListener('click', () => current > 0 && fillModal(current - 1));
  $('#nextOutput').addEventListener('click', () => current < OUTPUTS.length - 1 && fillModal(current + 1));
  modalEl.addEventListener('keydown', e => {
    if (e.key === 'ArrowLeft' && current > 0) fillModal(current - 1);
    if (e.key === 'ArrowRight' && current < OUTPUTS.length - 1) fillModal(current + 1);
  });

  /* ---------- Course card → open matching module ---------- */
  document.addEventListener('click', e => {
    const a = e.target.closest('[data-open-module]');
    if (!a) return;
    const tab = document.getElementById('tab-' + a.dataset.openModule);
    if (tab) bootstrap.Tab.getOrCreateInstance(tab).show();
  });

  /* ---------- Page views: one section per menu item ----------
     Each sidebar item opens its own page instead of scrolling a long document.
     Links to anything inside a page (e.g. #mod-m3) open that page first. */
  const sidebar = $('#sidebar');
  const smallScreen = () => window.matchMedia('(max-width: 1199.98px)').matches;
  const navLinks = [...document.querySelectorAll('#sideNav .nav-link')];
  const views = navLinks.map(l => document.getElementById(l.getAttribute('href').slice(1))).filter(Boolean);
  views.forEach(v => v.classList.add('view'));

  // Previous / Next pager at the bottom of each page
  views.forEach((v, i) => {
    const prev = views[i - 1], next = views[i + 1];
    const label = el => navLinks.find(l => l.getAttribute('href') === '#' + el.id).textContent.trim();
    const pager = document.createElement('nav');
    pager.className = 'pager container-xl';
    pager.setAttribute('aria-label', 'Page navigation');
    pager.innerHTML = `
      ${prev ? `<a class="pager-link" href="#${prev.id}"><span class="pager-dir"><i class="bi bi-arrow-left"></i>Previous</span><span class="pager-name">${esc(label(prev))}</span></a>` : '<span></span>'}
      ${next ? `<a class="pager-link next" href="#${next.id}"><span class="pager-dir">Next<i class="bi bi-arrow-right"></i></span><span class="pager-name">${esc(label(next))}</span></a>` : '<span></span>'}`;
    v.appendChild(pager);
  });

  const viewOf = id => {
    const el = document.getElementById(id);
    return el ? (el.classList.contains('view') ? el : el.closest('.view')) : null;
  };

  let currentView = null;
  const showView = (id, focusTarget) => {
    const view = viewOf(id) || views[0];
    if (view !== currentView) {
      views.forEach(v => { v.hidden = v !== view; });
      currentView = view;
      // the page colour lives on <body> so the network canvas can sit between it and the content
      document.body.dataset.bg = view.classList.contains('hero') || view.classList.contains('band-ink') ? 'ink'
        : view.classList.contains('band-ice') ? 'ice' : 'white';
      navLinks.forEach(l => {
        const on = l.getAttribute('href') === '#' + view.id;
        l.classList.toggle('active', on);
        if (on) l.setAttribute('aria-current', 'page'); else l.removeAttribute('aria-current');
      });
      const pageName = navLinks.find(l => l.classList.contains('active')).textContent.trim();
      document.title = `${pageName} · Kervie H. Haja · CS 412`;
    }
    const target = document.getElementById(id);
    if (target && target !== view) {
      // a spot inside the page (e.g. a module): bring it into view
      requestAnimationFrame(() => target.scrollIntoView({ block: 'start' }));
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
    if (focusTarget) {
      const f = target || view;
      if (!f.hasAttribute('tabindex')) f.setAttribute('tabindex', '-1');
      f.focus({ preventScroll: true });
    }
    try { history.replaceState(null, '', '#' + id); } catch (e) { /* sandboxed viewer */ }
  };

  document.addEventListener('click', e => {
    const link = e.target.closest('a[href^="#"]');
    if (!link || link.getAttribute('href').length < 2) return;
    const id = link.getAttribute('href').slice(1);
    if (id === 'main') { e.preventDefault(); const h = currentView.querySelector('h1, h2'); if (h) { h.setAttribute('tabindex', '-1'); h.focus(); } return; }
    if (!viewOf(id)) return;
    e.preventDefault();
    const oc = bootstrap.Offcanvas.getInstance(sidebar);
    if (smallScreen() && oc && sidebar.classList.contains('show')) {
      sidebar.addEventListener('hidden.bs.offcanvas', () => showView(id, true), { once: true });
      oc.hide();
    } else {
      showView(id, true);
    }
  });

  // open the page named in the address (e.g. …/#skills), otherwise Home
  const startId = (window.__startHash || location.hash || '').slice(1);
  showView(viewOf(startId) ? startId : views[0].id, false);
  // Start every page at the top: cancel the browser's own jump to the "#section" target
  try { history.scrollRestoration = 'manual'; } catch (e) {}
  const toTopNow = () => { if (!viewOf(startId) || document.getElementById(startId) === viewOf(startId)) window.scrollTo(0, 0); };
  requestAnimationFrame(toTopNow);
  window.addEventListener('load', () => { toTopNow(); setTimeout(toTopNow, 60); }, { once: true });
  window.addEventListener('hashchange', () => { const id = location.hash.slice(1); if (viewOf(id)) showView(id, false); });

  /* ---------- Light / dark theme ---------- */
  document.addEventListener('change', e => {
    if (e.target.matches('input[name="theme"]')) applyTheme(e.target.value, true);
  });
  const root = document.documentElement;
  const applyTheme = (t, save) => {
    root.setAttribute('data-theme', t);
    root.setAttribute('data-bs-theme', t);
    document.querySelectorAll('input[name="theme"]').forEach(r => { r.checked = r.value === t; });
    document.querySelectorAll('[data-theme-toggle] i').forEach(i => { i.className = t === 'dark' ? 'bi bi-sun' : 'bi bi-moon-stars'; });
    document.querySelectorAll('[data-theme-toggle]').forEach(b => b.setAttribute('aria-label', t === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'));
    if (save) { try { localStorage.setItem('cs412-theme', t); } catch (e) { /* storage unavailable */ } }
  };
  applyTheme(root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light', false);
  document.addEventListener('click', e => {
    if (e.target.closest('[data-theme-toggle]')) applyTheme(root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark', true);
  });


  /* ---------- Site-wide background: interactive network ----------
     One canvas behind every page. Nodes drift and link up when close, like hosts
     on a network; moving the pointer pulls nearby nodes in and links them to it.
     Colours follow the page: light lines on dark pages, ink lines on light pages.
     Pauses when the tab is hidden; static under "reduce motion". */
  const net = $('#bgNet');
  if (net && net.getContext) {
    const ctx = net.getContext('2d');
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let W = 0, H = 0, nodes = [], raf = 0;
    const pointer = { x: -9999, y: -9999, on: false };
    const LINK = 130, REACH = 170;

    const build = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = window.innerWidth; H = window.innerHeight;
      net.width = Math.round(W * dpr); net.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.min(90, Math.max(30, Math.round((W * H) / 17000)));
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * W, y: Math.random() * H,
        vx: (Math.random() - .5) * .35, vy: (Math.random() - .5) * .35,
        r: Math.random() * 1.6 + 1.1, hot: Math.random() < .14
      }));
    };

    const palette = () => {
      const v = currentView;
      const dark = root.getAttribute('data-theme') === 'dark' || (v && (v.classList.contains('hero') || v.classList.contains('band-ink')));
      return dark
        ? { line: '127,214,240', lineA: .22, node: 'rgba(201,230,239,.55)' }
        : { line: '6,34,46',     lineA: .14, node: 'rgba(6,34,46,.32)' };
    };

    const draw = () => {
      const pal = palette();
      ctx.clearRect(0, 0, W, H);
      if (!still) {
        for (const n of nodes) {
          if (pointer.on) {
            const dx = pointer.x - n.x, dy = pointer.y - n.y;
            if (dx * dx + dy * dy < 200 * 200) { n.vx += dx * 0.00008; n.vy += dy * 0.00008; }
          }
          n.vx = Math.max(-.6, Math.min(.6, n.vx)); n.vy = Math.max(-.6, Math.min(.6, n.vy));
          n.x += n.vx; n.y += n.vy;
          if (n.x < 0 || n.x > W) n.vx *= -1;
          if (n.y < 0 || n.y > H) n.vy *= -1;
        }
      }
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j], d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < LINK) {
            ctx.strokeStyle = `rgba(${pal.line},${(1 - d / LINK) * pal.lineA})`;
            ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
          }
        }
        if (pointer.on) {
          const d = Math.hypot(a.x - pointer.x, a.y - pointer.y);
          if (d < REACH) {
            ctx.strokeStyle = `rgba(255,46,126,${(1 - d / REACH) * .5})`;
            ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(pointer.x, pointer.y); ctx.stroke();
          }
        }
      }
      for (const n of nodes) {
        ctx.fillStyle = n.hot ? 'rgba(255,46,126,.85)' : pal.node;
        ctx.beginPath(); ctx.arc(n.x, n.y, n.hot ? n.r + .8 : n.r, 0, Math.PI * 2); ctx.fill();
      }
    };

    const loop = () => { draw(); raf = requestAnimationFrame(loop); };
    const sync = () => {
      cancelAnimationFrame(raf); raf = 0;
      if (document.visibilityState !== 'visible') return;
      if (still) draw(); else loop();
    };
    build(); sync();
    window.addEventListener('resize', () => { build(); sync(); });
    document.addEventListener('visibilitychange', sync);
    window.addEventListener('pointermove', e => { pointer.x = e.clientX; pointer.y = e.clientY; pointer.on = true; if (still) draw(); }, { passive: true });
    document.documentElement.addEventListener('pointerleave', () => { pointer.on = false; if (still) draw(); });
    // redraw the static version when the page or theme changes
    if (still) new MutationObserver(draw).observe(root, { attributes: true, attributeFilter: ['data-theme'] });
  }
}
