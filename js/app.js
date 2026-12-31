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
      badge: 'bg-lime-100 dark:bg-[#BEF264]/15 text-lime-900 dark:text-[#BEF264] border border-lime-300 dark:border-[#BEF264]/30',
      icon: 'bg-lime-100 dark:bg-[#BEF264]/15 text-lime-800 dark:text-[#BEF264]',
      dot: 'bg-lime-600 dark:bg-[#BEF264]',
      ring: 'hover:border-lime-500/70 dark:hover:border-[#BEF264]/50',
      text: 'text-lime-700 dark:text-[#BEF264]'
    },
    amber: {
      badge: 'bg-amber-50 dark:bg-amber-500/15 text-amber-800 dark:text-amber-300 border border-amber-200/80 dark:border-amber-400/30',
      icon: 'bg-amber-50 dark:bg-amber-500/15 text-amber-700 dark:text-amber-300',
      dot: 'bg-amber-500 dark:bg-amber-400',
      ring: 'hover:border-amber-500/60 dark:hover:border-amber-400/50',
      text: 'text-amber-700 dark:text-amber-300'
    },
    emerald: {
      badge: 'bg-emerald-50 dark:bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-200/80 dark:border-emerald-400/30',
      icon: 'bg-emerald-50 dark:bg-emerald-500/15 text-emerald-700 dark:text-emerald-300',
      dot: 'bg-emerald-600 dark:bg-emerald-400',
      ring: 'hover:border-emerald-500/60 dark:hover:border-emerald-400/50',
      text: 'text-emerald-700 dark:text-emerald-300'
    },
    indigo: {
      badge: 'bg-purple-100 dark:bg-purple-500/15 text-purple-800 dark:text-purple-300 border border-purple-200 dark:border-purple-400/30',
      icon: 'bg-purple-100 dark:bg-purple-500/15 text-purple-700 dark:text-purple-300',
      dot: 'bg-purple-600 dark:bg-purple-400',
      ring: 'hover:border-purple-500/60 dark:hover:border-purple-400/50',
      text: 'text-purple-700 dark:text-purple-300'
    }
  };

  let currentLang = 'en';
  let currentProjectFilter = 'all';
  let activeSolutionId = (DATA.solutions && DATA.solutions[0] && DATA.solutions[0].id) || 'vihat';
  let showEarlierRoles = false;
  let showAllProjects = false;
  let showAllEvents = false;
  let activeEventId = null;
  let activeSlideIndex = 0;
  let activeSlideCount = 0;
  let lastEventModalTrigger = null;
  let sliderTouchStartX = null;
  let toastTimer = null;
  let typewriterTimer = null;
  let typewriterStarted = false;

  const SOLUTION_TAB_NAMES = {
    vihat: { vi: 'Công nghệ CSKH & Zalo AI', en: 'Omnichannel CX & Zalo AI', code: '01 // AI CX · ZALO' },
    vgs: { vi: 'Truyền thông Số & KOC/KOL', en: 'Digital Growth & KOC/KOL', code: '02 // DIGITAL · KOC' },
    vcc: { vi: 'Chuỗi Cung ứng & Xuất khẩu', en: 'Cold Chain & B2B Export', code: '03 // EXPORT · OEM' }
  };

  function startQuoteTypewriter(text) {
    const el = document.getElementById('credAboutText');
    if (!el) return;
    if (typewriterTimer) {
      clearInterval(typewriterTimer);
      typewriterTimer = null;
    }
    const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      el.textContent = text;
      return;
    }
    el.textContent = '';
    let i = 0;
    typewriterTimer = setInterval(() => {
      i += 1;
      el.textContent = text.slice(0, i);
      if (i >= text.length) {
        clearInterval(typewriterTimer);
        typewriterTimer = null;
      }
    }, 20);
  }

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

  // Band 2 Left · Vertical 3-Row Hardware Telemetry Stack
  function renderTrustBar() {
    const grid = document.getElementById('trustBarGrid');
    if (!grid || !DATA.trustBar) return;
    const trustIcons = ['briefcase', 'layers', 'users'];
    grid.innerHTML = DATA.trustBar
      .map((item, idx) => {
        const tone = ACCENT_MAP[item.accent] || ACCENT_MAP.sky;
        const val = currentLang === 'en' ? item.valueEn : item.value;
        const iconName = trustIcons[idx % trustIcons.length];
        return `
          <div class="px-2 py-1 lg:px-0 lg:py-4 lg:first:pt-1 lg:last:pb-1 flex flex-col items-center text-center lg:flex-row lg:items-center lg:justify-between lg:text-left lg:gap-4">
            <div class="min-w-0">
              <p class="font-display text-xl sm:text-2xl lg:text-4xl font-bold tracking-tight tabular-nums ${tone.text}">${val}</p>
              <p class="text-[10px] sm:text-[11px] lg:text-xs text-zinc-600 dark:text-zinc-300 mt-0.5 lg:mt-1 font-medium leading-tight lg:leading-snug">${item[currentLang]}</p>
            </div>
            <span class="hidden lg:flex w-11 h-11 rounded-2xl ${tone.icon} items-center justify-center shrink-0">
              <i data-lucide="${iconName}" class="w-5 h-5" aria-hidden="true"></i>
            </span>
          </div>
        `;
      })
      .join('');
    refreshIcons();
  }

  // Solutions · Interactive Split-Stage App Switcher (Zero 3-col cards)
  function renderSolutions() {
    const tabsEl = document.getElementById('solutionTabs');
    const stageEl = document.getElementById('solutionStage');
    if (!tabsEl || !stageEl || !DATA.solutions || !DATA.solutions.length) return;

    const activeSol = DATA.solutions.find((s) => s.id === activeSolutionId) || DATA.solutions[0];
    activeSolutionId = activeSol.id;

    tabsEl.innerHTML = DATA.solutions
      .map((sol) => {
        const meta = SOLUTION_TAB_NAMES[sol.id] || { vi: sol[currentLang].shortTitle, en: sol[currentLang].shortTitle, code: `${sol.num} // SOLUTION` };
        const isActive = sol.id === activeSol.id;
        const cls = isActive
          ? 'bg-zinc-950 dark:bg-[#BEF264] text-[#BEF264] dark:text-zinc-950 border-zinc-950 dark:border-[#BEF264] shadow-md'
          : 'bg-white dark:bg-[#0E0E12] text-zinc-700 dark:text-zinc-300 border-zinc-200 dark:border-white/[0.09] hover:border-lime-600 dark:hover:border-[#BEF264]/50';
        return `
          <button type="button" role="tab" aria-selected="${isActive}" data-solution-tab="${sol.id}" class="w-[66vw] max-w-[225px] shrink-0 snap-start sm:w-auto sm:max-w-none text-left rounded-2xl border p-3.5 sm:p-4 transition-all cursor-pointer flex items-center justify-between gap-2.5 sm:gap-3 ${cls}">
            <div class="min-w-0">
              <p class="font-mono-code text-[10px] font-bold opacity-80 truncate">${meta.code}</p>
              <p class="font-display text-xs sm:text-base font-bold truncate mt-0.5">${meta[currentLang]}</p>
            </div>
            <i data-lucide="${sol.icon}" class="w-4 h-4 sm:w-5 sm:h-5 shrink-0" aria-hidden="true"></i>
          </button>
        `;
      })
      .join('');

    const copy = activeSol[currentLang];
    const tone = ACCENT_MAP[activeSol.accent] || ACCENT_MAP.sky;
    const statsHtml = (activeSol.stats || [])
      .map((st) => {
        const val = currentLang === 'en' && st.valueEn ? st.valueEn : st.value;
        return `
          <div class="rounded-2xl bg-zinc-100 dark:bg-white/[0.04] border border-zinc-200/80 dark:border-white/[0.08] p-3.5 text-center">
            <p class="font-display text-lg sm:text-xl font-bold tabular-nums ${tone.text}">${val}</p>
            <p class="text-[11px] font-medium text-zinc-500 dark:text-zinc-400 mt-0.5">${st[currentLang]}</p>
          </div>
        `;
      })
      .join('');

    const tilesHtml = (activeSol.featureTiles || [])
      .map(
        (ft) => `
          <div class="flex items-center gap-2.5 rounded-xl bg-zinc-50 dark:bg-white/[0.03] border border-zinc-200/80 dark:border-white/[0.08] px-3 py-2.5 min-w-0">
            <span class="w-8 h-8 rounded-lg ${tone.icon} flex items-center justify-center shrink-0">
              <i data-lucide="${ft.icon}" class="w-4 h-4" aria-hidden="true"></i>
            </span>
            <span class="text-xs font-semibold text-zinc-800 dark:text-zinc-200 leading-tight">${ft[currentLang]}</span>
          </div>
        `
      )
      .join('');

    stageEl.innerHTML = `
      <div class="grid lg:grid-cols-12 items-stretch">
        <a href="solution.html?id=${encodeURIComponent(activeSol.id)}" class="lg:col-span-5 relative min-h-[260px] lg:min-h-[420px] bg-zinc-950 overflow-hidden group border-b lg:border-b-0 lg:border-r border-zinc-200 dark:border-white/[0.08]">
          <img src="${activeSol.image}" alt="${copy.title}" class="w-full h-full object-cover opacity-85 group-hover:scale-[1.04] transition-transform duration-500" />
          <div class="absolute inset-0 bg-gradient-to-t from-[#050507] via-[#050507]/35 to-transparent"></div>
          <div class="absolute top-4 left-4 flex items-center gap-2">
            <span class="font-mono-code text-xs font-extrabold px-2.5 py-1 rounded-full bg-[#BEF264] text-zinc-950">${activeSol.num}</span>
            <span class="text-[11px] font-bold px-3 py-1 rounded-full bg-black/75 text-white border border-white/15 backdrop-blur-md">${copy.tag}</span>
          </div>
          <div class="absolute bottom-5 inset-x-5">
            <p class="font-mono-code text-[11px] font-bold uppercase tracking-wider text-[#BEF264] mb-1">${(SOLUTION_TAB_NAMES[activeSol.id] && SOLUTION_TAB_NAMES[activeSol.id][currentLang]) || copy.shortTitle}</p>
            <h3 class="font-display text-xl sm:text-2xl font-bold text-white leading-snug">${copy.title}</h3>
          </div>
        </a>

        <div class="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-5">
          <div class="space-y-4">
            <p class="text-sm sm:text-base text-zinc-600 dark:text-zinc-300 leading-relaxed line-clamp-1">${copy.tagline}</p>
            <div class="grid grid-cols-3 gap-3">${statsHtml}</div>
            <div class="grid sm:grid-cols-2 gap-2.5">${tilesHtml}</div>
            <div class="flex items-start gap-2.5 rounded-2xl bg-lime-100/80 dark:bg-[#BEF264]/10 border border-lime-300 dark:border-[#BEF264]/25 px-4 py-3">
              <i data-lucide="check-circle-2" class="w-4 h-4 text-lime-800 dark:text-[#BEF264] shrink-0 mt-0.5" aria-hidden="true"></i>
              <p class="text-xs sm:text-sm font-semibold text-zinc-950 dark:text-zinc-100 leading-snug line-clamp-1">${copy.outcomeChip}</p>
            </div>
          </div>

          <div class="flex flex-wrap items-center gap-2.5 pt-4 border-t border-zinc-200/80 dark:border-white/[0.08] no-print">
            <a href="solution.html?id=${encodeURIComponent(activeSol.id)}" class="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-zinc-950 dark:bg-[#BEF264] text-[#BEF264] dark:text-zinc-950 hover:bg-zinc-800 dark:hover:bg-lime-300 text-xs sm:text-sm font-extrabold transition-colors">
              <i data-lucide="file-text" class="w-4 h-4" aria-hidden="true"></i>
              <span>${t('sol_detail_btn')}</span>
              <i data-lucide="arrow-right" class="w-4 h-4" aria-hidden="true"></i>
            </a>
            <a href="${DATA.profile.zaloUrl}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1.5 px-4 py-3 rounded-xl bg-zinc-100 dark:bg-white/[0.06] hover:bg-zinc-200 dark:hover:bg-white/[0.1] border border-zinc-200 dark:border-white/[0.1] text-xs font-bold text-zinc-900 dark:text-white transition-colors">
              <i data-lucide="message-circle" class="w-4 h-4 text-lime-700 dark:text-[#BEF264]" aria-hidden="true"></i>
              <span>${copy.ctaLabel}</span>
            </a>
            <a href="tel:${DATA.profile.phone}" class="inline-flex items-center gap-1.5 px-4 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition-colors">
              <i data-lucide="phone-call" class="w-4 h-4" aria-hidden="true"></i>
              <span>${t('sol_call_short')}</span>
            </a>
          </div>
        </div>
      </div>
    `;
    refreshIcons();
  }

  // Case Studies · Full-Width 12-Col Horizontal Editorial Split-Rows
  function renderCaseStudies() {
    const grid = document.getElementById('caseStudiesGrid');
    const toggleWrap = document.getElementById('projectsToggleWrap');
    const toggleBtn = document.getElementById('toggleProjectsBtn');
    const toggleLabel = document.getElementById('toggleProjectsLabel');
    const toggleIcon = document.getElementById('toggleProjectsIcon');
    if (!grid || !DATA.projects) return;

    const allFilterBtn = document.querySelector('#projectFilters [data-filter="all"]');
    if (allFilterBtn) {
      allFilterBtn.textContent = t('case_filter_all').replace('{n}', String(DATA.projects.length));
    }

    // Hide filter tabs if all remaining projects belong to a single category
    const filterWrap = document.getElementById('projectFilters');
    const uniqueCats = new Set(DATA.projects.map((p) => p.category));
    if (filterWrap) {
      filterWrap.classList.toggle('hidden', uniqueCats.size <= 1);
      if (uniqueCats.size <= 1) currentProjectFilter = 'all';
    }

    const filtered =
      currentProjectFilter === 'all'
        ? DATA.projects
        : DATA.projects.filter((p) => p.category === currentProjectFilter);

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
        const num = String(idx + 1).padStart(2, '0');

        return `
          <article class="spotlight-card group w-[82vw] max-w-[325px] shrink-0 snap-start md:w-auto md:max-w-none rounded-[24px] bg-white dark:bg-[#0E0E12] border border-zinc-200/90 dark:border-white/[0.09] ${tone.ring} overflow-hidden shadow-sm transition-all flex flex-col md:grid md:grid-cols-12 items-stretch print-card">
            <a href="case-study.html?id=${encodeURIComponent(p.id)}" class="lg:col-span-4 block aspect-[16/10] lg:aspect-auto lg:min-h-[210px] w-full overflow-hidden border-b lg:border-b-0 lg:border-r border-zinc-200/80 dark:border-white/[0.08] bg-zinc-950 relative no-print">
              <img src="${p.image}" alt="${content.title}" loading="lazy" class="w-full h-full ${p.imgClass || 'object-cover'} group-hover:scale-[1.03] transition-transform duration-500" />
              <div class="absolute top-3 left-3 flex flex-wrap gap-1.5">
                <span class="font-mono-code text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-[#BEF264] text-zinc-950">${num}</span>
                <span class="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-black/80 text-white border border-white/15 backdrop-blur-md">${p.badge}</span>
              </div>
            </a>

            <div class="lg:col-span-5 p-5 sm:p-6 flex flex-col justify-between gap-3">
              <div>
                <p class="text-[11px] font-mono-code font-bold uppercase tracking-wider ${tone.text} mb-1">${p.org}</p>
                <h3 class="font-display text-lg sm:text-xl font-bold text-zinc-950 dark:text-white leading-snug group-hover:text-lime-700 dark:group-hover:text-[#BEF264] transition-colors">${content.title}</h3>
              </div>
              <div class="flex flex-wrap gap-1.5">
                ${p.tags.slice(0, 3).map((tg) => `<span class="text-[11px] font-medium px-2.5 py-1 rounded-full bg-zinc-100 dark:bg-white/[0.05] border border-zinc-200/70 dark:border-white/[0.08] text-zinc-700 dark:text-zinc-300">${tg}</span>`).join('')}
              </div>
            </div>

            <div class="lg:col-span-3 p-5 sm:p-6 bg-lime-50/90 dark:bg-white/[0.03] border-t lg:border-t-0 lg:border-l border-zinc-200/80 dark:border-white/[0.08] flex flex-col justify-between gap-4">
              <div>
                <p class="text-[10px] font-mono-code font-bold uppercase tracking-wider text-lime-800 dark:text-[#BEF264] flex items-center gap-1.5">
                  <i data-lucide="trending-up" class="w-3.5 h-3.5" aria-hidden="true"></i>
                  <span>${t('case_result_label')}</span>
                </p>
                <p class="text-xs sm:text-sm font-extrabold text-zinc-950 dark:text-white leading-snug mt-1.5">${content.resultMetrics}</p>
              </div>
              <a href="case-study.html?id=${encodeURIComponent(p.id)}" class="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-zinc-950 dark:bg-[#BEF264] text-[#BEF264] dark:text-zinc-950 hover:bg-zinc-800 dark:hover:bg-lime-300 text-xs font-extrabold whitespace-nowrap transition-colors no-print">
                <span>${currentLang === 'en' ? 'View Details' : 'Xem chi tiết'}</span>
                <i data-lucide="arrow-right" class="w-3.5 h-3.5 shrink-0" aria-hidden="true"></i>
              </a>
            </div>
          </article>
        `;
      })
      .join('');
    refreshIcons();
  }

  // Credibility · Connected Vertical Career Timeline + 3 Horizontal Skill Matrix Rows
  function renderCredibility() {
    if (!DATA.credibility) return;
    const aboutEl = document.getElementById('credAboutText');
    const expGrid = document.getElementById('experienceGrid');
    const earlierGrid = document.getElementById('earlierRolesGrid');
    const earlierBtn = document.getElementById('toggleEarlierRolesBtn');
    const skillsGrid = document.getElementById('skillGroupsGrid');

    const fullQuote = `“${DATA.credibility.about[currentLang]}”`;
    if (aboutEl) {
      if (typewriterStarted) {
        startQuoteTypewriter(fullQuote);
      } else {
        aboutEl.textContent = fullQuote;
      }
    }

    const expIcons = ['cpu', 'megaphone', 'package-check', 'briefcase'];
    if (expGrid) {
      expGrid.innerHTML = DATA.credibility.experience
        .map((exp, idx) => {
          const tone = ACCENT_MAP[exp.accent] || ACCENT_MAP.sky;
          const iconName = expIcons[idx % expIcons.length];
          const oneLine = (exp.bullets[currentLang] && exp.bullets[currentLang][0]) || '';
          return `
            <article class="spotlight-card bento-card rounded-[20px] bg-white dark:bg-[#0E0E12] border border-zinc-200/90 dark:border-white/[0.09] ${tone.ring} p-4 sm:p-5 flex items-start gap-3.5 transition-all print-card">
              ${exp.logo ? `
              <div class="w-14 h-12 sm:w-16 sm:h-12 rounded-xl bg-white border border-zinc-200 dark:border-white/15 p-1.5 flex items-center justify-center shrink-0 mt-0.5 shadow-sm overflow-hidden">
                <img src="${exp.logo}" alt="${exp.company}" class="max-w-full max-h-full object-contain" loading="lazy" />
              </div>` : `
              <span class="w-10 h-10 rounded-xl ${tone.icon} flex items-center justify-center shrink-0 mt-0.5">
                <i data-lucide="${iconName}" class="w-5 h-5" aria-hidden="true"></i>
              </span>`}
              <div class="min-w-0 flex-1 space-y-1">
                <div class="flex flex-wrap items-center justify-between gap-2">
                  <h4 class="font-display font-bold text-sm sm:text-base text-zinc-950 dark:text-white leading-tight line-clamp-2">${exp.role}</h4>
                  <span class="font-mono-code text-[10px] font-bold px-2 py-0.5 rounded-full bg-zinc-100 dark:bg-white/[0.06] text-zinc-700 dark:text-[#BEF264] shrink-0">${exp.period[currentLang]}</span>
                </div>
                <p class="text-[11px] font-bold ${tone.text}">${exp.company}</p>
                <p class="text-xs text-zinc-600 dark:text-zinc-300 leading-relaxed pt-1">${oneLine}</p>
              </div>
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
          <article class="rounded-2xl bg-zinc-50 dark:bg-white/[0.03] border border-zinc-200 dark:border-white/[0.08] p-4 print-card">
            <div class="flex items-start justify-between gap-2 mb-1">
              <div>
                <h5 class="font-bold text-sm text-zinc-950 dark:text-white">${r.role}</h5>
                <p class="text-xs font-semibold text-lime-700 dark:text-[#BEF264]">${r.company}</p>
              </div>
              <span class="font-mono-code text-[10px] text-zinc-500 dark:text-zinc-400 shrink-0">${r.period}</span>
            </div>
            <p class="text-xs text-zinc-600 dark:text-zinc-300 leading-relaxed mt-1.5">${r[currentLang]}</p>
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
            <article class="spotlight-card bento-card w-[78vw] max-w-[300px] shrink-0 snap-start sm:w-auto sm:max-w-none rounded-[20px] bg-white dark:bg-[#0E0E12] border border-zinc-200/90 dark:border-white/[0.09] ${tone.ring} p-4 flex flex-col gap-3 transition-all print-card">
              <div class="flex items-center gap-2.5">
                <span class="w-9 h-9 rounded-xl ${tone.icon} flex items-center justify-center shrink-0">
                  <i data-lucide="${grp.icon}" class="w-4 h-4" aria-hidden="true"></i>
                </span>
                <h4 class="font-display font-bold text-xs sm:text-sm text-zinc-950 dark:text-white leading-tight">${copy.title}</h4>
              </div>
              <div class="flex flex-wrap gap-1.5">
                ${copy.skills
                  .slice(0, 4)
                  .map(
                    (s) => `
                    <span class="inline-flex items-center gap-1 text-[11px] font-medium px-2 py-0.5 rounded-full bg-zinc-100 dark:bg-white/[0.05] border border-zinc-200/80 dark:border-white/[0.08] text-zinc-700 dark:text-zinc-200">
                      <span class="w-1 h-1 rounded-full ${tone.dot} shrink-0"></span>
                      <span>${s}</span>
                    </span>
                  `
                  )
                  .join('')}
              </div>
            </article>
          `;
        })
        .join('');
    }
    refreshIcons();
  }

  // Social Proof · Partner Wall + 4-Column Tall Editorial Event Posters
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
            : 'bg-white border border-zinc-200/90';
          const logoHtml = b.logo
            ? `<div class="h-14 w-full rounded-xl ${logoBoxClass} px-3 flex items-center justify-center mb-2.5 overflow-hidden shadow-sm">
                 <img src="${b.logo}" alt="${b.name}" loading="lazy" class="max-h-9 max-w-[130px] w-auto object-contain" />
               </div>`
            : '';
          return `
          <div class="spotlight-card bento-card rounded-2xl bg-white dark:bg-[#0E0E12] border border-zinc-200/80 dark:border-white/[0.08] p-3 text-center hover:border-lime-600/60 dark:hover:border-[#BEF264]/45 transition-all print-card">
            ${logoHtml}
            <p class="font-bold text-xs text-zinc-950 dark:text-white truncate">${b.name}</p>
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

      eventsEl.innerHTML = visibleEvents
        .map((item) => {
          const copy = item[currentLang] || item.vi;
          const dateLabel = formatEventDate(item.date);
          const imgs = getEventImages(item);
          const coverSrc = imgs[0] || '';
          const multiBadge =
            imgs.length > 1
              ? `<span class="absolute top-3 right-3 inline-flex items-center gap-1 rounded-full bg-black/80 backdrop-blur-md text-white border border-white/20 px-2 py-0.5 text-[10px] font-mono-code font-bold">
                   <i data-lucide="images" class="w-3 h-3 text-[#BEF264]" aria-hidden="true"></i>
                   <span>${imgs.length}</span>
                 </span>`
              : '';
          const locText = copy.location || copy.meta || '';
          return `
          <button type="button" data-event-id="${item.id}" class="group relative aspect-[16/10] w-[82vw] max-w-[325px] shrink-0 snap-start md:w-auto md:max-w-none rounded-[24px] bg-zinc-950 border border-zinc-200 dark:border-white/[0.1] hover:border-[#BEF264] overflow-hidden text-left shadow-sm transition-all cursor-pointer print-card">
            <img src="${coverSrc}" alt="${copy.title}" loading="lazy" class="w-full h-full ${item.coverClass || 'object-cover object-center'} group-hover:scale-[1.04] transition-transform duration-500" />
            <div class="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent"></div>
            <span class="absolute top-3 left-3 rounded-full bg-[#BEF264] text-zinc-950 px-2.5 py-0.5 font-mono-code text-[10px] font-extrabold shadow">${dateLabel}</span>
            ${multiBadge}
            <div class="absolute bottom-4 inset-x-4 space-y-1">
              <span class="inline-block text-[9px] font-mono-code font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-purple-500/35 text-purple-100 border border-purple-400/40 backdrop-blur-sm">${copy.tag}</span>
              <h4 class="font-display text-base sm:text-lg font-bold text-white leading-snug line-clamp-1 group-hover:text-[#BEF264] transition-colors">${copy.title}</h4>
              ${locText ? `<p class="text-[11px] text-zinc-200 flex items-center gap-1 truncate"><i data-lucide="map-pin" class="w-3 h-3 text-[#BEF264] shrink-0" aria-hidden="true"></i><span class="truncate">${locText}</span></p>` : ''}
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
            <blockquote class="rounded-2xl bg-white dark:bg-[#0E0E12] border border-zinc-200 dark:border-white/[0.09] p-5 flex flex-col justify-between gap-4 print-card">
              <p class="text-xs sm:text-sm text-zinc-700 dark:text-zinc-200 leading-relaxed italic">“${item.quote}”</p>
              <footer class="pt-3 border-t border-zinc-200/70 dark:border-white/[0.08]">
                <p class="font-bold text-xs text-zinc-950 dark:text-white">${item.author}</p>
                <p class="text-[11px] text-zinc-500 dark:text-zinc-400">${item.role} · ${item.company}</p>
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
      convSocialSlot.innerHTML = `
        <div class="grid grid-cols-2 sm:grid-cols-3 gap-2 w-full">
          ${socialChannels
            .map((ch) => {
              if (ch.label === 'Email') {
                return `
              <button type="button" data-open-email-modal aria-label="Send Email" class="inline-flex items-center justify-center gap-1.5 px-2.5 py-2.5 rounded-xl bg-zinc-950 hover:bg-zinc-800 text-white text-xs font-bold transition-colors [&>svg]:shrink-0 [&>svg]:text-[#BEF264] whitespace-nowrap cursor-pointer">
                ${ch.svg}
                <span>${ch.label}</span>
              </button>`;
              }
              return `
              <a href="${ch.href}" ${ch.external ? 'target="_blank" rel="noopener noreferrer"' : ''} aria-label="${ch.label}" class="inline-flex items-center justify-center gap-1.5 px-2.5 py-2.5 rounded-xl bg-zinc-950 hover:bg-zinc-800 text-white text-xs font-bold transition-colors [&>svg]:shrink-0 [&>svg]:text-[#BEF264] whitespace-nowrap">
                ${ch.svg}
                <span>${ch.label}</span>
              </a>`;
            })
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
        ? 'filter-btn px-3.5 py-1.5 rounded-xl text-xs font-extrabold bg-zinc-950 dark:bg-[#BEF264] text-[#BEF264] dark:text-zinc-950 shadow-sm transition-all cursor-pointer'
        : 'filter-btn px-3.5 py-1.5 rounded-xl text-xs font-semibold text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-white/[0.06] hover:text-zinc-950 dark:hover:text-white transition-all cursor-pointer';
    });
  }

  function setupScrollProgressAndHeader() {
    const bar = document.getElementById('scrollProgress');
    const header = document.getElementById('siteHeader');
    if (!bar && !header) return;
    let ticking = false;
    const update = () => {
      const y = window.scrollY || 0;
      if (bar) {
        const docH = document.documentElement.scrollHeight - window.innerHeight;
        const pct = docH > 0 ? Math.min(100, Math.max(0, (y / docH) * 100)) : 0;
        bar.style.width = `${pct.toFixed(1)}%`;
      }
      if (header) {
        header.classList.toggle('header-scrolled', y > 24);
      }
      ticking = false;
    };
    window.addEventListener(
      'scroll',
      () => {
        if (!ticking) {
          window.requestAnimationFrame(update);
          ticking = true;
        }
      },
      { passive: true }
    );
    update();
  }

  function setupSpotlightCards() {
    if (!window.matchMedia || !window.matchMedia('(pointer: fine)').matches) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    document.addEventListener('pointermove', (e) => {
      const card = e.target.closest && e.target.closest('.spotlight-card');
      if (!card) return;
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
      card.style.setProperty('--my', `${e.clientY - rect.top}px`);
    });
  }

  function setupKineticBackground() {
    const canvas = document.getElementById('kineticBgCanvas');
    if (!canvas || !canvas.getContext) return;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = canvas.getContext('2d');
    let width = 0;
    let height = 0;
    let rafId = null;
    const pointer = { x: -9999, y: -9999 };
    const NODE_COUNT = window.innerWidth < 768 ? 28 : 48;
    const MAX_DIST = 145;
    const nodes = [];

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    for (let i = 0; i < NODE_COUNT; i++) {
      nodes.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.42,
        vy: (Math.random() - 0.5) * 0.42,
        r: Math.random() * 1.6 + 0.9,
        tint: i % 3 === 0 ? 'lime' : 'violet'
      });
    }

    const draw = () => {
      if (document.hidden) {
        rafId = null;
        return;
      }
      ctx.clearRect(0, 0, width, height);
      const isDark = document.documentElement.classList.contains('dark');

      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        n.x += n.vx;
        n.y += n.vy;
        if (n.x < 0 || n.x > width) n.vx *= -1;
        if (n.y < 0 || n.y > height) n.vy *= -1;

        const dxp = n.x - pointer.x;
        const dyp = n.y - pointer.y;
        const distP = Math.hypot(dxp, dyp);
        if (distP < 120 && distP > 1) {
          n.x += (dxp / distP) * 0.7;
          n.y += (dyp / distP) * 0.7;
        }

        for (let j = i + 1; j < nodes.length; j++) {
          const m = nodes[j];
          const d = Math.hypot(n.x - m.x, n.y - m.y);
          if (d < MAX_DIST) {
            const alpha = (1 - d / MAX_DIST) * (isDark ? 0.22 : 0.14);
            ctx.strokeStyle = n.tint === 'lime'
              ? `rgba(190, 242, 100, ${alpha.toFixed(3)})`
              : `rgba(168, 85, 247, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 0.8;
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(m.x, m.y);
            ctx.stroke();
          }
        }

        ctx.fillStyle = n.tint === 'lime'
          ? (isDark ? 'rgba(190, 242, 100, 0.75)' : 'rgba(77, 124, 15, 0.45)')
          : (isDark ? 'rgba(168, 85, 247, 0.7)' : 'rgba(126, 34, 206, 0.35)');
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fill();
      }

      rafId = window.requestAnimationFrame(draw);
    };

    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('pointermove', (e) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
    }, { passive: true });
    document.addEventListener('visibilitychange', () => {
      if (!document.hidden && !rafId) rafId = window.requestAnimationFrame(draw);
    });
    rafId = window.requestAnimationFrame(draw);
  }

  function applyLanguage(lang) {
    currentLang = lang;
    document.documentElement.lang = lang;
    document.querySelectorAll('.lang-toggle-btn').forEach((btn) => {
      btn.textContent = lang === 'vi' ? 'EN' : 'VI';
      btn.setAttribute('aria-pressed', String(lang === 'en'));
    });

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
    const sections = ['top', 'solutions', 'case-studies', 'credibility', 'social-proof', 'contact']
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

  function setupMobileAutoSlide() {
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const isMobile = () => window.matchMedia && window.matchMedia('(max-width: 767px)').matches;

    const createAutoCarousel = (el, intervalMs, extraCanRun) => {
      if (!el) return;
      let isVisible = false;
      let pausedUntil = 0;
      const pause = () => { pausedUntil = Date.now() + 8000; };
      ['touchstart', 'pointerdown', 'wheel'].forEach((evt) => {
        el.addEventListener(evt, pause, { passive: true });
      });

      if ('IntersectionObserver' in window) {
        const obs = new IntersectionObserver((entries) => {
          entries.forEach((entry) => { isVisible = entry.isIntersecting; });
        }, { threshold: 0.25 });
        obs.observe(el);
      } else {
        isVisible = true;
      }

      setInterval(() => {
        if (!isMobile() || document.hidden || !isVisible || Date.now() < pausedUntil) return;
        if (typeof extraCanRun === 'function' && !extraCanRun()) return;
        const items = Array.from(el.children);
        if (items.length <= 1 || el.scrollWidth <= el.clientWidth + 8) return;

        if (el.scrollLeft + el.clientWidth >= el.scrollWidth - 24) {
          el.scrollTo({ left: 0, behavior: 'smooth' });
          return;
        }
        const nextItem = items.find((item) => (item.offsetLeft - el.offsetLeft) > el.scrollLeft + 16);
        const nextLeft = nextItem ? Math.max(0, nextItem.offsetLeft - el.offsetLeft) : 0;
        el.scrollTo({ left: nextLeft, behavior: 'smooth' });
      }, intervalMs);
    };

    // 1. Solutions mobile auto-switcher
    const solSection = document.getElementById('solutions');
    if (solSection && DATA.solutions && DATA.solutions.length > 1) {
      let solVisible = false;
      let solPausedUntil = 0;
      const pauseSol = () => { solPausedUntil = Date.now() + 12000; };
      ['touchstart', 'pointerdown', 'click'].forEach((evt) => {
        solSection.addEventListener(evt, pauseSol, { passive: true });
      });
      if ('IntersectionObserver' in window) {
        const solObs = new IntersectionObserver((entries) => {
          entries.forEach((entry) => { solVisible = entry.isIntersecting; });
        }, { threshold: 0.2 });
        solObs.observe(solSection);
      } else {
        solVisible = true;
      }
      setInterval(() => {
        if (!isMobile() || document.hidden || !solVisible || Date.now() < solPausedUntil) return;
        const curIdx = DATA.solutions.findIndex((s) => s.id === activeSolutionId);
        const nextIdx = (curIdx + 1) % DATA.solutions.length;
        activeSolutionId = DATA.solutions[nextIdx].id;
        renderSolutions();
        const tabsEl = document.getElementById('solutionTabs');
        const activeBtn = tabsEl && tabsEl.querySelector(`[data-solution-tab="${activeSolutionId}"]`);
        if (tabsEl && activeBtn) {
          const targetLeft = Math.max(0, activeBtn.offsetLeft - (tabsEl.clientWidth - activeBtn.offsetWidth) / 2);
          tabsEl.scrollTo({ left: targetLeft, behavior: 'smooth' });
        }
      }, 4500);
    }

    // 2. Case Studies mobile auto-carousel
    createAutoCarousel(document.getElementById('caseStudiesGrid'), 4000);

    // 3. Events & Seminars mobile auto-carousel (paused when modal is open)
    createAutoCarousel(document.getElementById('eventsList'), 4200, () => !activeEventId);
  }

  document.addEventListener('DOMContentLoaded', () => {
    const yearEl = document.getElementById('yearNow');
    if (yearEl) yearEl.textContent = new Date().getFullYear();

    let savedTheme = 'dark';
    let savedLang = 'en';
    try {
      savedTheme = sessionStorage.getItem('portfolio_theme') === 'light' ? 'light' : 'dark';
      savedLang = sessionStorage.getItem('portfolio_lang') === 'vi' ? 'vi' : 'en';
    } catch (e) {}

    applyTheme(savedTheme);
    applyLanguage(savedLang);
    applyFilterStyles('projectFilters', 'data-filter', currentProjectFilter);
    setupRevealObserver();
    setupScrollSpy();
    setupScrollProgressAndHeader();
    setupSpotlightCards();
    setupKineticBackground();
    setupMobileAutoSlide();

    // Trigger typewriter quote once when #credibility enters viewport
    const credSection = document.getElementById('credibility');
    if (credSection && 'IntersectionObserver' in window) {
      const twObs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting && !typewriterStarted) {
              typewriterStarted = true;
              if (DATA.credibility && DATA.credibility.about) {
                startQuoteTypewriter(`“${DATA.credibility.about[currentLang]}”`);
              }
              twObs.disconnect();
            }
          });
        },
        { threshold: 0.2 }
      );
      twObs.observe(credSection);
    }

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

    document.querySelectorAll('.theme-toggle-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const isDark = document.documentElement.classList.contains('dark');
        applyTheme(isDark ? 'light' : 'dark');
      });
    });

    document.querySelectorAll('.lang-toggle-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        applyLanguage(currentLang === 'vi' ? 'en' : 'vi');
      });
    });

    // Interactive Solution Tabs switcher
    const solTabs = document.getElementById('solutionTabs');
    if (solTabs) {
      solTabs.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-solution-tab]');
        if (!btn) return;
        activeSolutionId = btn.getAttribute('data-solution-tab');
        renderSolutions();
      });
    }

    const mobileMenu = document.getElementById('mobileMenu');
    const mobileBtn = document.getElementById('mobileMenuBtn');
    const toggleMobileMenu = (forceClose = false) => {
      if (!mobileMenu || !mobileBtn) return;
      const shouldHide = forceClose ? true : !mobileMenu.classList.contains('hidden');
      mobileMenu.classList.toggle('hidden', shouldHide);
      mobileBtn.setAttribute('aria-expanded', String(!shouldHide));
    };
    if (mobileBtn) mobileBtn.addEventListener('click', () => toggleMobileMenu(false));
    document.querySelectorAll('.mobile-nav-link').forEach((link) => {
      link.addEventListener('click', () => toggleMobileMenu(true));
    });

    // Hero 3-unit pill jump to #solutions and activate matching tab
    document.querySelectorAll('[data-jump-solution]').forEach((el) => {
      el.addEventListener('click', (e) => {
        e.preventDefault();
        const id = el.getAttribute('data-jump-solution');
        if (id) {
          activeSolutionId = id;
          renderSolutions();
        }
        const sec = document.getElementById('solutions');
        if (sec) {
          sec.classList.add('is-visible');
          sec.scrollIntoView({ behavior: 'smooth' });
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

    let lastEmailTrigger = null;
    const emailModal = document.getElementById('emailModal');
    const closeEmailModalBtn = document.getElementById('closeEmailModalBtn');
    const emailForm = document.getElementById('emailContactForm');
    const emailStatus = document.getElementById('emailFormStatus');
    const emailSubmitBtn = document.getElementById('emailSubmitBtn');
    const emailSubmitLabel = document.getElementById('emailSubmitLabel');

    const openEmailModal = (trigger) => {
      if (!emailModal) return;
      lastEmailTrigger = trigger || null;
      if (emailStatus) {
        emailStatus.classList.add('hidden');
        emailStatus.textContent = '';
      }
      emailModal.classList.remove('hidden');
      document.body.style.overflow = 'hidden';
      refreshIcons();
      const firstInput = document.getElementById('emailName');
      if (firstInput) setTimeout(() => firstInput.focus(), 60);
    };

    const closeEmailModal = () => {
      if (!emailModal || emailModal.classList.contains('hidden')) return;
      emailModal.classList.add('hidden');
      document.body.style.overflow = '';
      if (lastEmailTrigger && typeof lastEmailTrigger.focus === 'function') {
        lastEmailTrigger.focus();
      }
      lastEmailTrigger = null;
    };

    if (closeEmailModalBtn) closeEmailModalBtn.addEventListener('click', closeEmailModal);
    if (emailModal) {
      emailModal.addEventListener('click', (e) => {
        if (e.target.id === 'emailModal') closeEmailModal();
      });
    }

    if (emailForm) {
      emailForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        if (emailStatus) emailStatus.classList.add('hidden');
        if (emailSubmitBtn) emailSubmitBtn.disabled = true;
        if (emailSubmitLabel) emailSubmitLabel.textContent = t('email_sending_btn');

        const fd = new FormData(emailForm);
        const gotcha = String(fd.get('_gotcha') || '').trim();
        if (gotcha) {
          if (emailSubmitBtn) emailSubmitBtn.disabled = false;
          if (emailSubmitLabel) emailSubmitLabel.textContent = t('email_submit_btn');
          return;
        }
        const name = String(fd.get('name') || '').trim();
        const email = String(fd.get('email') || '').trim();
        const phone = String(fd.get('phone') || '').trim();
        const topic = String(fd.get('topic') || '').trim() || 'B2B Partnership Inquiry';
        const message = String(fd.get('message') || '').trim();

        const fsPayload = {
          name,
          email,
          phone: phone || '—',
          topic,
          message,
          _subject: `[letrongngocho.cv] ${topic} — ${name}`,
          _replyto: email,
          _template: 'table'
        };

        try {
          const resp = await fetch('https://formsubmit.co/ajax/holtn@vietglobalsupply.vn', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              Accept: 'application/json'
            },
            body: JSON.stringify(fsPayload)
          });
          const data = await resp.json().catch(() => ({}));
          if (!resp.ok || data.success === 'false' || data.success === false) {
            throw new Error(data.message || t('email_error_msg'));
          }
          if (emailStatus) {
            const msgText = (data.message && /activat/i.test(data.message))
              ? (currentLang === 'vi'
                ? 'Đã gửi yêu cầu kích hoạt tới holtn@vietglobalsupply.vn. Vui lòng mở hộp thư bấm "Activate Form" (chỉ 1 lần duy nhất) để hoàn tất!'
                : 'Activation email sent to holtn@vietglobalsupply.vn. Please click "Activate Form" once to complete setup!')
              : t('email_success_msg');
            emailStatus.className = 'rounded-xl px-3.5 py-2.5 text-xs font-semibold bg-emerald-500/15 border border-emerald-400/35 text-emerald-300';
            emailStatus.textContent = msgText;
            emailStatus.classList.remove('hidden');
          }
          try {
            fetch('/api/track', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                event_type: 'click',
                event_name: 'cta_contact',
                event_label: `Email Form Sent (${topic.slice(0, 50)})`,
                page_path: '/',
                session_id: sessionStorage.getItem('ho_sid') || 's_email',
                visitor_id: localStorage.getItem('ho_vid') || 'v_email',
                is_returning: true,
                source: 'Direct'
              }),
              keepalive: true
            }).catch(() => {});
          } catch {}
          emailForm.reset();
        } catch (err) {
          if (emailStatus) {
            emailStatus.className = 'rounded-xl px-3.5 py-2.5 text-xs font-semibold bg-red-500/15 border border-red-400/35 text-red-300';
            emailStatus.textContent = (err && err.message) || t('email_error_msg');
            emailStatus.classList.remove('hidden');
          }
        } finally {
          if (emailSubmitBtn) emailSubmitBtn.disabled = false;
          if (emailSubmitLabel) emailSubmitLabel.textContent = t('email_submit_btn');
        }
      });
    }

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeEventModal();
        closeEmailModal();
        toggleMobileMenu(true);
      } else if (activeEventId && activeSlideCount > 1 && e.key === 'ArrowLeft') {
        goToEventSlide(activeSlideIndex - 1);
      } else if (activeEventId && activeSlideCount > 1 && e.key === 'ArrowRight') {
        goToEventSlide(activeSlideIndex + 1);
      }
    });

    document.addEventListener('click', (e) => {
      const emailBtn = e.target.closest('[data-open-email-modal]');
      if (emailBtn) {
        openEmailModal(emailBtn);
        return;
      }
      const btn = e.target.closest('.copy-btn');
      if (btn) copyText(btn.getAttribute('data-copy'));
    });

    refreshIcons();
  });
})();
