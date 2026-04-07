document.addEventListener('DOMContentLoaded', () => {
  const TM = window.TransitMate;
  if (!TM.checkAuth()) return;

  const matchId = TM.getQueryParam('matchId');
  const match = TM.getMatches().find((item) => item.id === matchId) || TM.getMatches().find((item) => item.status === 'accepted');
  if (!match) return;

  const other = TM.getUserById(match.otherUserId);
  const route = TM.getRouteById(match.routeId);
  const currentUser = TM.getCurrentUser();
  const chatHeader = document.getElementById('chat-header');
  const overlapBar = document.getElementById('overlap-bar');
  const messagesWrap = document.getElementById('chat-messages');
  const chatInput = document.getElementById('chat-input');
  const menu = document.getElementById('chat-menu');

  chatHeader.innerHTML = `
    <img src="${other.photo}" class="tm-avatar tm-avatar-48" alt="${other.name}">
    <div class="min-w-0 flex-1">
      <div class="flex items-center gap-2 flex-wrap"><span class="font-semibold text-slate-900">${other.name}</span>${other.is_verified ? TM.verifiedBadge() : ''}</div>
      <div class="text-sm text-slate-500">${other.bio}</div>
    </div>
  `;
  overlapBar.textContent = `You're both on ${route.fullName} · ${match.overlap_from_name} → ${match.overlap_to_name}`;

  function getThread() {
    const messages = TM.getMessages();
    return messages[match.id] || [];
  }

  function renderMessages() {
    const thread = getThread();
    messagesWrap.innerHTML = thread.map((message) => {
      const isMe = message.sender === 'me' || message.sender === currentUser.id;
      return `
        <div class="${isMe ? 'ml-auto text-right' : ''}">
          <div class="tm-bubble ${isMe ? 'me' : 'other'}">${message.text}</div>
          <div class="mt-1 text-xs text-slate-400 ${isMe ? 'text-right' : ''}">${message.time}</div>
        </div>
      `;
    }).join('');
    messagesWrap.scrollTop = messagesWrap.scrollHeight;
  }

  function sendMessage() {
    const value = chatInput.value.trim();
    if (!value) return;
    TM.addMessage(match.id, {
      id: TM.uid('message'),
      sender: currentUser.id,
      text: value,
      time: new Date().toLocaleTimeString('en-IN', { hour: 'numeric', minute: '2-digit' })
    });
    chatInput.value = '';
    renderMessages();
  }

  document.getElementById('send-message').addEventListener('click', sendMessage);
  chatInput.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') sendMessage();
  });

  document.getElementById('chat-menu-toggle').addEventListener('click', () => menu.classList.toggle('tm-hidden'));
  document.getElementById('report-user-btn').addEventListener('click', () => {
    menu.classList.add('tm-hidden');
    TM.showModal(
      'Report User',
      `
        <div class="space-y-3">
          <select id="report-reason" class="tm-select">
            <option value="">Select a reason</option>
            <option>Inappropriate behaviour</option>
            <option>Spam</option>
            <option>Safety concern</option>
            <option>Fake profile</option>
          </select>
          <textarea id="report-description" class="tm-textarea min-h-[90px]" placeholder="Add a short description"></textarea>
        </div>
      `,
      [
        { label: 'Cancel', className: 'tm-secondary-btn', onClick: () => TM.hideModal() },
        {
          label: 'Report submitted',
          className: 'tm-primary-btn',
          onClick: () => {
            TM.hideModal();
            TM.showToast('Report submitted. Our safety team will review it.', 'success');
          }
        }
      ]
    );
  });

  renderMessages();
});
