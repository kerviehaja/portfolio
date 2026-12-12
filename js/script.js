/* =========================================================================
   CS 412 Portfolio · rendering + interactions
   Reads content from js/data.js (STUDENT, SOCIAL, MODULES, STAGES, OUTPUTS, SKILLS, FEATURED).

   Terms used on the page:
     submission     = one progress assessment or the assignment (an entry in OUTPUTS)
     original file  = the PDF a submission comes from (one PDF can hold several submissions)
   ========================================================================= */
{
  const $ = (sel, root = document) => root.querySelector(sel);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const byId = id => OUTPUTS.find(o => o.id === id);
  const modOf = n => MODULES.find(m => m.n === n);
  const modTitle = n => (modOf(n) || {}).title || '';
  const docHref = f => (USE_LOCAL_DOCS ? f.local : f.drive);
  // Direct download: the local copy, or Drive's download endpoint for the same file
  const dlHref = f => {
    if (USE_LOCAL_DOCS) return f.local;
    const m = /\/d\/([^/]+)/.exec(f.drive);
    return m ? `https://drive.google.com/uc?export=download&id=${m[1]}` : f.drive;
  };
  const dlAttrs = () => USE_LOCAL_DOCS ? 'download' : 'target="_blank" rel="noopener"';
  const plural = (n, one, many) => `${n} ${n === 1 ? one : many}`;
  const plain = h => String(h).replace(/<[^>]+>/g, '');

  const assessments = OUTPUTS.filter(o => o.type === 'assessment');
  const assignments = OUTPUTS.filter(o => o.type === 'assignment');
  const pasOf = n => assessments.filter(o => o.module === n);
  const shortLabel = o => o.type === 'assignment' ? 'Assignment' : o.label.replace('Progress Assessment', 'PA');
  const kindLabel = o => o.type === 'assignment' ? 'Assignment' : `Module ${o.module} · ${o.label}`;

  /* Original files (one per PDF), in course order */
  const FILES = [];
  OUTPUTS.forEach(o => {
    let f = FILES.find(x => x.name === o.file.name);
    if (!f) FILES.push(f = { name: o.file.name, file: o.file, items: [], kind: o.type, module: o.module });
    f.items.push(o);
  });
  const fileOf = o => FILES.find(f => f.name === o.file.name);

  /* Page-style preview of ONE submission, built from its original text */
  const preview = (o, cls = '') => {
    const first = o.submission[0];
    const text = [first.q, ...first.a].filter(Boolean).map(b => typeof b === 'string' ? plain(b) : b.list.map(plain).join(' ')).join(' ');
    return `<div class="paper-mini ${cls}" aria-hidden="true">
      <p class="pm-name">${esc(o.file.name)}</p>
      <p class="pm-h">${esc(o.label)}: ${esc(o.title)}</p>
      <p class="pm-text">${esc(text.slice(0, 360))}</p>
    </div>`;
  };
  const fileActions = (f, size = '') => `
    <a class="btn btn-outline-secondary ${size}" href="${esc(docHref(f))}" target="_blank" rel="noopener" aria-label="Open the original PDF, ${esc(f.name)} (new tab)"><i class="bi bi-file-earmark-pdf" aria-hidden="true"></i>Original PDF</a>
    <a class="btn btn-outline-secondary ${size}" href="${esc(dlHref(f))}" ${dlAttrs()} aria-label="Download ${esc(f.name)}"><i class="bi bi-download" aria-hidden="true"></i>Download</a>`;

  /* ---------- Home: stats ---------- */
  $('#statPA').textContent = assessments.length;
  $('#statAsg').textContent = assignments.length;
  $('#year').textContent = new Date().getFullYear();

  /* ---------- Social links ---------- */
  const socialHTML = SOCIAL.map(x => `
    <a class="btn btn-chrome btn-icon social-link" href="${esc(x.url)}" target="_blank" rel="noopener noreferrer" aria-label="${esc(x.name)}" title="${esc(x.name)}">
      <i class="bi ${esc(x.icon)}" aria-hidden="true"></i>
    </a>`).join('');
  $('#socialLinks').innerHTML = socialHTML;
  $('#footSocial').innerHTML = socialHTML;

  /* ---------- Course overview: three stages, each with its modules ---------- */
  $('#courseStages').innerHTML = STAGES.map(st => `
    <section class="col-lg-4 stage" aria-labelledby="stage-${st.n}">
      <div class="stage-head">
        <p class="stage-no">Stage ${st.n}</p>
        <h3 class="stage-title" id="stage-${st.n}">${esc(st.title)}</h3>
        <p class="stage-text">${esc(st.text)}</p>
      </div>
      <div class="d-grid gap-3">
        ${st.modules.map(n => { const m = modOf(n); const pa = pasOf(n).length; const asg = assignments.filter(o => o.module === n).length; return `
        <a class="card course-card text-decoration-none" href="#mod-${m.id}" data-open-module="${m.id}">
          <div class="card-body">
            <span class="num" aria-hidden="true">${m.n}</span>
            <span class="cc-text">
              <span class="cc-mod">Module ${m.n}</span>
              <span class="card-title d-block">${esc(m.title)}</span>
              <span class="cc-meta">${plural(pa, 'progress assessment', 'progress assessments')}${asg ? ` · ${plural(asg, 'related assignment', 'related assignments')}` : ''}</span>
            </span>
            <i class="bi bi-arrow-right cc-go" aria-hidden="true"></i>
          </div>
        </a>`; }).join('')}
      </div>
    </section>`).join('');

  /* ---------- Learning modules ---------- */
  const stepsHTML = s => s ? `
    <ol class="steps">${s.items.map(i => `<li>${esc(i)}</li>`).join('')}</ol>
    <p class="steps-cap">${esc(s.label)}</p>` : '';
  const subRow = o => `
    <button type="button" class="list-group-item list-group-item-action d-flex justify-content-between align-items-center gap-3" data-output="${o.id}">
      <span><small class="d-block text-body-secondary">${esc(o.label)}</small>${esc(o.title)}</span>
      <i class="bi bi-chevron-right" aria-hidden="true"></i>
    </button>`;

  $('#moduleExplorer').innerHTML = `
    <div class="col-lg-4 col-xl-3">
      <div class="nav nav-pills flex-lg-column module-nav" role="tablist" aria-label="Modules" aria-orientation="vertical">
        ${MODULES.map((m, i) => `
        <button class="nav-link${i ? '' : ' active'}" id="tab-${m.id}" data-bs-toggle="pill" data-bs-target="#mod-${m.id}" type="button" role="tab" aria-controls="mod-${m.id}" aria-selected="${i ? 'false' : 'true'}">
          <span class="mn-num">${String(m.n).padStart(2, '0')}</span>
          <span class="mn-text"><small>Module ${m.n}</small>${esc(m.title)}</span>
          <span class="badge rounded-pill mn-count" title="${plural(pasOf(m.n).length, 'progress assessment', 'progress assessments')}">${pasOf(m.n).length}</span>
        </button>`).join('')}
      </div>
    </div>
    <div class="col-lg-8 col-xl-9">
      <div class="tab-content">
        ${MODULES.map((m, i) => {
          const pas = pasOf(m.n);
          const asg = assignments.filter(o => o.module === m.n);
          const f = pas[0] ? fileOf(pas[0]) : null;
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
                <div><span class="n">${pas.length}</span><span class="l">${pas.length === 1 ? 'progress assessment' : 'progress assessments'}</span></div>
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
                    <div><p class="gained-h mb-1">What I can now explain</p><p class="mb-0">${esc(m.gained)}</p></div>
                  </div>
                  ${m.insight ? `<figure class="insight mb-0">
                    <i class="bi bi-quote" aria-hidden="true"></i>
                    <blockquote class="mb-0"><p>${esc(m.insight)}</p></blockquote>
                    <figcaption>My learning insight</figcaption>
                  </figure>` : ''}
                </div>
                <div class="col-xl-5">
                  <h4 class="mod-h">Progress assessments</h4>
                  <div class="list-group out-list">${pas.map(subRow).join('')}</div>
                  ${asg.length ? `<h4 class="mod-h mt-4">Related assignment</h4><div class="list-group out-list">${asg.map(subRow).join('')}</div>` : ''}
                  ${f ? `
                  <h4 class="mod-h mt-4">Original file</h4>
                  <div class="file-line">
                    <p class="file-name"><i class="bi bi-file-earmark-pdf" aria-hidden="true"></i>${esc(f.name)}</p>
                    <p class="file-note">Holds ${plural(f.items.length, 'submission', 'submissions')} from this module.</p>
                    <div class="d-flex flex-wrap gap-2">${fileActions(f.file, 'btn-sm')}</div>
                  </div>` : ''}
                </div>
              </div>
            </div>
          </article>
        </div>`;
        }).join('')}
      </div>
    </div>`;

  /* ---------- Progress assessments: one card per submission ---------- */
  const filters = [{ v: 'all', t: 'All modules', c: assessments.length },
    ...MODULES.map(m => ({ v: String(m.n), t: `Module ${m.n}`, c: pasOf(m.n).length }))];
  $('#paFilters').innerHTML = filters.map((f, i) =>
    `<button type="button" class="btn btn-outline-secondary rounded-pill filter-btn${i === 0 ? ' active' : ''}" data-filter="${f.v}" aria-pressed="${i === 0}">${f.t}<span class="badge rounded-pill ms-2">${f.c}</span></button>`).join('');

  const renderPA = f => {
    const list = assessments.filter(o => f === 'all' || String(o.module) === f);
    $('#paGrid').innerHTML = list.map(o => {
      const m = modOf(o.module);
      return `
      <div class="col-md-6 col-wide-3">
        <article class="card pa-card h-100">
          <div class="card-header pa-head d-flex align-items-center gap-3">
            <span class="pa-icon"><i class="bi ${m.icon}" aria-hidden="true"></i></span>
            <div class="flex-grow-1 min-w-0">
              <p class="pa-mod mb-0">Module ${o.module}</p>
              <p class="pa-modname mb-0">${esc(m.title)}</p>
            </div>
            <span class="badge rounded-pill pa-num" title="${esc(o.label)}">${esc(shortLabel(o))}</span>
          </div>
          <button type="button" class="pa-cover" data-output="${o.id}" tabindex="-1" aria-hidden="true">${preview(o)}</button>
          <div class="card-body">
            <h3 class="card-title pa-title">${esc(o.title)}</h3>
            <p class="card-text pa-sum">${esc(o.summary)}</p>
          </div>
          <div class="card-footer pa-foot d-flex gap-2">
            <button type="button" class="btn btn-outline-primary flex-grow-1" data-output="${o.id}" aria-label="Read submission: ${esc(o.title)}">Read submission<i class="bi bi-arrow-right" aria-hidden="true"></i></button>
            <a class="btn btn-outline-secondary btn-icon-sq" href="${esc(docHref(o.file))}" target="_blank" rel="noopener" aria-label="Original PDF for ${esc(o.title)} (new tab)" title="Original PDF"><i class="bi bi-file-earmark-pdf" aria-hidden="true"></i></a>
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
      <div class="min-w-0">
        <p class="pa-meta mb-1">${esc(o.label)} · ${esc(o.topic || '')}</p>
        <h3>${esc(o.title)}</h3>
        <p>${esc(o.summary)}</p>
        <h4 class="mod-h mt-4">What it asked</h4>
        <ul class="list-group list-group-flush q-list">
          <li class="list-group-item"><strong>The “Invisible Manager” concept.</strong> How the OS makes several programs appear to run at once, and what happens without it.</li>
          <li class="list-group-item"><strong>Defining the boundary.</strong> Where hardware ends and the OS begins, and why programs need an OS to be portable.</li>
          <li class="list-group-item"><strong>Resource competition.</strong> Two print jobs, one printer: who goes first, and by what criteria.</li>
        </ul>
        <div class="d-flex flex-wrap gap-2 mt-4">
          <button type="button" class="btn btn-primary" data-output="${o.id}">Read submission<i class="bi bi-arrow-right" aria-hidden="true"></i></button>
          ${fileActions(o.file)}
        </div>
      </div>
      <button type="button" class="asg-cover" data-output="${o.id}" tabindex="-1" aria-hidden="true">${preview(o, 'paper-tall')}</button>
    </div></article>`).join('');

  /* ---------- Featured submissions (Home) ---------- */
  $('#featuredGrid').innerHTML = FEATURED.map(byId).filter(Boolean).map(o => {
    const m = modOf(o.module);
    return `
    <div class="col-md-4 snap-item">
      <article class="card feat-card h-100">
        <div class="card-body d-flex flex-column">
          <div class="d-flex align-items-center gap-2 mb-3">
            <span class="feat-icon"><i class="bi ${o.type === 'assignment' ? 'bi-journal-text' : m.icon}" aria-hidden="true"></i></span>
            <p class="feat-kind mb-0">${esc(o.type === 'assignment' ? 'Assignment' : `Module ${o.module} · ${shortLabel(o)}`)}</p>
          </div>
          <h3 class="feat-title">${esc(o.title)}</h3>
          <p class="feat-sum">${esc(o.summary)}</p>
          <button type="button" class="btn btn-link feat-go mt-auto stretched-link" data-output="${o.id}">Read submission<i class="bi bi-arrow-right" aria-hidden="true"></i></button>
        </div>
      </article>
    </div>`;
  }).join('');

  /* ---------- Documents: the original files, each submission listed on its own ---------- */
  $('#docGrid').innerHTML = FILES.map(f => {
    const where = f.kind === 'assignment' ? 'Assignment' : `Module ${f.module} – ${modTitle(f.module)}`;
    return `
    <div class="col-lg-6">
      <article class="card doc-card h-100">
        <div class="card-body d-flex flex-column">
          <div class="d-flex align-items-start gap-3 mb-3">
            <span class="doc-glyph" aria-hidden="true"><i class="bi bi-file-earmark-pdf"></i></span>
            <div class="min-w-0">
              <h3 class="doc-title mb-1">${esc(f.name)}</h3>
              <p class="doc-kind mb-0">${esc(where)} · ${plural(f.items.length, 'submission', 'submissions')}</p>
            </div>
          </div>
          <ul class="list-group doc-items mb-4">
            ${f.items.map(o => `
            <li class="list-group-item d-flex align-items-center gap-3">
              <span class="doc-item-label">${esc(shortLabel(o))}</span>
              <span class="flex-grow-1 min-w-0 doc-item-title">${esc(o.title)}</span>
              <button type="button" class="btn btn-sm btn-outline-primary" data-output="${o.id}" aria-label="Read ${esc(o.label)}: ${esc(o.title)}">Read</button>
            </li>`).join('')}
          </ul>
          <div class="doc-actions mt-auto">${fileActions(f.file)}</div>
        </div>
      </article>
    </div>`;
  }).join('');

  /* ---------- Skills ---------- */
  const evLabel = o => o.type === 'assignment' ? 'Assignment' : `M${o.module} · ${shortLabel(o)}`;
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
          <p class="ev-label mb-2">Shown in</p>
          <div class="ev d-flex flex-wrap gap-2">
            ${ev.map(o => `<button type="button" class="btn btn-sm btn-light" data-output="${o.id}" title="${esc(o.title)}"><i class="bi bi-file-earmark-text"></i>${esc(evLabel(o))}</button>`).join('')}
          </div>
        </div>
        <div class="col-lg-2">
          <div class="skill-count"><span class="n">${ev.length}</span><span class="l">${ev.length === 1 ? 'submission' : 'submissions'}</span></div>
        </div>
      </div>
    </div>`;
  }).join('');
  $('#skillStats').innerHTML = [
    [SKILLS.length, 'skill areas'], [MODULES.length, 'modules covered'], [assessments.length + assignments.length, 'submissions as evidence']
  ].map(([n, l]) => `<div class="stat-pill"><span class="n">${n}</span><span class="l">${l}</span></div>`).join('');

  /* ---------- Submission viewer (one full-screen viewer for every submission) ---------- */
  const viewerEl = $('#viewer');
  const viewer = new bootstrap.Modal(viewerEl);
  const ORDER = [...assessments, ...assignments];       // module order, then the assignment
  let cur = 0;

  const blockHTML = b => typeof b === 'string'
    ? `<p>${b}</p>`                                     // trusted content from data.js (may hold <strong>/<em>)
    : `<ol>${b.list.map(li => `<li>${li}</li>`).join('')}</ol>`;
  const STEP_SOURCES = ['m1-pa2', 'm3-pa3', 'm4-pa4', 'm5-pa1'];   // answers that the module step strips come from

  // Table of contents (desktop) + picker (phones), grouped by module
  const groups = [...MODULES.map(m => ({ h: `Module ${m.n} · ${m.title}`, items: pasOf(m.n) })), { h: 'Assignment', items: assignments }];
  $('#vToc').innerHTML = groups.map(g => `
    <p class="toc-group">${esc(g.h)}</p>
    <div class="list-group list-group-flush">
      ${g.items.map(o => `<button type="button" class="list-group-item list-group-item-action" data-viewer-go="${o.id}"><small>${esc(shortLabel(o))}</small>${esc(o.title)}</button>`).join('')}
    </div>`).join('');
  $('#vSelect').innerHTML = groups.map(g => `<optgroup label="${esc(g.h)}">${g.items.map(o => `<option value="${o.id}">${esc(shortLabel(o))} · ${esc(o.title)}</option>`).join('')}</optgroup>`).join('');

  const show = i => {
    cur = i;
    const o = ORDER[i];
    const m = modOf(o.module);
    const f = fileOf(o);
    $('#vKicker').textContent = kindLabel(o);
    $('#vTitle').textContent = o.title;
    $('#vPdf').href = docHref(o.file);
    $('#vDl').href = dlHref(o.file);
    if (USE_LOCAL_DOCS) $('#vDl').setAttribute('download', ''); else $('#vDl').target = '_blank';
    $('#vPaper').innerHTML = `
      <header class="paper-head">
        <p class="paper-kicker">${esc(STUDENT.course)} · ${o.type === 'assignment' ? 'Assignment' : `Module ${o.module} – ${esc(m.title)}`}</p>
        <h2 class="paper-title">${esc(o.title)}</h2>
        <p class="paper-by">${esc(o.label)} · Submitted by ${esc(STUDENT.name)}, ${esc(STUDENT.section)}</p>
        <p class="paper-file"><i class="bi bi-file-earmark-pdf" aria-hidden="true"></i>Original file: ${esc(o.file.name)}${f.items.length > 1 ? ` <span>(1 of ${f.items.length} submissions in this file)</span>` : ''}</p>
      </header>
      <details class="note-box" open>
        <summary class="tag"><i class="bi bi-pencil-square" aria-hidden="true"></i> Portfolio note: written for this website, not part of the submission</summary>
        <div class="cao">
          <div><h4>The task</h4><p>${esc(o.note.challenge)}</p></div>
          <div><h4>My approach</h4><p>${esc(o.note.approach)}</p></div>
          <div><h4>The result</h4><p>${esc(o.note.outcome)}</p></div>
        </div>
      </details>
      ${m && m.steps && STEP_SOURCES.includes(o.id) ? `<div class="modal-steps">${stepsHTML(m.steps)}</div>` : ''}
      <h3 class="orig-tag"><i class="bi bi-file-earmark-text" aria-hidden="true"></i> Original submission</h3>
      <div class="orig">
        ${o.submission.map(s => `${s.q ? `<p class="q">${esc(s.q)}</p>` : ''}${s.a.map(blockHTML).join('')}`).join('')}
      </div>
      <p class="fidelity">Reproduced from <em>${esc(o.file.name)}</em> as submitted. Only line breaks and list numbering lost in the PDF were restored; the wording is unchanged.</p>`;
    document.querySelectorAll('#vToc [data-viewer-go]').forEach(b => {
      const on = b.dataset.viewerGo === o.id;
      b.classList.toggle('active', on);
      if (on) { b.setAttribute('aria-current', 'true'); b.scrollIntoView({ block: 'nearest' }); } else b.removeAttribute('aria-current');
    });
    $('#vSelect').value = o.id;
    $('#vCount').textContent = `${i + 1} of ${ORDER.length}`;
    $('#vPrev').disabled = i === 0;
    $('#vNext').disabled = i === ORDER.length - 1;
    $('#vStage').scrollTop = 0;
  };
  const openSubmission = id => {
    const i = ORDER.findIndex(o => o.id === id);
    if (i < 0) return;
    show(i);
    if (!viewerEl.classList.contains('show')) viewer.show();
  };

  document.addEventListener('click', e => {
    const t = e.target.closest('[data-output]');
    if (t) { e.preventDefault(); openSubmission(t.dataset.output); return; }
    const g = e.target.closest('[data-viewer-go]');
    if (g) openSubmission(g.dataset.viewerGo);
  });
  $('#vSelect').addEventListener('change', e => openSubmission(e.target.value));
  $('#vPrev').addEventListener('click', () => cur > 0 && show(cur - 1));
  $('#vNext').addEventListener('click', () => cur < ORDER.length - 1 && show(cur + 1));
  viewerEl.addEventListener('keydown', e => {
    if (e.target.matches('select, input, textarea')) return;
    if (e.key === 'ArrowLeft' && cur > 0) show(cur - 1);
    if (e.key === 'ArrowRight' && cur < ORDER.length - 1) show(cur + 1);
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
  let footerVisible = false;   // hide the button while the footer is on screen, so it never covers it
  const syncToTop = () => { toTopTick = false; toTop.hidden = window.scrollY < 560 || footerVisible; };
  new IntersectionObserver(([en]) => { footerVisible = en.isIntersecting; syncToTop(); }).observe(document.querySelector('.site-footer'));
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
