(function () {
  const STORAGE_KEYS = {
    user: 'transitmate_user',
    journeys: 'transitmate_journeys',
    matches: 'transitmate_matches',
    messages: 'transitmate_messages',
    ratings: 'transitmate_ratings',
    blocked: 'transitmate_blocked'
  };

  function safeParse(value, fallback) {
    try {
      return value ? JSON.parse(value) : fallback;
    } catch (err) {
      return fallback;
    }
  }

  function getStorage(key, fallback) {
    return safeParse(localStorage.getItem(key), fallback);
  }

  function setStorage(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
    return value;
  }

  function uid(prefix) {
    return `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
  }

  function getTodayISO() {
    const d = new Date();
    d.setHours(0, 0, 0, 0);
    return d.toISOString().split('T')[0];
  }

  function formatDate(dateString, options) {
    const d = new Date(dateString);
    const fmt = options || { weekday: 'short', month: 'short', day: 'numeric' };
    return new Intl.DateTimeFormat('en-IN', fmt).format(d);
  }

  function formatDateLong(dateString) {
    return formatDate(dateString, { weekday: 'long', month: 'long', day: 'numeric' });
  }

  function getGreeting() {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 17) return 'Good afternoon';
    return 'Good evening';
  }

  function getCurrentUser() {
    return getStorage(STORAGE_KEYS.user, null);
  }

  function setCurrentUser(user) {
    return setStorage(STORAGE_KEYS.user, user);
  }

  function getRoutes() {
    return window.MOCK_ROUTES || [];
  }

  function getUsers() {
    return window.MOCK_USERS || [];
  }

  function getRouteById(routeId) {
    return getRoutes().find((route) => route.id === routeId);
  }

  function getRouteStop(routeId, code) {
    const route = getRouteById(routeId);
    return route ? route.stops.find((stop) => stop.code === code) : null;
  }

  function getUserById(userId) {
    const currentUser = getCurrentUser();
    if (currentUser && userId === currentUser.id) return currentUser;
    return getUsers().find((user) => user.id === userId) || null;
  }

  function getBlockedUsers() {
    return getStorage(STORAGE_KEYS.blocked, []);
  }

  function getJourneys() {
    return getStorage(STORAGE_KEYS.journeys, []);
  }

  function saveJourneys(journeys) {
    return setStorage(STORAGE_KEYS.journeys, journeys);
  }

  function addJourney(journey) {
    const journeys = getJourneys();
    journeys.unshift(journey);
    saveJourneys(journeys);
    return journey;
  }

  function getMatches() {
    return getStorage(STORAGE_KEYS.matches, []);
  }

  function saveMatches(matches) {
    return setStorage(STORAGE_KEYS.matches, matches);
  }

  function upsertMatch(match) {
    const matches = getMatches();
    const index = matches.findIndex((item) => item.id === match.id);
    if (index >= 0) {
      matches[index] = { ...matches[index], ...match };
    } else {
      matches.unshift(match);
    }
    saveMatches(matches);
    return match;
  }

  function getMessages() {
    return getStorage(STORAGE_KEYS.messages, {});
  }

  function saveMessages(messages) {
    return setStorage(STORAGE_KEYS.messages, messages);
  }

  function addMessage(matchId, message) {
    const all = getMessages();
    all[matchId] = all[matchId] || [];
    all[matchId].push(message);
    saveMessages(all);
    return message;
  }

  function getRatings() {
    return getStorage(STORAGE_KEYS.ratings, []);
  }

  function saveRatings(ratings) {
    return setStorage(STORAGE_KEYS.ratings, ratings);
  }

  function addRating(rating) {
    const ratings = getRatings();
    ratings.push(rating);
    saveRatings(ratings);
    return rating;
  }

  function initStorage() {
    if (!localStorage.getItem(STORAGE_KEYS.matches)) {
      saveMatches((window.MOCK_MATCHES || []).map((match) => ({ ...match })));
    }
    if (!localStorage.getItem(STORAGE_KEYS.messages)) {
      saveMessages(JSON.parse(JSON.stringify(window.MOCK_MESSAGES || {})));
    }
    if (!localStorage.getItem(STORAGE_KEYS.journeys)) {
      saveJourneys([]);
    }
    if (!localStorage.getItem(STORAGE_KEYS.ratings)) {
      saveRatings([]);
    }
    if (!localStorage.getItem(STORAGE_KEYS.blocked)) {
      setStorage(STORAGE_KEYS.blocked, []);
    }
  }

  function checkAuth() {
    initStorage();
    const user = getCurrentUser();
    const publicPages = ['index.html', 'signup.html', ''];
    const currentPage = location.pathname.split('/').pop();
    if (!user && !publicPages.includes(currentPage)) {
      location.href = 'signup.html';
      return false;
    }
    return !!user;
  }

  function clearElement(el) {
    if (el) el.innerHTML = '';
  }

  function showToast(message, type) {
    const wrap = document.getElementById('tm-toast-wrap') || createToastWrap();
    const node = document.createElement('div');
    node.className = `tm-toast ${type || 'info'}`;
    node.textContent = message;
    wrap.appendChild(node);
    setTimeout(() => {
      node.style.opacity = '0';
      node.style.transform = 'translateY(10px)';
    }, 2200);
    setTimeout(() => {
      node.remove();
    }, 2600);
  }

  function createToastWrap() {
    const wrap = document.createElement('div');
    wrap.id = 'tm-toast-wrap';
    wrap.className = 'tm-toast-wrap';
    document.body.appendChild(wrap);
    return wrap;
  }

  function showLoading(message) {
    hideLoading();
    const overlay = document.createElement('div');
    overlay.className = 'tm-loading-overlay';
    overlay.id = 'tm-loading-overlay';
    overlay.innerHTML = `
      <div class="tm-loading-card text-center">
        <div class="tm-spinner"></div>
        <h3 class="text-slate-900 font-semibold text-lg mb-1">Please wait</h3>
        <p class="text-sm text-slate-500">${message || 'Loading...'}</p>
      </div>
    `;
    document.body.appendChild(overlay);
  }

  function hideLoading() {
    const overlay = document.getElementById('tm-loading-overlay');
    if (overlay) overlay.remove();
  }

  function showModal(title, body, buttons) {
    hideModal();
    const overlay = document.createElement('div');
    overlay.className = 'tm-modal-overlay';
    overlay.id = 'tm-modal-overlay';
    const footer = (buttons || [])
      .map((button, index) => `<button data-index="${index}" class="${button.className || 'tm-secondary-btn'}">${button.label}</button>`)
      .join('');
    overlay.innerHTML = `
      <div class="tm-modal-card">
        <div class="mb-4">
          <h3 class="text-lg font-semibold text-slate-900 mb-2">${title}</h3>
          <div class="text-sm text-slate-600 leading-6">${body}</div>
        </div>
        <div class="grid gap-3">${footer}</div>
      </div>
    `;
    overlay.addEventListener('click', (event) => {
      if (event.target === overlay) hideModal();
      const idx = event.target.getAttribute('data-index');
      if (idx !== null) {
        const config = buttons[Number(idx)];
        if (config && typeof config.onClick === 'function') config.onClick();
      }
    });
    document.body.appendChild(overlay);
  }

  function hideModal() {
    const overlay = document.getElementById('tm-modal-overlay');
    if (overlay) overlay.remove();
  }

  function verifiedBadge() {
    return `
      <span class="tm-verified-badge">
        <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
          <path fill-rule="evenodd" d="M10 1.75a1 1 0 0 1 .67.26l1.34 1.21 1.8.19a1 1 0 0 1 .82.57l.74 1.62 1.49 1.05a1 1 0 0 1 .4 1l-.23 1.78.67 1.7a1 1 0 0 1-.2 1.06l-1.18 1.37-.32 1.78a1 1 0 0 1-.71.8l-1.74.48-1.43 1.09a1 1 0 0 1-1.08.08L10 17.95l-1.64.88a1 1 0 0 1-1.08-.08l-1.43-1.09-1.74-.48a1 1 0 0 1-.71-.8l-.32-1.78L.9 13.23a1 1 0 0 1-.2-1.06l.67-1.7-.23-1.78a1 1 0 0 1 .4-1l1.49-1.05.74-1.62a1 1 0 0 1 .82-.57l1.8-.19L9.33 2a1 1 0 0 1 .67-.26Zm3.03 6.37a.75.75 0 1 0-1.06-1.06L9 10l-1.47-1.47a.75.75 0 1 0-1.06 1.06l2 2a.75.75 0 0 0 1.06 0l3.5-3.47Z" clip-rule="evenodd" />
        </svg>
        Verified
      </span>
    `;
  }

  function renderStars(rating) {
    const value = Number(rating || 0);
    let html = '<div class="flex items-center gap-0.5" aria-label="rating">';
    for (let i = 1; i <= 5; i += 1) {
      const diff = value - i;
      const cls = diff >= 0 ? 'filled' : diff > -1 ? 'half' : '';
      html += `<span class="tm-star ${cls}">★</span>`;
    }
    html += '</div>';
    return html;
  }

  function createBottomNav(activeKey) {
    const nav = document.getElementById('bottom-nav');
    if (!nav) return;
    const items = [
      { key: 'home', label: 'Home', href: 'dashboard.html', icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 10.5 12 3l9 7.5"/><path d="M5.5 9.5V20h13V9.5"/><path d="M9.5 20v-6h5v6"/></svg>' },
      { key: 'search', label: 'Search', href: 'journey-new.html', icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="11" cy="11" r="6"/><path d="m20 20-3.5-3.5"/></svg>' },
      { key: 'matches', label: 'Matches', href: 'matches.html', icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M7 7h10M7 12h10M7 17h6"/><rect x="3" y="4" width="18" height="16" rx="3"/></svg>' },
      { key: 'profile', label: 'Profile', href: 'profile.html', icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="8" r="3.5"/><path d="M5 19c1.6-3 4-4.5 7-4.5s5.4 1.5 7 4.5"/></svg>' }
    ];
    nav.innerHTML = `
      <div class="tm-bottom-nav">
        <div class="tm-bottom-nav-grid">
          ${items.map((item) => `
            <a href="${item.href}" class="tm-nav-item ${item.key === activeKey ? 'active' : ''}">
              ${item.icon}
              <span>${item.label}</span>
            </a>`).join('')}
        </div>
      </div>
    `;
  }

  function preferenceAllows(preference, gender) {
    if (!preference || preference === 'anyone') return true;
    if (preference === 'women_only') return gender === 'female';
    if (preference === 'men_only') return gender === 'male';
    return true;
  }

  function getUserRatingsFor(userId) {
    return getRatings().filter((rating) => rating.targetUserId === userId);
  }

  function getDisplayRating(user) {
    const extra = getUserRatingsFor(user.id);
    if (!extra.length) return { rating: user.rating, count: user.rating_count };
    const total = user.rating * user.rating_count + extra.reduce((sum, item) => sum + Number(item.stars), 0);
    const count = user.rating_count + extra.length;
    return { rating: Number((total / count).toFixed(1)), count };
  }

  function getDisplayTags(user) {
    const extra = getUserRatingsFor(user.id).flatMap((rating) => rating.tags || []);
    if (!extra.length) return user.tags || [];
    const counts = {};
    [...(user.tags || []), ...extra].forEach((tag) => { counts[tag] = (counts[tag] || 0) + 1; });
    return Object.entries(counts).sort((a, b) => b[1] - a[1]).slice(0, 4).map(([tag]) => tag);
  }

  function getQueryParam(name) {
    return new URLSearchParams(window.location.search).get(name);
  }

  function stationName(routeId, code) {
    const stop = getRouteStop(routeId, code);
    return stop ? stop.name : code;
  }

  window.TransitMate = {
    STORAGE_KEYS,
    safeParse,
    getStorage,
    setStorage,
    uid,
    getTodayISO,
    formatDate,
    formatDateLong,
    getGreeting,
    initStorage,
    checkAuth,
    getCurrentUser,
    setCurrentUser,
    getUsers,
    getUserById,
    getRoutes,
    getRouteById,
    getRouteStop,
    getJourneys,
    saveJourneys,
    addJourney,
    getMatches,
    saveMatches,
    upsertMatch,
    getMessages,
    saveMessages,
    addMessage,
    getRatings,
    addRating,
    getBlockedUsers,
    showToast,
    showLoading,
    hideLoading,
    showModal,
    hideModal,
    verifiedBadge,
    renderStars,
    createBottomNav,
    preferenceAllows,
    getDisplayRating,
    getDisplayTags,
    getQueryParam,
    stationName,
    clearElement
  };

  document.addEventListener('DOMContentLoaded', function () {
    initStorage();
  });
})();
