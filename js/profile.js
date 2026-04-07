document.addEventListener('DOMContentLoaded', () => {
  const TM = window.TransitMate;
  if (!TM.checkAuth()) return;

  const userId = TM.getQueryParam('userId');
  const currentUser = TM.getCurrentUser();
  const viewedUser = userId ? TM.getUserById(userId) : currentUser;
  const isOwn = !userId || userId === currentUser.id;
  TM.createBottomNav('profile');

  const display = TM.getDisplayRating(viewedUser);
  const tags = TM.getDisplayTags(viewedUser);
  const profileCard = document.getElementById('profile-card');
  const journeyCount = (window.MOCK_JOURNEYS || []).filter((journey) => journey.userId === viewedUser.id).length + (viewedUser.rating_count || 0);

  profileCard.innerHTML = `
    <div class="text-center">
      <img src="${viewedUser.photo}" alt="${viewedUser.name}" class="tm-avatar tm-avatar-96 mx-auto">
      <h2 class="mt-4 text-2xl font-bold text-slate-900">${viewedUser.name}</h2>
      <div class="mt-2 flex items-center justify-center gap-2 text-slate-500 text-sm">
        <span>${viewedUser.age}</span>
        <span>·</span>
        <span>${viewedUser.gender === 'female' ? 'Female' : viewedUser.gender === 'male' ? 'Male' : 'Other'}</span>
      </div>
      <div class="mt-3 flex items-center justify-center gap-2">${viewedUser.is_verified ? TM.verifiedBadge() : '<span class="tm-chip">Unverified</span>'}</div>
      <div class="mt-5 flex items-center justify-center gap-3">
        <div>${TM.renderStars(display.rating)}</div>
        <div class="text-sm text-slate-500">${display.rating.toFixed(1)} ★ (${display.count} journeys)</div>
      </div>
    </div>

    <div class="mt-6 space-y-5">
      <div>
        <h3 class="text-sm font-semibold uppercase tracking-wide text-slate-400">Bio</h3>
        <p class="mt-2 text-sm leading-6 text-slate-600">${viewedUser.bio}</p>
      </div>

      <div>
        <h3 class="text-sm font-semibold uppercase tracking-wide text-slate-400">Most received tags</h3>
        <div class="mt-3 flex flex-wrap gap-2">${tags.map((tag) => `<span class="tm-tag">${tag}</span>`).join('')}</div>
      </div>

      <div class="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div class="rounded-2xl border border-slate-200 bg-slate-50 p-4">
          <div class="text-sm text-slate-400">Journey count</div>
          <div class="mt-1 text-2xl font-bold text-slate-900">${journeyCount}</div>
        </div>
        <div class="rounded-2xl border border-slate-200 bg-slate-50 p-4">
          <div class="text-sm text-slate-400">Matching preference</div>
          <div class="mt-1 text-lg font-semibold text-slate-900">${viewedUser.matching_preference === 'anyone' ? 'Anyone' : viewedUser.matching_preference === 'women_only' ? 'Women Only' : 'Men Only'}</div>
        </div>
      </div>

      ${isOwn ? `<a href="signup.html?edit=1" class="tm-primary-btn">Edit Profile</a>` : `<button id="block-user" class="tm-secondary-btn text-slate-700 border-slate-200">Block User</button>`}
    </div>
  `;

  const blockBtn = document.getElementById('block-user');
  if (blockBtn) {
    blockBtn.addEventListener('click', () => {
      const blocked = TM.getBlockedUsers();
      if (!blocked.includes(viewedUser.id)) {
        blocked.push(viewedUser.id);
        TM.setStorage(TM.STORAGE_KEYS.blocked, blocked);
      }
      TM.showToast(`${viewedUser.name} has been blocked.`, 'info');
      setTimeout(() => { window.location.href = 'matches.html'; }, 700);
    });
  }
});
