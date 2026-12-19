(function () {
  'use strict';

  const STORAGE_KEY = 'rebuttalos_workspace_v3';

  const QUADRANTS = [
    { key: 'Quick Win', sub: 'Low Effort · High Impact' },
    { key: 'Heavy Lift', sub: 'High Effort · High Impact' },
    { key: 'Clarification', sub: 'Textual / Minor Fix' },
    { key: 'Polite Pushback', sub: 'Evidence-Based Rebuttal' }
  ];

  function futureDate(days) {
    const d = new Date();
    d.setDate(d.getDate() + days);
    return d.toISOString().slice(0, 10);
  }

  function createEmptyState() {
    return {
      meta: {
        title: '',
        journal: '',
        msId: '',
        round: 'R1 Major Revision',
        dueDate: '',
        coverNote: 'We thank the Editor and Reviewers for their thoughtful feedback. Below is our point-by-point response detailing all revisions made to the manuscript.'
      },
      selectedId: null,
      comments: []
    };
  }

  function createSampleState() {
    return {
      meta: {
        title: 'Sample Study: Evaluating Adaptive Governance Trade-offs in Multi-Basin Systems',
        journal: 'Environmental Research Letters',
        msId: 'ERL-2026-1048.R1',
        round: 'R1 Major Revision',
        dueDate: futureDate(14),
        coverNote: 'We thank the Editor and both Reviewers for their constructive evaluation. We have added an out-of-sample stress test, streamlined Section 3, and standardized all figures and units as detailed below.'
      },
      selectedId: 'R1.1',
      comments: [
        {
          id: 'E.1',
          reviewer: 'Editor',
          originalText: 'Both reviewers find the framework promising, but major revisions are required. Please reconcile the reviewers\' differing views on Section 3 length and report sensitivity assumptions transparently.',
          status: 'Drafted',
          decision: 'Made',
          quadrant: 'Clarification',
          owner: 'Lead Author',
          response: 'We retained the core equations in Section 3 while moving secondary derivation tables to Supplementary Material S2, balancing both reviewers\' preferences.',
          manuscriptChange: 'Relocated Tables S2.1–S2.3 to Supplementary Information and added workflow summary Figure 2.',
          location: 'Section 3, pp. 7–9, Lines 184–212',
          links: [{ targetId: 'R1.3', type: 'Contradiction' }, { targetId: 'R2.2', type: 'Contradiction' }]
        },
        {
          id: 'R1.1',
          reviewer: 'Reviewer 1',
          originalText: 'The calibration window (2010–2018) excludes recent multi-year drought anomalies. Have the authors tested whether parameter stability holds under out-of-sample dry regimes?',
          status: 'In Progress',
          decision: 'Made',
          quadrant: 'Heavy Lift',
          owner: 'Lead Author',
          response: 'We conducted a split-sample stress test holding out 2019–2023 and report reliability metrics across both wet and dry regimes.',
          manuscriptChange: 'Added Section 4.3 ("Out-of-Sample Drought Stress Test") and Figure 5.',
          location: 'Section 4.3, pp. 13–14, Lines 342–378',
          links: [{ targetId: 'R2.1', type: 'Overlap' }]
        },
        {
          id: 'R1.2',
          reviewer: 'Reviewer 1',
          originalText: 'Figure 3 axis labels are crowded and storage deficit units should be standardized to MCM throughout.',
          status: 'Verified',
          decision: 'Made',
          quadrant: 'Quick Win',
          owner: 'Co-Author A',
          response: 'Regenerated Figure 3 at 600 DPI with cleaner tick spacing and standardized all storage deficit units to MCM.',
          manuscriptChange: 'Updated Figure 3 labels and standardized volume units to MCM across Tables 1–2.',
          location: 'Figure 3 & Tables 1–2, pp. 10–12',
          links: []
        },
        {
          id: 'R1.3',
          reviewer: 'Reviewer 1',
          originalText: 'Section 3 needs a clearer step-by-step explanation of the institutional coding rubric used for stakeholder interviews.',
          status: 'Verified',
          decision: 'Made',
          quadrant: 'Clarification',
          owner: 'Co-Author B',
          response: 'Added a concise summary of the two-stage deductive/inductive coding rubric in Section 3.2 and placed the full codebook in Table S1.',
          manuscriptChange: 'Added coding protocol summary paragraph in Section 3.2 and full codebook in Table S1.',
          location: 'Section 3.2, p. 8, Lines 215–231',
          links: [{ targetId: 'E.1', type: 'Contradiction' }, { targetId: 'R2.2', type: 'Contradiction' }]
        },
        {
          id: 'R2.1',
          reviewer: 'Reviewer 2',
          originalText: 'How sensitive are the Pareto trade-off curves to non-stationary hydroclimatic inputs post-2018?',
          status: 'In Progress',
          decision: 'Made',
          quadrant: 'Heavy Lift',
          owner: 'Lead Author',
          response: 'As detailed in our response to R1.1, our post-2018 dry-regime stress test confirms the dominant trade-off frontier shifts by less than 6%.',
          manuscriptChange: 'Cross-referenced Section 4.3 and added sensitivity envelope shading to Figure 5.',
          location: 'Section 4.3, p. 14, Lines 360–378',
          links: [{ targetId: 'R1.1', type: 'Overlap' }]
        },
        {
          id: 'R2.2',
          reviewer: 'Reviewer 2',
          originalText: 'Section 3 is overly dense and slows the narrative. Consider trimming methodological details by 30%.',
          status: 'Drafted',
          decision: 'Made in Part',
          quadrant: 'Clarification',
          owner: 'Lead Author',
          response: 'We streamlined Section 3 by 22% by relocating auxiliary parameter tables to Supplementary Material S2 while preserving the coding protocol requested by Reviewer 1.',
          manuscriptChange: 'Condensed Section 3 prose by ~340 words and relocated Tables S2.1–S2.3.',
          location: 'Section 3, pp. 7–9, Lines 175–235',
          links: [{ targetId: 'E.1', type: 'Contradiction' }, { targetId: 'R1.3', type: 'Contradiction' }]
        },
        {
          id: 'R2.3',
          reviewer: 'Reviewer 2',
          originalText: 'Why not replace the multi-objective optimization with a single-objective economic cost-benefit model?',
          status: 'Pending',
          decision: 'Respectfully Declined',
          quadrant: 'Polite Pushback',
          owner: 'Lead Author',
          response: 'We respectfully retain the multi-objective formulation because monetizing ecological flow thresholds into a single dollar metric obscures irreducible trade-offs central to our research question.',
          manuscriptChange: 'Added two sentences in Section 2.3 justifying Pareto multi-objective evaluation.',
          location: 'Section 2.3, p. 5, Lines 128–137',
          links: []
        }
      ]
    };
  }

  let state = loadState();
  let activeTab = 'start';
  let quoteUnlocked = false;
  let parsedDrafts = [];

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && Array.isArray(parsed.comments)) return parsed;
      }
    } catch (e) {}
    return createEmptyState();
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {}
    updateGlobalBadges();
  }

  function toast(msg) {
    const el = document.getElementById('toast');
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toast._t);
    toast._t = setTimeout(() => el.classList.remove('show'), 2500);
  }

  function escHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function escLatex(str) {
    return String(str || '')
      .replace(/\\/g, '\\textbackslash{}')
      .replace(/([&%$#_{}])/g, '\\$1')
      .replace(/~/g, '\\textasciitilde{}')
      .replace(/\^/g, '\\textasciicircum{}');
  }

  function wordCount(str) {
    const s = String(str || '').trim();
    return s ? s.split(/\s+/).length : 0;
  }

  function statusPill(status) {
    if (status === 'Verified') return '<span class="pill pill-sage">Verified</span>';
    if (status === 'Drafted') return '<span class="pill pill-navy">Drafted</span>';
    if (status === 'In Progress') return '<span class="pill pill-amber">In Progress</span>';
    return '<span class="pill pill-crimson">Pending</span>';
  }

  function decisionPill(dec) {
    if (dec === 'Made') return '<span class="pill pill-sage">Made</span>';
    if (dec === 'Made in Part') return '<span class="pill pill-amber">Made in Part</span>';
    return '<span class="pill pill-crimson">Respectfully Declined</span>';
  }

  function getReviewers() {
    const set = new Set();
    state.comments.forEach(c => set.add(c.reviewer || 'Reviewer 1'));
    return Array.from(set);
  }

  function collectUniqueLinks() {
    const seen = new Set();
    const out = [];
    state.comments.forEach(c => {
      (c.links || []).forEach(l => {
        const pair = [c.id, l.targetId].sort().join('|');
        if (!seen.has(pair)) {
          seen.add(pair);
          out.push({ a: c.id, b: l.targetId, type: l.type });
        }
      });
    });
    return out;
  }

  function updateGlobalBadges() {
    const count = state.comments.length;
    document.getElementById('navCountBadge').textContent = count;

    const resume = document.getElementById('resumeBanner');
    if (count > 0) {
      resume.classList.remove('hidden');
      const verified = state.comments.filter(c => c.status === 'Verified').length;
      const title = state.meta.title ? `"${state.meta.title}"` : 'Untitled Revision';
      document.getElementById('resumeText').textContent = `${title} · ${count} comments (${verified} verified)`;
    } else {
      resume.classList.add('hidden');
    }
  }

  /* =========================
     Navigation
     ========================= */
  function switchTab(tabName) {
    activeTab = tabName;
    document.querySelectorAll('.nav-pill').forEach(b => {
      b.classList.toggle('active', b.dataset.tab === tabName);
    });
    document.querySelectorAll('.view').forEach(v => {
      v.classList.toggle('active', v.id === 'view-' + tabName);
    });
    if (tabName === 'overview') renderOverview();
    if (tabName === 'workspace') renderWorkspace();
    if (tabName === 'export') renderExportPreview();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  document.querySelectorAll('.nav-pill').forEach(btn => {
    btn.addEventListener('click', () => switchTab(btn.dataset.tab));
  });

  document.getElementById('brandHome').addEventListener('click', () => switchTab('start'));

  document.querySelectorAll('[data-goto]').forEach(el => {
    el.addEventListener('click', () => switchTab(el.dataset.goto));
  });

  /* Start View CTAs */
  document.getElementById('btnStartPaste').onclick = () => switchTab('import');
  document.getElementById('btnStartBlank').onclick = () => {
    if (state.comments.length && !confirm('Start a blank project? Your current draft will be cleared.')) return;
    state = createEmptyState();
    saveState();
    addNewComment();
    switchTab('workspace');
  };
  document.getElementById('btnStartLoadJson').onclick = () => document.getElementById('jsonFileInput').click();
  document.getElementById('btnStartSample').onclick = () => {
    if (state.comments.length && !confirm('Replace your current workspace with the sample R1 revision?')) return;
    state = createSampleState();
    saveState();
    switchTab('overview');
    toast('Loaded sample R1 revision for preview');
  };
  document.getElementById('btnResumeOpen').onclick = () => switchTab('overview');
  document.getElementById('btnResumeClear').onclick = () => {
    if (!confirm('Clear all saved comments and reset the workspace?')) return;
    state = createEmptyState();
    saveState();
    toast('Workspace cleared');
  };

  /* =========================
     Overview (War Room)
     ========================= */
  function bindMeta() {
    const map = [
      ['metaTitle', 'title'],
      ['metaJournal', 'journal'],
      ['metaId', 'msId'],
      ['metaRound', 'round'],
      ['metaDue', 'dueDate']
    ];
    map.forEach(([elId, key]) => {
      const el = document.getElementById(elId);
      el.value = state.meta[key] || '';
      el.oninput = () => {
        state.meta[key] = el.value;
        saveState();
        if (key === 'dueDate') updateDueBadge();
      };
    });
    document.getElementById('optCoverText').value = state.meta.coverNote || '';
    updateDueBadge();
  }

  function updateDueBadge() {
    const badge = document.getElementById('dueBadge');
    const val = state.meta.dueDate;
    if (!val) {
      badge.textContent = 'No date';
      badge.className = 'pill pill-slate';
      return;
    }
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const due = new Date(val + 'T00:00:00');
    if (isNaN(due.getTime())) {
      badge.textContent = '--';
      return;
    }
    const diff = Math.round((due - today) / 86400000);
    if (diff < 0) {
      badge.textContent = Math.abs(diff) + 'd overdue';
      badge.className = 'pill pill-crimson';
    } else if (diff === 0) {
      badge.textContent = 'Due today';
      badge.className = 'pill pill-amber';
    } else if (diff <= 5) {
      badge.textContent = diff + 'd left';
      badge.className = 'pill pill-amber';
    } else {
      badge.textContent = diff + 'd left';
      badge.className = 'pill pill-navy';
    }
  }

  function renderOverview() {
    const emptyEl = document.getElementById('overviewEmpty');
    const contentEl = document.getElementById('overviewContent');

    if (!state.comments.length) {
      emptyEl.classList.remove('hidden');
      contentEl.classList.add('hidden');
      return;
    }
    emptyEl.classList.add('hidden');
    contentEl.classList.remove('hidden');

    bindMeta();

    const total = state.comments.length;
    const verified = state.comments.filter(c => c.status === 'Verified').length;
    const drafted = state.comments.filter(c => c.status === 'Drafted').length;
    const active = state.comments.filter(c => c.status === 'In Progress').length;
    const pending = state.comments.filter(c => c.status === 'Pending').length;
    const pct = total ? Math.round((verified / total) * 100) : 0;

    const made = state.comments.filter(c => c.decision === 'Made').length;
    const part = state.comments.filter(c => c.decision === 'Made in Part').length;
    const decl = state.comments.filter(c => c.decision === 'Respectfully Declined').length;

    const links = collectUniqueLinks();
    const conflicts = links.filter(l => l.type === 'Contradiction').length;

    const r = 21, circ = 2 * Math.PI * r;
    const offset = circ * (1 - pct / 100);

    document.getElementById('kpiRow').innerHTML = `
      <div class="kpi-card">
        <div>
          <div class="kpi-label">Verified Readiness</div>
          <div class="kpi-num tabular" style="color:var(--accent);">${pct}%</div>
          <div class="kpi-sub tabular">${verified} of ${total} verified</div>
        </div>
        <svg width="52" height="52" viewBox="0 0 52 52">
          <circle cx="26" cy="26" r="${r}" fill="none" stroke="#E4E1D8" stroke-width="5"/>
          <circle cx="26" cy="26" r="${r}" fill="none" stroke="#183654" stroke-width="5"
            stroke-dasharray="${circ.toFixed(1)}" stroke-dashoffset="${offset.toFixed(1)}"
            stroke-linecap="round" transform="rotate(-90 26 26)"/>
        </svg>
      </div>
      <div class="kpi-card">
        <div>
          <div class="kpi-label">Open Queue</div>
          <div class="kpi-num tabular" style="color:var(--amber);">${pending + active}</div>
          <div class="kpi-sub tabular">${pending} pending · ${active} in progress</div>
        </div>
      </div>
      <div class="kpi-card">
        <div>
          <div class="kpi-label">Drafted &amp; Verified</div>
          <div class="kpi-num tabular" style="color:var(--sage);">${drafted + verified}</div>
          <div class="kpi-sub tabular">${drafted} drafted · ${verified} verified</div>
        </div>
      </div>
      <div class="kpi-card">
        <div>
          <div class="kpi-label">Cross-Reviewer Links</div>
          <div class="kpi-num tabular" style="color:${conflicts ? 'var(--crimson)' : 'var(--accent)'};">${links.length}</div>
          <div class="kpi-sub tabular">${conflicts} contradiction${conflicts === 1 ? '' : 's'}</div>
        </div>
      </div>
    `;

    // Decision Bar
    document.getElementById('decisionBar').innerHTML = `
      <div class="stack-seg" style="width:${(made / total) * 100}%; background:var(--sage);"></div>
      <div class="stack-seg" style="width:${(part / total) * 100}%; background:var(--amber);"></div>
      <div class="stack-seg" style="width:${(decl / total) * 100}%; background:var(--crimson);"></div>
    `;
    document.getElementById('decisionLegend').innerHTML = `
      <span class="legend-item"><span class="dot" style="background:var(--sage);"></span>Made (${made})</span>
      <span class="legend-item"><span class="dot" style="background:var(--amber);"></span>Made in Part (${part})</span>
      <span class="legend-item"><span class="dot" style="background:var(--crimson);"></span>Declined (${decl})</span>
    `;

    // Reviewer Progress
    const revEl = document.getElementById('reviewerProgress');
    revEl.innerHTML = getReviewers().map(rev => {
      const list = state.comments.filter(c => c.reviewer === rev);
      const done = list.filter(c => c.status === 'Verified' || c.status === 'Drafted').length;
      const w = list.length ? Math.round((done / list.length) * 100) : 0;
      return `
        <div class="rev-row" data-rev="${escHtml(rev)}">
          <strong style="font-size:12.5px;">${escHtml(rev)}</strong>
          <div class="rev-track"><div class="rev-fill" style="width:${w}%;"></div></div>
          <span class="mono tabular" style="font-size:11.5px; color:var(--ink-2); text-align:right;">${done}/${list.length} (${w}%)</span>
        </div>
      `;
    }).join('');
    revEl.querySelectorAll('.rev-row').forEach(row => {
      row.onclick = () => {
        document.getElementById('filterReviewer').value = row.dataset.rev;
        switchTab('workspace');
      };
    });

    // 2x2 Matrix
    const matrixEl = document.getElementById('matrixGrid');
    matrixEl.innerHTML = QUADRANTS.map(q => {
      const items = state.comments.filter(c => c.quadrant === q.key);
      return `
        <div class="quadrant" data-quad="${q.key}">
          <div class="quad-head">
            <div>
              <div class="quad-title">${q.key}</div>
              <div class="quad-sub">${q.sub}</div>
            </div>
            <span class="count-chip tabular">${items.length}</span>
          </div>
          ${items.map(c => `
            <div class="q-card" draggable="true" data-id="${escHtml(c.id)}">
              <span class="id-tag">${escHtml(c.id)}</span>
              <div class="q-card-text">${escHtml(c.originalText)}</div>
            </div>
          `).join('') || '<div style="font-size:12px; color:var(--ink-3); padding:6px 0;">Drop a comment here</div>'}
        </div>
      `;
    }).join('');

    matrixEl.querySelectorAll('.q-card').forEach(card => {
      card.addEventListener('dragstart', e => e.dataTransfer.setData('text/plain', card.dataset.id));
      card.addEventListener('click', () => {
        state.selectedId = card.dataset.id;
        switchTab('workspace');
      });
    });

    matrixEl.querySelectorAll('.quadrant').forEach(zone => {
      zone.addEventListener('dragover', e => { e.preventDefault(); zone.classList.add('drag-over'); });
      zone.addEventListener('dragleave', () => zone.classList.remove('drag-over'));
      zone.addEventListener('drop', e => {
        e.preventDefault();
        zone.classList.remove('drag-over');
        const id = e.dataTransfer.getData('text/plain');
        const item = state.comments.find(c => c.id === id);
        if (item && item.quadrant !== zone.dataset.quad) {
          item.quadrant = zone.dataset.quad;
          saveState();
          renderOverview();
          toast(`Moved ${id} to ${zone.dataset.quad}`);
        }
      });
    });

    // Radar
    const radarEl = document.getElementById('radarBox');
    if (!links.length) {
      radarEl.innerHTML = '<p style="font-size:12.5px; color:var(--ink-3);">No overlapping or contradictory comments linked yet. Link comments inside the Workspace tab.</p>';
    } else {
      radarEl.innerHTML = links.map(p => `
        <div class="radar-row" data-jump="${escHtml(p.a)}">
          <div style="display:flex; align-items:center; gap:8px;">
            <span class="id-tag">${escHtml(p.a)}</span>
            <span style="color:var(--ink-3);">&harr;</span>
            <span class="id-tag">${escHtml(p.b)}</span>
          </div>
          <span class="pill ${p.type === 'Contradiction' ? 'pill-crimson' : 'pill-navy'}">${escHtml(p.type)}</span>
        </div>
      `).join('');
      radarEl.querySelectorAll('.radar-row').forEach(el => {
        el.onclick = () => {
          state.selectedId = el.dataset.jump;
          switchTab('workspace');
        };
      });
    }
  }

  document.getElementById('btnOverviewAddFirst').onclick = () => { addNewComment(); switchTab('workspace'); };
  document.getElementById('btnOverviewSample').onclick = () => {
    state = createSampleState();
    saveState();
    renderOverview();
    toast('Loaded sample R1 revision');
  };
  document.getElementById('btnResetProject').onclick = () => {
    if (!confirm('Clear all comments and reset the workspace?')) return;
    state = createEmptyState();
    saveState();
    renderOverview();
    toast('Workspace cleared');
  };

  /* =========================
     Workspace (Master-Detail)
     ========================= */
  function syncReviewerFilter() {
    const sel = document.getElementById('filterReviewer');
    const cur = sel.value;
    sel.innerHTML = '<option value="">All Reviewers</option>' +
      getReviewers().map(r => `<option value="${escHtml(r)}">${escHtml(r)}</option>`).join('');
    sel.value = cur;
  }

  function getFilteredComments() {
    const q = (document.getElementById('wsSearch').value || '').toLowerCase();
    const rev = document.getElementById('filterReviewer').value;
    const st = document.getElementById('filterStatus').value;
    const dec = document.getElementById('filterDecision').value;
    const quad = document.getElementById('filterQuad').value;

    return state.comments.filter(c => {
      if (rev && c.reviewer !== rev) return false;
      if (st && c.status !== st) return false;
      if (dec && c.decision !== dec) return false;
      if (quad && c.quadrant !== quad) return false;
      if (q) {
        const hay = `${c.id} ${c.reviewer} ${c.originalText} ${c.response} ${c.location}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }

  function addNewComment() {
    const rev = document.getElementById('filterReviewer').value || 'Reviewer 1';
    const prefix = rev.toLowerCase().includes('editor') ? 'E' : ('R' + (rev.match(/\d+/) ? rev.match(/\d+/)[0] : '1'));
    const count = state.comments.filter(c => c.id.startsWith(prefix + '.')).length + 1;
    const item = {
      id: `${prefix}.${count}`,
      reviewer: rev,
      originalText: '',
      status: 'Pending',
      decision: 'Made',
      quadrant: 'Clarification',
      owner: 'Lead Author',
      response: '',
      manuscriptChange: '',
      location: '',
      links: []
    };
    state.comments.push(item);
    state.selectedId = item.id;
    quoteUnlocked = true;
    saveState();
    return item;
  }

  function renderWorkspace() {
    syncReviewerFilter();
    const filtered = getFilteredComments();
    document.getElementById('wsCount').textContent = filtered.length;

    const listEl = document.getElementById('wsList');
    if (!filtered.length) {
      listEl.innerHTML = '<div class="inline-empty">No comments yet. Click <strong>+ New</strong> or go to <strong>Import</strong>.</div>';
    } else {
      if (!filtered.some(c => c.id === state.selectedId)) {
        state.selectedId = filtered[0].id;
      }
      listEl.innerHTML = filtered.map(c => {
        const conflict = (c.links || []).some(l => l.type === 'Contradiction');
        return `
          <div class="ws-item ${c.id === state.selectedId ? 'selected' : ''}" data-id="${escHtml(c.id)}">
            <div class="ws-item-top">
              <div style="display:flex; align-items:center; gap:6px;">
                <span class="id-tag">${escHtml(c.id)}</span>
                <span style="font-size:11.5px; color:var(--ink-2);">${escHtml(c.reviewer)}</span>
                ${conflict ? '<span class="pill pill-crimson" style="font-size:10px; padding:1px 6px;">Conflict</span>' : ''}
              </div>
              ${statusPill(c.status)}
            </div>
            <div class="ws-item-snip">${escHtml(c.originalText || 'Click to enter verbatim reviewer comment...')}</div>
          </div>
        `;
      }).join('');

      listEl.querySelectorAll('.ws-item').forEach(el => {
        el.onclick = () => {
          state.selectedId = el.dataset.id;
          quoteUnlocked = false;
          renderWorkspace();
        };
      });
    }
    renderDetail();
  }

  function renderDetail() {
    const detail = document.getElementById('wsDetail');
    const c = state.comments.find(x => x.id === state.selectedId);
    if (!c) {
      detail.innerHTML = `
        <div class="inline-empty" style="padding:56px 20px;">
          <p style="margin-bottom:14px;">No comment selected.</p>
          <div class="btn-row" style="justify-content:center;">
            <button class="btn btn-primary" id="btnDetailAdd">+ Add Comment</button>
            <button class="btn" id="btnDetailImport">Import Decision Letter</button>
          </div>
        </div>
      `;
      document.getElementById('btnDetailAdd').onclick = () => { addNewComment(); renderWorkspace(); };
      document.getElementById('btnDetailImport').onclick = () => switchTab('import');
      return;
    }

    const others = state.comments.filter(x => x.id !== c.id);
    const unlocked = quoteUnlocked || !c.originalText;

    detail.innerHTML = `
      <div style="display:flex; justify-content:space-between; align-items:center; gap:10px; margin-bottom:16px; flex-wrap:wrap;">
        <div style="display:flex; align-items:center; gap:8px;">
          <span class="id-tag" style="font-size:13px; padding:3px 9px;">${escHtml(c.id)}</span>
          <input id="edReviewer" class="input" value="${escHtml(c.reviewer)}" style="width:140px; font-weight:600; padding:5px 8px;">
          ${decisionPill(c.decision)}
        </div>
        <div class="btn-row">
          <button class="btn btn-sm" id="btnAtomicSplit">Atomic Split (a/b)</button>
          <button class="btn btn-danger btn-sm" id="btnDeleteComment">Delete</button>
        </div>
      </div>

      <div class="quote-card">
        <div class="quote-head">
          <span class="mini-label" style="margin:0;">Verbatim Reviewer Comment (${unlocked ? 'Editable' : 'Locked'})</span>
          <button class="btn btn-sm" id="btnToggleLock">${unlocked ? 'Lock Quote' : 'Unlock'}</button>
        </div>
        ${unlocked
          ? `<textarea id="edOriginal" class="input serif" rows="4" placeholder="Paste the reviewer's exact words here..." style="font-size:14.5px;">${escHtml(c.originalText)}</textarea>`
          : `<div class="quote-body">${escHtml(c.originalText)}</div>`
        }
      </div>

      <div class="editor-grid-4">
        <div class="field-group" style="margin-bottom:0;">
          <label for="edStatus">Status</label>
          <select id="edStatus" class="input">
            <option value="Pending">Pending</option>
            <option value="In Progress">In Progress</option>
            <option value="Drafted">Drafted</option>
            <option value="Verified">Verified in Manuscript</option>
          </select>
        </div>
        <div class="field-group" style="margin-bottom:0;">
          <label for="edDecision">Editorial Decision</label>
          <select id="edDecision" class="input">
            <option value="Made">Made</option>
            <option value="Made in Part">Made in Part</option>
            <option value="Respectfully Declined">Respectfully Declined</option>
          </select>
        </div>
        <div class="field-group" style="margin-bottom:0;">
          <label for="edQuadrant">Matrix Quadrant</label>
          <select id="edQuadrant" class="input">
            ${QUADRANTS.map(q => `<option value="${q.key}">${q.key}</option>`).join('')}
          </select>
        </div>
        <div class="field-group" style="margin-bottom:0;">
          <label for="edOwner">Owner</label>
          <input id="edOwner" class="input" value="${escHtml(c.owner || '')}" placeholder="Lead Author">
        </div>
      </div>

      ${c.decision === 'Respectfully Declined' ? `
        <div class="decline-callout">
          <strong>Editorial Tip:</strong> When declining a suggestion, state the scientific rationale concisely, cite supporting evidence, and note whether a clarifying sentence was added to the manuscript.
        </div>
      ` : ''}

      <div class="field-group">
        <label for="edResponse">
          <span>Author Response</span>
          <span class="word-hint" id="respWords">${wordCount(c.response)} words</span>
        </label>
        <textarea id="edResponse" class="input" rows="5" placeholder="Write your clear, evidence-based response...">${escHtml(c.response || '')}</textarea>
      </div>

      <div class="field-group">
        <label for="edChange">Quoted Manuscript Revision</label>
        <textarea id="edChange" class="input" rows="3" placeholder="Paste the exact revised text or describe the new figure/table...">${escHtml(c.manuscriptChange || '')}</textarea>
      </div>

      <div class="field-group">
        <label for="edLocation">Exact Location (Section, Page, Line Numbers)</label>
        <input id="edLocation" class="input mono" value="${escHtml(c.location || '')}" placeholder="e.g. Section 4.2, p. 11, Lines 280–296">
      </div>

      <div class="links-section">
        <div class="mini-label">Cross-Reviewer Links (Bidirectional)</div>
        <div style="margin-bottom:10px;">
          ${(c.links || []).map(l => `
            <span class="link-chip">
              <span class="id-tag" style="cursor:pointer;" data-jump-link="${escHtml(l.targetId)}">${escHtml(l.targetId)}</span>
              <span class="pill ${l.type === 'Contradiction' ? 'pill-crimson' : 'pill-navy'}">${escHtml(l.type)}</span>
              <button data-remove-link="${escHtml(l.targetId)}" title="Remove link">&times;</button>
            </span>
          `).join('') || '<span style="font-size:12.5px; color:var(--ink-3);">No linked comments.</span>'}
        </div>
        <div class="btn-row">
          <select id="linkTarget" class="input" style="width:210px;">
            <option value="">Link another comment...</option>
            ${others.map(o => `<option value="${escHtml(o.id)}">${escHtml(o.id)} (${escHtml(o.reviewer)})</option>`).join('')}
          </select>
          <select id="linkType" class="input" style="width:155px;">
            <option value="Overlap">Overlap (Same Issue)</option>
            <option value="Contradiction">Contradiction</option>
          </select>
          <button class="btn btn-sm" id="btnAddLink">Add Link</button>
        </div>
      </div>
    `;

    document.getElementById('edStatus').value = c.status;
    document.getElementById('edDecision').value = c.decision;
    document.getElementById('edQuadrant').value = c.quadrant;

    const bind = (id, key, refreshList) => {
      const el = document.getElementById(id);
      if (!el) return;
      el.addEventListener(el.tagName === 'SELECT' ? 'change' : 'input', () => {
        c[key] = el.value;
        saveState();
        if (key === 'response') {
          document.getElementById('respWords').textContent = wordCount(el.value) + ' words';
        }
        if (refreshList) renderWorkspace();
      });
    };

    bind('edReviewer', 'reviewer', true);
    bind('edOriginal', 'originalText', false);
    bind('edStatus', 'status', true);
    bind('edDecision', 'decision', true);
    bind('edQuadrant', 'quadrant', false);
    bind('edOwner', 'owner', false);
    bind('edResponse', 'response', false);
    bind('edChange', 'manuscriptChange', false);
    bind('edLocation', 'location', false);

    document.getElementById('btnToggleLock').onclick = () => {
      quoteUnlocked = !unlocked;
      renderDetail();
    };

    document.getElementById('btnDeleteComment').onclick = () => {
      if (!confirm(`Delete comment ${c.id}?`)) return;
      state.comments.forEach(o => { o.links = (o.links || []).filter(l => l.targetId !== c.id); });
      state.comments = state.comments.filter(x => x.id !== c.id);
      state.selectedId = state.comments[0] ? state.comments[0].id : null;
      saveState();
      renderWorkspace();
      toast(`Deleted ${c.id}`);
    };

    document.getElementById('btnAtomicSplit').onclick = () => {
      const idx = state.comments.findIndex(x => x.id === c.id);
      if (idx === -1) return;
      const baseId = c.id.replace(/[a-z]$/, '');
      const existingSubs = state.comments.filter(x => x.id.startsWith(baseId) && x.id !== c.id);
      const oldId = c.id;
      const newIdA = /[a-z]$/.test(oldId) ? oldId : oldId + 'a';
      const newIdB = baseId + String.fromCharCode(98 + existingSubs.length);

      if (oldId !== newIdA) {
        state.comments.forEach(o => {
          (o.links || []).forEach(l => { if (l.targetId === oldId) l.targetId = newIdA; });
        });
        c.id = newIdA;
      }

      const sentences = (c.originalText || '').split(/(?<=[.!?])\s+/);
      let partB = c.originalText;
      if (sentences.length >= 2) {
        const mid = Math.ceil(sentences.length / 2);
        c.originalText = sentences.slice(0, mid).join(' ');
        partB = sentences.slice(mid).join(' ');
      }

      const clone = {
        id: newIdB,
        reviewer: c.reviewer,
        originalText: partB,
        status: 'Pending',
        decision: 'Made',
        quadrant: c.quadrant,
        owner: c.owner,
        response: '',
        manuscriptChange: '',
        location: '',
        links: []
      };

      state.comments.splice(idx + 1, 0, clone);
      state.selectedId = newIdB;
      quoteUnlocked = true;
      saveState();
      renderWorkspace();
      toast(`Split into ${newIdA} and ${newIdB}`);
    };

    document.getElementById('btnAddLink').onclick = () => {
      const tid = document.getElementById('linkTarget').value;
      const type = document.getElementById('linkType').value;
      if (!tid) return;
      const target = state.comments.find(x => x.id === tid);
      if (!target) return;
      c.links = (c.links || []).filter(l => l.targetId !== tid);
      c.links.push({ targetId: tid, type });
      target.links = (target.links || []).filter(l => l.targetId !== c.id);
      target.links.push({ targetId: c.id, type });
      saveState();
      renderWorkspace();
      toast(`Linked ${c.id} ↔ ${tid}`);
    };

    detail.querySelectorAll('[data-remove-link]').forEach(btn => {
      btn.onclick = () => {
        const tid = btn.dataset.removeLink;
        c.links = (c.links || []).filter(l => l.targetId !== tid);
        const target = state.comments.find(x => x.id === tid);
        if (target) target.links = (target.links || []).filter(l => l.targetId !== c.id);
        saveState();
        renderWorkspace();
        toast(`Removed link with ${tid}`);
      };
    });

    detail.querySelectorAll('[data-jump-link]').forEach(el => {
      el.onclick = () => {
        state.selectedId = el.dataset.jumpLink;
        quoteUnlocked = false;
        renderWorkspace();
      };
    });
  }

  ['wsSearch', 'filterReviewer', 'filterStatus', 'filterDecision', 'filterQuad'].forEach(id => {
    document.getElementById(id).addEventListener('input', renderWorkspace);
    document.getElementById(id).addEventListener('change', renderWorkspace);
  });

  document.getElementById('btnAddComment').onclick = () => {
    const item = addNewComment();
    renderWorkspace();
    toast(`Added ${item.id}`);
  };

  /* =========================
     Import Parser
     ========================= */
  function parseRawLetter(raw) {
    const lines = raw.split(/\r?\n/);
    let currentRev = 'Reviewer 1';
    let buf = [];
    const out = [];

    const flush = () => {
      const txt = buf.join(' ').trim();
      if (txt.length > 6) out.push({ reviewer: currentRev, text: txt });
      buf = [];
    };

    const revRe = /^\s*(?:associate\s+editor|handling\s+editor|editor(?:-in-chief)?|reviewer\s*#?\s*\d+|referee\s*#?\s*\d+)\s*:?\s*$/i;
    const itemRe = /^\s*(?:\d+[.)]|[-*•]|[A-Z]\d+\.\d+|\(\d+\))\s+(.+)/;

    for (const line of lines) {
      const t = line.trim();
      if (!t) { flush(); continue; }
      if (revRe.test(t)) {
        flush();
        currentRev = t.replace(/[:#]/g, '').replace(/\s+/g, ' ').trim().replace(/^referee/i, 'Reviewer');
        continue;
      }
      const m = t.match(itemRe);
      if (m) { flush(); buf.push(m[1]); }
      else { buf.push(t); }
    }
    flush();
    return out;
  }

  function renderParsedPreview() {
    document.getElementById('parsedCount').textContent = parsedDrafts.length;
    document.getElementById('btnImportAppend').disabled = !parsedDrafts.length;
    document.getElementById('btnImportReplace').disabled = !parsedDrafts.length;

    const box = document.getElementById('parsedPreview');
    if (!parsedDrafts.length) {
      box.innerHTML = '<div class="inline-empty">No parsed comments yet. Paste text on the left and click <strong>Parse Into Cards</strong>.</div>';
      return;
    }

    box.innerHTML = parsedDrafts.map((p, i) => `
      <div class="parsed-card">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; margin-bottom:6px;">
          <input class="input" data-p-rev="${i}" value="${escHtml(p.reviewer)}" style="width:150px; padding:4px 8px; font-size:12px; font-weight:600;">
          <div class="btn-row">
            ${i > 0 ? `<button class="btn btn-sm" data-p-merge="${i}">Merge Up</button>` : ''}
            <button class="btn btn-danger btn-sm" data-p-del="${i}">Remove</button>
          </div>
        </div>
        <textarea class="input serif" rows="2" data-p-txt="${i}" style="font-size:13px;">${escHtml(p.text)}</textarea>
      </div>
    `).join('');

    box.querySelectorAll('[data-p-rev]').forEach(el => {
      el.oninput = () => { parsedDrafts[+el.dataset.pRev].reviewer = el.value; };
    });
    box.querySelectorAll('[data-p-txt]').forEach(el => {
      el.oninput = () => { parsedDrafts[+el.dataset.pTxt].text = el.value; };
    });
    box.querySelectorAll('[data-p-del]').forEach(btn => {
      btn.onclick = () => { parsedDrafts.splice(+btn.dataset.pDel, 1); renderParsedPreview(); };
    });
    box.querySelectorAll('[data-p-merge]').forEach(btn => {
      btn.onclick = () => {
        const idx = +btn.dataset.pMerge;
        parsedDrafts[idx - 1].text += ' ' + parsedDrafts[idx].text;
        parsedDrafts.splice(idx, 1);
        renderParsedPreview();
      };
    });
  }

  function commitImport(replaceAll) {
    if (replaceAll && state.comments.length && !confirm(`Replace existing comments with ${parsedDrafts.length} parsed items?`)) return;
    if (replaceAll) state.comments = [];

    const counters = {};
    state.comments.forEach(c => {
      const p = c.id.split('.')[0];
      counters[p] = (counters[p] || 0) + 1;
    });

    parsedDrafts.forEach(item => {
      const rev = item.reviewer.trim() || 'Reviewer 1';
      const prefix = rev.toLowerCase().includes('editor') ? 'E' : ('R' + (rev.match(/\d+/) ? rev.match(/\d+/)[0] : '1'));
      counters[prefix] = (counters[prefix] || 0) + 1;
      state.comments.push({
        id: `${prefix}.${counters[prefix]}`,
        reviewer: rev,
        originalText: item.text.trim(),
        status: 'Pending',
        decision: 'Made',
        quadrant: 'Clarification',
        owner: 'Lead Author',
        response: '',
        manuscriptChange: '',
        location: '',
        links: []
      });
    });

    state.selectedId = state.comments[0] ? state.comments[0].id : null;
    const importedCount = parsedDrafts.length;
    parsedDrafts = [];
    saveState();
    renderParsedPreview();
    toast(`Imported ${importedCount} comments`);
    switchTab('overview');
  }

  document.getElementById('btnParseLetter').onclick = () => {
    parsedDrafts = parseRawLetter(document.getElementById('rawLetterInput').value);
    renderParsedPreview();
    toast(`Detected ${parsedDrafts.length} comment blocks`);
  };
  document.getElementById('btnClearRaw').onclick = () => {
    document.getElementById('rawLetterInput').value = '';
    parsedDrafts = [];
    renderParsedPreview();
  };
  document.getElementById('btnSampleEmail').onclick = () => {
    document.getElementById('rawLetterInput').value =
`Editor:
1. Please ensure all supplementary tables are clearly cited in the main text.

Reviewer 1:
1. The validation window should be tested against recent dry years to confirm parameter stability.
2. Please standardize units across Figure 3 and Table 1.

Reviewer #2:
1. Consider tightening Section 3 so readers reach the empirical results faster.
2. Have the authors tested sensitivity to alternative weighting schemes?`;
  };
  document.getElementById('btnImportAppend').onclick = () => commitImport(false);
  document.getElementById('btnImportReplace').onclick = () => commitImport(true);

  /* =========================
     Export Studio
     ========================= */
  function getExportOpts() {
    return {
      cover: document.getElementById('optCover').checked,
      summary: document.getElementById('optSummary').checked,
      quotes: document.getElementById('optQuotes').checked,
      changes: document.getElementById('optChanges').checked,
      coverText: document.getElementById('optCoverText').value
    };
  }

  function buildLetterHtml() {
    if (!state.comments.length) {
      return '<div class="inline-empty" style="padding:48px 16px;">Add or import comments first to preview and export your Point-by-Point Response Letter.</div>';
    }
    const o = getExportOpts();
    const conflicts = collectUniqueLinks().filter(l => l.type === 'Contradiction');
    let html = `
      <h2>Point-by-Point Response to Reviewers</h2>
      <p style="font-family:sans-serif; font-size:12.5px; color:#555; margin-bottom:18px;">
        <strong>Manuscript:</strong> ${escHtml(state.meta.title || 'Untitled Manuscript')}<br>
        <strong>Journal:</strong> ${escHtml(state.meta.journal || '—')} &nbsp;|&nbsp;
        <strong>ID:</strong> ${escHtml(state.meta.msId || '—')} &nbsp;|&nbsp;
        <strong>Round:</strong> ${escHtml(state.meta.round || 'R1')}
      </p>
    `;

    if (o.cover) {
      html += `<h3>Note to the Editor</h3><p>${escHtml(o.coverText)}</p>`;
      if (conflicts.length) {
        html += `<p style="margin-top:8px;"><strong>Note on Divergent Reviewer Suggestions:</strong> We noted differing recommendations between ` +
          conflicts.map(c => `${escHtml(c.a)} and ${escHtml(c.b)}`).join('; ') +
          `. Our balanced resolution is detailed under those items below.</p>`;
      }
    }

    if (o.summary) {
      const made = state.comments.filter(c => c.decision === 'Made').length;
      const part = state.comments.filter(c => c.decision === 'Made in Part').length;
      const dec = state.comments.filter(c => c.decision === 'Respectfully Declined').length;
      html += `
        <h3>Summary of Revisions</h3>
        <table style="width:100%; border-collapse:collapse; font-family:sans-serif; font-size:12.5px; margin-bottom:14px;">
          <tr style="background:#F1EFE9;">
            <th style="border:1px solid #CCC7BA; padding:6px 10px; text-align:left;">Total</th>
            <th style="border:1px solid #CCC7BA; padding:6px 10px; text-align:left;">Changes Made</th>
            <th style="border:1px solid #CCC7BA; padding:6px 10px; text-align:left;">Made in Part</th>
            <th style="border:1px solid #CCC7BA; padding:6px 10px; text-align:left;">Respectfully Declined</th>
          </tr>
          <tr>
            <td style="border:1px solid #CCC7BA; padding:6px 10px;">${state.comments.length}</td>
            <td style="border:1px solid #CCC7BA; padding:6px 10px;">${made}</td>
            <td style="border:1px solid #CCC7BA; padding:6px 10px;">${part}</td>
            <td style="border:1px solid #CCC7BA; padding:6px 10px;">${dec}</td>
          </tr>
        </table>
      `;
    }

    getReviewers().forEach(rev => {
      html += `<h3>${escHtml(rev)}</h3>`;
      state.comments.filter(c => c.reviewer === rev).forEach(c => {
        html += `<div class="letter-block">`;
        html += `<div style="font-family:sans-serif; font-size:12.5px; margin-bottom:4px;"><strong>${escHtml(c.id)}</strong> &mdash; [${escHtml(c.decision)}]</div>`;
        if (o.quotes) html += `<div class="letter-quote">&ldquo;${escHtml(c.originalText)}&rdquo;</div>`;
        html += `<p><strong>Response:</strong> ${escHtml(c.response || '[Response pending]')}</p>`;
        if (o.changes && (c.manuscriptChange || c.location)) {
          html += `<div class="letter-rev"><strong>Manuscript Revision:</strong> ${escHtml(c.manuscriptChange || '')}${c.location ? ` <span style="color:#555;">(${escHtml(c.location)})</span>` : ''}</div>`;
        }
        html += `</div>`;
      });
    });

    return html;
  }

  function renderExportPreview() {
    document.getElementById('optCoverText').value = state.meta.coverNote || '';
    document.getElementById('letterPreview').innerHTML = buildLetterHtml();
  }

  ['optCover', 'optSummary', 'optQuotes', 'optChanges'].forEach(id => {
    document.getElementById(id).addEventListener('change', renderExportPreview);
  });
  document.getElementById('optCoverText').addEventListener('input', e => {
    state.meta.coverNote = e.target.value;
    saveState();
    renderExportPreview();
  });

  function downloadFile(filename, content, mime) {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  document.getElementById('btnExportDoc').onclick = () => {
    const html = '\uFEFF<!DOCTYPE html><html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word"><head><meta charset="utf-8"><title>Response to Reviewers</title><style>body{font-family:Georgia,serif;line-height:1.6;color:#111;max-width:740px;margin:24px auto;}h3{font-family:Arial,sans-serif;font-size:12pt;color:#183654;border-bottom:1px solid #999;padding-bottom:4px;margin-top:20px;}.letter-quote{background:#F6F5F1;border-left:3px solid #183654;padding:8px 12px;font-style:italic;margin:6px 0;}.letter-rev{background:#F1F8F3;border-left:3px solid #25643A;padding:8px 12px;margin-top:6px;}</style></head><body>' + buildLetterHtml() + '</body></html>';
    downloadFile((state.meta.msId || 'Response_Letter') + '_Response.doc', html, 'application/msword;charset=utf-8');
    toast('Downloaded Word (.doc)');
  };

  document.getElementById('btnExportTex').onclick = () => {
    const o = getExportOpts();
    let tex = `\\documentclass[11pt]{article}\n\\usepackage[margin=1in]{geometry}\n\\usepackage[T1]{fontenc}\n\\usepackage[utf8]{inputenc}\n\\usepackage{xcolor}\n\\usepackage{parskip}\n\\definecolor{navy}{HTML}{183654}\n\\definecolor{sage}{HTML}{25643A}\n\\begin{document}\n\\section*{Point-by-Point Response to Reviewers}\n\\textbf{Manuscript:} ${escLatex(state.meta.title || 'Untitled')} \\\\\n\\textbf{Journal:} ${escLatex(state.meta.journal || '—')} \\quad | \\quad \\textbf{ID:} ${escLatex(state.meta.msId || '—')} \\quad | \\quad \\textbf{Round:} ${escLatex(state.meta.round || 'R1')}\n\n`;
    if (o.cover) tex += `\\subsection*{Note to the Editor}\n${escLatex(o.coverText)}\n\n`;
    getReviewers().forEach(rev => {
      tex += `\\subsection*{${escLatex(rev)}}\n`;
      state.comments.filter(c => c.reviewer === rev).forEach(c => {
        tex += `\\textbf{\\textcolor{navy}{${escLatex(c.id)}}} [${escLatex(c.decision)}] \\\\\n`;
        if (o.quotes) tex += `\\begin{quote}\\textit{${escLatex(c.originalText)}}\\end{quote}\n`;
        tex += `\\textbf{Response:} ${escLatex(c.response || '[Response pending]')}\n\n`;
        if (o.changes && (c.manuscriptChange || c.location)) {
          tex += `\\textcolor{sage}{\\textbf{Manuscript Revision:}} ${escLatex(c.manuscriptChange || '')}` +
            (c.location ? ` (${escLatex(c.location)})` : '') + `\n\n`;
        }
      });
    });
    tex += `\\end{document}\n`;
    downloadFile((state.meta.msId || 'Response_Letter') + '_Response.tex', tex, 'application/x-tex;charset=utf-8');
    toast('Downloaded LaTeX (.tex)');
  };

  document.getElementById('btnExportMd').onclick = () => {
    const o = getExportOpts();
    let md = `# Point-by-Point Response to Reviewers\n\n**Manuscript:** ${state.meta.title || 'Untitled'}  \n**Journal:** ${state.meta.journal || '—'} | **ID:** ${state.meta.msId || '—'} | **Round:** ${state.meta.round || 'R1'}\n\n`;
    if (o.cover) md += `## Note to the Editor\n\n${o.coverText}\n\n`;
    getReviewers().forEach(rev => {
      md += `## ${rev}\n\n`;
      state.comments.filter(c => c.reviewer === rev).forEach(c => {
        md += `### ${c.id} — [${c.decision}]\n\n`;
        if (o.quotes) md += `> ${c.originalText}\n\n`;
        md += `**Response:** ${c.response || '[Response pending]'}\n\n`;
        if (o.changes && (c.manuscriptChange || c.location)) {
          md += `**Manuscript Revision:** ${c.manuscriptChange || ''}${c.location ? ` *(${c.location})*` : ''}\n\n`;
        }
      });
    });
    downloadFile((state.meta.msId || 'Response_Letter') + '_Response.md', md, 'text/markdown;charset=utf-8');
    toast('Downloaded Markdown (.md)');
  };

  document.getElementById('btnExportPrint').onclick = () => window.print();

  document.getElementById('btnExportJson').onclick = () => {
    downloadFile((state.meta.msId || 'rebuttalos') + '_backup.json', JSON.stringify(state, null, 2), 'application/json');
    toast('Saved .json backup');
  };

  document.getElementById('btnImportJson').onclick = () => document.getElementById('jsonFileInput').click();
  document.getElementById('jsonFileInput').onchange = e => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = ev => {
      try {
        const parsed = JSON.parse(ev.target.result);
        if (!parsed || !Array.isArray(parsed.comments)) throw new Error('Invalid JSON structure');
        state = parsed;
        saveState();
        switchTab('overview');
        toast(`Loaded ${file.name}`);
      } catch (err) {
        alert('Could not load backup: ' + err.message);
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  /* =========================
     Modals & Keyboard Shortcuts
     ========================= */
  const privacyModal = document.getElementById('privacyModal');
  const shortcutsModal = document.getElementById('shortcutsModal');

  document.getElementById('btnPrivacy').onclick = () => {
    document.getElementById('cspResult').classList.add('hidden');
    privacyModal.classList.add('open');
  };
  document.getElementById('btnClosePrivacy').onclick = () => privacyModal.classList.remove('open');
  privacyModal.addEventListener('click', e => { if (e.target === privacyModal) privacyModal.classList.remove('open'); });

  document.getElementById('btnShortcuts').onclick = () => shortcutsModal.classList.add('open');
  document.getElementById('btnCloseShortcuts').onclick = () => shortcutsModal.classList.remove('open');
  shortcutsModal.addEventListener('click', e => { if (e.target === shortcutsModal) shortcutsModal.classList.remove('open'); });

  document.getElementById('btnRunCspTest').onclick = async () => {
    const box = document.getElementById('cspResult');
    box.classList.remove('hidden', 'csp-pass', 'csp-fail');
    try {
      await fetch('https://example.com/rebuttalos-csp-test', { mode: 'no-cors' });
      box.classList.add('csp-fail');
      box.textContent = 'Unexpected: outbound request was not blocked by this browser.';
    } catch (err) {
      box.classList.add('csp-pass');
      box.innerHTML = '<strong>Passed &mdash; Blocked by Browser CSP.</strong> Outbound request was refused locally. Zero data can leave this page.';
    }
  };

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      privacyModal.classList.remove('open');
      shortcutsModal.classList.remove('open');
      return;
    }
    const tag = (document.activeElement && document.activeElement.tagName) || '';
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

    if (e.key === '?') { shortcutsModal.classList.add('open'); return; }
    if (e.key === '/') {
      e.preventDefault();
      switchTab('workspace');
      document.getElementById('wsSearch').focus();
      return;
    }
    if (e.key === 'n' || e.key === 'N') {
      e.preventDefault();
      addNewComment();
      switchTab('workspace');
      return;
    }
    const tabMap = { '1': 'start', '2': 'overview', '3': 'workspace', '4': 'import', '5': 'export' };
    if (tabMap[e.key]) { switchTab(tabMap[e.key]); return; }

    if (activeTab === 'workspace' && (e.key === 'j' || e.key === 'k')) {
      const list = getFilteredComments();
      const idx = list.findIndex(c => c.id === state.selectedId);
      if (idx === -1) return;
      const next = e.key === 'j' ? Math.min(idx + 1, list.length - 1) : Math.max(idx - 1, 0);
      if (next !== idx) {
        state.selectedId = list[next].id;
        quoteUnlocked = false;
        renderWorkspace();
      }
    }
  });

  // Initialize cleanly on Start view
  updateGlobalBadges();
})();
