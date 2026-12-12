// ─────────────────────────────────────────────────────────────────────────────
//  config.js — edit this file to change the words, photos and section order.
//
//  Beyond The Wild. The page is rebuilt from this file (node build.js).
//  Plain text only. "&" and quotes are escaped for you.
//
//  REORDER: move a line in `sections`. The menu follows that list.
//  HIDE: delete a line, or set that section's object to null.
//  A brand-new section type also needs a renderer in build.js.
//
//  Search this file for PLACEHOLDER before launch:
//    • creatorName  (still unconfirmed — leave it empty, do not invent one)
//    • the collaborations email
//    • the TikTok link
//    • every image path under assets/placeholders/ and every film URL
// ─────────────────────────────────────────────────────────────────────────────
module.exports = {
  lang: "en",

  // Brand. This is what the site shows until a personal name is confirmed.
  name: "Beyond The Wild",
  wordmark: "Beyond the Wild",

  // PLACEHOLDER — creator name is not confirmed.
  // Leave this as an empty string. Do not put a name here until it is confirmed.
  // When it is set, the build uses it in the page title, the footer and the
  // structured data. While it is empty, none of those show a personal name.
  creatorName: "",

  // Clay accent on the dark page. Buttons and small labels use it.
  // background / ink are the page colours the contrast check measures against.
  accent: "#C56B4A",
  background: "#0C0E0C",
  ink: "#F4EFE6",

  // Square mark. Used for the favicon only (the header is the wordmark).
  photo: "assets/mark.svg",
  photoAlt: "Beyond The Wild",

  seo: {
    title: "Beyond The Wild — Travel, animals & life abroad",
    description: "The person behind Beyond the Wild. Travel, animals, growth and a new chapter in Portugal — stories, lessons and moments from the journey.",
    // Full address of the live site, e.g. "https://beyondthewild.journey/".
    // Leave empty on GitHub Pages: it is detected from the repository.
    // PLACEHOLDER domain — set this when the custom domain is confirmed.
    url: "",
    imageAlt: "Snow-covered peaks and a dark forest under the Milky Way, with a meteor in the sky",
  },

  // Shared by the footer and the last line of About. Keep this wording.
  closing: "Beyond the Wild — Discover more. Experience more. Live beyond the familiar.",

  // Shown at the bottom of the mobile menu.
  menuNote: "My journey to a new life in Portugal. Travel, wildlife & life abroad.",

  // Page order is this list's order. `id` is the URL hash. `nav` is the menu
  // label — omit it to keep a section on the page but out of the menu.
  sections: [
    { id: "top", key: "hero" },
    { id: "about", key: "about", nav: "About" },
    { id: "portugal", key: "portugal", nav: "Portugal" },
    { id: "work", key: "portfolio", nav: "Work" },
    { id: "stories", key: "stories", nav: "Stories" },
    { id: "follow", key: "social", nav: "Follow" },
    { id: "contact", key: "contact", nav: "Contact" },
    { id: "colophon", key: "footer" },
  ],

  // Site-wide pillars. About renders these as cards. The gallery filters use
  // the same four, in this order. Adventure frames live under Travel.
  pillars: [
    {
      id: "travel",
      emoji: "🌍",
      label: "Travel & Exploration",
      text: "Discovering new destinations, cultures, places and experiences.",
    },
    {
      id: "nature",
      emoji: "🐾",
      label: "Animals & Nature",
      text: "My appreciation for animals, wildlife, animal care and the natural world.",
    },
    {
      id: "growth",
      emoji: "💻",
      label: "Personal & Professional Growth",
      text: "Developing new skills, exploring opportunities and building a future that reflects my ambitions.",
    },
    {
      id: "lifestyle",
      emoji: "🌱",
      label: "Lifestyle & Experiences",
      text: "Everyday moments, new connections, challenges and the little things that make life meaningful.",
    },
  ],

  hero: {
    eyebrow: "Sharing the journey beyond the familiar",
    // Styled as BEYOND / the / WILD. CSS uppercases the large lines.
    titleLead: "Beyond",
    titleMid: "the",
    titleEnd: "Wild",
    tagline: "Explore beyond the ordinary. Capture what matters. Experience more.",
    support: "Travel, wildlife & life abroad. Real stories, tips & inspiration — from a new life in Portugal.",
    cta: "View the work",
    meta: "Travel · Wildlife · Life abroad",
    scroll: "Scroll",
    // PLACEHOLDER — full-bleed still. Swap the path for a photograph of your own.
    // JPG, PNG or WebP. The build makes AVIF, WebP and a share image from it.
    image: "assets/placeholders/hero.jpg",
    imageAlt: "Snow-covered peaks and a dark forest under the Milky Way, with a meteor in the sky",
    // PLACEHOLDER film. Phones keep the still. Wide screens may play this muted loop.
    video: "https://videos.pexels.com/video-files/857195/857195-hd_1280_720_25fps.mp4",
  },

  // About — keep this wording. Headings, the four cards and the closing lines
  // are styled by the build. The four cards are the pillars above.
  about: {
    eyebrow: "About me",
    emoji: "🌍",
    heading: "The person behind the journey.",
    before: [
      "Hey, welcome! I’m the person behind Beyond the Wild.",
      "I’m someone with a passion for exploring, discovering new things and making the most out of life. I believe the world has so much more to offer than what we see in our everyday surroundings, and I’m always curious about what lies beyond the familiar.",
      "My journey has brought me to new places, different cultures and unexpected experiences. Currently, I’m starting a new chapter in Portugal, where I’m building a new life, discovering new opportunities and embracing everything that comes with stepping outside my comfort zone.",
    ],
    cardsLabel: "A few things that define my journey:",
    after: [
      "Beyond the Wild is more than just a travel page. It’s a personal collection of experiences, stories, lessons and moments that make up my journey.",
      "I want to share the beautiful moments, but also the reality behind them. The unexpected challenges, the things I learn, the people I meet and the experiences that shape who I become along the way.",
      "I don’t have everything figured out, and that’s exactly what makes this journey exciting.",
      "There’s always something new to discover, something to learn and another adventure waiting around the corner.",
      "This is my journey, and I’m glad you’re part of it.",
    ],
    signoff: "🌿 Let’s explore beyond the familiar.",
  },

  portugal: {
    eyebrow: "Life abroad",
    heading: "My journey to a new life in Portugal.",
    location: "Lisbon",
    lede: "The familiar was a place. Lisbon is the chapter I am in now.",
    paragraphs: [
      "At the end of October 2026 I moved to Lisbon for a year of living and working in Portugal. A new coast, a different pace, and a front door that opens onto ordinary days that no longer look like the old ones.",
      "I want this part of the journal to stay honest: the work of a new life, the surprises, and notes that are actually useful. Still ahead are a castle above the city, and the gardens I keep walking back to.",
    ],
    points: [
      { label: "Real stories", text: "The move, as it happens. Not a highlight reel." },
      { label: "Tips", text: "Notes from building a life in a new country." },
      { label: "The wider journey", text: "Travel and the natural world, seen from a home in Lisbon." },
    ],
    cta: "See it in the work",
    // PLACEHOLDER — a Lisbon tram, standing in until a frame from the move replaces it.
    image: "assets/placeholders/stories/lisbon.jpg",
    imageAlt: "A yellow tram on a cobbled street in Lisbon, signed for Estrela",
    width: 1400,
    height: 1750,
  },

  portfolio: {
    eyebrow: "The work",
    heading: "Four ways of looking.",
    intro: "Travel and exploration. Animals and nature, including the quiet work of care. Personal and professional growth. Lifestyle and the experiences that stay. Filter the journal, then open a frame.",
    // Add a frame by copying an object.
    //   pillar: "travel" | "nature" | "growth" | "lifestyle"
    //   type:   "photo" | "video"
    //   image:  the still (grid and, for a film, the poster)
    //   src:    full photo, or an mp4 for a film. A path or an https URL.
    //   wide:   true spans two columns on a large screen
    // Every still below is a PLACEHOLDER. Swap `image` (and `src`) for the real file.
    items: [
      {
        id: "sun-on-the-valley",
        title: "Sun on the valley",
        pillar: "travel",
        type: "photo",
        image: "assets/placeholders/gallery/sun-on-the-valley.jpg",
        location: "Mountain country",
        alt: "Sunlight breaking through cloud over a green mountain valley",
        wide: true,
        width: 1800,
        height: 1125,
      },
      {
        id: "gold-in-the-grass",
        title: "Gold in the grass",
        pillar: "nature",
        type: "photo",
        image: "assets/placeholders/gallery/gold-in-the-grass.jpg",
        location: "Open savanna",
        alt: "A lion standing in green grass",
        width: 1200,
        height: 1500,
      },
      {
        id: "lisbon-unhurried",
        title: "Lisbon, unhurried",
        pillar: "lifestyle",
        type: "photo",
        image: "assets/placeholders/gallery/lisbon-tram.jpg",
        location: "Lisbon, Portugal",
        alt: "A yellow tram on a cobbled street in Lisbon, signed for Estrela",
        width: 1200,
        height: 1500,
      },
      {
        id: "the-view-you-earn",
        title: "The view you earn",
        pillar: "travel",
        type: "video",
        // PLACEHOLDER film
        src: "https://videos.pexels.com/video-files/2040075/2040075-hd_1280_720_24fps.mp4",
        image: "assets/placeholders/gallery/the-view-you-earn.jpg",
        location: "High meadow",
        alt: "A high mountain ridge above a green valley",
        width: 1200,
        height: 1500,
      },
      {
        id: "above-the-weather",
        title: "Above the weather",
        pillar: "travel",
        type: "video",
        src: "https://videos.pexels.com/video-files/4763824/4763824-sd_960_540_24fps.mp4",
        image: "assets/placeholders/gallery/above-the-weather.jpg",
        location: "Cloud ridge",
        alt: "A green mountain ridge rising through low cloud",
        width: 1200,
        height: 1500,
      },
      {
        id: "the-quiet-approach",
        title: "The quiet approach",
        pillar: "nature",
        type: "photo",
        image: "assets/placeholders/gallery/the-quiet-approach.jpg",
        location: "Wild country",
        alt: "An elephant standing in warm light",
        width: 1200,
        height: 1500,
      },
      {
        id: "porto-after-dark",
        title: "Porto after dark",
        pillar: "travel",
        type: "photo",
        image: "assets/placeholders/gallery/porto-after-dark.jpg",
        location: "Porto, Portugal",
        alt: "The Dom Luís I Bridge lit at dusk over the river in Porto",
        wide: true,
        width: 1800,
        height: 1125,
      },
      {
        id: "spotted-stillness",
        title: "Spotted stillness",
        pillar: "nature",
        type: "photo",
        image: "assets/placeholders/gallery/spotted-stillness.jpg",
        location: "Open country",
        alt: "A leopard lying down and looking toward the camera",
        width: 1200,
        height: 1500,
      },
      {
        id: "salt-and-last-light",
        title: "Salt and last light",
        pillar: "lifestyle",
        type: "video",
        src: "https://videos.pexels.com/video-files/1093662/1093662-hd_1280_720_30fps.mp4",
        image: "assets/placeholders/gallery/salt-and-last-light.jpg",
        location: "Rocky coast",
        alt: "Waves meeting a rocky shore in low sun",
        width: 1200,
        height: 1500,
      },
      {
        id: "the-path-up",
        title: "The path up",
        pillar: "travel",
        type: "photo",
        image: "assets/placeholders/gallery/the-path-up.jpg",
        location: "The ridge",
        alt: "A person hiking along a high mountain path",
        width: 1200,
        height: 1500,
      },
      {
        id: "where-the-water-falls",
        title: "Where the water falls",
        pillar: "travel",
        type: "video",
        src: "https://videos.pexels.com/video-files/6981411/6981411-hd_1280_720_25fps.mp4",
        image: "assets/placeholders/gallery/where-the-water-falls.jpg",
        location: "Forest falls",
        alt: "Water falling through a green forest",
        width: 1200,
        height: 1500,
      },
      {
        id: "a-night-with-the-trees",
        title: "A night with the trees",
        pillar: "lifestyle",
        type: "photo",
        image: "assets/placeholders/gallery/a-night-with-the-trees.jpg",
        location: "Forest camp",
        alt: "A lit tent among trees at night",
        width: 1200,
        height: 1500,
      },
      {
        id: "a-red-pause",
        title: "A red pause",
        pillar: "nature",
        type: "photo",
        image: "assets/placeholders/gallery/a-red-pause.jpg",
        location: "The edge of the wood",
        alt: "A red fox looking toward the camera",
        width: 1200,
        height: 1500,
      },
      {
        id: "the-quiet-work-of-care",
        title: "The quiet work of care",
        pillar: "nature",
        type: "photo",
        image: "assets/placeholders/gallery/the-quiet-work-of-care.jpg",
        location: "Close to home",
        alt: "Two guinea pigs eating carrot on a wooden floor",
        width: 1200,
        height: 1500,
      },
      {
        id: "the-planted-walk",
        title: "The planted walk",
        pillar: "nature",
        type: "photo",
        image: "assets/placeholders/gallery/the-planted-walk.jpg",
        location: "A garden",
        alt: "A garden path between flowering hedges",
        width: 800,
        height: 800,
      },
      {
        id: "the-page-unfinished",
        title: "The page, unfinished",
        pillar: "growth",
        type: "photo",
        image: "assets/placeholders/gallery/the-page-unfinished.jpg",
        location: "The desk",
        alt: "A fountain pen writing on lined paper",
        width: 800,
        height: 800,
      },
      {
        id: "the-long-shelf",
        title: "The long shelf",
        pillar: "growth",
        type: "photo",
        image: "assets/placeholders/gallery/the-long-shelf.jpg",
        location: "The library",
        alt: "Bookshelves in a library, with a row of hanging bulbs",
        width: 1200,
        height: 1500,
      },
    ],
  },

  stories: {
    eyebrow: "Featured stories",
    heading: "Moments worth staying with.",
    intro: "Longer notes from the road, the natural world, and the life I am building in Portugal.",
    // hrefKey points at a section key in `sections` (the hash follows if you rename the id).
    items: [
      {
        id: "first-impressions-lisbon",
        title: "First impressions of Lisbon",
        location: "Lisbon, Portugal",
        pillar: "lifestyle",
        text: "The light sits lower than I expected, and the hills do the rest. A year of living and working here starts with the walk from the door to the tram. These are the first weeks, before I pretend I know the city.",
        image: "assets/placeholders/stories/lisbon.jpg",
        alt: "A yellow tram on a cobbled street in Lisbon, signed for Estrela",
        width: 1400,
        height: 1750,
        hrefKey: "portugal",
        more: "Read this story",
      },
      {
        id: "samsun-diary",
        title: "Samsun, in the notebook",
        location: "Samsun",
        pillar: "travel",
        text: "A Black Sea city that does not perform for visitors. I kept a diary of the markets, the water and the long evenings, so the trip would still be useful when I got home. Not a highlight reel. The notes.",
        // PLACEHOLDER — a Samsun skyline at sunset, until a frame from the diary replaces it.
        image: "assets/placeholders/stories/samsun.jpg",
        alt: "Samsun at sunset, the city on the far shore under an orange sky",
        width: 1800,
        height: 1200,
      },
    ],
    upcomingLabel: "Upcoming",
    upcoming: [
      {
        title: "The work",
        pillar: "growth",
        text: "How a working life actually fits into a new city. The hours, the neighbourhoods, and what I am learning by staying.",
      },
      {
        title: "A castle in Lisbon",
        pillar: "travel",
        text: "Stone above the roofs. I want to walk it enough times to tell the truth about it, then write that story.",
      },
      {
        title: "The gardens",
        pillar: "lifestyle",
        text: "The gardens I keep going back to. A slower piece, season by season, from this year in Lisbon.",
      },
    ],
  },

  social: {
    eyebrow: "Follow the journey",
    heading: "Come further out.",
    intro: "New frames, short films, and notes from Portugal and beyond. The journey lives at @beyondthewild.journey.",
  },

  contact: {
    eyebrow: "Collaborations",
    heading: "Let’s make something that feels like the wild.",
    intro: "Brand work, press, and journeys worth taking together. Write with the idea — and the place it belongs.",
    subject: "Collaboration — Beyond The Wild",
    placeholderNote: "Placeholder inbox — replace it with the real address before launch.",
  },

  footer: {
    // Visible note so placeholder frames are obvious on the page, not only in this file.
    note: "Frames on this page are placeholders. Swap the paths in config.js.",
  },

  // The first Instagram link is the one the footer uses.
  // place: "social" shows in Follow. place: "contact" shows as the collaborations address.
  // placeholder: true keeps the link on the page and labels it as a stand-in.
  // It is left out of search-engine profile links until you set placeholder to false.
  socials: [
    {
      network: "instagram",
      label: "@beyondthewild.journey",
      url: "https://www.instagram.com/beyondthewild.journey",
      verb: "Follow the journey",
      place: "social",
    },
    {
      // PLACEHOLDER — replace the URL when the TikTok account is live, then set placeholder to false.
      network: "tiktok",
      label: "@beyondthewild.journey",
      url: "https://www.tiktok.com/@beyondthewild.journey",
      verb: "Watch",
      place: "social",
      placeholder: true,
    },
    {
      // PLACEHOLDER — replace with the real collaborations inbox, then set placeholder to false.
      network: "email",
      label: "hello@beyondthewild.journey",
      url: "hello@beyondthewild.journey",
      verb: "Write",
      place: "contact",
      placeholder: true,
    },
  ],
};
