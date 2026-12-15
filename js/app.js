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
  let lastLightboxTrigger = null;
  let toastTimer = null;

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
          <div class="rounded-2xl bg-white/95 dark:bg-[#0D1424]/95 border border-slate-200/90 dark:border-slate-800 px-5 py-4 shadow-sm print-card">
            <p class="text-xl sm:text-2xl font-extrabold tracking-tight ${tone.text}">${val}</p>
            <p class="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-1 font-medium">${item[currentLang]}</p>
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

  // Block 3 · Case Studies (5 projects with 3-part breakdown + real photo)
  function renderCaseStudies() {
    const grid = document.getElementById('caseStudiesGrid');
    if (!grid || !DATA.projects) return;

    const list =
      currentProjectFilter === 'all'
        ? DATA.projects
        : DATA.projects.filter((p) => p.category === currentProjectFilter);

    grid.innerHTML = list
      .map((p, idx) => {
        const content = p[currentLang];
        const tone = ACCENT_MAP[p.accent] || ACCENT_MAP.sky;
        const fullSpan = list.length % 2 === 1 && idx === list.length - 1 ? 'lg:col-span-2' : '';

        return `
          <article class="${fullSpan} group rounded-3xl bg-slate-50 dark:bg-[#0D1424] border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm ${tone.ring} transition-all flex flex-col justify-between print-card">
            <div>
              <div class="aspect-[16/9] w-full overflow-hidden border-b border-slate-200/80 dark:border-slate-800 bg-slate-900 relative no-print">
                <img src="${p.image}" alt="${content.title}" loading="lazy" class="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500" />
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

  // Block 5 · Social Proof (Partner Wall + 3 Real Photos + Auto-hidden Testimonials)
  function renderSocialProof() {
    if (!DATA.socialProof) return;
    const wall = document.getElementById('partnerWallGrid');
    const photos = document.getElementById('fieldPhotosGrid');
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

    if (photos) {
      photos.innerHTML = DATA.socialProof.fieldPhotos
        .map((item) => {
          const copy = item[currentLang];
          return `
            <button
              type="button"
              data-gallery-id="${item.id}"
              class="${item.span} group relative overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-900 text-left h-60 sm:h-68 shadow-sm hover:shadow-md transition-all cursor-pointer">
              <img src="${item.image}" alt="${copy.title}" loading="lazy" class="w-full h-full ${item.imgClass} group-hover:scale-[1.04] transition-transform duration-500" />
              <div class="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/30 to-transparent"></div>
              <div class="absolute bottom-0 inset-x-0 p-4 sm:p-5">
                <span class="inline-block text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-200 border border-cyan-400/30 mb-1.5">${copy.tag}</span>
                <h4 class="text-sm sm:text-base font-bold text-white leading-snug">${copy.title}</h4>
                <p class="text-xs text-slate-300 mt-0.5 line-clamp-1">${copy.caption}</p>
              </div>
            </button>
          `;
        })
        .join('');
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

  // Block 6 · Conversion Footer Channels (1-tap Email / Copy / Gmail / Websites / 6-Icon Social Bar)
  function renderConversionFooter() {
    const emailSlot = document.getElementById('conversionEmailsList');
    const siteSlot = document.getElementById('conversionWebsitesList');
    const convSocialSlot = document.getElementById('conversionSocialIcons');
    const footerSocialSlot = document.getElementById('footerSocialIcons');

    if (emailSlot && DATA.profile.emails) {
      emailSlot.innerHTML = DATA.profile.emails
        .map((em) => {
          const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(em.address)}`;
          return `
            <div class="flex flex-wrap items-center justify-between gap-2 p-3 rounded-xl bg-slate-950/60 border border-white/10">
              <div class="min-w-0">
                <p class="text-[10px] font-bold uppercase tracking-wider text-slate-400">${em.label}</p>
                <a href="mailto:${em.address}" class="text-sm font-bold text-white hover:text-cyan-300 truncate block">${em.address}</a>
              </div>
              <div class="flex items-center gap-1.5 shrink-0 no-print">
                <a href="${gmailUrl}" target="_blank" rel="noopener noreferrer" class="px-2.5 py-1.5 rounded-lg text-[11px] font-bold bg-cyan-400/15 hover:bg-cyan-400/25 text-cyan-200 border border-cyan-400/30 transition-colors">${t('conv_gmail_btn')}</a>
                <button type="button" data-copy="${em.address}" class="copy-btn px-2.5 py-1.5 rounded-lg text-[11px] font-semibold bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer">${t('conv_copy_btn')}</button>
              </div>
            </div>
          `;
        })
        .join('');
    }

    if (siteSlot && DATA.profile.websites) {
      siteSlot.innerHTML = DATA.profile.websites
        .map(
          (w) => `
          <a href="${w.url}" target="_blank" rel="noopener noreferrer" class="flex items-center justify-between gap-2 p-2.5 rounded-xl bg-slate-950/60 border border-white/10 hover:border-cyan-400/50 transition-colors">
            <div>
              <p class="text-[10px] font-bold uppercase tracking-wider text-slate-400">${w.label}</p>
              <span class="text-xs font-bold text-white">${w.display}</span>
            </div>
            <i data-lucide="external-link" class="w-3.5 h-3.5 text-cyan-400 shrink-0" aria-hidden="true"></i>
          </a>
        `
        )
        .join('');
    }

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
        <p class="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-2.5">${quickTitle}</p>
        <div class="grid grid-cols-2 sm:grid-cols-3 gap-2">
          ${socialChannels
            .map(
              (ch) => `
              <a href="${ch.href}" ${ch.external ? 'target="_blank" rel="noopener noreferrer"' : ''} aria-label="${ch.label}" class="inline-flex items-center justify-center gap-1.5 px-2.5 py-2 rounded-xl border text-[11px] font-bold transition-colors ${ch.bg} [&>svg]:shrink-0">
                ${ch.svg}
                <span>${ch.label}</span>
              </a>
            `
            )
            .join('')}
        </div>
      `;
    }

    if (footerSocialSlot) {
      footerSocialSlot.innerHTML = socialChannels
        .map(
          (ch) => `
          <a href="${ch.href}" ${ch.external ? 'target="_blank" rel="noopener noreferrer"' : ''} aria-label="${ch.label}" title="${ch.label}" class="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-[11px] font-semibold transition-colors ${ch.footerBg} [&>svg]:shrink-0">
            ${ch.svg}
            <span class="hidden sm:inline">${ch.label}</span>
          </a>
        `
        )
        .join('');
    }
    refreshIcons();
  }

  function openLightbox(itemId, triggerBtn) {
    const item = (DATA.socialProof.fieldPhotos || []).find((g) => g.id === itemId);
    const modal = document.getElementById('lightboxModal');
    if (!item || !modal) return;
    if (triggerBtn) lastLightboxTrigger = triggerBtn;

    const copy = item[currentLang];
    document.getElementById('lightboxImg').src = item.image;
    document.getElementById('lightboxImg').alt = copy.title;
    document.getElementById('lightboxTag').textContent = copy.tag;
    document.getElementById('lightboxTitle').textContent = copy.title;
    document.getElementById('lightboxCaption').textContent = copy.caption;

    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
    refreshIcons();
    const closeBtn = document.getElementById('closeLightboxBtn');
    if (closeBtn) closeBtn.focus();
  }

  function closeLightbox() {
    const modal = document.getElementById('lightboxModal');
    if (!modal || modal.classList.contains('hidden')) return;
    modal.classList.add('hidden');
    document.body.style.overflow = '';
    if (lastLightboxTrigger && typeof lastLightboxTrigger.focus === 'function') {
      lastLightboxTrigger.focus();
    }
    lastLightboxTrigger = null;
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

    try {
      localStorage.setItem('portfolio_lang', lang);
    } catch (e) {}
  }

  function applyTheme(theme) {
    const isDark = theme === 'dark';
    document.documentElement.classList.toggle('dark', isDark);
    const themeToggle = document.getElementById('themeToggle');
    if (themeToggle) themeToggle.setAttribute('aria-pressed', String(isDark));
    try {
      localStorage.setItem('portfolio_theme', theme);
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
      savedTheme = localStorage.getItem('portfolio_theme') || 'dark';
      savedLang = localStorage.getItem('portfolio_lang') || 'vi';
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

    document.querySelectorAll('.print-cv-btn').forEach((btn) => {
      btn.addEventListener('click', () => window.print());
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

    // Case study filters
    const projFilters = document.getElementById('projectFilters');
    if (projFilters) {
      projFilters.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-filter]');
        if (!btn) return;
        currentProjectFilter = btn.getAttribute('data-filter');
        applyFilterStyles('projectFilters', 'data-filter', currentProjectFilter);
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

    // Gallery Lightbox
    const photosGrid = document.getElementById('fieldPhotosGrid');
    if (photosGrid) {
      photosGrid.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-gallery-id]');
        if (btn) openLightbox(btn.getAttribute('data-gallery-id'), btn);
      });
    }
    const closeLightboxBtn = document.getElementById('closeLightboxBtn');
    const lightboxModal = document.getElementById('lightboxModal');
    if (closeLightboxBtn) closeLightboxBtn.addEventListener('click', closeLightbox);
    if (lightboxModal) {
      lightboxModal.addEventListener('click', (e) => {
        if (e.target.id === 'lightboxModal') closeLightbox();
      });
    }

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeLightbox();
        toggleMobileMenu(true);
      }
    });

    document.addEventListener('click', (e) => {
      const btn = e.target.closest('.copy-btn');
      if (btn) copyText(btn.getAttribute('data-copy'));
    });

    refreshIcons();
  });
})();
