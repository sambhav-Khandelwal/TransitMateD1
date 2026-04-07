## js/data.js

```js
(function () {
  function addDaysISO(days) {
    const d = new Date();
    d.setHours(0, 0, 0, 0);
    d.setDate(d.getDate() + days);
    return d.toISOString().split('T')[0];
  }

  window.MOCK_RATINGS_TAGS = [
    "Friendly",
    "Respectful",
    "Helpful",
    "Punctual",
    "Safe",
    "Great Conversation",
    "Trustworthy"
  ];

  window.MOCK_ROUTES = [
    {
      id: "route_12951",
      name: "Rajdhani Express",
      number: "12951",
      fullName: "Rajdhani Express 12951",
      stops: [
        { code: "MMCT", name: "Mumbai Central", seq: 1, time: "16:35" },
        { code: "BRC", name: "Vadodara", seq: 2, time: "19:45" },
        { code: "RTM", name: "Ratlam", seq: 3, time: "22:10" },
        { code: "KOTA", name: "Kota Junction", seq: 4, time: "01:20" },
        { code: "MTJ", name: "Mathura Junction", seq: 5, time: "05:40" },
        { code: "NDLS", name: "New Delhi", seq: 6, time: "08:00" }
      ]
    },
    {
      id: "route_12981",
      name: "Pink City Express",
      number: "12981",
      fullName: "Pink City Express 12981",
      stops: [
        { code: "JP", name: "Jaipur", seq: 1, time: "06:00" },
        { code: "AWR", name: "Alwar", seq: 2, time: "08:15" },
        { code: "GGN", name: "Gurgaon", seq: 3, time: "09:30" },
        { code: "NZM", name: "Hazrat Nizamuddin", seq: 4, time: "10:10" }
      ]
    },
    {
      id: "route_12001",
      name: "Shatabdi Express",
      number: "12001",
      fullName: "Shatabdi Express 12001",
      stops: [
        { code: "BPL", name: "Bhopal", seq: 1, time: "06:00" },
        { code: "JHS", name: "Jhansi", seq: 2, time: "08:30" },
        { code: "AGC", name: "Agra Cantt", seq: 3, time: "10:15" },
        { code: "NDLS", name: "New Delhi", seq: 4, time: "13:00" }
      ]
    },
    {
      id: "route_12216",
      name: "Garib Rath",
      number: "12216",
      fullName: "Garib Rath 12216",
      stops: [
        { code: "BDTS", name: "Bandra Terminus", seq: 1, time: "21:30" },
        { code: "BVI", name: "Borivali", seq: 2, time: "22:05" },
        { code: "ST", name: "Surat", seq: 3, time: "01:10" },
        { code: "BRC", name: "Vadodara", seq: 4, time: "02:45" },
        { code: "RTM", name: "Ratlam", seq: 5, time: "04:55" },
        { code: "KOTA", name: "Kota", seq: 6, time: "08:20" },
        { code: "NZM", name: "Hazrat Nizamuddin", seq: 7, time: "15:00" }
      ]
    },
    {
      id: "route_12213",
      name: "Duronto Express",
      number: "12213",
      fullName: "Duronto Express 12213",
      stops: [
        { code: "CSTM", name: "Mumbai CST", seq: 1, time: "23:00" },
        { code: "PUNE", name: "Pune", seq: 2, time: "02:30" },
        { code: "NK", name: "Nashik Road", seq: 3, time: "05:10" },
        { code: "IGP", name: "Igatpuri", seq: 4, time: "06:45" },
        { code: "NDLS", name: "New Delhi", seq: 5, time: "16:30" }
      ]
    }
  ];

  window.MOCK_USERS = [
    {
      id: "user_1",
      name: "Priya Sharma",
      gender: "female",
      age: 26,
      photo: "https://i.pravatar.cc/150?img=1",
      bio: "Frequent traveler between Delhi and Mumbai. Love reading and chai conversations.",
      is_verified: true,
      rating: 4.8,
      rating_count: 23,
      matching_preference: "anyone",
      tags: ["Friendly", "Safe", "Great Conversation"]
    },
    {
      id: "user_2",
      name: "Arjun Mehta",
      gender: "male",
      age: 31,
      photo: "https://i.pravatar.cc/150?img=2",
      bio: "Software engineer. Travel for work often. Always up for a good conversation.",
      is_verified: true,
      rating: 4.5,
      rating_count: 18,
      matching_preference: "anyone",
      tags: ["Helpful", "Punctual", "Respectful"]
    },
    {
      id: "user_3",
      name: "Neha Gupta",
      gender: "female",
      age: 23,
      photo: "https://i.pravatar.cc/150?img=3",
      bio: "Student in Delhi. Travel home to Jaipur every month.",
      is_verified: false,
      rating: 4.2,
      rating_count: 9,
      matching_preference: "women_only",
      tags: ["Friendly", "Respectful"]
    },
    {
      id: "user_4",
      name: "Rohan Das",
      gender: "male",
      age: 28,
      photo: "https://i.pravatar.cc/150?img=4",
      bio: "Backpacker. Done 40+ train journeys across India.",
      is_verified: true,
      rating: 4.9,
      rating_count: 31,
      matching_preference: "anyone",
      tags: ["Trustworthy", "Safe", "Great Conversation"]
    },
    {
      id: "user_5",
      name: "Aisha Khan",
      gender: "female",
      age: 29,
      photo: "https://i.pravatar.cc/150?img=5",
      bio: "Marketing manager. Prefer calm co-travelers and early boarding.",
      is_verified: true,
      rating: 4.7,
      rating_count: 16,
      matching_preference: "anyone",
      tags: ["Helpful", "Safe", "Punctual"]
    },
    {
      id: "user_6",
      name: "Vikram Sethi",
      gender: "male",
      age: 35,
      photo: "https://i.pravatar.cc/150?img=6",
      bio: "Consultant based in Gurgaon. Usually travel light and work from the train.",
      is_verified: true,
      rating: 4.6,
      rating_count: 14,
      matching_preference: "women_only",
      tags: ["Respectful", "Punctual", "Helpful"]
    },
    {
      id: "user_7",
      name: "Sneha Iyer",
      gender: "female",
      age: 27,
      photo: "https://i.pravatar.cc/150?img=7",
      bio: "Architect who sketches stations and cityscapes during long rides.",
      is_verified: true,
      rating: 4.9,
      rating_count: 27,
      matching_preference: "anyone",
      tags: ["Friendly", "Great Conversation", "Trustworthy"]
    },
    {
      id: "user_8",
      name: "Karan Patel",
      gender: "male",
      age: 24,
      photo: "https://i.pravatar.cc/150?img=8",
      bio: "MBA student. Mostly on the Mumbai–Delhi route during semester breaks.",
      is_verified: false,
      rating: 3.9,
      rating_count: 5,
      matching_preference: "anyone",
      tags: ["Friendly", "Helpful"]
    },
    {
      id: "user_9",
      name: "Meera Nair",
      gender: "female",
      age: 30,
      photo: "https://i.pravatar.cc/150?img=9",
      bio: "Lawyer. Quiet traveler, podcasts on, coffee in hand.",
      is_verified: false,
      rating: 4.4,
      rating_count: 11,
      matching_preference: "women_only",
      tags: ["Respectful", "Safe"]
    },
    {
      id: "user_10",
      name: "Aditya Rao",
      gender: "male",
      age: 32,
      photo: "https://i.pravatar.cc/150?img=10",
      bio: "Operations lead. Happy to help with luggage and platform changes.",
      is_verified: false,
      rating: 4.1,
      rating_count: 7,
      matching_preference: "anyone",
      tags: ["Helpful", "Punctual"]
    },
    {
      id: "user_11",
      name: "Sam Kapoor",
      gender: "other",
      age: 25,
      photo: "https://i.pravatar.cc/150?img=11",
      bio: "Photographer, tea enthusiast, and chronic route planner.",
      is_verified: false,
      rating: 4.3,
      rating_count: 6,
      matching_preference: "anyone",
      tags: ["Friendly", "Trustworthy"]
    },
    {
      id: "user_12",
      name: "Kavya Menon",
      gender: "female",
      age: 34,
      photo: "https://i.pravatar.cc/150?img=12",
      bio: "HR leader. Prefer verified matches and peaceful overnight trips.",
      is_verified: true,
      rating: 4.8,
      rating_count: 22,
      matching_preference: "anyone",
      tags: ["Safe", "Respectful", "Punctual"]
    }
  ];

  window.MOCK_JOURNEYS = [
    {
      id: "journey_1",
      userId: "user_1",
      routeId: "route_12951",
      travelDate: addDaysISO(3),
      boardingCode: "MMCT",
      deboardingCode: "NDLS",
      boardingSeq: 1,
      deboardingSeq: 6,
      seatClass: "AC 2 Tier",
      status: "upcoming"
    },
    {
      id: "journey_2",
      userId: "user_4",
      routeId: "route_12951",
      travelDate: addDaysISO(3),
      boardingCode: "BRC",
      deboardingCode: "NDLS",
      boardingSeq: 2,
      deboardingSeq: 6,
      seatClass: "AC 3 Tier",
      status: "upcoming"
    },
    {
      id: "journey_3",
      userId: "user_7",
      routeId: "route_12951",
      travelDate: addDaysISO(4),
      boardingCode: "RTM",
      deboardingCode: "MTJ",
      boardingSeq: 3,
      deboardingSeq: 5,
      seatClass: "AC 2 Tier",
      status: "upcoming"
    },
    {
      id: "journey_4",
      userId: "user_2",
      routeId: "route_12981",
      travelDate: addDaysISO(2),
      boardingCode: "JP",
      deboardingCode: "NZM",
      boardingSeq: 1,
      deboardingSeq: 4,
      seatClass: "AC 1st Class",
      status: "upcoming"
    },
    {
      id: "journey_5",
      userId: "user_3",
      routeId: "route_12981",
      travelDate: addDaysISO(2),
      boardingCode: "AWR",
      deboardingCode: "NZM",
      boardingSeq: 2,
      deboardingSeq: 4,
      seatClass: "Sleeper",
      status: "upcoming"
    },
    {
      id: "journey_6",
      userId: "user_5",
      routeId: "route_12216",
      travelDate: addDaysISO(5),
      boardingCode: "ST",
      deboardingCode: "NZM",
      boardingSeq: 3,
      deboardingSeq: 7,
      seatClass: "AC 3 Tier",
      status: "upcoming"
    },
    {
      id: "journey_7",
      userId: "user_10",
      routeId: "route_12216",
      travelDate: addDaysISO(5),
      boardingCode: "BRC",
      deboardingCode: "KOTA",
      boardingSeq: 4,
      deboardingSeq: 6,
      seatClass: "Sleeper",
      status: "upcoming"
    },
    {
      id: "journey_8",
      userId: "user_12",
      routeId: "route_12213",
      travelDate: addDaysISO(7),
      boardingCode: "PUNE",
      deboardingCode: "NDLS",
      boardingSeq: 2,
      deboardingSeq: 5,
      seatClass: "AC 2 Tier",
      status: "upcoming"
    }
  ];

  window.MOCK_MATCHES = [
    {
      id: "match_pending_received",
      otherUserId: "user_5",
      routeId: "route_12216",
      travelDate: addDaysISO(5),
      overlap_from_code: "ST",
      overlap_to_code: "KOTA",
      overlap_from_name: "Surat",
      overlap_to_name: "Kota",
      overlap_stop_count: 3,
      status: "pending_received",
      direction: "received",
      createdAt: `${addDaysISO(0)}T09:10:00`,
      rated: false
    },
    {
      id: "match_active_accepted",
      otherUserId: "user_4",
      routeId: "route_12951",
      travelDate: addDaysISO(3),
      overlap_from_code: "BRC",
      overlap_to_code: "NDLS",
      overlap_from_name: "Vadodara",
      overlap_to_name: "New Delhi",
      overlap_stop_count: 4,
      status: "accepted",
      direction: "received",
      createdAt: `${addDaysISO(0)}T11:45:00`,
      rated: false
    },
    {
      id: "match_completed_past",
      otherUserId: "user_7",
      routeId: "route_12001",
      travelDate: addDaysISO(-2),
      overlap_from_code: "BPL",
      overlap_to_code: "AGC",
      overlap_from_name: "Bhopal",
      overlap_to_name: "Agra Cantt",
      overlap_stop_count: 2,
      status: "completed",
      direction: "sent",
      createdAt: `${addDaysISO(-4)}T18:25:00`,
      rated: false
    }
  ];

  window.MOCK_MESSAGES = {
    match_active_accepted: [
      { id: "m1", sender: "user_4", text: "Hey! Looks like we overlap from Vadodara till Delhi.", time: "6:10 PM" },
      { id: "m2", sender: "me", text: "Yes! I board earlier from Mumbai Central. Good to connect.", time: "6:12 PM" },
      { id: "m3", sender: "user_4", text: "Nice. I usually reach the platform 20 minutes early.", time: "6:13 PM" },
      { id: "m4", sender: "me", text: "Same here. I’m in AC 2 Tier this time.", time: "6:15 PM" },
      { id: "m5", sender: "user_4", text: "Perfect. Let’s sync once the coach chart is out.", time: "6:16 PM" },
      { id: "m6", sender: "me", text: "Done. Safe travels till then!", time: "6:17 PM" }
    ]
  };

  window.STATION_COORDS = {
    MMCT: [18.9696, 72.8193],
    BRC: [22.3072, 73.1812],
    RTM: [23.3342, 75.0376],
    KOTA: [25.2138, 75.8648],
    MTJ: [27.4924, 77.6737],
    NDLS: [28.6433, 77.2197],
    JP: [26.9124, 75.7873],
    AWR: [27.5544, 76.6346],
    GGN: [28.4595, 77.0266],
    NZM: [28.588, 77.253],
    BPL: [23.2599, 77.4126],
    JHS: [25.4484, 78.5685],
    AGC: [27.1577, 77.995],
    BDTS: [19.0621, 72.836],
    BVI: [19.229, 72.857],
    ST: [21.1702, 72.8311],
    CSTM: [18.9402, 72.8356],
    PUNE: [18.5286, 73.874],
    NK: [19.9975, 73.7898],
    IGP: [19.6952, 73.5626]
  };
})();

```

## css/style.css

```css
:root {
  --tm-primary: #0d9488;
  --tm-primary-dark: #0f766e;
  --tm-bg: #f8fafc;
  --tm-text: #0f172a;
  --tm-muted: #64748b;
  --tm-border: #e2e8f0;
  --tm-danger: #dc2626;
  --tm-success: #22c55e;
}

* {
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
}

body {
  font-family: 'Inter', sans-serif;
  background: var(--tm-bg);
  color: var(--tm-text);
}

img {
  max-width: 100%;
  display: block;
}

.tm-app-shell {
  max-width: 430px;
  min-height: 100vh;
  margin: 0 auto;
  background: white;
  box-shadow: 0 0 0 1px rgba(15, 23, 42, 0.08), 0 24px 48px rgba(15, 23, 42, 0.08);
  position: relative;
  overflow-x: hidden;
}

.tm-content {
  padding-bottom: 96px;
}

.tm-safe-bottom {
  padding-bottom: 108px;
}

.tm-card {
  background: white;
  border: 1px solid var(--tm-border);
  border-radius: 16px;
  box-shadow: 0 10px 24px rgba(15, 23, 42, 0.05);
}

.tm-section-title {
  font-size: 0.95rem;
  font-weight: 700;
  color: var(--tm-text);
}

.tm-muted {
  color: var(--tm-muted);
}

.tm-primary-btn,
.tm-secondary-btn,
.tm-danger-btn {
  width: 100%;
  border-radius: 14px;
  font-weight: 600;
  padding: 0.95rem 1rem;
  transition: 0.2s ease;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
}

.tm-primary-btn {
  background: var(--tm-primary);
  color: white;
  border: 1px solid var(--tm-primary);
}

.tm-primary-btn:hover {
  background: var(--tm-primary-dark);
}

.tm-secondary-btn {
  background: white;
  color: var(--tm-primary);
  border: 1px solid rgba(13, 148, 136, 0.28);
}

.tm-secondary-btn:hover {
  background: rgba(13, 148, 136, 0.06);
}

.tm-danger-btn {
  background: var(--tm-danger);
  color: white;
  border: 1px solid var(--tm-danger);
}

.tm-chip {
  border: 1px solid var(--tm-border);
  background: white;
  color: var(--tm-text);
  padding: 0.55rem 0.85rem;
  border-radius: 999px;
  font-size: 0.84rem;
  font-weight: 600;
}

.tm-chip.active {
  background: rgba(13, 148, 136, 0.12);
  color: var(--tm-primary-dark);
  border-color: rgba(13, 148, 136, 0.35);
}

.tm-tag {
  display: inline-flex;
  align-items: center;
  border: 1px solid var(--tm-border);
  background: #f8fafc;
  color: var(--tm-text);
  border-radius: 999px;
  padding: 0.45rem 0.75rem;
  font-size: 0.78rem;
  font-weight: 600;
}

.tm-tag.active {
  background: var(--tm-primary);
  color: white;
  border-color: var(--tm-primary);
}

.tm-avatar {
  border-radius: 9999px;
  object-fit: cover;
  background: #e2e8f0;
}

.tm-avatar-48 {
  width: 48px;
  height: 48px;
}

.tm-avatar-80 {
  width: 80px;
  height: 80px;
}

.tm-avatar-96 {
  width: 96px;
  height: 96px;
}

.tm-verified-badge {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  background: rgba(13, 148, 136, 0.1);
  color: var(--tm-primary-dark);
  border-radius: 999px;
  padding: 0.28rem 0.55rem;
  font-size: 0.72rem;
  font-weight: 700;
}

.tm-verified-badge svg {
  width: 14px;
  height: 14px;
}

.tm-bottom-nav {
  position: fixed;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
  max-width: 430px;
  width: 100%;
  background: rgba(255, 255, 255, 0.96);
  backdrop-filter: blur(14px);
  border-top: 1px solid rgba(148, 163, 184, 0.2);
  padding: 0.6rem 1rem calc(0.7rem + env(safe-area-inset-bottom, 0px));
  z-index: 30;
}

.tm-bottom-nav-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 0.5rem;
}

.tm-nav-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.2rem;
  color: #94a3b8;
  text-decoration: none;
  font-size: 0.72rem;
  font-weight: 600;
  padding: 0.35rem 0.25rem;
  border-radius: 12px;
}

.tm-nav-item svg {
  width: 20px;
  height: 20px;
}

.tm-nav-item.active {
  color: var(--tm-primary);
  background: rgba(13, 148, 136, 0.08);
}

.tm-toast-wrap {
  position: fixed;
  left: 50%;
  transform: translateX(-50%);
  bottom: 88px;
  max-width: 390px;
  width: calc(100% - 2rem);
  z-index: 60;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.tm-toast {
  border-radius: 14px;
  padding: 0.9rem 1rem;
  color: white;
  box-shadow: 0 12px 32px rgba(15, 23, 42, 0.2);
  animation: tmSlideUp 0.25s ease;
  font-size: 0.92rem;
  font-weight: 600;
}

.tm-toast.success { background: var(--tm-primary); }
.tm-toast.error { background: var(--tm-danger); }
.tm-toast.info { background: #475569; }

@keyframes tmSlideUp {
  from { opacity: 0; transform: translateY(12px); }
  to { opacity: 1; transform: translateY(0); }
}

.tm-loading-overlay,
.tm-modal-overlay {
  position: fixed;
  inset: 0;
  background: rgba(15, 23, 42, 0.45);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 80;
  padding: 1rem;
}

.tm-loading-card,
.tm-modal-card {
  background: white;
  border-radius: 20px;
  width: min(100%, 360px);
  padding: 1.5rem;
  box-shadow: 0 22px 48px rgba(15, 23, 42, 0.22);
}

.tm-spinner {
  width: 44px;
  height: 44px;
  border: 4px solid rgba(13, 148, 136, 0.18);
  border-top-color: var(--tm-primary);
  border-radius: 50%;
  animation: tmSpin 0.9s linear infinite;
  margin: 0 auto 1rem auto;
}

@keyframes tmSpin { to { transform: rotate(360deg); } }

.tm-progress {
  height: 8px;
  border-radius: 999px;
  background: #e2e8f0;
  overflow: hidden;
}

.tm-progress-bar {
  height: 100%;
  background: linear-gradient(90deg, #14b8a6, #0d9488);
  transition: width 0.25s ease;
}

.tm-option-card {
  border: 1px solid var(--tm-border);
  border-radius: 16px;
  padding: 1rem;
  background: white;
  transition: 0.2s ease;
}

.tm-option-card.selected {
  border-color: rgba(13, 148, 136, 0.5);
  background: rgba(13, 148, 136, 0.06);
  box-shadow: inset 0 0 0 1px rgba(13, 148, 136, 0.15);
}

.tm-input,
.tm-textarea,
.tm-select {
  width: 100%;
  border: 1px solid var(--tm-border);
  border-radius: 14px;
  padding: 0.9rem 1rem;
  color: var(--tm-text);
  background: white;
  font-size: 0.95rem;
  outline: none;
  transition: 0.2s ease;
}

.tm-input:focus,
.tm-textarea:focus,
.tm-select:focus {
  border-color: rgba(13, 148, 136, 0.45);
  box-shadow: 0 0 0 4px rgba(13, 148, 136, 0.12);
}

.tm-banner {
  background: rgba(13, 148, 136, 0.08);
  border: 1px solid rgba(13, 148, 136, 0.14);
  border-radius: 16px;
}

.tm-star { color: #cbd5e1; font-size: 1rem; }
.tm-star.filled { color: #f59e0b; }
.tm-star.half {
  background: linear-gradient(90deg, #f59e0b 50%, #cbd5e1 50%);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

.tm-empty-illustration {
  width: 120px;
  height: 120px;
  margin: 0 auto 1rem auto;
  border-radius: 999px;
  background: radial-gradient(circle at top, rgba(13, 148, 136, 0.18), transparent 70%), #f1f5f9;
  position: relative;
}

.tm-empty-illustration::after {
  content: "🚆";
  position: absolute;
  inset: 0;
  display: grid;
  place-items: center;
  font-size: 2rem;
}

.tm-message-list {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  padding-bottom: 100px;
}

.tm-bubble {
  max-width: 78%;
  border-radius: 18px;
  padding: 0.85rem 1rem;
  font-size: 0.92rem;
  line-height: 1.45;
  box-shadow: 0 8px 22px rgba(15, 23, 42, 0.05);
}

.tm-bubble.me {
  margin-left: auto;
  background: var(--tm-primary);
  color: white;
  border-bottom-right-radius: 6px;
}

.tm-bubble.other {
  background: white;
  border: 1px solid var(--tm-border);
  border-bottom-left-radius: 6px;
}

.tm-kebab-btn,
.tm-icon-btn {
  width: 40px;
  height: 40px;
  border-radius: 999px;
  border: 1px solid var(--tm-border);
  background: white;
  display: grid;
  place-items: center;
}

.tm-map {
  height: 300px;
  border-radius: 18px;
  overflow: hidden;
}

.tm-timeline-track {
  display: flex;
  gap: 1.25rem;
  overflow-x: auto;
  padding-bottom: 0.4rem;
}

.tm-timeline-stop {
  min-width: 92px;
  position: relative;
  padding-top: 1rem;
}

.tm-timeline-dot {
  width: 14px;
  height: 14px;
  border-radius: 999px;
  background: #cbd5e1;
  margin-bottom: 0.6rem;
  position: relative;
}

.tm-timeline-dot.active {
  background: var(--tm-primary);
  box-shadow: 0 0 0 6px rgba(13, 148, 136, 0.12);
  animation: tmPulse 1.5s infinite;
}

.tm-timeline-dot::after {
  content: "";
  position: absolute;
  top: 50%;
  left: 14px;
  width: 78px;
  height: 2px;
  transform: translateY(-50%);
  background: #cbd5e1;
}

.tm-timeline-stop:last-child .tm-timeline-dot::after {
  display: none;
}

.tm-pulse-pin {
  width: 18px;
  height: 18px;
  border-radius: 999px;
  background: #2563eb;
  box-shadow: 0 0 0 0 rgba(37, 99, 235, 0.45);
  animation: tmPulse 1.6s infinite;
}

@keyframes tmPulse {
  0% { transform: scale(0.96); box-shadow: 0 0 0 0 rgba(13, 148, 136, 0.38); }
  70% { transform: scale(1); box-shadow: 0 0 0 10px rgba(13, 148, 136, 0); }
  100% { transform: scale(0.96); box-shadow: 0 0 0 0 rgba(13, 148, 136, 0); }
}

.tm-hidden { display: none !important; }

@media (min-width: 768px) {
  body { padding: 1rem 0; }
  .tm-app-shell { border-radius: 28px; min-height: calc(100vh - 2rem); }
  .tm-bottom-nav { border-bottom-left-radius: 28px; border-bottom-right-radius: 28px; bottom: 1rem; }
}

```

## js/app.js

```js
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

```

## index.html

```html
<!DOCTYPE html>
<html lang="en">
<head>

<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>TransitMate — Travel safer. Travel together.</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
<script src="https://cdn.tailwindcss.com"></script>
<link rel="stylesheet" href="css/style.css">

</head>
<body>
  <main class="tm-app-shell bg-slate-50">
    <section class="px-6 pt-10 pb-8 text-white bg-gradient-to-br from-teal-600 via-teal-500 to-cyan-500">
      <div class="inline-flex items-center gap-3 rounded-full bg-white/15 px-4 py-2 text-sm font-semibold backdrop-blur">
        <span class="text-xl">🚆</span>
        TransitMate
      </div>
      <div class="mt-10 space-y-4">
        <p class="text-sm uppercase tracking-[0.22em] text-teal-50/80">Travel companion matching</p>
        <h1 class="text-4xl font-bold leading-tight">Travel safer. <br>Travel together.</h1>
        <p class="max-w-sm text-sm leading-6 text-teal-50/90">Find verified companions on your train journey — even for part of the route.</p>
      </div>
      <div class="mt-8 grid gap-3">
        <a href="signup.html" class="tm-primary-btn bg-white text-teal-700 border-white">Get Started</a>
        <a href="signup.html?mode=signin" class="tm-secondary-btn border-white/50 bg-transparent text-white">Sign In</a>
      </div>
    </section>

    <section class="px-6 py-6 bg-white">
      <h2 class="text-lg font-semibold text-slate-900">Built for long-distance train journeys</h2>
      <div class="mt-5 grid gap-4">
        <article class="tm-card p-4">
          <div class="mb-3 inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-teal-50 text-2xl">🛡️</div>
          <h3 class="font-semibold text-slate-900">Safety first</h3>
          <p class="mt-2 text-sm leading-6 text-slate-600">View verified travelers, profile details, ratings, and emergency support before you ever board.</p>
        </article>
        <article class="tm-card p-4">
          <div class="mb-3 inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-teal-50 text-2xl">👥</div>
          <h3 class="font-semibold text-slate-900">Real companionship</h3>
          <p class="mt-2 text-sm leading-6 text-slate-600">Find travelers who share your route, timing, and comfort preferences for meaningful co-traveling.</p>
        </article>
        <article class="tm-card p-4">
          <div class="mb-3 inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-teal-50 text-2xl">🚉</div>
          <h3 class="font-semibold text-slate-900">Relay matching</h3>
          <p class="mt-2 text-sm leading-6 text-slate-600">Stay connected even when your companion changes mid-route. Match by overlapping stations, not just full trips.</p>
        </article>
      </div>
    </section>

    <section class="px-6 py-6 bg-slate-50 border-t border-slate-200">
      <div class="flex items-center justify-between">
        <h2 class="text-lg font-semibold text-slate-900">How it works</h2>
        <span class="text-sm text-slate-400">4 steps</span>
      </div>
      <div class="mt-5 space-y-4">
        <div class="flex gap-4">
          <div class="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-teal-600 text-sm font-bold text-white">1</div>
          <div>
            <h3 class="font-semibold text-slate-900">Create your travel profile</h3>
            <p class="mt-1 text-sm leading-6 text-slate-600">Add your details, travel preference, and optional verification for more trust.</p>
          </div>
        </div>
        <div class="flex gap-4">
          <div class="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-teal-600 text-sm font-bold text-white">2</div>
          <div>
            <h3 class="font-semibold text-slate-900">Post your journey</h3>
            <p class="mt-1 text-sm leading-6 text-slate-600">Choose route, date, boarding station, drop-off station, and seat class.</p>
          </div>
        </div>
        <div class="flex gap-4">
          <div class="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-teal-600 text-sm font-bold text-white">3</div>
          <div>
            <h3 class="font-semibold text-slate-900">Match with co-travelers</h3>
            <p class="mt-1 text-sm leading-6 text-slate-600">See overlapping route companions, profiles, ratings, and compatibility filters instantly.</p>
          </div>
        </div>
        <div class="flex gap-4">
          <div class="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-teal-600 text-sm font-bold text-white">4</div>
          <div>
            <h3 class="font-semibold text-slate-900">Travel in Journey Mode</h3>
            <p class="mt-1 text-sm leading-6 text-slate-600">Track stops, stay in touch, and trigger SOS support if anything feels unsafe.</p>
          </div>
        </div>
      </div>
    </section>
  </main>

  <script src="js/data.js"></script>
  <script src="js/app.js"></script>
</body>
</html>

```

## signup.html

```html
<!DOCTYPE html>
<html lang="en">
<head>

<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>TransitMate — Onboarding</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
<script src="https://cdn.tailwindcss.com"></script>
<link rel="stylesheet" href="css/style.css">

</head>
<body>
  <main class="tm-app-shell bg-white">
    <div class="px-6 pt-6 pb-4 border-b border-slate-200 bg-white sticky top-0 z-20">
      <div class="flex items-center justify-between gap-3 mb-4">
        <a href="index.html" class="tm-icon-btn text-slate-700">←</a>
        <div class="text-right">
          <p id="signup-mode-label" class="text-sm font-medium text-teal-600">Create your profile</p>
          <h1 class="text-xl font-bold text-slate-900">Welcome to TransitMate</h1>
        </div>
      </div>
      <div class="tm-progress"><div id="progress-bar" class="tm-progress-bar" style="width: 33%"></div></div>
      <div class="mt-3 flex items-center justify-between text-xs font-medium text-slate-400">
        <span>Who are you?</span>
        <span>Your profile</span>
        <span>Verify</span>
      </div>
    </div>

    <div class="tm-content px-6 py-6">
      <section data-step="1" class="signup-step space-y-5">
        <div>
          <h2 class="text-2xl font-bold text-slate-900">Who are you?</h2>
          <p class="mt-2 text-sm leading-6 text-slate-600">Tell us the basics so co-travelers know who they are connecting with.</p>
        </div>
        <div>
          <label class="mb-2 block text-sm font-semibold text-slate-800">Full name</label>
          <input id="full-name" type="text" class="tm-input" placeholder="Enter your full name">
        </div>
        <div>
          <label class="mb-2 block text-sm font-semibold text-slate-800">Phone number</label>
          <input id="phone-number" type="tel" class="tm-input" placeholder="10-digit mobile number">
        </div>
        <div>
          <label class="mb-3 block text-sm font-semibold text-slate-800">Gender</label>
          <div class="grid grid-cols-3 gap-3" id="gender-options">
            <button type="button" class="tm-option-card text-center" data-gender="male"><div class="text-2xl mb-2">🧑</div><span class="text-sm font-semibold">Male</span></button>
            <button type="button" class="tm-option-card text-center" data-gender="female"><div class="text-2xl mb-2">👩</div><span class="text-sm font-semibold">Female</span></button>
            <button type="button" class="tm-option-card text-center" data-gender="other"><div class="text-2xl mb-2">🧑‍🤝‍🧑</div><span class="text-sm font-semibold">Other</span></button>
          </div>
        </div>
        <div>
          <label class="mb-2 block text-sm font-semibold text-slate-800">Age</label>
          <input id="age" type="number" min="18" max="90" class="tm-input" placeholder="Your age">
        </div>
        <button id="step1-continue" class="tm-primary-btn">Continue</button>
      </section>

      <section data-step="2" class="signup-step space-y-5 tm-hidden">
        <div>
          <h2 class="text-2xl font-bold text-slate-900">Your profile</h2>
          <p class="mt-2 text-sm leading-6 text-slate-600">Add the details that make your travel profile feel real and trustworthy.</p>
        </div>
        <div class="tm-card p-4">
          <div class="flex items-center gap-4">
            <img id="photo-preview" class="tm-avatar tm-avatar-80" alt="Profile preview" src="https://i.pravatar.cc/150?img=13">
            <div class="flex-1">
              <label class="mb-2 block text-sm font-semibold text-slate-800">Profile photo</label>
              <input id="profile-photo" type="file" accept="image/*" class="block w-full text-sm text-slate-500 file:mr-3 file:rounded-xl file:border-0 file:bg-teal-50 file:px-4 file:py-2 file:font-semibold file:text-teal-700">
              <p class="mt-2 text-xs text-slate-400">Upload a clear photo. It will be stored locally on your device.</p>
            </div>
          </div>
        </div>
        <div>
          <div class="mb-2 flex items-center justify-between">
            <label class="block text-sm font-semibold text-slate-800">Bio</label>
            <span id="bio-counter" class="text-xs text-slate-400">0 / 200</span>
          </div>
          <textarea id="bio" class="tm-textarea min-h-[110px]" maxlength="200" placeholder="Tell people a little about how you travel."></textarea>
        </div>
        <div>
          <label class="mb-3 block text-sm font-semibold text-slate-800">Matching preference</label>
          <div class="grid gap-3" id="preference-options">
            <button type="button" class="tm-option-card text-left" data-preference="anyone"><div class="font-semibold text-slate-900">Anyone</div><div class="mt-1 text-sm text-slate-500">Open to all travelers on matching routes.</div></button>
            <button type="button" class="tm-option-card text-left" data-preference="women_only"><div class="font-semibold text-slate-900">Women Only</div><div class="mt-1 text-sm text-slate-500">Only show women as travel companions.</div></button>
            <button type="button" class="tm-option-card text-left" data-preference="men_only"><div class="font-semibold text-slate-900">Men Only</div><div class="mt-1 text-sm text-slate-500">Only show men as travel companions.</div></button>
          </div>
        </div>
        <div class="grid grid-cols-1 gap-4">
          <div>
            <label class="mb-2 block text-sm font-semibold text-slate-800">Emergency contact name</label>
            <input id="emergency-name" type="text" class="tm-input" placeholder="Who should we alert?">
          </div>
          <div>
            <label class="mb-2 block text-sm font-semibold text-slate-800">Emergency contact phone</label>
            <input id="emergency-phone" type="tel" class="tm-input" placeholder="Emergency contact mobile number">
          </div>
        </div>
        <div class="grid grid-cols-2 gap-3">
          <button id="step2-back" class="tm-secondary-btn">Back</button>
          <button id="step2-continue" class="tm-primary-btn">Continue</button>
        </div>
      </section>

      <section data-step="3" class="signup-step space-y-5 tm-hidden">
        <div>
          <h2 class="text-2xl font-bold text-slate-900">Verify your identity</h2>
          <p class="mt-2 text-sm leading-6 text-slate-600">Verification helps people feel safer before they accept your request. This demo simulates Aadhaar verification.</p>
        </div>
        <div class="tm-card p-5">
          <div class="inline-flex items-center justify-center h-14 w-14 rounded-2xl bg-teal-50 text-3xl mb-4">🪪</div>
          <h3 class="text-lg font-semibold text-slate-900">Why verify?</h3>
          <ul class="mt-3 space-y-2 text-sm leading-6 text-slate-600 list-disc pl-5">
            <li>Build trust instantly with verified badges.</li>
            <li>Improve match quality on safety-first journeys.</li>
            <li>Help co-travelers feel more comfortable before boarding.</li>
          </ul>
        </div>
        <div id="verification-status" class="tm-banner p-4 text-sm text-slate-700">
          Your verification status is currently <strong>pending</strong>.
        </div>
        <button id="verify-btn" class="tm-primary-btn">Verify with Aadhaar</button>
        <button id="step3-back" class="tm-secondary-btn">Back</button>
        <button id="skip-verification" class="w-full text-center text-sm font-semibold text-slate-500">Skip for now</button>
      </section>
    </div>
  </main>

  <script src="js/data.js"></script>
  <script src="js/app.js"></script>
  <script src="js/signup.js"></script>
</body>
</html>

```

## js/signup.js

```js
document.addEventListener('DOMContentLoaded', () => {
  const TM = window.TransitMate;
  TM.initStorage();

  const params = new URLSearchParams(window.location.search);
  const mode = params.get('mode');
  const isEdit = params.get('edit') === '1';
  const existingUser = TM.getCurrentUser();
  let step = 1;
  let selectedGender = 'male';
  let selectedPreference = 'anyone';
  let uploadedPhoto = '';

  const stepEls = [...document.querySelectorAll('.signup-step')];
  const progressBar = document.getElementById('progress-bar');
  const modeLabel = document.getElementById('signup-mode-label');
  const fullName = document.getElementById('full-name');
  const phoneNumber = document.getElementById('phone-number');
  const age = document.getElementById('age');
  const photoInput = document.getElementById('profile-photo');
  const photoPreview = document.getElementById('photo-preview');
  const bio = document.getElementById('bio');
  const bioCounter = document.getElementById('bio-counter');
  const emergencyName = document.getElementById('emergency-name');
  const emergencyPhone = document.getElementById('emergency-phone');
  const verificationStatus = document.getElementById('verification-status');

  if (mode === 'signin') {
    modeLabel.textContent = 'Sign in locally';
  }
  if (isEdit) {
    modeLabel.textContent = 'Edit profile';
  }

  function setSelected(selector, value, attribute) {
    document.querySelectorAll(selector).forEach((node) => {
      node.classList.toggle('selected', node.getAttribute(attribute) === value);
    });
  }

  function updateStep() {
    stepEls.forEach((el) => el.classList.toggle('tm-hidden', Number(el.dataset.step) !== step));
    progressBar.style.width = `${step * 33.33}%`;
  }

  function fillFromUser(user) {
    if (!user) return;
    fullName.value = user.name || '';
    phoneNumber.value = user.phone || '';
    age.value = user.age || '';
    selectedGender = user.gender || 'male';
    selectedPreference = user.matching_preference || 'anyone';
    uploadedPhoto = user.photo || '';
    if (uploadedPhoto) photoPreview.src = uploadedPhoto;
    bio.value = user.bio || '';
    emergencyName.value = user.emergency_contact_name || '';
    emergencyPhone.value = user.emergency_contact_phone || '';
    setSelected('[data-gender]', selectedGender, 'data-gender');
    setSelected('[data-preference]', selectedPreference, 'data-preference');
    updateBioCounter();
  }

  function updateBioCounter() {
    bioCounter.textContent = `${bio.value.length} / 200`;
  }

  function validateStep1() {
    if (!fullName.value.trim()) return TM.showToast('Please enter your full name.', 'error');
    if (!/^\d{10}$/.test(phoneNumber.value.trim())) return TM.showToast('Please enter a valid 10-digit phone number.', 'error');
    if (!age.value || Number(age.value) < 18) return TM.showToast('You must be at least 18 to use this demo.', 'error');
    step = 2;
    updateStep();
  }

  function validateStep2() {
    if (!bio.value.trim()) return TM.showToast('Please add a short bio.', 'error');
    if (!emergencyName.value.trim() || !/^\d{10}$/.test(emergencyPhone.value.trim())) {
      return TM.showToast('Add a valid emergency contact name and phone.', 'error');
    }
    step = 3;
    updateStep();
  }

  function buildUser(verifiedFlag) {
    const fallbackAvatar = `https://i.pravatar.cc/150?img=${Math.floor(Math.random() * 12) + 1}`;
    return {
      id: existingUser?.id || TM.uid('current_user'),
      name: fullName.value.trim(),
      phone: phoneNumber.value.trim(),
      gender: selectedGender,
      age: Number(age.value),
      photo: uploadedPhoto || existingUser?.photo || fallbackAvatar,
      bio: bio.value.trim(),
      is_verified: !!verifiedFlag,
      rating: existingUser?.rating || 5.0,
      rating_count: existingUser?.rating_count || 1,
      matching_preference: selectedPreference,
      tags: existingUser?.tags || ['Friendly', 'Safe'],
      emergency_contact_name: emergencyName.value.trim(),
      emergency_contact_phone: emergencyPhone.value.trim()
    };
  }

  function completeOnboarding(verifiedFlag) {
    const user = buildUser(verifiedFlag);
    TM.setCurrentUser(user);
    TM.showToast(isEdit ? 'Profile updated successfully.' : 'Welcome aboard!', 'success');
    setTimeout(() => { window.location.href = 'dashboard.html'; }, 700);
  }

  document.querySelectorAll('[data-gender]').forEach((btn) => {
    btn.addEventListener('click', () => {
      selectedGender = btn.dataset.gender;
      setSelected('[data-gender]', selectedGender, 'data-gender');
    });
  });

  document.querySelectorAll('[data-preference]').forEach((btn) => {
    btn.addEventListener('click', () => {
      selectedPreference = btn.dataset.preference;
      setSelected('[data-preference]', selectedPreference, 'data-preference');
    });
  });

  photoInput.addEventListener('change', (event) => {
    const file = event.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      uploadedPhoto = reader.result;
      photoPreview.src = uploadedPhoto;
    };
    reader.readAsDataURL(file);
  });

  bio.addEventListener('input', updateBioCounter);
  document.getElementById('step1-continue').addEventListener('click', validateStep1);
  document.getElementById('step2-continue').addEventListener('click', validateStep2);
  document.getElementById('step2-back').addEventListener('click', () => { step = 1; updateStep(); });
  document.getElementById('step3-back').addEventListener('click', () => { step = 2; updateStep(); });

  document.getElementById('verify-btn').addEventListener('click', () => {
    TM.showLoading('Connecting to Digilocker...');
    setTimeout(() => {
      TM.hideLoading();
      verificationStatus.innerHTML = '<div class="flex items-center gap-3"><span class="inline-flex h-10 w-10 items-center justify-center rounded-full bg-green-100 text-green-600 text-xl">✓</span><div><div class="font-semibold text-slate-900">Identity Verified</div><div class="text-sm text-slate-500">Your TransitMate profile now shows a verified badge.</div></div></div>';
      setTimeout(() => completeOnboarding(true), 1500);
    }, 3000);
  });

  document.getElementById('skip-verification').addEventListener('click', () => completeOnboarding(false));

  fillFromUser(isEdit ? existingUser : TM.getCurrentUser());
  setSelected('[data-gender]', selectedGender, 'data-gender');
  setSelected('[data-preference]', selectedPreference, 'data-preference');
  updateBioCounter();
  updateStep();
});

```

## dashboard.html

```html
<!DOCTYPE html>
<html lang="en">
<head>

<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>TransitMate — Dashboard</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
<script src="https://cdn.tailwindcss.com"></script>
<link rel="stylesheet" href="css/style.css">

</head>
<body>
  <main class="tm-app-shell bg-slate-50">
    <div class="tm-content px-5 pt-6">
      <header id="dashboard-header" class="rounded-[24px] bg-gradient-to-br from-teal-600 via-teal-500 to-cyan-500 px-5 py-6 text-white shadow-lg">
      </header>

      <section class="mt-5">
        <a href="journey-new.html" class="tm-primary-btn text-base">＋ Post a Journey</a>
      </section>

      <section class="mt-6">
        <div class="mb-3 flex items-center justify-between">
          <h2 class="tm-section-title">Your Upcoming Journeys</h2>
          <span class="text-xs font-medium text-slate-400">Saved locally</span>
        </div>
        <div id="journeys-empty" class="tm-card p-5 text-center tm-hidden">
          <div class="tm-empty-illustration"></div>
          <h3 class="font-semibold text-slate-900">No journeys posted yet.</h3>
          <p class="mt-2 text-sm leading-6 text-slate-500">Post your first journey to get matched. A demo journey is shown below so the app feels populated.</p>
        </div>
        <div id="journeys-list" class="grid gap-4"></div>
      </section>

      <section class="mt-7 pb-4">
        <div class="mb-3 flex items-center justify-between">
          <h2 class="tm-section-title">Your Matches</h2>
          <a href="matches.html" class="text-sm font-semibold text-teal-700">View all</a>
        </div>
        <div id="dashboard-matches" class="grid gap-4"></div>
      </section>
    </div>

    <div id="bottom-nav"></div>
  </main>

  <script src="js/data.js"></script>
  <script src="js/app.js"></script>
  <script src="js/dashboard.js"></script>
</body>
</html>

```

## js/dashboard.js

```js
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

```

## journey-new.html

```html
<!DOCTYPE html>
<html lang="en">
<head>

<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>TransitMate — Post a Journey</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
<script src="https://cdn.tailwindcss.com"></script>
<link rel="stylesheet" href="css/style.css">

</head>
<body>
  <main class="tm-app-shell bg-slate-50">
    <div class="tm-content px-5 pt-6">
      <header class="flex items-center gap-3 mb-5">
        <a href="dashboard.html" class="tm-icon-btn text-slate-700">←</a>
        <div>
          <p class="text-sm font-medium text-teal-600">Route → Date → Stations → Class</p>
          <h1 class="text-2xl font-bold text-slate-900">Post a Journey</h1>
        </div>
      </header>

      <section class="tm-card p-5 space-y-5">
        <div>
          <label class="mb-2 block text-sm font-semibold text-slate-800">Route search</label>
          <input id="route-search" type="text" class="tm-input" placeholder="Search by train name or number">
          <div id="route-results" class="mt-2 grid gap-2"></div>
        </div>

        <div id="selected-route-card" class="tm-banner p-4 tm-hidden"></div>

        <div>
          <label class="mb-2 block text-sm font-semibold text-slate-800">Travel date</label>
          <input id="travel-date" type="date" class="tm-input">
          <p id="date-helper" class="mt-2 text-xs text-slate-400">Choose your journey date.</p>
        </div>

        <div class="grid grid-cols-1 gap-4">
          <div>
            <label class="mb-2 block text-sm font-semibold text-slate-800">Boarding station</label>
            <select id="boarding-station" class="tm-select">
              <option value="">Select boarding station</option>
            </select>
          </div>
          <div>
            <label class="mb-2 block text-sm font-semibold text-slate-800">Deboarding station</label>
            <select id="deboarding-station" class="tm-select">
              <option value="">Select deboarding station</option>
            </select>
          </div>
        </div>

        <div>
          <label class="mb-3 block text-sm font-semibold text-slate-800">Seat class</label>
          <div id="seat-classes" class="grid grid-cols-2 gap-3">
            <button type="button" class="tm-option-card text-left" data-class="Sleeper">Sleeper</button>
            <button type="button" class="tm-option-card text-left" data-class="AC 3 Tier">AC 3 Tier</button>
            <button type="button" class="tm-option-card text-left" data-class="AC 2 Tier">AC 2 Tier</button>
            <button type="button" class="tm-option-card text-left" data-class="AC 1st Class">AC 1st Class</button>
            <button type="button" class="tm-option-card text-left col-span-2" data-class="General">General</button>
          </div>
        </div>

        <button id="find-companions" class="tm-primary-btn">Find Companions</button>
      </section>
    </div>
    <div id="bottom-nav"></div>
  </main>

  <script src="js/data.js"></script>
  <script src="js/app.js"></script>
  <script src="js/journey-new.js"></script>
</body>
</html>

```

## js/journey-new.js

```js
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

```

## journey-matches.html

```html
<!DOCTYPE html>
<html lang="en">
<head>

<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>TransitMate — Journey Matches</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
<script src="https://cdn.tailwindcss.com"></script>
<link rel="stylesheet" href="css/style.css">

</head>
<body>
  <main class="tm-app-shell bg-slate-50">
    <div class="tm-content px-5 pt-6">
      <header class="flex items-start gap-3 mb-5">
        <a href="journey-new.html" class="tm-icon-btn text-slate-700">←</a>
        <div class="flex-1">
          <p class="text-sm font-medium text-teal-600">Match results</p>
          <h1 id="match-route-title" class="text-2xl font-bold text-slate-900">Finding companions...</h1>
          <p id="match-route-subtitle" class="mt-1 text-sm leading-6 text-slate-500"></p>
        </div>
      </header>

      <div id="filter-pills" class="flex flex-wrap gap-2 mb-4"></div>
      <div id="journey-matches-list" class="grid gap-4"></div>
      <div id="journey-matches-empty" class="tm-card p-6 text-center tm-hidden">
        <div class="tm-empty-illustration"></div>
        <h3 class="font-semibold text-slate-900">No matches found on this route yet.</h3>
        <p class="mt-2 text-sm leading-6 text-slate-500">Check back closer to your travel date. TransitMate will feel more alive as more travelers post their journey.</p>
      </div>
    </div>
  </main>

  <script src="js/data.js"></script>
  <script src="js/app.js"></script>
  <script src="js/journey-matches.js"></script>
</body>
</html>

```

## js/journey-matches.js

```js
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

```

## matches.html

```html
<!DOCTYPE html>
<html lang="en">
<head>

<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>TransitMate — Matches</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
<script src="https://cdn.tailwindcss.com"></script>
<link rel="stylesheet" href="css/style.css">

</head>
<body>
  <main class="tm-app-shell bg-slate-50">
    <div class="tm-content px-5 pt-6">
      <header class="mb-5">
        <p class="text-sm font-medium text-teal-600">Connections</p>
        <h1 class="text-2xl font-bold text-slate-900">Your Matches</h1>
        <p class="mt-1 text-sm leading-6 text-slate-500">Review requests, active companions, and past journeys in one place.</p>
      </header>

      <div id="match-tabs" class="grid grid-cols-3 gap-2 mb-5"></div>
      <div id="matches-content" class="grid gap-4"></div>
    </div>
    <div id="bottom-nav"></div>
  </main>

  <script src="js/data.js"></script>
  <script src="js/app.js"></script>
  <script src="js/matches.js"></script>
</body>
</html>

```

## js/matches.js

```js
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

```

## chat.html

```html
<!DOCTYPE html>
<html lang="en">
<head>

<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>TransitMate — Chat</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
<script src="https://cdn.tailwindcss.com"></script>
<link rel="stylesheet" href="css/style.css">

</head>
<body>
  <main class="tm-app-shell bg-slate-50 flex flex-col">
    <header class="sticky top-0 z-20 border-b border-slate-200 bg-white px-4 py-4">
      <div class="flex items-center gap-3">
        <a href="matches.html" class="tm-icon-btn text-slate-700">←</a>
        <div id="chat-header" class="flex flex-1 items-center gap-3"></div>
        <button id="chat-menu-toggle" class="tm-kebab-btn text-slate-700">⋮</button>
      </div>
      <div id="chat-menu" class="tm-card mt-3 p-3 text-sm font-medium text-slate-700 tm-hidden">
        <button id="report-user-btn" class="w-full rounded-xl px-3 py-2 text-left hover:bg-slate-50">Report User</button>
      </div>
      <div id="overlap-bar" class="tm-banner mt-4 px-4 py-3 text-sm text-slate-700"></div>
    </header>

    <section id="chat-messages" class="tm-message-list flex-1 overflow-y-auto px-4 py-5"></section>

    <footer class="sticky bottom-0 border-t border-slate-200 bg-white px-4 py-4">
      <div class="flex items-center gap-3">
        <input id="chat-input" type="text" class="tm-input flex-1" placeholder="Type a message">
        <button id="send-message" class="h-12 w-12 rounded-2xl bg-teal-600 text-white text-xl">➤</button>
      </div>
    </footer>
  </main>

  <script src="js/data.js"></script>
  <script src="js/app.js"></script>
  <script src="js/chat.js"></script>
</body>
</html>

```

## js/chat.js

```js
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

```

## journey-active.html

```html
<!DOCTYPE html>
<html lang="en">
<head>

<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>TransitMate — Journey Mode</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
<script src="https://cdn.tailwindcss.com"></script>
<link rel="stylesheet" href="css/style.css">

  <link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css"/>
</head>
<body>
  <main class="tm-app-shell bg-slate-50">
    <div class="tm-content tm-safe-bottom px-5 pt-6">
      <header class="flex items-center gap-3 mb-5">
        <a href="matches.html" class="tm-icon-btn text-slate-700">←</a>
        <div>
          <p class="text-sm font-medium text-teal-600">Live support</p>
          <h1 class="text-2xl font-bold text-slate-900">Journey Mode</h1>
        </div>
      </header>

      <section class="tm-card p-5 mb-5">
        <div class="flex items-center justify-between gap-4">
          <div>
            <p id="journey-toggle-label" class="text-base font-semibold text-slate-900">Journey Mode Off</p>
            <p class="mt-1 text-sm text-slate-500">Turn this on while you travel to see route updates and emergency tools.</p>
          </div>
          <button id="journey-toggle" class="relative h-8 w-16 rounded-full bg-slate-300 transition">
            <span id="journey-toggle-dot" class="absolute left-1 top-1 h-6 w-6 rounded-full bg-white shadow transition"></span>
          </button>
        </div>
      </section>

      <section id="journey-active-panels" class="space-y-5 tm-hidden">
        <div class="tm-card p-4">
          <div id="live-journey-summary" class="mb-4"></div>
          <div id="journey-map" class="tm-map"></div>
        </div>

        <div class="tm-card p-4">
          <h2 class="tm-section-title mb-4">Journey timeline</h2>
          <div id="timeline-strip" class="tm-timeline-track"></div>
        </div>

        <div id="relay-banner" class="tm-card p-4"></div>
      </section>
    </div>

    <div class="fixed bottom-20 left-1/2 z-40 w-[calc(100%-2rem)] max-w-[390px] -translate-x-1/2">
      <button id="sos-button" class="tm-danger-btn text-base">🚨 SOS — Emergency</button>
    </div>
  </main>

  <script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"></script>
  <script src="js/data.js"></script>
  <script src="js/app.js"></script>
  <script src="js/journey-active.js"></script>
</body>
</html>

```

## js/journey-active.js

```js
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

```

## profile.html

```html
<!DOCTYPE html>
<html lang="en">
<head>

<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>TransitMate — Profile</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
<script src="https://cdn.tailwindcss.com"></script>
<link rel="stylesheet" href="css/style.css">

</head>
<body>
  <main class="tm-app-shell bg-slate-50">
    <div class="tm-content px-5 pt-6">
      <header class="flex items-center gap-3 mb-5">
        <a href="javascript:history.back()" class="tm-icon-btn text-slate-700">←</a>
        <div>
          <p class="text-sm font-medium text-teal-600">Traveler profile</p>
          <h1 class="text-2xl font-bold text-slate-900">Profile</h1>
        </div>
      </header>

      <section id="profile-card" class="tm-card p-6"></section>
    </div>
    <div id="bottom-nav"></div>
  </main>

  <script src="js/data.js"></script>
  <script src="js/app.js"></script>
  <script src="js/profile.js"></script>
</body>
</html>

```

## js/profile.js

```js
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

```

## rate.html

```html
<!DOCTYPE html>
<html lang="en">
<head>

<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>TransitMate — Rate Traveler</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
<script src="https://cdn.tailwindcss.com"></script>
<link rel="stylesheet" href="css/style.css">

</head>
<body>
  <main class="tm-app-shell bg-slate-50">
    <div class="tm-content px-5 pt-6">
      <header class="flex items-center gap-3 mb-5">
        <a href="matches.html" class="tm-icon-btn text-slate-700">←</a>
        <div>
          <p class="text-sm font-medium text-teal-600">Post-journey feedback</p>
          <h1 class="text-2xl font-bold text-slate-900">Rate a Traveler</h1>
        </div>
      </header>

      <section id="rate-card" class="tm-card p-5 space-y-5"></section>
    </div>
    <div id="bottom-nav"></div>
  </main>

  <script src="js/data.js"></script>
  <script src="js/app.js"></script>
  <script src="js/rate.js"></script>
</body>
</html>

```

## js/rate.js

```js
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

```

## README.md

```md
# TransitMate

TransitMate is a complete frontend-only prototype of a travel companion matching app for long-distance train journeys.

It is built using:
- Plain HTML
- Shared CSS
- Vanilla JavaScript
- Tailwind CSS via CDN
- Leaflet.js via CDN
- localStorage for persistence

There is no backend, no Node.js, no build step, and no server requirement.

## What this includes

- Local onboarding and fake sign-in
- Fake Aadhaar verification flow
- Mock train routes, users, journeys, matches, and messages
- Journey posting and browser-side match finding
- Match request management
- Local chat storage
- Journey Mode with Leaflet map and SOS simulation
- Traveler profile pages
- Post-journey rating flow

## How to run locally

1. Download or copy all files into one folder.
2. Open `index.html` in your browser.
3. Start using the app.

Because everything is static, it works directly from files.

## How to deploy on GitHub Pages

1. Create a new GitHub repository.
2. Upload all project files and folders to the repository root.
3. Commit and push to the `main` branch.
4. Open the repository on GitHub.
5. Go to **Settings**.
6. Click **Pages** in the left sidebar.
7. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
8. Choose the **main** branch.
9. Keep the folder as **/root**.
10. Click **Save**.
11. GitHub will publish your site.
12. Your GitHub Pages URL will be ready after deployment completes.

## Notes

- User data is stored only in the browser using localStorage.
- To reset the app, clear your browser localStorage for the site.
- This is a demo prototype and does not connect to real identity systems, maps, GPS, SMS, or backend services.

```
