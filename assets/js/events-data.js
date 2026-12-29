/* ==========================================================================
   EVENTS: edit this file to add, change or remove events.

   How it works
   - Every event is one { ... } block in the list below, separated by commas.
   - The site sorts events by date automatically. Events dated today or later
     show under "Coming up". Older events show under "Recent".
   - date:  "YYYY-MM-DD", for example "2026-12-12". Leave it as "" if the date
            is not fixed yet. The event then shows under "Coming up" with "TBA".
   - when:  optional text shown instead of the date, for example
            "November 2026, dates to be announced". Useful when date is "".
   - link:  registration or Google Meet link. Leave it as "" to hide the button.
   - linkPlaceholder: true shows the button with a PLACEHOLDER outline until
            the real link is added. Delete it once "link" is filled in.
   - placeholder: true marks the whole entry as needing review (yellow label).
   - type:  "rise-session", "gathering", "outreach" or "launch".
   - image: optional picture, shown on the Events page only.
   - fr:    optional French text for later, for example
            fr: { title: "...", description: "..." }

   Copy an existing block to add a new event. Keep the quotes and commas.
   ========================================================================== */

window.RRA_EVENTS = [
  {
    id: "rootcircle-cohorts-1-2",
    type: "launch",
    title: "RootCircle Cohorts 1 and 2 begin",
    date: "2027-02-15",
    time: "",
    format: "",
    location: "",
    audience: "",
    description: "The first two cohorts of RootCircle, our confidential group-support program. Participants apply through a short form.",
    link: "https://forms.gle/EUMhcHYpkkwDmH2T7",
    linkLabel: "Apply for RootCircle"
  },
  {
    id: "rootcircle-cohorts-3-4",
    type: "launch",
    title: "RootCircle Cohorts 3 and 4 begin",
    date: "2027-02-22",
    time: "",
    format: "",
    location: "",
    audience: "",
    description: "Cohorts 3 and 4 of RootCircle, our confidential group-support program. Participants apply through a short form.",
    link: "https://forms.gle/EUMhcHYpkkwDmH2T7",
    linkLabel: "Apply for RootCircle"
  },
  {
    id: "rootcircle-launch",
    type: "launch",
    title: "RootCircle launch",
    date: "2026-11-27",
    time: "",
    format: "",
    location: "",
    audience: "",
    description: "RootCircle, our confidential group-support program, launched.",
    link: "",
    linkLabel: ""
  },
  {
    id: "rise-session-10",
    type: "rise-session",
    title: "Rise Session, 10th edition: Breaking the Silence",
    date: "2026-10-31",
    time: "7:00 PM",
    format: "Online (Google Meet)",
    location: "",
    audience: "Young people aged 15 to 35",
    description: "Prioritizing mental health and emotional wellness in Cameroon. Guest speaker Dr. Platine Nyuyki, Founder of Healthi First and SheyDoc. Moderated by Aziseh Blessing.",
    image: "assets/img/rise-session-10-flyer-700.jpg",
    imageAlt: "Flyer for the 10th Rise Session, Breaking the Silence",
    link: "",
    linkLabel: ""
  },
  {
    id: "rra-community-experience-2026",
    type: "gathering",
    title: "RRA Community Experience 2026",
    date: "2026-09-26",
    time: "10:00 AM",
    format: "In person",
    location: "Bamenda, Cameroon",
    audience: "Young Africans aged 15 to 35",
    description: "Our first get-together: a day of healing, laughter, art and real connection, with Paint Your Story, group games, a brief teaching, networking and refreshments.",
    image: "assets/img/paint-your-story-800.jpg",
    imageAlt: "Participants painting during Paint Your Story",
    link: "",
    linkLabel: ""
  }
];
