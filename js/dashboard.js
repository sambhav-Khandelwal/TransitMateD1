document.addEventListener('DOMContentLoaded', () => {
  const TM = window.TransitMate;
  if (!TM.checkAuth()) return;
  TM.createBottomNav('home');

  const user = TM.getCurrentUser();
  const header = document.getElementById('dashboard-header');
  const journeysList = document.getElementById('journeys-list');
  const matchesWrap = document.getElementById('dashboard-matches');
  const journeysEmpty = document.getElementById('journeys-empty');

  header.innerHTML = `
    <div class="flex items-start justify-between gap-4">
      <div>
        <p class="text-sm text-teal-50/80">${TM.getGreeting()}</p>
        <h1 class="mt-1 text-2xl font-bold">${user.name.split(' ')[0]}!</h1>
        <p class="mt-2 max-w-[240px] text-sm leading-6 text-teal-50/90">Ready to find safer, more social train journeys today?</p>
      </div>
      <img src="${user.photo}" alt="${user.name}" class="tm-avatar tm-avatar-80 border-2 border-white/70">
    </div>
    <div class="mt-4 flex items-center gap-2">${user.is_verified ? TM.verifiedBadge() : '<span class="tm-chip text-xs text-white border-white/30 bg-white/10">Unverified</span>'}</div>
  `;

  const userJourneys = TM.getJourneys();
  const demoJourney = {
    id: 'demo_journey_dashboard',
    routeId: 'route_12981',
    travelDate: TM.getTodayISO(),
    boardingCode: 'JP',
    deboardingCode: 'NZM',
    seatClass: 'AC 3 Tier',
    status: 'upcoming',
    isDemo: true
  };
  const allJourneys = userJourneys.length ? userJourneys : [demoJourney];
  journeysEmpty.classList.toggle('tm-hidden', !!userJourneys.length);

  journeysList.innerHTML = allJourneys.map((journey) => {
    const route = TM.getRouteById(journey.routeId);
    return `
      <article class="tm-card p-4">
        <div class="flex items-start justify-between gap-3">
          <div>
            <p class="text-sm font-semibold text-slate-900">${route.fullName}</p>
            <p class="mt-1 text-sm text-slate-500">${TM.stationName(journey.routeId, journey.boardingCode)} → ${TM.stationName(journey.routeId, journey.deboardingCode)}</p>
          </div>
          <span class="tm-chip ${journey.isDemo ? '' : 'active'}">${journey.isDemo ? 'Demo' : 'Upcoming'}</span>
        </div>
        <div class="mt-4 flex items-center justify-between text-sm text-slate-500">
          <span>${TM.formatDateLong(journey.travelDate)}</span>
          <span>${journey.seatClass}</span>
        </div>
      </article>
    `;
  }).join('');

  const matches = TM.getMatches().slice(0, 3);
  matchesWrap.innerHTML = matches.map((match) => {
    const other = TM.getUserById(match.otherUserId);
    const route = TM.getRouteById(match.routeId);
    const badge = match.status === 'accepted' ? 'Active' : match.status === 'completed' ? 'Past' : 'Pending';
    return `
      <article class="tm-card p-4">
        <div class="flex items-center gap-3">
          <img src="${other.photo}" alt="${other.name}" class="tm-avatar tm-avatar-48">
          <div class="flex-1 min-w-0">
            <div class="flex items-center gap-2 flex-wrap">
              <a href="profile.html?userId=${other.id}" class="font-semibold text-slate-900">${other.name}</a>
              ${other.is_verified ? TM.verifiedBadge() : ''}
            </div>
            <p class="mt-1 truncate text-sm text-slate-500">${route.fullName} · ${match.overlap_from_name} → ${match.overlap_to_name}</p>
          </div>
          <span class="tm-chip ${badge === 'Active' ? 'active' : ''}">${badge}</span>
        </div>
      </article>
    `;
  }).join('');
});
