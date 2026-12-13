/*
  SAMPLE DATA — every item below is a placeholder for review unless marked "verified".
  Edit here for the first deploy, or use admin.html to change content in the browser.
*/
window.SEED = {
  profile: {
    name: "Pon V. Balaganapathy",
    party: "Bharatiya Janata Party (BJP), Tamil Nadu",
    office: "[PLACEHOLDER: current office — to be confirmed]",
    constituency: "[PLACEHOLDER: constituency — to be confirmed]",
    headline: "Open doors, steady work, and time for every neighbour.",
    intro: "This is the public page for Pon V. Balaganapathy. Find the schedule of meetings, upcoming events, official statements, and a direct way to reach the office.",
    birthplace: "Kavanur, Paramakudi taluk, Ramanathapuram district, Tamil Nadu",
    education: "B.E. (Bachelor of Engineering), National Engineering College, Kovilpatti (Manonmaniam Sundaranar University), 2000",
    profession: "Agriculture and gas agency work, as stated in his 2024 election affidavit",
    photo: "assets/img/portrait.png",
    photoAlt: "Pon V. Balaganapathy with hands joined in greeting, wearing a white shirt"
  },
  timeline: [
    { year: "2000", text: "Completed B.E. at National Engineering College, Kovilpatti." },
    { year: "2024", text: "BJP candidate, Tiruvallur (SC) Lok Sabha constituency, general election." },
    { year: "2026", text: "BJP candidate, Manamadurai (SC), Tamil Nadu Legislative Assembly election. Result: [PLACEHOLDER — verify with Election Commission of India]." },
    { year: "Current", text: "State General Secretary, BJP Tamil Nadu. [PLACEHOLDER — confirm date of appointment]" }
  ],
  priorities: [
    { title: "Education", text: "[PLACEHOLDER: priority summary — awaiting official statement]" },
    { title: "Local jobs", text: "[PLACEHOLDER: priority summary — awaiting official statement]" },
    { title: "Farmers and water", text: "[PLACEHOLDER: priority summary — awaiting official statement]" },
    { title: "Women and youth", text: "[PLACEHOLDER: priority summary — awaiting official statement]" }
  ],
  meetings: [
    { id: "m1", date: "2026-12-05", time: "11:00", leader: "[SAMPLE] Community leader", location: "[PLACEHOLDER] Venue", summary: "[SAMPLE] Discussion on local services and community concerns." },
    { id: "m2", date: "2026-12-10", time: "16:30", leader: "[SAMPLE] Party colleague", location: "[PLACEHOLDER] Venue", summary: "[SAMPLE] Review of party programmes for the coming months." },
    { id: "m3", date: "2026-12-20", time: "09:30", leader: "[SAMPLE] Village panchayat representatives", location: "[PLACEHOLDER] Venue", summary: "[SAMPLE] Meeting on drinking water and road repairs." }
  ],
  events: [
    { id: "e1", date: "2026-12-20", time: "10:00", title: "Open house for residents", venue: "[PLACEHOLDER] Venue", details: "[SAMPLE] Walk-in meeting; bring your questions." },
    { id: "e2", date: "2027-01-07", time: "16:00", title: "Youth skills workshop", venue: "[PLACEHOLDER] Venue", details: "[SAMPLE] Short sessions on skills and career guidance." },
    { id: "e3", date: "2027-01-25", time: "09:30", title: "Farmers' listening session", venue: "[PLACEHOLDER] Venue", details: "[SAMPLE] Open discussion on farm issues and water supply." }
  ],
  announcements: [
    { id: "a1", date: "2026-12-05", title: "Meeting with community leaders", body: "[SAMPLE] Summary of the community meeting. Full statement to be added." },
    { id: "a2", date: "2026-11-28", title: "Statement on local services", body: "[SAMPLE] Placeholder statement text, awaiting official wording." },
    { id: "a3", date: "2026-11-14", title: "Thanks to volunteers", body: "[SAMPLE] Thank-you message to volunteers and supporters." }
  ],
  contact: {
    phone: "094436 66888",
    phoneLink: "+919443666888",
    email: "harshathejasvana@gmail.com",
    note: "Contact details to be confirmed by the office before go-live."
  }
};

/* Content store: uses browser storage when staff edit in admin.html; otherwise the seed above. */
window.Store = {
  KEY: "pbg-content-v1",
  get() {
    try {
      var s = localStorage.getItem(this.KEY);
      return s ? JSON.parse(s) : JSON.parse(JSON.stringify(window.SEED));
    } catch (e) {
      return JSON.parse(JSON.stringify(window.SEED));
    }
  },
  set(d) { localStorage.setItem(this.KEY, JSON.stringify(d)); },
  reset() { localStorage.removeItem(this.KEY); }
};
