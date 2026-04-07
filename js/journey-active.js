document.addEventListener('DOMContentLoaded', () => {
  const TM = window.TransitMate;
  if (!TM.checkAuth()) return;

  const currentUser = TM.getCurrentUser();
  const matchId = TM.getQueryParam('matchId');
  const match = TM.getMatches().find((item) => item.id === matchId) || TM.getMatches().find((item) => item.status === 'accepted');
  const other = match ? TM.getUserById(match.otherUserId) : null;
  const route = match ? TM.getRouteById(match.routeId) : null;
  const activePanels = document.getElementById('journey-active-panels');
  const toggle = document.getElementById('journey-toggle');
  const toggleDot = document.getElementById('journey-toggle-dot');
  const toggleLabel = document.getElementById('journey-toggle-label');
  const timelineStrip = document.getElementById('timeline-strip');
  const relayBanner = document.getElementById('relay-banner');
  const summary = document.getElementById('live-journey-summary');
  let isActive = false;
  let mapInstance = null;

  function currentStopSeq() {
    if (!match) return 1;
    const start = route.stops.find((stop) => stop.name === match.overlap_from_name || stop.code === match.overlap_from_code);
    return start ? start.seq : 1;
  }

  function renderSummary() {
    if (!match || !other || !route) return;
    summary.innerHTML = `
      <div class="flex items-center gap-3">
        <img src="${other.photo}" alt="${other.name}" class="tm-avatar tm-avatar-48">
        <div>
          <div class="flex items-center gap-2 flex-wrap"><span class="font-semibold text-slate-900">${other.name}</span>${other.is_verified ? TM.verifiedBadge() : ''}</div>
          <p class="text-sm text-slate-500">${route.fullName} · ${match.overlap_from_name} → ${match.overlap_to_name}</p>
        </div>
      </div>
    `;
  }

  function renderTimeline() {
    if (!route) return;
    const activeSeq = currentStopSeq();
    timelineStrip.innerHTML = route.stops.map((stop) => `
      <div class="tm-timeline-stop">
        <div class="tm-timeline-dot ${stop.seq === activeSeq ? 'active' : ''}"></div>
        <div class="text-sm font-semibold text-slate-900">${stop.name}</div>
        <div class="mt-1 text-xs text-slate-400">${stop.time}</div>
        ${stop.seq === activeSeq + 1 ? `<img src="${other.photo}" alt="${other.name}" class="tm-avatar h-6 w-6 mt-2">` : ''}
      </div>
    `).join('');
  }

  function renderRelayBanner() {
    relayBanner.innerHTML = `
      <div class="flex items-start gap-3">
        <div class="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-teal-50 text-2xl">🔁</div>
        <div class="flex-1">
          <h2 class="font-semibold text-slate-900">Relay companion suggestion</h2>
          <p class="mt-1 text-sm leading-6 text-slate-600">${other.name} gets off at Kota Junction in 2 stops. New companion Kavya Menon joins from Kota Junction → New Delhi.</p>
          <div class="mt-3 flex items-center gap-3 rounded-2xl border border-slate-200 p-3">
            <img src="https://i.pravatar.cc/150?img=12" alt="Kavya Menon" class="tm-avatar tm-avatar-48">
            <div>
              <div class="font-semibold text-slate-900">Kavya Menon</div>
              <div class="text-sm text-slate-500">Verified · Calm overnight traveler</div>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function initMap() {
    if (!route || mapInstance) return;
    mapInstance = L.map('journey-map').setView([22.8, 78.9], 5.5);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors'
    }).addTo(mapInstance);

    const points = route.stops.map((stop) => window.STATION_COORDS[stop.code]).filter(Boolean);
    L.polyline(points, { dashArray: '6 8', color: '#0d9488', weight: 3 }).addTo(mapInstance);
    route.stops.slice(0, 4).forEach((stop) => {
      const coords = window.STATION_COORDS[stop.code];
      if (!coords) return;
      L.circleMarker(coords, { radius: 7, color: '#0d9488', fillColor: '#14b8a6', fillOpacity: 0.95 }).addTo(mapInstance).bindTooltip(stop.name);
    });

    const youStop = route.stops.find((stop) => stop.seq === currentStopSeq());
    const coStop = route.stops.find((stop) => stop.seq === currentStopSeq() + 1) || route.stops[route.stops.length - 1];

    if (youStop && window.STATION_COORDS[youStop.code]) {
      L.marker(window.STATION_COORDS[youStop.code], {
        icon: L.divIcon({ className: '', html: '<div class="tm-pulse-pin"></div>', iconSize: [18, 18] })
      }).addTo(mapInstance).bindTooltip('You');
    }

    if (coStop && window.STATION_COORDS[coStop.code]) {
      L.circleMarker(window.STATION_COORDS[coStop.code], { radius: 8, color: '#0d9488', fillColor: '#0d9488', fillOpacity: 1 }).addTo(mapInstance).bindTooltip(other.name);
    }
  }

  toggle.addEventListener('click', () => {
    isActive = !isActive;
    toggle.classList.toggle('bg-green-500', isActive);
    toggle.classList.toggle('bg-slate-300', !isActive);
    toggleDot.style.transform = isActive ? 'translateX(32px)' : 'translateX(0)';
    toggleLabel.textContent = isActive ? 'Journey Active' : 'Journey Mode Off';
    activePanels.classList.toggle('tm-hidden', !isActive);
    if (isActive) {
      renderSummary();
      renderTimeline();
      renderRelayBanner();
      setTimeout(initMap, 50);
    }
  });

  document.getElementById('sos-button').addEventListener('click', () => {
    TM.showModal(
      'Send emergency alert?',
      `Send emergency alert to <strong>${currentUser.emergency_contact_name || 'your emergency contact'}</strong>?`,
      [
        { label: 'Cancel', className: 'tm-secondary-btn', onClick: () => TM.hideModal() },
        {
          label: 'Send Alert',
          className: 'tm-danger-btn',
          onClick: () => {
            TM.hideModal();
            TM.showLoading('Sending emergency alert...');
            setTimeout(() => {
              TM.hideLoading();
              TM.showModal(
                'Alert sent',
                `<div class="text-center"><div class="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-red-100 text-2xl text-red-600">✓</div><p class="font-semibold text-slate-900">Alert sent to ${currentUser.emergency_contact_name || 'your emergency contact'}</p><p class="mt-2 text-sm text-slate-500">Your location has been shared.</p><button id="false-alarm-link" class="mt-3 text-sm font-semibold text-red-600">Cancel False Alarm</button></div>`,
                [{ label: 'Close', className: 'tm-primary-btn', onClick: () => TM.hideModal() }]
              );
              setTimeout(() => {
                const link = document.getElementById('false-alarm-link');
                if (link) link.addEventListener('click', () => TM.hideModal());
              }, 50);
            }, 2000);
          }
        }
      ]
    );
  });
});
