(function () {
  let currentRange = '30d';
  let trendChartInstance = null;
  let sourcesChartInstance = null;

  const loginView = document.getElementById('loginView');
  const dashboardView = document.getElementById('dashboardView');
  const loginForm = document.getElementById('loginForm');
  const loginError = document.getElementById('loginError');
  const loginSubmitBtn = document.getElementById('loginSubmitBtn');
  const togglePassBtn = document.getElementById('togglePassBtn');
  const passwordInput = document.getElementById('passwordInput');
  const usernameInput = document.getElementById('usernameInput');
  const refreshBtn = document.getElementById('refreshBtn');
  const logoutBtn = document.getElementById('logoutBtn');
  const setupBanner = document.getElementById('setupBanner');
  const missingVarsText = document.getElementById('missingVarsText');
  const statsError = document.getElementById('statsError');
  const lastUpdatedText = document.getElementById('lastUpdatedText');
  const adminUserLabel = document.getElementById('adminUserLabel');

  function esc(str) {
    return String(str || '').replace(/[&<>"']/g, (c) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[c]));
  }

  function formatDuration(sec) {
    const s = Math.max(0, Math.round(Number(sec) || 0));
    if (s < 60) return `${s}s`;
    const m = Math.floor(s / 60);
    const rem = s % 60;
    return rem ? `${m}p ${rem}s` : `${m}p`;
  }

  function formatTimeVN(iso) {
    try {
      return new Intl.DateTimeFormat('vi-VN', {
        timeZone: 'Asia/Ho_Chi_Minh',
        hour: '2-digit', minute: '2-digit', day: '2-digit', month: '2-digit'
      }).format(new Date(iso));
    } catch {
      return iso;
    }
  }

  function showLogin() {
    loginView.classList.remove('hidden');
    dashboardView.classList.add('hidden');
  }

  function showDashboard() {
    loginView.classList.add('hidden');
    dashboardView.classList.remove('hidden');
    updateRangeButtons();
  }

  function updateRangeButtons() {
    document.querySelectorAll('.range-btn').forEach((btn) => {
      const active = btn.dataset.range === currentRange;
      btn.className = active
        ? 'range-btn px-3.5 py-1.5 rounded-xl text-xs font-bold bg-[#BEF264] text-zinc-950 transition-colors cursor-pointer'
        : 'range-btn px-3.5 py-1.5 rounded-xl text-xs font-bold text-zinc-400 hover:text-white transition-colors cursor-pointer';
    });
  }

  function renderTrendChart(series) {
    const canvas = document.getElementById('trendChart');
    if (!canvas || typeof Chart === 'undefined') return;
    if (trendChartInstance) trendChartInstance.destroy();

    const labels = series.map((d) => d.date.slice(5).split('-').reverse().join('/'));
    const views = series.map((d) => d.views);
    const visitors = series.map((d) => d.visitors);

    trendChartInstance = new Chart(canvas.getContext('2d'), {
      type: 'line',
      data: {
        labels: labels.length ? labels : ['—'],
        datasets: [
          {
            label: 'Lượt xem',
            data: views.length ? views : [0],
            borderColor: '#BEF264',
            backgroundColor: 'rgba(190, 242, 100, 0.14)',
            tension: 0.35,
            fill: true,
            borderWidth: 2.5,
            pointRadius: 3
          },
          {
            label: 'Khách duy nhất',
            data: visitors.length ? visitors : [0],
            borderColor: '#A855F7',
            backgroundColor: 'rgba(168, 85, 247, 0.08)',
            tension: 0.35,
            fill: true,
            borderWidth: 2,
            pointRadius: 3
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        interaction: { mode: 'index', intersect: false },
        plugins: {
          legend: { labels: { color: '#D4D4D8', font: { size: 12 } } }
        },
        scales: {
          x: { ticks: { color: '#A1A1AA', font: { size: 11 } }, grid: { color: 'rgba(255,255,255,0.05)' } },
          y: { beginAtZero: true, ticks: { color: '#A1A1AA', precision: 0 }, grid: { color: 'rgba(255,255,255,0.06)' } }
        }
      }
    });
  }

  function renderSourcesChart(sources) {
    const canvas = document.getElementById('sourcesChart');
    if (!canvas || typeof Chart === 'undefined') return;
    if (sourcesChartInstance) sourcesChartInstance.destroy();

    const hasData = sources && sources.length > 0;
    const labels = hasData ? sources.map((s) => s.name) : ['Chưa có dữ liệu'];
    const data = hasData ? sources.map((s) => s.count) : [1];
    const palette = ['#BEF264', '#A855F7', '#38BDF8', '#10B981', '#F59E0B', '#F43F5E', '#71717A', '#EC4899'];

    sourcesChartInstance = new Chart(canvas.getContext('2d'), {
      type: 'doughnut',
      data: {
        labels,
        datasets: [{
          data,
          backgroundColor: hasData ? palette.slice(0, labels.length) : ['rgba(255,255,255,0.08)'],
          borderColor: '#0E0E12',
          borderWidth: 2
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        cutout: '62%',
        plugins: {
          legend: {
            position: 'bottom',
            labels: { color: '#D4D4D8', boxWidth: 10, padding: 10, font: { size: 11 } }
          }
        }
      }
    });
  }

  function renderBarList(el, items, emptyText, labelFn, colorClass) {
    if (!el) return;
    if (!items || items.length === 0) {
      el.innerHTML = `<p class="text-xs text-zinc-500 py-3">${emptyText}</p>`;
      return;
    }
    const maxVal = Math.max(...items.map((i) => i.count), 1);
    el.innerHTML = items.map((item) => {
      const pct = Math.max(4, Math.round((item.count / maxVal) * 100));
      return `
        <div class="space-y-1">
          <div class="flex items-center justify-between gap-2 text-xs">
            <span class="text-zinc-200 truncate">${labelFn(item)}</span>
            <span class="font-mono font-bold text-white shrink-0">${item.count}</span>
          </div>
          <div class="h-1.5 rounded-full bg-white/[0.06] overflow-hidden">
            <div class="h-full rounded-full ${colorClass}" style="width:${pct}%"></div>
          </div>
        </div>
      `;
    }).join('');
  }

  const FEATURE_BADGES = {
    cta_contact: { text: 'CTA', cls: 'bg-[#BEF264]/15 text-[#BEF264]' },
    email_inquiry: { text: 'EMAIL', cls: 'bg-emerald-500/15 text-emerald-300' },
    solution_tab: { text: 'GIẢI PHÁP', cls: 'bg-sky-500/15 text-sky-300' },
    solution_detail: { text: 'HỒ SƠ', cls: 'bg-sky-500/15 text-sky-300' },
    case_study_open: { text: 'DỰ ÁN', cls: 'bg-purple-500/15 text-purple-300' },
    event_open: { text: 'SỰ KIỆN', cls: 'bg-amber-500/15 text-amber-300' },
    nav_click: { text: 'MENU', cls: 'bg-white/10 text-zinc-300' }
  };

  function renderStats(data) {
    const s = data.summary;
    document.getElementById('kpiViews').textContent = s.totalPageviews.toLocaleString('vi-VN');
    document.getElementById('kpiVisitors').textContent = s.uniqueVisitors.toLocaleString('vi-VN');
    document.getElementById('kpiReturning').textContent = `${s.returningRate}%`;
    document.getElementById('kpiDuration').textContent = formatDuration(s.avgDurationSec);
    document.getElementById('kpiCta').textContent = s.ctaClicks.toLocaleString('vi-VN');
    document.getElementById('kpiCtaRate').textContent = `${s.ctaRate}%`;

    renderTrendChart(data.dailySeries || []);
    renderSourcesChart(data.sources || []);

    renderBarList(
      document.getElementById('locationsList'),
      data.locations,
      'Chưa có dữ liệu khu vực.',
      (it) => `${esc(it.city)} <span class="text-zinc-500">· ${esc(it.country)}</span>`,
      'bg-emerald-400'
    );

    const devTotal = (data.devices.Mobile + data.devices.Desktop + data.devices.Tablet) || 1;
    const devItems = [
      { name: 'Mobile', count: data.devices.Mobile, pct: Math.round((data.devices.Mobile / devTotal) * 100), color: 'bg-[#BEF264]' },
      { name: 'Desktop', count: data.devices.Desktop, pct: Math.round((data.devices.Desktop / devTotal) * 100), color: 'bg-purple-400' },
      { name: 'Tablet', count: data.devices.Tablet, pct: Math.round((data.devices.Tablet / devTotal) * 100), color: 'bg-sky-400' }
    ];
    document.getElementById('devicesBreakdown').innerHTML = devItems.map((d) => `
      <div class="space-y-1">
        <div class="flex items-center justify-between text-xs">
          <span class="text-zinc-300 font-medium">${d.name}</span>
          <span class="font-mono text-zinc-400">${d.count} (${d.pct}%)</span>
        </div>
        <div class="h-1.5 rounded-full bg-white/[0.06] overflow-hidden">
          <div class="h-full rounded-full ${d.color}" style="width:${d.count ? Math.max(4, d.pct) : 0}%"></div>
        </div>
      </div>
    `).join('');

    const browsersEl = document.getElementById('browsersList');
    if (data.browsers && data.browsers.length) {
      browsersEl.innerHTML = data.browsers.map((b) =>
        `<span class="px-2 py-1 rounded-lg bg-white/[0.05] border border-white/[0.08] text-[11px] text-zinc-300">${esc(b.name)} <strong class="text-white">${b.count}</strong></span>`
      ).join('');
    } else {
      browsersEl.innerHTML = '<span class="text-xs text-zinc-500">Chưa có dữ liệu</span>';
    }

    renderBarList(
      document.getElementById('featuresList'),
      data.topFeatures,
      'Chưa ghi nhận lượt bấm tính năng nào.',
      (it) => {
        const badge = FEATURE_BADGES[it.name] || { text: 'CLICK', cls: 'bg-white/10 text-zinc-300' };
        return `<span class="inline-block px-1.5 py-0.5 rounded text-[9px] font-mono font-bold mr-1.5 ${badge.cls}">${badge.text}</span>${esc(it.label)}`;
      },
      'bg-[#BEF264]'
    );

    renderBarList(
      document.getElementById('pagesList'),
      data.topPages,
      'Chưa có dữ liệu trang.',
      (it) => `<span class="font-mono text-[11px]">${esc(it.name)}</span>`,
      'bg-purple-400'
    );

    const inquiriesEl = document.getElementById('inquiriesList');
    const inquiriesBadge = document.getElementById('inquiriesCountBadge');
    const inquiries = data.inquiries || [];
    if (inquiriesBadge) inquiriesBadge.textContent = String(inquiries.length);
    if (inquiriesEl) {
      if (inquiries.length === 0) {
        inquiriesEl.innerHTML = '<p class="text-xs text-zinc-500 py-3">Chưa có tin nhắn liên hệ nào từ khách hàng.</p>';
      } else {
        inquiriesEl.innerHTML = inquiries.map((inq) => {
          const mailHref = `mailto:${encodeURIComponent(inq.email)}?subject=${encodeURIComponent('Re: ' + (inq.topic || 'Liên hệ từ letrongngocho.cv'))}`;
          const phoneClean = String(inq.phone || '').replace(/[^0-9+]/g, '');
          return `
            <article class="rounded-2xl bg-black/40 border border-white/[0.08] p-4 space-y-2.5">
              <div class="flex flex-wrap items-start justify-between gap-2">
                <div class="min-w-0">
                  <div class="flex flex-wrap items-center gap-2">
                    <h3 class="font-bold text-sm text-white">${esc(inq.name)}</h3>
                    <span class="px-2 py-0.5 rounded-full bg-[#BEF264]/15 text-[#BEF264] font-mono text-[10px] font-bold">${esc(inq.topic)}</span>
                  </div>
                  <p class="text-[11px] text-zinc-400 mt-0.5">${esc(inq.email)}${inq.phone ? ` · ${esc(inq.phone)}` : ''} · ${esc(inq.city)} · ${formatTimeVN(inq.created_at)}</p>
                </div>
                <div class="flex items-center gap-1.5 shrink-0">
                  <a href="${mailHref}" class="px-3 py-1.5 rounded-xl bg-[#BEF264] hover:bg-lime-300 text-zinc-950 text-[11px] font-bold transition-colors">Trả lời Email</a>
                  ${phoneClean ? `<a href="tel:${phoneClean}" class="px-3 py-1.5 rounded-xl bg-white/[0.08] hover:bg-white/[0.15] text-white text-[11px] font-bold transition-colors">Gọi</a>` : ''}
                </div>
              </div>
              <p class="text-xs sm:text-sm text-zinc-200 leading-relaxed whitespace-pre-line">${esc(inq.message)}</p>
            </article>
          `;
        }).join('');
      }
    }

    const tbody = document.getElementById('recentTableBody');
    if (!data.recentActivity || data.recentActivity.length === 0) {
      tbody.innerHTML = '<tr><td colspan="6" class="py-6 text-center text-zinc-500">Chưa có lượt truy cập nào trong khoảng thời gian này.</td></tr>';
    } else {
      tbody.innerHTML = data.recentActivity.map((r) => {
        const typeBadge = r.event_type === 'pageview'
          ? '<span class="px-2 py-0.5 rounded-full bg-sky-500/15 text-sky-300 font-mono text-[10px] font-bold">XEM</span>'
          : r.event_type === 'click'
          ? '<span class="px-2 py-0.5 rounded-full bg-[#BEF264]/15 text-[#BEF264] font-mono text-[10px] font-bold">BẤM</span>'
          : '<span class="px-2 py-0.5 rounded-full bg-purple-500/15 text-purple-300 font-mono text-[10px] font-bold">TIME</span>';

        const actionText = r.event_type === 'engagement'
          ? `Ở lại ${formatDuration(r.duration_sec)} · ${esc(r.page_path)}`
          : esc(r.event_label || r.page_path);

        return `
          <tr class="hover:bg-white/[0.02]">
            <td class="py-2.5 pr-3 font-mono text-[11px] text-zinc-400 whitespace-nowrap">${formatTimeVN(r.created_at)}</td>
            <td class="py-2.5 pr-3">${typeBadge}</td>
            <td class="py-2.5 pr-3 text-zinc-200 max-w-[260px] truncate" title="${actionText}">${actionText}</td>
            <td class="py-2.5 pr-3 text-zinc-300 whitespace-nowrap">${esc(r.city)} · ${esc(r.country)}</td>
            <td class="py-2.5 pr-3 text-zinc-300 whitespace-nowrap">${esc(r.source)}</td>
            <td class="py-2.5 text-zinc-400 whitespace-nowrap">${esc(r.device_type)} / ${esc(r.browser)}</td>
          </tr>
        `;
      }).join('');
    }
  }

  async function loadStats() {
    statsError.classList.add('hidden');
    setupBanner.classList.add('hidden');
    lastUpdatedText.textContent = 'Đang tải...';

    try {
      const resp = await fetch(`/api/admin-stats?range=${encodeURIComponent(currentRange)}`, {
        credentials: 'same-origin'
      });

      if (resp.status === 401) {
        showLogin();
        return;
      }

      const data = await resp.json();
      showDashboard();
      if (data.username) {
        adminUserLabel.textContent = `Xin chào, ${data.username} · letrongngocho.cv/admin`;
      }

      if (data.configured === false) {
        setupBanner.classList.remove('hidden');
        missingVarsText.textContent = `Biến còn thiếu: ${(data.missing || []).join(', ')}`;
        lastUpdatedText.textContent = 'Chờ kết nối Supabase';
        renderTrendChart([]);
        renderSourcesChart([]);
        return;
      }

      if (!resp.ok || data.error) {
        statsError.classList.remove('hidden');
        statsError.textContent = data.error || 'Không tải được báo cáo.';
        lastUpdatedText.textContent = 'Lỗi tải dữ liệu';
        return;
      }

      renderStats(data);
      lastUpdatedText.textContent = `Cập nhật lúc ${new Date().toLocaleTimeString('vi-VN')}`;
    } catch {
      showDashboard();
      statsError.classList.remove('hidden');
      statsError.textContent = 'Không kết nối được API /api/admin-stats.';
      lastUpdatedText.textContent = 'Mất kết nối';
    }
  }

  if (togglePassBtn) {
    togglePassBtn.addEventListener('click', () => {
      const isPass = passwordInput.type === 'password';
      passwordInput.type = isPass ? 'text' : 'password';
      togglePassBtn.innerHTML = `<i data-lucide="${isPass ? 'eye-off' : 'eye'}" class="w-4 h-4"></i>`;
      if (window.lucide) lucide.createIcons();
    });
  }

  if (loginForm) {
    loginForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      loginError.classList.add('hidden');
      loginSubmitBtn.disabled = true;

      try {
        const resp = await fetch('/api/admin-login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          credentials: 'same-origin',
          body: JSON.stringify({
            username: usernameInput.value.trim(),
            password: passwordInput.value
          })
        });
        const data = await resp.json().catch(() => ({}));
        if (!resp.ok) {
          loginError.textContent = data.error || 'Đăng nhập thất bại.';
          loginError.classList.remove('hidden');
          return;
        }
        passwordInput.value = '';
        await loadStats();
      } catch {
        loginError.textContent = 'Không thể kết nối máy chủ đăng nhập.';
        loginError.classList.remove('hidden');
      } finally {
        loginSubmitBtn.disabled = false;
      }
    });
  }

  document.querySelectorAll('.range-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      currentRange = btn.dataset.range;
      updateRangeButtons();
      loadStats();
    });
  });

  if (refreshBtn) refreshBtn.addEventListener('click', loadStats);

  if (logoutBtn) {
    logoutBtn.addEventListener('click', async () => {
      try {
        await fetch('/api/admin-logout', { method: 'POST', credentials: 'same-origin' });
      } catch {}
      showLogin();
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    if (window.lucide) lucide.createIcons();
    loadStats();
  });
})();
