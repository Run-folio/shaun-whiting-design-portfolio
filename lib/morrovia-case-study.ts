import type { CaseStudy } from "./case-studies";

// Current product context and read-only captures; no unverified impact metrics.
export const morroviaCaseStudy: CaseStudy = {
  slug: "morrovia",
  shortTitle: "Morrovia",
  eyebrow: "Morrovia | Travel | AI-assisted planning",
  title: "Complex trips, made simple",
  summary:
    "Morrovia is a travel-planning beta for building and adapting multi-stop trips without starting over.",
  image: "/morrovia/homepage-2026-11.webp",
  imageAlt: "Morrovia’s Plan and Describe search above seven featured routes in Our Picks",
  role: "Founder, product design and AI-assisted building",
  industry: "Travel | AI-assisted planning",
  year: "Morrovia",
  team: "Independent product",
  intro: {
    challenge: [
      "Planning one stop is easy enough. Change a city or move a date on a longer trip and suddenly you’re checking nights, trains and bookings across half a dozen tabs.",
      "I wanted to make those changes manageable without giving travellers false confidence that every connection would work.",
    ],
    approach: [
      "I designed Morrovia around one editable trip. The route, itinerary and map stay connected, and suggestions stay separate from anything the traveller has booked.",
    ],
    outcome: [
      "The core flow is live in the web beta. The Android prototype explores how the same planning decisions work on a phone.",
    ],
  },
  metrics: [
    { value: "Public beta", label: "Product stage" },
    { value: "AI-assisted build", label: "How I built the beta" },
    { value: "One trip plan", label: "Routes and days stay in sync" },
    { value: "Editable itinerary", label: "Change plans as you go" },
  ],
  overviewMedia: [
    {
      src: "/morrovia/transport-2026-11.webp",
      alt: "Morrovia’s Japan and South Korea connections, with the estimated Tokyo–Kanazawa rail leg expanded",
      caption: "An estimated journey time helps with planning without implying a reservation.",
      wide: true,
    },
  ],
  challenges: [
    "Turn an open-ended travel idea into a structured route",
    "Make the connections between destinations believable",
    "Keep the itinerary editable as plans change",
    "Make saved state and recovery understandable",
  ],
  sections: [
    {
      eyebrow: "Product vision",
      title: "A trip is never finished on the first pass",
      body: "Early on, people want to see what’s possible. Closer to departure, they need to know what they can rely on. I wanted the same trip plan to work for both, so they could try a different route without losing track of what was already decided.",
    },
    {
      eyebrow: "Decision 01 | 03",
      title: "Give travellers a starting point they can change",
      body: "Some travellers know their stops; others only know the kind of trip they want. I gave them two ways in, then brought both into the same editable route. They can see what’s been suggested and change it before planning the details.",
      resultChip: "Two ways in, one editable plan",
      media: [{
        src: "/morrovia/itinerary-2026-11.webp",
        alt: "Tokyo day plan with a Mount Fuji and Hakone activity, the itinerary and a map",
        caption: "A day-by-day itinerary keeps travel, open time and activity ideas together.",
      }],
    },
    {
      eyebrow: "Decision 02 | 03",
      title: "Make it clear which connections need checking",
      body: "A line on a map can make a transfer look settled before anyone’s checked it. I separated estimates from bookings and put the warning on the leg it applies to, so travellers know what to verify before they build the rest of the day around it.",
      resultChip: "Flag uncertainty on the leg it affects",
      media: [
        {
          src: "/morrovia/transport-2026-11.webp",
          alt: "Morrovia connections showing transport mode, estimated duration and booking state",
          caption: "An estimated journey time helps with planning without implying a reservation.",
          wide: true,
        },
      ],
    },
    {
      eyebrow: "Decision 03 | 03",
      title: "Make it easy to pick up where you left off",
      body: "People plan trips over several sessions. I made the saved trip the source for the route, itinerary and map, so coming back means editing the plan they already made instead of generating another one.",
      resultChip: "Keep edits in the plan people return to",
      media: [
        {
          src: "/morrovia/map-2026-11.webp",
          alt: "Morrovia route map linking seven Japanese and South Korean stops, with the first Tokyo day selected",
          caption: "The map gives changes to one stop context in the rest of the trip.",
          wide: true,
        },
      ],
    },
    {
      eyebrow: "AI-assisted building",
      title: "Test the parts a prototype can hide",
      body: "I used AI to help build working flows sooner. That let me test what a prototype could skip: whether edits survive sign-in, what happens when a save fails, and whether someone can reopen and keep working on the same trip. I set those rules and checked the behaviour in the build.",
    },

  ],
  impact: {
    quantitative: [],
    qualitative: [
      "Stage|Public web beta",
      "Mobile scope|Android prototype",
      "Commercial impact|Not yet verified",
    ],
  },
  nextSteps: [
    {
      title: "Can travellers spot what still needs checking?",
      text: "I’d watch whether people can tell what’s estimated, what’s booked and what they still need to confirm without being prompted.",
    },
    {
      title: "Can they change a plan without rebuilding it?",
      text: "I’d ask people to change a stop, leave and come back, then see where they hesitate or have to redo work.",
    },
    {
      title: "Use real trips to test both",
      text: "The next step is to observe people planning trips they actually intend to take, then use those sessions as a baseline for future changes.",
    },
  ],
};
