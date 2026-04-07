document.addEventListener('DOMContentLoaded', () => {
  const TM = window.TransitMate;
  if (!TM.checkAuth()) return;

  const journeyId = TM.getQueryParam('journeyId');
  const journeys = TM.getJourneys();
  const userJourney = journeys.find((journey) => journey.id === journeyId);
  const currentUser = TM.getCurrentUser();
  const blocked = TM.getBlockedUsers();
  const filters = ['all', 'verified', 'women', 'men'];
  let activeFilter = 'all';
  let matches = [];

  if (!userJourney) {
    document.getElementById('journey-matches-empty').classList.remove('tm-hidden');
    return;
  }

  const route = TM.getRouteById(userJourney.routeId);
  document.getElementById('match-route-title').textContent = route.fullName;
  document.getElementById('match-route-subtitle').textContent = `${TM.formatDateLong(userJourney.travelDate)} · ${TM.stationName(route.id, userJourney.boardingCode)} → ${TM.stationName(route.id, userJourney.deboardingCode)}`;

  function findMatches(journey) {
    const allJourneys = [...(window.MOCK_JOURNEYS || []), ...TM.getJourneys()];
    return allJourneys
      .filter((candidate) => candidate.routeId === journey.routeId && candidate.travelDate === journey.travelDate && candidate.status === 'upcoming')
      .filter((candidate) => candidate.id !== journey.id && candidate.userId !== currentUser.id)
      .filter((candidate) => !blocked.includes(candidate.userId))
      .map((candidate) => {
        const overlapStart = Math.max(journey.boardingSeq, candidate.boardingSeq);
        const overlapEnd = Math.min(journey.deboardingSeq, candidate.deboardingSeq);
        if (!(overlapEnd > overlapStart)) return null;
        const user = TM.getUserById(candidate.userId);
        if (!user) return null;
        if (!TM.preferenceAllows(currentUser.matching_preference, user.gender)) return null;
        if (!TM.preferenceAllows(user.matching_preference, currentUser.gender)) return null;
        const overlapFromStop = route.stops.find((stop) => stop.seq === overlapStart);
        const overlapToStop = route.stops.find((stop) => stop.seq === overlapEnd);
        return {
          user,
          journey: candidate,
          overlap_from: overlapFromStop?.name || '',
          overlap_to: overlapToStop?.name || '',
          overlap_stop_count: overlapEnd - overlapStart
        };
      })
      .filter(Boolean)
      .sort((a, b) => b.overlap_stop_count - a.overlap_stop_count);
  }

  function filteredMatches() {
    if (activeFilter === 'verified') return matches.filter((item) => item.user.is_verified);
    if (activeFilter === 'women') return matches.filter((item) => item.user.gender === 'female');
    if (activeFilter === 'men') return matches.filter((item) => item.user.gender === 'male');
    return matches;
  }

  function renderFilters() {
    const wrap = document.getElementById('filter-pills');
    wrap.innerHTML = filters.map((filter) => `<button class="tm-chip ${filter === activeFilter ? 'active' : ''}" data-filter="${filter}">${filter === 'all' ? 'All' : filter === 'verified' ? 'Verified Only' : filter[0].toUpperCase() + filter.slice(1)}</button>`).join('');
    wrap.querySelectorAll('[data-filter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeFilter = btn.dataset.filter;
        renderFilters();
        renderMatches();
      });
    });
  }

  function renderMatches() {
    const list = document.getElementById('journey-matches-list');
    const empty = document.getElementById('journey-matches-empty');
    const items = filteredMatches();
    empty.classList.toggle('tm-hidden', items.length > 0);
    list.innerHTML = items.map((item) => {
      const display = TM.getDisplayRating(item.user);
      return `
        <article class="tm-card p-4">
          <div class="flex items-start gap-3">
            <a href="profile.html?userId=${item.user.id}"><img src="${item.user.photo}" alt="${item.user.name}" class="tm-avatar tm-avatar-48"></a>
            <div class="flex-1 min-w-0">
              <div class="flex items-center gap-2 flex-wrap">
                <a href="profile.html?userId=${item.user.id}" class="font-semibold text-slate-900">${item.user.name}</a>
                ${item.user.is_verified ? TM.verifiedBadge() : ''}
              </div>
              <div class="mt-2 flex items-center gap-3 text-sm text-slate-500">
                <span>${item.user.gender === 'female' ? '♀' : item.user.gender === 'male' ? '♂' : '⚧'} ${item.user.age}</span>
                <span class="inline-flex items-center gap-2">${TM.renderStars(display.rating)} <span>${display.rating.toFixed(1)}</span></span>
              </div>
            </div>
          </div>
          <div class="tm-banner mt-4 px-4 py-3 text-sm text-teal-800 font-medium">Travels with you from ${item.overlap_from} to ${item.overlap_to} · ${item.overlap_stop_count} stops together</div>
          <button class="tm-primary-btn mt-4 send-request" data-user-id="${item.user.id}" data-overlap-from="${item.overlap_from}" data-overlap-to="${item.overlap_to}" data-overlap-count="${item.overlap_stop_count}">Send Request</button>
        </article>
      `;
    }).join('');

    list.querySelectorAll('.send-request').forEach((btn) => {
      btn.addEventListener('click', () => {
        const userId = btn.dataset.userId;
        const existing = TM.getMatches().find((match) => match.otherUserId === userId && match.routeId === userJourney.routeId && match.travelDate === userJourney.travelDate && match.status !== 'declined');
        if (existing) return TM.showToast('You already have a request or match with this traveler.', 'info');
        TM.upsertMatch({
          id: TM.uid('match'),
          otherUserId: userId,
          routeId: userJourney.routeId,
          travelDate: userJourney.travelDate,
          overlap_from_name: btn.dataset.overlapFrom,
          overlap_to_name: btn.dataset.overlapTo,
          overlap_stop_count: Number(btn.dataset.overlapCount),
          status: 'pending_sent',
          direction: 'sent',
          journeyId: userJourney.id,
          createdAt: new Date().toISOString(),
          rated: false
        });
        TM.showToast('Request sent!', 'success');
      });
    });
  }

  matches = findMatches(userJourney);
  renderFilters();
  renderMatches();
});
