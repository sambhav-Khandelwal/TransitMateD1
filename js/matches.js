document.addEventListener('DOMContentLoaded', () => {
  const TM = window.TransitMate;
  if (!TM.checkAuth()) return;
  TM.createBottomNav('matches');

  const tabWrap = document.getElementById('match-tabs');
  const content = document.getElementById('matches-content');
  const tabs = ['pending', 'active', 'past'];
  let currentTab = 'pending';

  function getRouteText(match) {
    const route = TM.getRouteById(match.routeId);
    return `${route.fullName} · ${match.overlap_from_name} → ${match.overlap_to_name}`;
  }

  function getCardBase(match) {
    const other = TM.getUserById(match.otherUserId);
    return { other, routeText: getRouteText(match) };
  }

  function renderTabs() {
    tabWrap.innerHTML = tabs.map((tab) => `<button class="tm-chip ${tab === currentTab ? 'active' : ''}" data-tab="${tab}">${tab[0].toUpperCase() + tab.slice(1)}</button>`).join('');
    tabWrap.querySelectorAll('[data-tab]').forEach((btn) => btn.addEventListener('click', () => {
      currentTab = btn.dataset.tab;
      renderTabs();
      renderContent();
    }));
  }

  function renderContent() {
    const matches = TM.getMatches();
    if (currentTab === 'pending') {
      const received = matches.filter((match) => match.status === 'pending_received');
      const sent = matches.filter((match) => match.status === 'pending_sent');
      content.innerHTML = `
        <section class="grid gap-4">
          <div>
            <h2 class="tm-section-title mb-3">Received Requests</h2>
            ${received.map((match) => {
              const { other, routeText } = getCardBase(match);
              return `
                <article class="tm-card p-4 mb-4">
                  <div class="flex items-center gap-3">
                    <img src="${other.photo}" class="tm-avatar tm-avatar-48" alt="${other.name}">
                    <div class="flex-1">
                      <div class="font-semibold text-slate-900">${other.name}</div>
                      <div class="mt-1 text-sm text-slate-500">${routeText}</div>
                    </div>
                  </div>
                  <div class="mt-4 grid grid-cols-2 gap-3">
                    <button class="tm-primary-btn accept-match" data-id="${match.id}">Accept</button>
                    <button class="tm-secondary-btn decline-match" data-id="${match.id}">Decline</button>
                  </div>
                </article>`;
            }).join('') || '<div class="tm-card p-5 text-sm text-slate-500">No incoming requests right now.</div>'}
          </div>
          <div>
            <h2 class="tm-section-title mb-3">Sent Requests</h2>
            ${sent.map((match) => {
              const { other, routeText } = getCardBase(match);
              return `
                <article class="tm-card p-4 mb-4">
                  <div class="flex items-center gap-3">
                    <img src="${other.photo}" class="tm-avatar tm-avatar-48" alt="${other.name}">
                    <div class="flex-1">
                      <div class="font-semibold text-slate-900">${other.name}</div>
                      <div class="mt-1 text-sm text-slate-500">${routeText}</div>
                    </div>
                    <span class="tm-chip">Pending...</span>
                  </div>
                  <button class="mt-4 w-full text-sm font-semibold text-slate-500 cancel-match" data-id="${match.id}">Cancel</button>
                </article>`;
            }).join('') || '<div class="tm-card p-5 text-sm text-slate-500">No outgoing requests yet.</div>'}
          </div>
        </section>
      `;
    }

    if (currentTab === 'active') {
      const active = matches.filter((match) => match.status === 'accepted');
      content.innerHTML = active.map((match) => {
        const { other, routeText } = getCardBase(match);
        return `
          <article class="tm-card p-4">
            <div class="flex items-center gap-3">
              <img src="${other.photo}" class="tm-avatar tm-avatar-48" alt="${other.name}">
              <div class="flex-1">
                <div class="flex items-center gap-2 flex-wrap"><span class="font-semibold text-slate-900">${other.name}</span>${other.is_verified ? TM.verifiedBadge() : ''}</div>
                <div class="mt-1 text-sm text-slate-500">${routeText}</div>
              </div>
            </div>
            <div class="mt-4 grid grid-cols-2 gap-3">
              <a href="chat.html?matchId=${match.id}" class="tm-primary-btn">Open Chat</a>
              <a href="journey-active.html?matchId=${match.id}" class="tm-secondary-btn">Journey Mode</a>
            </div>
          </article>
        `;
      }).join('') || '<div class="tm-card p-5 text-sm text-slate-500">No active travel companions yet.</div>';
    }

    if (currentTab === 'past') {
      const past = matches.filter((match) => match.status === 'completed');
      content.innerHTML = past.map((match) => {
        const { other } = getCardBase(match);
        return `
          <article class="tm-card p-4">
            <div class="flex items-center gap-3">
              <img src="${other.photo}" class="tm-avatar tm-avatar-48" alt="${other.name}">
              <div class="flex-1">
                <div class="font-semibold text-slate-900">${other.name}</div>
                <div class="mt-1 text-sm text-slate-500">${TM.formatDateLong(match.travelDate)}</div>
              </div>
              ${match.rated ? `<span class="tm-chip active">Rated ★${match.ratingStars || ''}</span>` : `<a href="rate.html?matchId=${match.id}" class="tm-primary-btn max-w-[132px]">Rate ${other.name.split(' ')[0]}</a>`}
            </div>
          </article>
        `;
      }).join('') || '<div class="tm-card p-5 text-sm text-slate-500">No completed journeys yet.</div>';
    }

    content.querySelectorAll('.accept-match').forEach((btn) => btn.addEventListener('click', () => updateMatch(btn.dataset.id, { status: 'accepted' }, 'Request accepted.')));
    content.querySelectorAll('.decline-match').forEach((btn) => btn.addEventListener('click', () => removeMatch(btn.dataset.id, 'Request declined.')));
    content.querySelectorAll('.cancel-match').forEach((btn) => btn.addEventListener('click', () => removeMatch(btn.dataset.id, 'Request cancelled.')));
  }

  function updateMatch(matchId, patch, toast) {
    const matches = TM.getMatches().map((match) => match.id === matchId ? { ...match, ...patch } : match);
    TM.saveMatches(matches);
    TM.showToast(toast, 'success');
    renderContent();
  }

  function removeMatch(matchId, toast) {
    const matches = TM.getMatches().filter((match) => match.id !== matchId);
    TM.saveMatches(matches);
    TM.showToast(toast, 'info');
    renderContent();
  }

  renderTabs();
  renderContent();
});
