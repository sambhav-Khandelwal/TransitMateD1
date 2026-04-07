document.addEventListener('DOMContentLoaded', () => {
  const TM = window.TransitMate;
  if (!TM.checkAuth()) return;
  TM.createBottomNav('matches');

  const matchId = TM.getQueryParam('matchId');
  const match = TM.getMatches().find((item) => item.id === matchId) || TM.getMatches().find((item) => item.status === 'completed' && !item.rated);
  if (!match) return;
  const other = TM.getUserById(match.otherUserId);
  const route = TM.getRouteById(match.routeId);
  const card = document.getElementById('rate-card');
  let selectedStars = 0;
  const selectedTags = new Set();

  function render() {
    card.innerHTML = `
      <div class="text-center">
        <img src="${other.photo}" alt="${other.name}" class="tm-avatar tm-avatar-80 mx-auto">
        <h2 class="mt-4 text-xl font-bold text-slate-900">${other.name}</h2>
        <p class="mt-2 text-sm leading-6 text-slate-500">You traveled together on ${route.fullName}</p>
      </div>
      <div>
        <label class="mb-3 block text-sm font-semibold text-slate-800">Star rating</label>
        <div class="flex items-center justify-center gap-2" id="star-selector">
          ${[1,2,3,4,5].map((star) => `<button class="text-4xl ${star <= selectedStars ? 'text-amber-400' : 'text-slate-300'}" data-star="${star}">★</button>`).join('')}
        </div>
      </div>
      <div>
        <label class="mb-3 block text-sm font-semibold text-slate-800">What stood out?</label>
        <div id="tag-selector" class="flex flex-wrap gap-2">
          ${window.MOCK_RATINGS_TAGS.map((tag) => `<button class="tm-tag ${selectedTags.has(tag) ? 'active' : ''}" data-tag="${tag}">${tag}</button>`).join('')}
        </div>
      </div>
      <button id="submit-rating" class="tm-primary-btn">Submit Rating</button>
    `;

    card.querySelectorAll('[data-star]').forEach((btn) => {
      btn.addEventListener('mouseover', () => previewStars(Number(btn.dataset.star)));
      btn.addEventListener('click', () => {
        selectedStars = Number(btn.dataset.star);
        render();
      });
    });
    card.querySelector('#star-selector').addEventListener('mouseleave', () => render());
    card.querySelectorAll('[data-tag]').forEach((btn) => btn.addEventListener('click', () => {
      const tag = btn.dataset.tag;
      selectedTags.has(tag) ? selectedTags.delete(tag) : selectedTags.add(tag);
      render();
    }));
    document.getElementById('submit-rating').addEventListener('click', submitRating);
  }

  function previewStars(stars) {
    card.querySelectorAll('[data-star]').forEach((btn) => {
      btn.classList.toggle('text-amber-400', Number(btn.dataset.star) <= stars);
      btn.classList.toggle('text-slate-300', Number(btn.dataset.star) > stars);
    });
  }

  function submitRating() {
    if (!selectedStars) return TM.showToast('Please select a star rating.', 'error');
    TM.addRating({
      id: TM.uid('rating'),
      matchId: match.id,
      targetUserId: other.id,
      stars: selectedStars,
      tags: [...selectedTags],
      createdAt: new Date().toISOString()
    });
    const matches = TM.getMatches().map((item) => item.id === match.id ? { ...item, rated: true, ratingStars: selectedStars } : item);
    TM.saveMatches(matches);
    TM.showToast(`Thanks for rating ${other.name}! Your feedback keeps TransitMate safe.`, 'success');
    setTimeout(() => { window.location.href = 'matches.html'; }, 2000);
  }

  render();
});
