/* =========================================================================
   CS 412 Portfolio · rendering + interactions
   Reads content from js/data.js (STUDENT, SOCIAL, MODULES, OUTPUTS, SKILLS).
   ========================================================================= */
{
  const $ = (sel, root = document) => root.querySelector(sel);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const byId = id => OUTPUTS.find(o => o.id === id);
  const modTitle = n => (MODULES.find(m => m.n === n) || {}).title || '';
  const docHref = f => (USE_LOCAL_DOCS ? f.local : f.drive);
  // Direct download: the local copy, or Drive's download endpoint for the same file
  const dlHref = f => {
    if (USE_LOCAL_DOCS) return f.local;
    const m = /\/d\/([^/]+)/.exec(f.drive);
    return m ? `https://drive.google.com/uc?export=download&id=${m[1]}` : f.drive;
  };

  const assessments = OUTPUTS.filter(o => o.type === 'assessment');
  const assignments = OUTPUTS.filter(o => o.type === 'assignment');

  /* Source documents: one per original PDF, in course order */
  const DOCS = [];
  OUTPUTS.forEach(o => {
    let d = DOCS.find(x => x.name === o.file.name);
    if (!d) DOCS.push(d = { key: 'doc' + DOCS.length, name: o.file.name, file: o.file, outputs: [], kind: o.type });
    d.outputs.push(o);
  });
  const docOf = o => DOCS.find(d => d.name === o.file.name);
  const docLabel = d => d.kind === 'assignment' ? 'Assignment' : `Module ${d.outputs[0].module}`;
  const docTitle = d => d.kind === 'assignment' ? d.outputs[0].title : modTitle(d.outputs[0].module);
  const outCountLabel = n => `${n} ${n === 1 ? 'output' : 'outputs'}`;
  const plain = h => String(h).replace(/<[^>]+>/g, '');
  // Small "page" preview built from the first lines of the original text
  const paperPreview = d => {
    const first = d.outputs[0].submission[0];
    const lines = [first.q, ...first.a].filter(Boolean).map(b => typeof b === 'string' ? plain(b) : b.list.map(plain).join(' ')).join(' ');
    return `<div class="paper-mini" aria-hidden="true">
      <p class="pm-name">${esc(d.name)}</p>
      <p class="pm-h">${esc(d.outputs[0].label)}: ${esc(d.outputs[0].title)}</p>
      <p class="pm-text">${esc(lines.slice(0, 420))}</p>
    </div>`;
  };

  /* ---------- Hero stats ---------- */
  $('#statPA').textContent = assessments.length;
  $('#statAsg').textContent = assignments.length;
  $('#year').textContent = new Date().getFullYear();

  /* ---------- Social links (desktop header) ---------- */
  const socialHTML = SOCIAL.map(x => `
    <a class="btn btn-chrome btn-icon social-link" href="${esc(x.url)}" target="_blank" rel="noopener noreferrer" aria-label="${esc(x.name)}" title="${esc(x.name)}">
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
                  ${m.insight ? `<figure class="insight mb-0">
                    <i class="bi bi-quote" aria-hidden="true"></i>
                    <blockquote class="mb-0"><p>${esc(m.insight)}</p></blockquote>
                    <figcaption>My learning insight</figcaption>
                  </figure>` : ''}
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
                  ${(() => { const d = docOf(outs.find(o => o.type === 'assessment') || outs[0]); return d ? `
                  <h4 class="mod-h mt-4">Source document</h4>
                  <button type="button" class="doc-tile" data-open-doc="${d.key}" aria-label="Open ${esc(d.name)} in the reader">
                    ${paperPreview(d)}
                    <span class="doc-tile-meta"><span><i class="bi bi-file-earmark-pdf" aria-hidden="true"></i>${esc(d.name)}</span><small>${outCountLabel(d.outputs.length)} · Open in reader</small></span>
                  </button>` : ''; })()}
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

  /* ---------- Featured works (Home) ---------- */
  $('#featuredGrid').innerHTML = FEATURED.map(byId).filter(Boolean).map(o => {
    const m = MODULES.find(x => x.n === o.module);
    const kind = o.type === 'assignment' ? 'Assignment' : `Module ${o.module} · ${o.label.replace('Progress Assessment', 'PA')}`;
    return `
    <div class="col-md-4 snap-item">
      <article class="card feat-card h-100">
        <div class="card-body d-flex flex-column">
          <div class="d-flex align-items-center gap-2 mb-3">
            <span class="feat-icon"><i class="bi ${o.type === 'assignment' ? 'bi-journal-text' : m.icon}" aria-hidden="true"></i></span>
            <p class="feat-kind mb-0">${esc(kind)}</p>
          </div>
          <h3 class="feat-title">${esc(o.title)}</h3>
          <p class="feat-sum">${esc(o.summary)}</p>
          <button type="button" class="btn btn-link feat-go mt-auto stretched-link" data-output="${o.id}">Read the work<i class="bi bi-arrow-right" aria-hidden="true"></i></button>
        </div>
      </article>
    </div>`;
  }).join('');

  /* ---------- Documents library ---------- */
  $('#docGrid').innerHTML = DOCS.map(d => `
    <div class="col-sm-6 col-lg-4">
      <article class="card doc-card h-100">
        <button type="button" class="doc-cover" data-open-doc="${d.key}" aria-label="Open ${esc(d.name)} in the reader">${paperPreview(d)}</button>
        <div class="card-body d-flex flex-column">
          <p class="doc-kind mb-1">${esc(docLabel(d))}</p>
          <h3 class="doc-title">${esc(docTitle(d))}</h3>
          <ul class="doc-outs list-unstyled">
            ${d.outputs.map(o => `<li><i class="bi bi-dot" aria-hidden="true"></i>${esc(o.type === 'assignment' ? 'Assignment' : o.label.replace('Progress Assessment', 'PA'))} · ${esc(o.title)}</li>`).join('')}
          </ul>
          <div class="doc-actions mt-auto">
            <button type="button" class="btn btn-primary" data-open-doc="${d.key}"><i class="bi bi-book" aria-hidden="true"></i>View document</button>
            <a class="btn btn-outline-secondary" href="${esc(docHref(d.file))}" target="_blank" rel="noopener" aria-label="Original PDF of ${esc(d.name)} (opens in a new tab)"><i class="bi bi-file-earmark-pdf" aria-hidden="true"></i>PDF</a>
            <a class="btn btn-outline-secondary" href="${esc(dlHref(d.file))}" ${USE_LOCAL_DOCS ? 'download' : 'target="_blank" rel="noopener"'} aria-label="Download ${esc(d.name)}"><i class="bi bi-download" aria-hidden="true"></i>Download</a>
          </div>
        </div>
      </article>
    </div>`).join('');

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
        <div class="d-flex flex-wrap gap-2">
          <button type="button" class="btn btn-sm btn-outline-primary" data-open-doc="${docOf(o).key}"><i class="bi bi-book"></i>Open full document</button>
          <a class="btn btn-sm btn-outline-secondary" href="${esc(docHref(o.file))}" target="_blank" rel="noopener">
            <i class="bi bi-file-earmark-pdf"></i>Original PDF<i class="bi bi-box-arrow-up-right ext"></i></a>
        </div>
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

  /* ---------- Document reader (full-screen) ---------- */
  const docModalEl = $('#docModal');
  const docModal = new bootstrap.Modal(docModalEl);
  let tocObserver = null;
  const openDoc = (key, focusId) => {
    const d = DOCS.find(x => x.key === key);
    if (!d) return;
    $('#docKicker').textContent = `${docLabel(d)} · ${outCountLabel(d.outputs.length)}`;
    $('#docTitle').textContent = d.name;
    $('#docPdf').href = docHref(d.file);
    $('#docDl').href = dlHref(d.file);
    if (USE_LOCAL_DOCS) $('#docDl').setAttribute('download', ''); else $('#docDl').target = '_blank';
    $('#docToc').innerHTML = d.outputs.map(o => `
      <a class="list-group-item list-group-item-action" href="#r-${o.id}" data-reader-jump="${o.id}">
        <small>${esc(o.label)}</small>${esc(o.title)}</a>`).join('');
    $('#docPaper').innerHTML = `
      <header class="paper-head">
        <p class="paper-kicker">${esc(STUDENT.course)} · ${esc(docLabel(d))}</p>
        <h2 class="paper-title">${esc(docTitle(d))}</h2>
        <p class="paper-by">Submitted by ${esc(STUDENT.name)} · ${esc(STUDENT.section)}</p>
      </header>
      ${d.outputs.map(o => `
      <section class="paper-sec" id="r-${o.id}" aria-labelledby="rh-${o.id}">
        <p class="paper-label">${esc(o.label)}</p>
        <h3 class="paper-h" id="rh-${o.id}">${esc(o.title)}</h3>
        <div class="orig">${o.submission.map(sb => `${sb.q ? `<p class="q">${esc(sb.q)}</p>` : ''}${sb.a.map(blockHTML).join('')}`).join('')}</div>
      </section>`).join('')}
      <p class="fidelity">Text reproduced from <em>${esc(d.name)}</em> as submitted. Only line breaks and list numbering lost in the PDF were restored; wording is unchanged.</p>`;
    const stage = $('#docStage');
    stage.scrollTop = 0;
    if (tocObserver) tocObserver.disconnect();
    tocObserver = new IntersectionObserver(entries => {
      entries.forEach(en => {
        if (!en.isIntersecting) return;
        document.querySelectorAll('#docToc .list-group-item').forEach(a => a.classList.toggle('active', a.dataset.readerJump === en.target.id.slice(2)));
      });
    }, { root: stage, rootMargin: '0px 0px -70% 0px' });
    document.querySelectorAll('#docPaper .paper-sec').forEach(sec => tocObserver.observe(sec));
    const first = $('#docToc .list-group-item'); if (first) first.classList.add('active');
    if (modalEl.classList.contains('show')) {
      modalEl.addEventListener('hidden.bs.modal', () => docModal.show(), { once: true });
      modal.hide();
    } else docModal.show();
    if (focusId) docModalEl.addEventListener('shown.bs.modal', () => { const t = document.getElementById('r-' + focusId); if (t) stage.scrollTop = t.offsetTop - 12; }, { once: true });
  };
  document.addEventListener('click', e => {
    const t = e.target.closest('[data-open-doc]');
    if (t) { e.preventDefault(); openDoc(t.dataset.openDoc); return; }
    const j = e.target.closest('[data-reader-jump]');
    if (j) {
      e.preventDefault(); e.stopPropagation();
      const sec = document.getElementById('r-' + j.dataset.readerJump);
      if (sec) { $('#docStage').scrollTo({ top: sec.offsetTop - 12, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); sec.setAttribute('tabindex', '-1'); sec.focus({ preventScroll: true }); }
    }
  }, true);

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
      document.body.dataset.bg = view.classList.contains('band-ice') ? 'alt' : 'base';
      navLinks.forEach(l => {
        const on = l.getAttribute('href') === '#' + view.id;
        l.classList.toggle('active', on);
        if (on) l.setAttribute('aria-current', 'page'); else l.removeAttribute('aria-current');
      });
      const pageName = navLinks.find(l => l.classList.contains('active')).textContent.trim();
      document.title = `${pageName} · Kervie H. Haja · CS 412`;
    }
    const target = document.getElementById(id);
    // a module link (#mod-m3) also selects that module's tab
    if (target && target.classList.contains('tab-pane')) {
      const tab = document.getElementById('tab-' + id.replace('mod-', ''));
      if (tab) bootstrap.Tab.getOrCreateInstance(tab).show();
    }
    if (target && target !== view) {
      // a spot inside the page (e.g. a module): bring it into view
      requestAnimationFrame(() => target.scrollIntoView({ block: 'start', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }));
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

  /* ---------- Floating back-to-top (phones / tablets) ---------- */
  const toTop = $('#toTop');
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
  let toTopTick = false;
  const syncToTop = () => { toTopTick = false; toTop.hidden = window.scrollY < 560; };
  window.addEventListener('scroll', () => { if (!toTopTick) { toTopTick = true; requestAnimationFrame(syncToTop); } }, { passive: true });
  toTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: reduceMotion.matches ? 'auto' : 'smooth' });
    const h = currentView.querySelector('h1, h2'); if (h) { h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true }); }
  });

  /* ---------- Light / dark theme ---------- */
  document.addEventListener('change', e => {
    if (e.target.matches('input[name="theme"]')) applyTheme(e.target.value, true);
  });
  const root = document.documentElement;
  let switchTimer = 0;
  const applyTheme = (t, save) => {
    if (save) {                                   // user switched: animate colours briefly
      root.classList.add('theme-switching');
      clearTimeout(switchTimer);
      switchTimer = setTimeout(() => root.classList.remove('theme-switching'), 350);
    }
    root.setAttribute('data-theme', t);
    root.setAttribute('data-bs-theme', t);
    document.querySelectorAll('input[name="theme"]').forEach(r => { r.checked = r.value === t; });
    document.querySelectorAll('[data-theme-toggle] i').forEach(i => { i.className = t === 'dark' ? 'bi bi-sun' : 'bi bi-moon-stars'; });
    document.querySelectorAll('[data-theme-toggle]').forEach(b => {
      b.setAttribute('aria-label', t === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
      b.setAttribute('aria-pressed', t === 'dark');
      b.title = t === 'dark' ? 'Light mode' : 'Dark mode';
    });
    if (save) { try { localStorage.setItem('cs412-theme', t); } catch (e) { /* storage unavailable */ } }
  };
  applyTheme(root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light', false);
  document.addEventListener('click', e => {
    if (e.target.closest('[data-theme-toggle]')) applyTheme(root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark', true);
  });


  /* ---------- Site-wide background: interactive network ----------
     One canvas behind every page. Nodes drift and link up when close, like hosts
     on a network; moving the pointer pulls nearby nodes in and links them to it.
     Colours follow the theme: dark lines in light mode, light lines in dark mode.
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

    // colours come from the theme tokens in style.css (--net-line, --net-line-a, --net-node)
    const readPalette = () => {
      const cs = getComputedStyle(root);
      return { line: cs.getPropertyValue('--net-line').trim(), lineA: parseFloat(cs.getPropertyValue('--net-line-a')) || .12, node: cs.getPropertyValue('--net-node').trim() };
    };
    let pal = readPalette();
    new MutationObserver(() => { pal = readPalette(); if (still) draw(); }).observe(root, { attributes: true, attributeFilter: ['data-theme'] });

    const draw = () => {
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
            ctx.strokeStyle = `rgba(37,99,235,${(1 - d / REACH) * .5})`;
            ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(pointer.x, pointer.y); ctx.stroke();
          }
        }
      }
      for (const n of nodes) {
        ctx.fillStyle = n.hot ? 'rgba(37,99,235,.85)' : pal.node;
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
  }
}
