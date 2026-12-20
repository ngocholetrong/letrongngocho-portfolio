/**
 * ============================================================================
 * PERSONAL COMPANY PROFILE CONTROLLER (js/app.js)
 * Drives all 6 B2B Conversion Blocks from window.PORTFOLIO_DATA
 * ============================================================================
 */
(() => {
  const DATA = window.PORTFOLIO_DATA;
  if (!DATA) return;

  const ACCENT_MAP = {
    sky: {
      badge: 'bg-sky-50 dark:bg-cyan-950/60 text-sky-700 dark:text-cyan-300 border border-sky-200/80 dark:border-cyan-500/30',
      icon: 'bg-sky-50 dark:bg-cyan-950/60 text-sky-700 dark:text-cyan-300',
      dot: 'bg-sky-600 dark:bg-cyan-400',
      ring: 'hover:border-sky-500/60 dark:hover:border-cyan-400/50',
      text: 'text-sky-700 dark:text-cyan-400'
    },
    amber: {
      badge: 'bg-amber-50 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 border border-amber-200/80 dark:border-amber-500/30',
      icon: 'bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300',
      dot: 'bg-amber-600 dark:bg-amber-400',
      ring: 'hover:border-amber-500/60 dark:hover:border-amber-400/50',
      text: 'text-amber-700 dark:text-amber-400'
    },
    emerald: {
      badge: 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-200/80 dark:border-emerald-500/30',
      icon: 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300',
      dot: 'bg-emerald-600 dark:bg-emerald-400',
      ring: 'hover:border-emerald-500/60 dark:hover:border-emerald-400/50',
      text: 'text-emerald-700 dark:text-emerald-400'
    },
    indigo: {
      badge: 'bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 border border-indigo-200/80 dark:border-indigo-500/30',
      icon: 'bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300',
      dot: 'bg-indigo-600 dark:bg-indigo-400',
      ring: 'hover:border-indigo-500/60 dark:hover:border-indigo-400/50',
      text: 'text-indigo-700 dark:text-indigo-400'
    }
  };

  let currentLang = 'vi';
  let currentProjectFilter = 'all';
  let showEarlierRoles = false;
  let showAllProjects = false;
  let showAllEvents = false;
  let activeEventId = null;
  let activeSlideIndex = 0;
  let activeSlideCount = 0;
  let lastEventModalTrigger = null;
  let sliderTouchStartX = null;
  let toastTimer = null;

  function getEventImages(item) {
    if (!item) return [];
    if (Array.isArray(item.images) && item.images.length) return item.images;
    return item.image ? [item.image] : [];
  }

  function getSortedEvents() {
    return ((DATA.socialProof && DATA.socialProof.events) || [])
      .slice()
      .sort((x, y) => (y.date || '').localeCompare(x.date || ''));
  }

  function formatEventDate(dateStr) {
    const parts = (dateStr || '').split('-');
    return parts.length === 3 ? `${parts[2]}/${parts[1]}/${parts[0]}` : (dateStr || '');
  }

  function t(key) {
    return (DATA.i18n[currentLang] && DATA.i18n[currentLang][key]) || key;
  }

  function refreshIcons() {
    if (window.lucide && typeof window.lucide.createIcons === 'function') {
      window.lucide.createIcons();
    }
    document.querySelectorAll('svg.lucide').forEach((svg) => {
      if (!svg.hasAttribute('aria-label')) svg.setAttribute('aria-hidden', 'true');
    });
  }

  function showToast(message) {
    const toast = document.getElementById('toast');
    const toastText = document.getElementById('toastText');
    if (!toast || !toastText) return;
    toastText.textContent = message;
    toast.classList.remove('opacity-0', 'translate-y-2');
    toast.classList.add('opacity-100', 'translate-y-0');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.add('opacity-0', 'translate-y-2');
      toast.classList.remove('opacity-100', 'translate-y-0');
    }, 2600);
  }

  function copyText(text) {
    const onDone = () => showToast(`${t('toast_copied')} ${text}`);
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(onDone).catch(() => fallbackCopy(text, onDone));
    } else {
      fallbackCopy(text, onDone);
    }
  }

  function fallbackCopy(text, cb) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
    } catch (e) {}
    document.body.removeChild(ta);
    cb();
  }

  // Block 1 · Trust Bar
  function renderTrustBar() {
    const grid = document.getElementById('trustBarGrid');
    if (!grid || !DATA.trustBar) return;
    grid.innerHTML = DATA.trustBar
      .map((item) => {
        const tone = ACCENT_MAP[item.accent] || ACCENT_MAP.sky;
        const val = currentLang === 'en' ? item.valueEn : item.value;
        return `
          <div class="rounded-2xl bg-white/95 dark:bg-[#0D1424]/95 border border-slate-200/90 dark:border-slate-800 px-4 py-4 h-full flex flex-col justify-between shadow-sm print-card">
            <p class="text-lg xl:text-xl font-extrabold tracking-tight ${tone.text}">${val}</p>
            <p class="text-xs text-slate-600 dark:text-slate-300 mt-1.5 leading-relaxed font-medium">${item[currentLang]}</p>
          </div>
        `;
      })
      .join('');
  }

  // Block 2 · Solutions (Visual-first, low-text 3 Equal Pillars + Proposal Detail link)
  function renderSolutions() {
    const grid = document.getElementById('solutionsGrid');
    if (!grid || !DATA.solutions) return;

    grid.innerHTML = DATA.solutions
      .map((sol) => {
        const copy = sol[currentLang];
        const tone = ACCENT_MAP[sol.accent] || ACCENT_MAP.sky;
        const statsHtml = (sol.stats || [])
          .map((st) => {
            const val = currentLang === 'en' && st.valueEn ? st.valueEn : st.value;
            return `
            <div class="px-2 py-2.5 text-center min-w-0">
              <p class="text-xs sm:text-sm font-extrabold ${tone.text} truncate">${val}</p>
              <p class="text-[10px] font-medium text-slate-500 dark:text-slate-400 truncate mt-0.5">${st[currentLang]}</p>
            </div>
          `;
          })
          .join('');

        const tilesHtml = (sol.featureTiles || [])
          .map(
            (ft) => `
            <div class="flex items-center gap-2 rounded-xl bg-slate-50 dark:bg-[#060A14]/75 border border-slate-200/80 dark:border-slate-800 px-2.5 py-2 min-w-0">
              <span class="w-7 h-7 rounded-lg ${tone.icon} flex items-center justify-center shrink-0">
                <i data-lucide="${ft.icon}" class="w-3.5 h-3.5" aria-hidden="true"></i>
              </span>
              <span class="text-[11px] sm:text-xs font-semibold text-slate-700 dark:text-slate-200 leading-tight line-clamp-2">${ft[currentLang]}</span>
            </div>
          `
          )
          .join('');

        return `
          <article id="solution-card-${sol.id}" class="solution-card group flex flex-col justify-between h-full rounded-3xl bg-white dark:bg-[#0D1424] border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm ${tone.ring} transition-all duration-300 print-card">
            <div>
              <!-- Top Visual Header -->
              <a href="solution.html?id=${encodeURIComponent(sol.id)}" class="block relative aspect-[16/10] w-full overflow-hidden bg-slate-900 border-b border-slate-200/80 dark:border-slate-800">
                <img src="${sol.image}" alt="${copy.title}" loading="lazy" class="w-full h-full object-cover opacity-85 group-hover:scale-[1.04] transition-transform duration-500" />
                <div class="absolute inset-0 bg-gradient-to-t from-[#060A14] via-[#060A14]/55 to-[#060A14]/25"></div>

                <div class="absolute top-3.5 inset-x-4 flex items-center justify-between gap-2">
                  <span class="inline-flex items-center gap-1.5 text-[11px] font-bold px-2.5 py-1 rounded-full bg-slate-950/85 border border-white/20 text-cyan-300 backdrop-blur-sm">
                    <i data-lucide="${sol.icon}" class="w-3 h-3" aria-hidden="true"></i>
                    <span>${copy.tag}</span>
                  </span>
                  <span class="font-mono-code text-xs font-extrabold px-2 py-1 rounded-md bg-slate-950/80 border border-white/15 text-white">${sol.num}</span>
                </div>

                <div class="absolute bottom-3.5 inset-x-4">
                  <p class="text-[11px] font-bold uppercase tracking-wider text-cyan-300/95 mb-0.5">${copy.shortTitle} · ${sol.websiteLabel}</p>
                  <h3 class="text-base sm:text-lg font-extrabold text-white leading-snug line-clamp-2">${copy.title}</h3>
                </div>
              </a>

              <!-- Compact 3-Metric Proof Strip -->
              <div class="grid grid-cols-3 divide-x divide-slate-200/80 dark:divide-slate-800 bg-slate-50/90 dark:bg-[#080E1C] border-b border-slate-200/80 dark:border-slate-800">
                ${statsHtml}
              </div>

              <!-- Low-text Icon Body -->
              <div class="p-5 space-y-4">
                <p class="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed line-clamp-2">${copy.tagline}</p>

                <div class="grid grid-cols-2 gap-2">
                  ${tilesHtml}
                </div>

                <div class="flex items-start gap-2 rounded-xl bg-emerald-50/80 dark:bg-emerald-950/30 border border-emerald-200/80 dark:border-emerald-800/50 px-3 py-2.5">
                  <i data-lucide="check-circle-2" class="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" aria-hidden="true"></i>
                  <p class="text-[11px] sm:text-xs font-semibold text-emerald-950 dark:text-emerald-200 leading-snug">${copy.outcomeChip}</p>
                </div>
              </div>
            </div>

            <!-- Pinned Action Footer -->
            <div class="px-5 pb-5 pt-3 border-t border-slate-100 dark:border-slate-800 space-y-2 no-print">
              <a href="solution.html?id=${encodeURIComponent(sol.id)}" class="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 dark:bg-cyan-400 text-white dark:text-slate-950 hover:bg-sky-700 dark:hover:bg-cyan-300 text-xs font-extrabold transition-colors shadow-sm">
                <i data-lucide="file-text" class="w-3.5 h-3.5 shrink-0" aria-hidden="true"></i>
                <span>${t('sol_detail_btn')}</span>
                <i data-lucide="arrow-right" class="w-3.5 h-3.5 shrink-0 group-hover:translate-x-0.5 transition-transform" aria-hidden="true"></i>
              </a>
              <div class="flex items-center gap-2">
                <a href="${DATA.profile.zaloUrl}" target="_blank" rel="noopener noreferrer" class="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800/90 hover:bg-sky-50 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-100 border border-slate-200/80 dark:border-slate-700 text-xs font-bold transition-colors">
                  <i data-lucide="message-circle" class="w-3.5 h-3.5 text-sky-600 dark:text-cyan-400 shrink-0" aria-hidden="true"></i>
                  <span>${copy.ctaLabel}</span>
                </a>
                <a href="tel:${DATA.profile.phone}" class="inline-flex items-center justify-center gap-1 px-3 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition-colors shrink-0" aria-label="${t('sol_call_short')} ${DATA.profile.phoneDisplay}">
                  <i data-lucide="phone-call" class="w-3.5 h-3.5" aria-hidden="true"></i>
                  <span>${t('sol_call_short')}</span>
                </a>
                <a href="${sol.website}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center justify-center p-2 rounded-xl bg-slate-100 dark:bg-slate-800/90 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 border border-slate-200/80 dark:border-slate-700 transition-colors shrink-0" aria-label="${sol.websiteLabel}">
                  <i data-lucide="external-link" class="w-3.5 h-3.5" aria-hidden="true"></i>
                </a>
              </div>
            </div>
          </article>
        `;
      })
      .join('');
    refreshIcons();
  }

  // Block 3 · Case Studies (Flagship 6 + toggle for remaining on "All")
  function renderCaseStudies() {
    const grid = document.getElementById('caseStudiesGrid');
    const toggleWrap = document.getElementById('projectsToggleWrap');
    const toggleBtn = document.getElementById('toggleProjectsBtn');
    const toggleLabel = document.getElementById('toggleProjectsLabel');
    const toggleIcon = document.getElementById('toggleProjectsIcon');
    if (!grid || !DATA.projects) return;

    const visibleProjects = DATA.projects.filter((p) => !p.hidden);
    const allFilterBtn = document.querySelector('#projectFilters [data-filter="all"]');
    if (allFilterBtn) {
      allFilterBtn.textContent = t('case_filter_all').replace('{n}', String(visibleProjects.length));
    }

    const filtered =
      currentProjectFilter === 'all'
        ? visibleProjects
        : visibleProjects.filter((p) => p.category === currentProjectFilter);

    const isAllTab = currentProjectFilter === 'all';
    const list = isAllTab && !showAllProjects ? filtered.slice(0, 6) : filtered;

    if (toggleWrap && toggleBtn && toggleLabel) {
      const remaining = isAllTab ? filtered.length - 6 : 0;
      toggleWrap.classList.toggle('hidden', remaining <= 0);
      if (remaining > 0) {
        toggleBtn.setAttribute('aria-expanded', String(showAllProjects));
        toggleLabel.textContent = showAllProjects
          ? t('projects_show_less')
          : t('projects_show_more').replace('{n}', String(remaining));
        if (toggleIcon) {
          toggleIcon.setAttribute('data-lucide', showAllProjects ? 'chevron-up' : 'chevron-down');
        }
      }
    }

    grid.innerHTML = list
      .map((p, idx) => {
        const content = p[currentLang];
        const tone = ACCENT_MAP[p.accent] || ACCENT_MAP.sky;
        const fullSpan = list.length % 2 === 1 && idx === list.length - 1 ? 'lg:col-span-2' : '';

        return `
          <article class="${fullSpan} group rounded-3xl bg-slate-50 dark:bg-[#0D1424] border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm ${tone.ring} transition-all flex flex-col justify-between print-card">
            <div>
              <div class="aspect-[16/9] w-full overflow-hidden border-b border-slate-200/80 dark:border-slate-800 bg-slate-900 relative no-print">
                <img src="${p.image}" alt="${content.title}" loading="lazy" class="w-full h-full ${p.imgClass || 'object-cover'} group-hover:scale-[1.03] transition-transform duration-500" />
                <div class="absolute top-3 left-3 flex flex-wrap gap-1.5">
                  <span class="text-[11px] font-bold px-2.5 py-1 rounded-md bg-slate-950/85 text-white border border-white/15 backdrop-blur-sm">${p.badge}</span>
                </div>
              </div>

              <div class="p-6 pb-4">
                <p class="text-[11px] font-bold uppercase tracking-wider ${tone.text} mb-1">${p.org}</p>
                <h3 class="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-white leading-snug mb-4">${content.title}</h3>

                <div class="space-y-3">
                  <div class="rounded-xl bg-white dark:bg-[#060A14]/80 border border-slate-200/80 dark:border-slate-800 p-3.5">
                    <p class="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1">${t('case_problem_label')}</p>
                    <p class="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">${content.problem}</p>
                  </div>

                  <div class="rounded-xl bg-white dark:bg-[#060A14]/80 border border-slate-200/80 dark:border-slate-800 p-3.5">
                    <p class="text-[11px] font-bold uppercase tracking-wider text-sky-600 dark:text-cyan-400 mb-1">${t('case_solution_label')}</p>
                    <p class="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">${content.solution}</p>
                  </div>

                  <div class="rounded-xl bg-emerald-50/80 dark:bg-emerald-950/35 border border-emerald-200/80 dark:border-emerald-800/50 p-3.5">
                    <p class="text-[11px] font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400 mb-1">${t('case_result_label')}</p>
                    <p class="text-xs sm:text-sm font-bold text-emerald-950 dark:text-emerald-200 leading-relaxed">${content.resultMetrics}</p>
                  </div>
                </div>
              </div>
            </div>

            <div class="px-6 pb-6 pt-2 flex flex-wrap items-center justify-between gap-3">
              <div class="flex flex-wrap gap-1.5">
                ${p.tags
                  .map(
                    (tg) =>
                      `<span class="text-[11px] font-medium px-2.5 py-1 rounded-md bg-white dark:bg-slate-800 border border-slate-200/70 dark:border-slate-700 text-slate-700 dark:text-slate-300">${tg}</span>`
                  )
                  .join('')}
              </div>

              <a href="case-study.html?id=${encodeURIComponent(p.id)}" class="inline-flex items-center gap-1.5 text-xs font-extrabold text-sky-700 dark:text-cyan-400 hover:underline no-print shrink-0">
                <span>${t('case_read_more')}</span>
                <i data-lucide="arrow-right" class="w-3.5 h-3.5" aria-hidden="true"></i>
              </a>
            </div>
          </article>
        `;
      })
      .join('');
    refreshIcons();
  }

  // Block 4 · Credibility (About + 4 Experience Roles + 3 Skill Groups)
  function renderCredibility() {
    if (!DATA.credibility) return;
    const aboutEl = document.getElementById('credAboutText');
    const expGrid = document.getElementById('experienceGrid');
    const earlierGrid = document.getElementById('earlierRolesGrid');
    const earlierBtn = document.getElementById('toggleEarlierRolesBtn');
    const skillsGrid = document.getElementById('skillGroupsGrid');

    if (aboutEl) aboutEl.textContent = `“${DATA.credibility.about[currentLang]}”`;

    if (expGrid) {
      expGrid.innerHTML = DATA.credibility.experience
        .map((exp) => {
          const tone = ACCENT_MAP[exp.accent] || ACCENT_MAP.sky;
          return `
            <article class="rounded-2xl bg-white dark:bg-[#0D1424] border border-slate-200 dark:border-slate-800 p-6 ${tone.ring} transition-all print-card">
              <div class="flex flex-wrap items-start justify-between gap-2 mb-3">
                <div>
                  <h4 class="font-extrabold text-base sm:text-lg text-slate-900 dark:text-white leading-snug">${exp.role}</h4>
                  <p class="text-xs font-bold ${tone.text} mt-0.5">${exp.company}</p>
                </div>
                <span class="font-mono-code text-[11px] font-semibold px-2.5 py-1 rounded-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 shrink-0">${exp.period[currentLang]}</span>
              </div>
              <ul class="space-y-2 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                ${exp.bullets[currentLang]
                  .map(
                    (b) =>
                      `<li class="flex items-start gap-2"><span class="w-1.5 h-1.5 rounded-full ${tone.dot} shrink-0 mt-2"></span><span>${b}</span></li>`
                  )
                  .join('')}
              </ul>
            </article>
          `;
        })
        .join('');
    }

    if (earlierGrid && earlierBtn) {
      earlierBtn.setAttribute('aria-expanded', String(showEarlierRoles));
      earlierBtn.innerHTML = showEarlierRoles
        ? `<span>${t('cred_earlier_hide')}</span><i data-lucide="chevron-up" class="w-4 h-4" aria-hidden="true"></i>`
        : `<span>${t('cred_earlier_show')}</span><i data-lucide="chevron-down" class="w-4 h-4" aria-hidden="true"></i>`;

      earlierGrid.classList.toggle('hidden', !showEarlierRoles);
      earlierGrid.innerHTML = DATA.credibility.earlierRoles
        .map(
          (r) => `
          <article class="rounded-xl bg-white dark:bg-[#0D1424] border border-slate-200 dark:border-slate-800 p-4 print-card">
            <div class="flex items-start justify-between gap-2 mb-1">
              <div>
                <h5 class="font-bold text-sm text-slate-900 dark:text-white">${r.role}</h5>
                <p class="text-xs font-semibold text-sky-700 dark:text-cyan-400">${r.company}</p>
              </div>
              <span class="font-mono-code text-[10px] text-slate-500 dark:text-slate-400 shrink-0">${r.period}</span>
            </div>
            <p class="text-xs text-slate-600 dark:text-slate-300 leading-relaxed mt-1.5">${r[currentLang]}</p>
          </article>
        `
        )
        .join('');
    }

    if (skillsGrid) {
      skillsGrid.innerHTML = DATA.credibility.skillGroups
        .map((grp) => {
          const copy = grp[currentLang];
          const tone = ACCENT_MAP[grp.accent] || ACCENT_MAP.sky;
          return `
            <article class="rounded-2xl bg-white dark:bg-[#0D1424] border border-slate-200 dark:border-slate-800 p-6 ${tone.ring} transition-all print-card">
              <div class="flex items-center gap-3 mb-4">
                <span class="w-10 h-10 rounded-xl ${tone.icon} flex items-center justify-center shrink-0">
                  <i data-lucide="${grp.icon}" class="w-5 h-5" aria-hidden="true"></i>
                </span>
                <h4 class="font-extrabold text-sm sm:text-base text-slate-900 dark:text-white">${copy.title}</h4>
              </div>
              <ul class="space-y-2">
                ${copy.skills
                  .map(
                    (s) => `
                    <li class="flex items-center gap-2 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                      <span class="w-1.5 h-1.5 rounded-full ${tone.dot} shrink-0"></span>
                      <span>${s}</span>
                    </li>
                  `
                  )
                  .join('')}
              </ul>
            </article>
          `;
        })
        .join('');
    }
    refreshIcons();
  }

  // Block 5 · Social Proof (Partner Wall + Top 4 Events with Toggle + Testimonials)
  function renderSocialProof() {
    if (!DATA.socialProof) return;
    const wall = document.getElementById('partnerWallGrid');
    const testBlock = document.getElementById('testimonialsBlock');
    const testGrid = document.getElementById('testimonialsGrid');

    if (wall) {
      wall.innerHTML = DATA.socialProof.brands
        .map((b) => {
          const logoBoxClass = b.darkBg
            ? 'bg-[#1B1745] border border-indigo-900/60'
            : 'bg-white border border-slate-200/90';
          const logoHtml = b.logo
            ? `<div class="h-14 w-full rounded-xl ${logoBoxClass} px-3 flex items-center justify-center mb-2.5 overflow-hidden">
                 <img src="${b.logo}" alt="${b.name}" loading="lazy" class="max-h-9 max-w-[130px] w-auto object-contain" />
               </div>`
            : '';
          return `
          <div class="rounded-2xl bg-slate-50 dark:bg-[#0D1424] border border-slate-200/80 dark:border-slate-800 p-3 text-center hover:border-sky-400/60 dark:hover:border-cyan-400/50 transition-colors print-card">
            ${logoHtml}
            <p class="font-extrabold text-xs text-slate-900 dark:text-white truncate">${b.name}</p>
            <p class="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5 truncate">${b.role}</p>
          </div>
        `;
        })
        .join('');
    }

    const eventsEl = document.getElementById('eventsList');
    const toggleWrap = document.getElementById('eventsToggleWrap');
    const toggleBtn = document.getElementById('toggleEventsBtn');
    const toggleLabel = document.getElementById('toggleEventsLabel');
    const toggleIcon = document.getElementById('toggleEventsIcon');

    if (eventsEl) {
      const events = getSortedEvents();
      const visibleEvents = showAllEvents ? events : events.slice(0, 4);
      const linkLabel = currentLang === 'en' ? 'View event details' : 'Xem chi tiết sự kiện';

      eventsEl.innerHTML = visibleEvents
        .map((item) => {
          const copy = item[currentLang] || item.vi;
          const dateLabel = formatEventDate(item.date);
          const imgs = getEventImages(item);
          const coverSrc = imgs[0] || '';
          const multiBadge =
            imgs.length > 1
              ? `<span class="absolute top-3 right-3 inline-flex items-center gap-1 rounded-lg bg-slate-950/80 text-white border border-white/20 px-2.5 py-1 text-[11px] font-bold">
                   <i data-lucide="images" class="w-3.5 h-3.5 text-cyan-300" aria-hidden="true"></i>
                   <span>${imgs.length} ${t('ev_photos_unit')}</span>
                 </span>`
              : '';
          const imgHtml = coverSrc
            ? `<div class="relative aspect-[16/10] w-full overflow-hidden bg-slate-900">
                 <img src="${coverSrc}" alt="${copy.title}" loading="lazy" class="w-full h-full ${item.coverClass || 'object-cover object-center'} group-hover:scale-[1.03] transition-transform duration-500" />
                 <span class="absolute top-3 left-3 rounded-lg bg-slate-950/80 text-cyan-200 border border-cyan-400/30 px-2.5 py-1 text-xs font-extrabold whitespace-nowrap">${dateLabel}</span>
                 ${multiBadge}
               </div>`
            : '';
          const timeText = copy.time || dateLabel;
          const locText = copy.location || copy.meta || '';
          return `
          <button type="button" data-event-id="${item.id}" class="group text-left w-full flex flex-col rounded-2xl bg-slate-50 dark:bg-[#0D1424] border border-slate-200/80 dark:border-slate-800 overflow-hidden hover:border-sky-400/60 dark:hover:border-cyan-400/50 hover:shadow-lg transition-all cursor-pointer print-card">
            ${imgHtml}
            <div class="p-4 sm:p-5 flex-1 flex flex-col justify-between">
              <div>
                <span class="inline-block text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-700 dark:text-cyan-200 border border-cyan-400/30 mb-2">${copy.tag}</span>
                <h4 class="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white leading-snug">${copy.title}</h4>
                <p class="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-1.5 leading-relaxed line-clamp-2">${copy.caption}</p>
              </div>
              <div class="mt-3 pt-3 border-t border-slate-200/70 dark:border-slate-800 space-y-1">
                <p class="text-[11px] text-slate-500 dark:text-slate-400 flex items-center gap-1.5 truncate">
                  <i data-lucide="calendar" class="w-3.5 h-3.5 text-sky-600 dark:text-cyan-400 shrink-0" aria-hidden="true"></i>
                  <span class="truncate">${timeText}</span>
                </p>
                ${
                  locText
                    ? `<p class="text-[11px] text-slate-500 dark:text-slate-400 flex items-center gap-1.5 truncate">
                         <i data-lucide="map-pin" class="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" aria-hidden="true"></i>
                         <span class="truncate">${locText}</span>
                       </p>`
                    : ''
                }
                <span class="inline-flex items-center gap-1 text-xs font-bold text-sky-600 dark:text-cyan-400 pt-1">${linkLabel} <i data-lucide="arrow-right" class="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" aria-hidden="true"></i></span>
              </div>
            </div>
          </button>
        `;
        })
        .join('');

      if (toggleWrap && toggleBtn && toggleLabel) {
        const remaining = events.length - 4;
        toggleWrap.classList.toggle('hidden', remaining <= 0);
        if (remaining > 0) {
          toggleBtn.setAttribute('aria-expanded', String(showAllEvents));
          toggleLabel.textContent = showAllEvents
            ? t('events_show_less')
            : t('events_show_more').replace('{n}', String(remaining));
          if (toggleIcon) {
            toggleIcon.setAttribute('data-lucide', showAllEvents ? 'chevron-up' : 'chevron-down');
          }
        }
      }
    }

    if (testBlock && testGrid) {
      const items = DATA.socialProof.testimonials || [];
      testBlock.classList.toggle('hidden', items.length === 0);
      if (items.length > 0) {
        testGrid.innerHTML = items
          .map(
            (item) => `
            <blockquote class="rounded-2xl bg-slate-50 dark:bg-[#0D1424] border border-slate-200 dark:border-slate-800 p-5 flex flex-col justify-between gap-4 print-card">
              <p class="text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed italic">“${item.quote}”</p>
              <footer class="pt-3 border-t border-slate-200/70 dark:border-slate-800">
                <p class="font-bold text-xs text-slate-900 dark:text-white">${item.author}</p>
                <p class="text-[11px] text-slate-500 dark:text-slate-400">${item.role} · ${item.company}</p>
              </footer>
            </blockquote>
          `
          )
          .join('');
      }
    }
    refreshIcons();
  }

  // Block 6 · Conversion Footer Channels (6-Icon Direct Contact Bar)
  function renderConversionFooter() {
    const convSocialSlot = document.getElementById('conversionSocialIcons');

    const socialChannels = [
      {
        label: 'Email',
        href: `mailto:${DATA.profile.primaryEmail || 'Holtn@vihatgroup.com'}`,
        external: false,
        bg: 'bg-cyan-500/15 hover:bg-cyan-500/30 text-cyan-300 border-cyan-400/35',
        footerBg: 'bg-slate-100 dark:bg-slate-800/90 hover:bg-cyan-500 hover:text-slate-950 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700',
        svg: '<svg viewBox="0 0 24 24" class="w-4 h-4 fill-none stroke-current" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>'
      },
      {
        label: 'Phone',
        href: `tel:${DATA.profile.phone}`,
        external: false,
        bg: 'bg-emerald-500/15 hover:bg-emerald-500/30 text-emerald-300 border-emerald-400/35',
        footerBg: 'bg-slate-100 dark:bg-slate-800/90 hover:bg-emerald-600 hover:text-white text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700',
        svg: '<svg viewBox="0 0 24 24" class="w-4 h-4 fill-none stroke-current" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>'
      },
      {
        label: 'LinkedIn',
        href: DATA.profile.linkedinUrl || 'https://www.linkedin.com/',
        external: true,
        bg: 'bg-[#0A66C2]/25 hover:bg-[#0A66C2]/45 text-sky-200 border-[#0A66C2]/50',
        footerBg: 'bg-slate-100 dark:bg-slate-800/90 hover:bg-[#0A66C2] hover:text-white text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700',
        svg: '<svg viewBox="0 0 24 24" class="w-4 h-4 fill-current" aria-hidden="true"><path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/></svg>'
      },
      {
        label: 'Facebook',
        href: DATA.profile.facebookUrl || 'https://www.facebook.com/',
        external: true,
        bg: 'bg-[#1877F2]/25 hover:bg-[#1877F2]/45 text-blue-200 border-[#1877F2]/50',
        footerBg: 'bg-slate-100 dark:bg-slate-800/90 hover:bg-[#1877F2] hover:text-white text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700',
        svg: '<svg viewBox="0 0 24 24" class="w-4 h-4 fill-current" aria-hidden="true"><path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c5.05-.5 9-4.76 9-9.95z"/></svg>'
      },
      {
        label: 'Zalo',
        href: DATA.profile.zaloUrl,
        external: true,
        bg: 'bg-[#0068FF]/25 hover:bg-[#0068FF]/45 text-sky-200 border-[#0068FF]/50',
        footerBg: 'bg-slate-100 dark:bg-slate-800/90 hover:bg-[#0068FF] hover:text-white text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700',
        svg: '<svg viewBox="0 0 24 24" class="w-4 h-4" aria-hidden="true"><rect x="2" y="3" width="20" height="17" rx="5" fill="currentColor" fill-opacity="0.18" stroke="currentColor" stroke-width="1.8"/><text x="12" y="14.5" text-anchor="middle" font-size="8.5" font-weight="800" fill="currentColor" font-family="sans-serif">Zalo</text></svg>'
      },
      {
        label: 'WhatsApp',
        href: DATA.profile.whatsappUrl || 'https://wa.me/84868645346',
        external: true,
        bg: 'bg-[#25D366]/20 hover:bg-[#25D366]/40 text-emerald-200 border-[#25D366]/45',
        footerBg: 'bg-slate-100 dark:bg-slate-800/90 hover:bg-[#25D366] hover:text-slate-950 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700',
        svg: '<svg viewBox="0 0 24 24" class="w-4 h-4 fill-current" aria-hidden="true"><path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0 0 12.04 2m5.81 14.07c-.24.69-1.43 1.32-1.99 1.4-.51.08-1.15.11-1.85-.11-.43-.14-.98-.32-1.68-.62-2.95-1.27-4.88-4.24-5.03-4.44-.15-.2-1.2-1.6-1.2-3.05s.76-2.16 1.03-2.46c.27-.3.59-.37.79-.37h.57c.18 0 .43-.07.67.51.24.59.83 2.02.9 2.17.07.15.12.32.02.52-.1.2-.15.32-.3.5-.15.17-.31.38-.45.51-.15.15-.3.31-.13.61.17.3.76 1.26 1.64 2.04 1.13 1.01 2.08 1.32 2.38 1.47.3.15.47.12.64-.08.17-.2.74-.86.94-1.15.2-.3.4-.25.67-.15.27.1 1.72.81 2.02.96.3.15.49.22.56.34.07.12.07.7-.17 1.39Z"/></svg>'
      }
    ];

    if (convSocialSlot) {
      const quickTitle = currentLang === 'en' ? 'Quick Multi-Channel Connect' : 'Kết nối Nhanh Đa kênh';
      convSocialSlot.innerHTML = `
        <p class="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-3">${quickTitle}</p>
        <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
          ${socialChannels
            .map(
              (ch) => `
              <a href="${ch.href}" ${ch.external ? 'target="_blank" rel="noopener noreferrer"' : ''} aria-label="${ch.label}" class="inline-flex items-center justify-center gap-1.5 px-2.5 py-2.5 rounded-xl border text-xs font-bold transition-colors ${ch.bg} [&>svg]:shrink-0">
                ${ch.svg}
                <span>${ch.label}</span>
              </a>
            `
            )
            .join('')}
        </div>
      `;
    }
    refreshIcons();
  }

  function goToEventSlide(index) {
    if (activeSlideCount <= 0) return;
    activeSlideIndex = ((index % activeSlideCount) + activeSlideCount) % activeSlideCount;
    const track = document.getElementById('eventSliderTrack');
    const counter = document.getElementById('eventSlideCounter');
    const thumbs = document.getElementById('eventSlideThumbs');
    if (track) track.style.transform = `translateX(-${activeSlideIndex * 100}%)`;
    if (counter) counter.textContent = `${activeSlideIndex + 1} / ${activeSlideCount}`;
    if (thumbs) {
      thumbs.querySelectorAll('[data-slide-idx]').forEach((btn) => {
        const isActive = Number(btn.getAttribute('data-slide-idx')) === activeSlideIndex;
        btn.classList.toggle('ring-2', isActive);
        btn.classList.toggle('ring-cyan-400', isActive);
        btn.classList.toggle('opacity-100', isActive);
        btn.classList.toggle('opacity-55', !isActive);
      });
    }
  }

  function openEventModal(eventId, triggerBtn) {
    const item = ((DATA.socialProof && DATA.socialProof.events) || []).find((ev) => ev.id === eventId);
    const modal = document.getElementById('eventModal');
    const track = document.getElementById('eventSliderTrack');
    const stage = document.getElementById('eventSliderStage');
    const counter = document.getElementById('eventSlideCounter');
    const prevBtn = document.getElementById('eventSlidePrev');
    const nextBtn = document.getElementById('eventSlideNext');
    const thumbs = document.getElementById('eventSlideThumbs');
    const body = document.getElementById('eventModalBody');
    if (!item || !modal || !track || !body) return;

    if (triggerBtn) lastEventModalTrigger = triggerBtn;
    activeEventId = eventId;

    const copy = item[currentLang] || item.vi;
    const imgs = getEventImages(item);
    activeSlideCount = imgs.length;
    activeSlideIndex = 0;

    if (stage) stage.classList.toggle('hidden', imgs.length === 0);
    track.innerHTML = imgs
      .map(
        (src, i) => `
        <div class="w-full h-full shrink-0 flex items-center justify-center bg-slate-950 p-1">
          <img src="${src}" alt="${copy.title} (${i + 1})" class="max-w-full max-h-full w-auto h-auto object-contain" />
        </div>
      `
      )
      .join('');

    const hasMultiple = imgs.length > 1;
    if (counter) counter.classList.toggle('hidden', !hasMultiple);
    if (prevBtn) prevBtn.classList.toggle('hidden', !hasMultiple);
    if (nextBtn) nextBtn.classList.toggle('hidden', !hasMultiple);
    if (thumbs) {
      thumbs.classList.toggle('hidden', !hasMultiple);
      thumbs.innerHTML = hasMultiple
        ? imgs
            .map(
              (src, i) => `
              <button type="button" data-slide-idx="${i}" class="shrink-0 w-16 h-11 rounded-lg overflow-hidden border border-slate-700 bg-slate-950 transition-opacity cursor-pointer opacity-55 hover:opacity-100" aria-label="Slide ${i + 1}">
                <img src="${src}" alt="" class="w-full h-full object-cover" />
              </button>
            `
            )
            .join('')
        : '';
    }

    const timeText = copy.time || formatEventDate(item.date);
    const locText = copy.location || copy.meta || '';
    const highlightsHtml =
      copy.highlights && copy.highlights.length
        ? `<ul class="space-y-2 text-xs sm:text-sm text-slate-600 dark:text-slate-300 list-disc pl-5 pt-1">
             ${copy.highlights.map((h) => `<li>${h}</li>`).join('')}
           </ul>`
        : '';
    const sourceLinkHtml = item.link
      ? `<a href="${item.link}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-xs font-bold text-slate-800 dark:text-slate-100 border border-slate-200 dark:border-slate-700 transition-colors">
           <span>${t('ev_source')}</span>
           <i data-lucide="external-link" class="w-3.5 h-3.5" aria-hidden="true"></i>
         </a>`
      : '';

    body.innerHTML = `
      <div>
        <span class="inline-block text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-md bg-sky-50 dark:bg-cyan-950/70 text-sky-700 dark:text-cyan-300 border border-sky-200 dark:border-cyan-500/30 mb-2">${copy.tag}</span>
        <h3 id="eventModalTitle" class="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white leading-snug">${copy.title}</h3>
      </div>

      <div class="grid sm:grid-cols-2 gap-3">
        <div class="rounded-2xl bg-slate-50 dark:bg-[#060A14] border border-slate-200/80 dark:border-slate-800 p-3.5 flex items-start gap-3">
          <span class="w-9 h-9 rounded-xl bg-sky-50 dark:bg-cyan-950/70 text-sky-700 dark:text-cyan-300 flex items-center justify-center shrink-0">
            <i data-lucide="calendar" class="w-4 h-4" aria-hidden="true"></i>
          </span>
          <div class="min-w-0">
            <p class="text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">${t('ev_modal_time')}</p>
            <p class="text-xs sm:text-sm font-bold text-slate-900 dark:text-white mt-0.5">${timeText}</p>
          </div>
        </div>
        <div class="rounded-2xl bg-slate-50 dark:bg-[#060A14] border border-slate-200/80 dark:border-slate-800 p-3.5 flex items-start gap-3">
          <span class="w-9 h-9 rounded-xl bg-emerald-50 dark:bg-emerald-950/70 text-emerald-700 dark:text-emerald-300 flex items-center justify-center shrink-0">
            <i data-lucide="map-pin" class="w-4 h-4" aria-hidden="true"></i>
          </span>
          <div class="min-w-0">
            <p class="text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">${t('ev_modal_location')}</p>
            <p class="text-xs sm:text-sm font-bold text-slate-900 dark:text-white mt-0.5">${locText}</p>
          </div>
        </div>
      </div>

      <div class="space-y-2">
        <h4 class="text-xs font-extrabold uppercase tracking-wider text-sky-600 dark:text-cyan-400">${t('ev_modal_content')}</h4>
        <p class="text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed">${copy.overview || copy.caption}</p>
        ${highlightsHtml}
      </div>

      <div class="pt-4 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2.5">
        <div class="flex flex-wrap items-center gap-2">
          ${sourceLinkHtml}
          <a href="${DATA.profile.zaloUrl}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-sky-600 hover:bg-sky-500 text-xs font-bold text-white transition-colors">
            <i data-lucide="message-circle" class="w-3.5 h-3.5" aria-hidden="true"></i>
            <span>${t('ev_cta_btn')}</span>
          </a>
        </div>
        <button type="button" data-close-event-modal class="px-4 py-2 rounded-xl bg-slate-200 dark:bg-slate-800 hover:bg-slate-300 dark:hover:bg-slate-700 text-xs font-bold text-slate-800 dark:text-slate-100 transition-colors cursor-pointer">
          ${t('ev_modal_close')}
        </button>
      </div>
    `;

    goToEventSlide(0);
    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
    refreshIcons();
    const closeBtn = document.getElementById('closeEventModalBtn');
    if (closeBtn) closeBtn.focus();
  }

  function closeEventModal() {
    const modal = document.getElementById('eventModal');
    if (!modal || modal.classList.contains('hidden')) return;
    modal.classList.add('hidden');
    document.body.style.overflow = '';
    activeEventId = null;
    if (lastEventModalTrigger && typeof lastEventModalTrigger.focus === 'function') {
      lastEventModalTrigger.focus();
    }
    lastEventModalTrigger = null;
  }

  function applyFilterStyles(containerId, activeAttr, activeVal) {
    const container = document.getElementById(containerId);
    if (!container) return;
    container.querySelectorAll('button').forEach((btn) => {
      const val = btn.getAttribute(activeAttr);
      const isActive = val === activeVal;
      btn.setAttribute('aria-pressed', String(isActive));
      btn.className = isActive
        ? 'filter-btn px-3.5 py-1.5 rounded-lg text-xs font-bold bg-slate-900 dark:bg-cyan-400 text-white dark:text-slate-950 transition-colors cursor-pointer'
        : 'filter-btn px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-white dark:bg-[#0D1424] border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:border-sky-500 dark:hover:border-cyan-400 transition-colors cursor-pointer';
    });
  }

  function applyLanguage(lang) {
    currentLang = lang;
    document.documentElement.lang = lang;
    const langToggle = document.getElementById('langToggle');
    if (langToggle) {
      langToggle.textContent = lang === 'vi' ? 'EN' : 'VI';
      langToggle.setAttribute('aria-pressed', String(lang === 'en'));
    }

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (DATA.i18n[lang][key]) el.textContent = DATA.i18n[lang][key];
    });

    renderTrustBar();
    renderSolutions();
    renderCaseStudies();
    renderCredibility();
    renderSocialProof();
    renderConversionFooter();
    if (activeEventId) openEventModal(activeEventId);

    try {
      sessionStorage.setItem('portfolio_lang', lang);
    } catch (e) {}
  }

  function applyTheme(theme) {
    const isDark = theme === 'dark';
    document.documentElement.classList.toggle('dark', isDark);
    const themeToggle = document.getElementById('themeToggle');
    if (themeToggle) themeToggle.setAttribute('aria-pressed', String(isDark));
    try {
      sessionStorage.setItem('portfolio_theme', theme);
    } catch (e) {}
  }

  function setupRevealObserver() {
    const nodes = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) {
      nodes.forEach((n) => n.classList.add('is-visible'));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.06 }
    );
    nodes.forEach((n) => observer.observe(n));
  }

  function setupScrollSpy() {
    const sections = ['solutions', 'case-studies', 'credibility', 'social-proof', 'contact']
      .map((id) => document.getElementById(id))
      .filter(Boolean);
    const navLinks = document.querySelectorAll('.nav-link');
    if (!('IntersectionObserver' in window) || !sections.length) return;

    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            navLinks.forEach((link) => {
              link.classList.toggle('is-active', link.getAttribute('href') === `#${id}`);
            });
          }
        });
      },
      { rootMargin: '-28% 0px -58% 0px' }
    );
    sections.forEach((sec) => spy.observe(sec));
  }

  document.addEventListener('DOMContentLoaded', () => {
    const yearEl = document.getElementById('yearNow');
    if (yearEl) yearEl.textContent = new Date().getFullYear();

    let savedTheme = 'dark';
    let savedLang = 'vi';
    try {
      savedTheme = sessionStorage.getItem('portfolio_theme') === 'light' ? 'light' : 'dark';
      savedLang = sessionStorage.getItem('portfolio_lang') === 'en' ? 'en' : 'vi';
    } catch (e) {}

    applyTheme(savedTheme);
    applyLanguage(savedLang);
    applyFilterStyles('projectFilters', 'data-filter', currentProjectFilter);
    setupRevealObserver();
    setupScrollSpy();

    // Handle hash scrolling (e.g., from case-study.html back link)
    try {
      if (window.location.hash) {
        const target = document.querySelector(window.location.hash);
        if (target) {
          target.classList.add('is-visible');
          setTimeout(() => target.scrollIntoView({ behavior: 'auto' }), 80);
        }
      }
    } catch (e) {}

    document.getElementById('themeToggle').addEventListener('click', () => {
      const isDark = document.documentElement.classList.contains('dark');
      applyTheme(isDark ? 'light' : 'dark');
    });

    document.getElementById('langToggle').addEventListener('click', () => {
      applyLanguage(currentLang === 'vi' ? 'en' : 'vi');
    });

    const mobileMenu = document.getElementById('mobileMenu');
    const mobileBtn = document.getElementById('mobileMenuBtn');
    const toggleMobileMenu = (forceClose = false) => {
      const shouldHide = forceClose ? true : !mobileMenu.classList.contains('hidden');
      mobileMenu.classList.toggle('hidden', shouldHide);
      mobileBtn.setAttribute('aria-expanded', String(!shouldHide));
    };
    mobileBtn.addEventListener('click', () => toggleMobileMenu(false));
    document.querySelectorAll('.mobile-nav-link').forEach((link) => {
      link.addEventListener('click', () => toggleMobileMenu(true));
    });

    // Hero 3-unit pill jump to #solutions and highlight matching card
    document.querySelectorAll('[data-jump-solution]').forEach((el) => {
      el.addEventListener('click', (e) => {
        e.preventDefault();
        const id = el.getAttribute('data-jump-solution');
        const sec = document.getElementById('solutions');
        if (sec) {
          sec.classList.add('is-visible');
          sec.scrollIntoView({ behavior: 'smooth' });
        }
        const card = id ? document.getElementById(`solution-card-${id}`) : null;
        if (card) {
          card.classList.add('ring-2', 'ring-cyan-400');
          setTimeout(() => card.classList.remove('ring-2', 'ring-cyan-400'), 1800);
        }
      });
    });

    // Case study filters & expand toggle
    const projFilters = document.getElementById('projectFilters');
    if (projFilters) {
      projFilters.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-filter]');
        if (!btn) return;
        currentProjectFilter = btn.getAttribute('data-filter');
        showAllProjects = false;
        applyFilterStyles('projectFilters', 'data-filter', currentProjectFilter);
        renderCaseStudies();
      });
    }

    const toggleProjectsBtn = document.getElementById('toggleProjectsBtn');
    if (toggleProjectsBtn) {
      toggleProjectsBtn.addEventListener('click', () => {
        showAllProjects = !showAllProjects;
        renderCaseStudies();
      });
    }

    // Earlier roles toggle
    const earlierBtn = document.getElementById('toggleEarlierRolesBtn');
    if (earlierBtn) {
      earlierBtn.addEventListener('click', () => {
        showEarlierRoles = !showEarlierRoles;
        renderCredibility();
      });
    }

    // Events list toggle & multi-image Event Modal
    const toggleEventsBtn = document.getElementById('toggleEventsBtn');
    if (toggleEventsBtn) {
      toggleEventsBtn.addEventListener('click', () => {
        showAllEvents = !showAllEvents;
        renderSocialProof();
      });
    }

    const eventsList = document.getElementById('eventsList');
    if (eventsList) {
      eventsList.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-event-id]');
        if (btn) openEventModal(btn.getAttribute('data-event-id'), btn);
      });
    }

    const closeEventModalBtn = document.getElementById('closeEventModalBtn');
    const eventModal = document.getElementById('eventModal');
    if (closeEventModalBtn) closeEventModalBtn.addEventListener('click', closeEventModal);
    if (eventModal) {
      eventModal.addEventListener('click', (e) => {
        if (e.target.id === 'eventModal' || e.target.closest('[data-close-event-modal]')) {
          closeEventModal();
        }
      });
    }

    const prevSlideBtn = document.getElementById('eventSlidePrev');
    const nextSlideBtn = document.getElementById('eventSlideNext');
    const slideThumbs = document.getElementById('eventSlideThumbs');
    const sliderStage = document.getElementById('eventSliderStage');
    if (prevSlideBtn) prevSlideBtn.addEventListener('click', () => goToEventSlide(activeSlideIndex - 1));
    if (nextSlideBtn) nextSlideBtn.addEventListener('click', () => goToEventSlide(activeSlideIndex + 1));
    if (slideThumbs) {
      slideThumbs.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-slide-idx]');
        if (btn) goToEventSlide(Number(btn.getAttribute('data-slide-idx')));
      });
    }
    if (sliderStage) {
      sliderStage.addEventListener('touchstart', (e) => {
        if (e.touches && e.touches.length === 1) sliderTouchStartX = e.touches[0].clientX;
      }, { passive: true });
      sliderStage.addEventListener('touchend', (e) => {
        if (sliderTouchStartX === null || !e.changedTouches || !e.changedTouches.length) return;
        const dx = e.changedTouches[0].clientX - sliderTouchStartX;
        sliderTouchStartX = null;
        if (Math.abs(dx) > 40 && activeSlideCount > 1) {
          goToEventSlide(dx < 0 ? activeSlideIndex + 1 : activeSlideIndex - 1);
        }
      }, { passive: true });
    }

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeEventModal();
        toggleMobileMenu(true);
      } else if (activeEventId && activeSlideCount > 1 && e.key === 'ArrowLeft') {
        goToEventSlide(activeSlideIndex - 1);
      } else if (activeEventId && activeSlideCount > 1 && e.key === 'ArrowRight') {
        goToEventSlide(activeSlideIndex + 1);
      }
    });

    document.addEventListener('click', (e) => {
      const btn = e.target.closest('.copy-btn');
      if (btn) copyText(btn.getAttribute('data-copy'));
    });

    refreshIcons();
  });
})();
