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
