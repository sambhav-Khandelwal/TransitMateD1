document.addEventListener('DOMContentLoaded', () => {
  const TM = window.TransitMate;
  if (!TM.checkAuth()) return;
  TM.createBottomNav('search');

  const routeSearch = document.getElementById('route-search');
  const routeResults = document.getElementById('route-results');
  const selectedRouteCard = document.getElementById('selected-route-card');
  const travelDate = document.getElementById('travel-date');
  const dateHelper = document.getElementById('date-helper');
  const boardingStation = document.getElementById('boarding-station');
  const deboardingStation = document.getElementById('deboarding-station');

  let selectedRoute = null;
  let selectedSeatClass = '';

  travelDate.min = TM.getTodayISO();
  travelDate.addEventListener('change', () => {
    dateHelper.textContent = travelDate.value ? TM.formatDateLong(travelDate.value) : 'Choose your journey date.';
  });

  function renderRouteResults(value) {
    const query = value.trim().toLowerCase();
    if (!query) {
      routeResults.innerHTML = '';
      return;
    }
    const routes = TM.getRoutes().filter((route) => (`${route.name} ${route.number}`.toLowerCase().includes(query)));
    routeResults.innerHTML = routes.map((route) => `
      <button type="button" class="tm-card p-3 text-left hover:border-teal-300" data-route-id="${route.id}">
        <div class="font-semibold text-slate-900">${route.fullName}</div>
        <div class="mt-1 text-sm text-slate-500">${route.stops[0].name} → ${route.stops[route.stops.length - 1].name}</div>
      </button>
    `).join('') || '<div class="text-sm text-slate-500 px-1 py-2">No routes found.</div>';

    routeResults.querySelectorAll('[data-route-id]').forEach((btn) => {
      btn.addEventListener('click', () => selectRoute(TM.getRouteById(btn.dataset.routeId)));
    });
  }

  function selectRoute(route) {
    selectedRoute = route;
    routeSearch.value = route.fullName;
    routeResults.innerHTML = '';
    selectedRouteCard.classList.remove('tm-hidden');
    selectedRouteCard.innerHTML = `
      <div class="font-semibold text-slate-900">${route.fullName}</div>
      <p class="mt-1 text-sm text-slate-600">${route.stops.map((stop) => stop.name).join(' • ')}</p>
    `;
    boardingStation.innerHTML = '<option value="">Select boarding station</option>' + route.stops.map((stop) => `<option value="${stop.code}">${stop.name}</option>`).join('');
    deboardingStation.innerHTML = '<option value="">Select deboarding station</option>';
  }

  routeSearch.addEventListener('input', () => renderRouteResults(routeSearch.value));

  boardingStation.addEventListener('change', () => {
    if (!selectedRoute) return;
    const boardingStop = selectedRoute.stops.find((stop) => stop.code === boardingStation.value);
    const futureStops = selectedRoute.stops.filter((stop) => boardingStop && stop.seq > boardingStop.seq);
    deboardingStation.innerHTML = '<option value="">Select deboarding station</option>' + futureStops.map((stop) => `<option value="${stop.code}">${stop.name}</option>`).join('');
  });

  document.querySelectorAll('[data-class]').forEach((btn) => {
    btn.addEventListener('click', () => {
      selectedSeatClass = btn.dataset.class;
      document.querySelectorAll('[data-class]').forEach((el) => el.classList.toggle('selected', el.dataset.class === selectedSeatClass));
    });
  });

  document.getElementById('find-companions').addEventListener('click', () => {
    const user = TM.getCurrentUser();
    if (!selectedRoute) return TM.showToast('Please select a train route.', 'error');
    if (!travelDate.value) return TM.showToast('Please choose your travel date.', 'error');
    if (!boardingStation.value || !deboardingStation.value) return TM.showToast('Please choose your stations.', 'error');
    if (!selectedSeatClass) return TM.showToast('Please select a seat class.', 'error');

    const boardingStop = selectedRoute.stops.find((stop) => stop.code === boardingStation.value);
    const deboardingStop = selectedRoute.stops.find((stop) => stop.code === deboardingStation.value);
    const journey = {
      id: TM.uid('journey'),
      userId: user.id,
      routeId: selectedRoute.id,
      travelDate: travelDate.value,
      boardingCode: boardingStop.code,
      deboardingCode: deboardingStop.code,
      boardingSeq: boardingStop.seq,
      deboardingSeq: deboardingStop.seq,
      seatClass: selectedSeatClass,
      status: 'upcoming'
    };
    TM.addJourney(journey);
    window.location.href = `journey-matches.html?journeyId=${journey.id}`;
  });
});
