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
//    • every image path under assets/placeholders/ and every film URL
//  The only social link is Instagram. Collaborations are a DM to that account.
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
    { id: "journal", key: "journal", nav: "Journal" },
    { id: "follow", key: "social", nav: "Follow" },
    { id: "contact", key: "contact", nav: "Contact" },
    { id: "colophon", key: "footer" },
  ],

  // Site-wide pillars. About renders these as cards. The journal filters use
  // the same four, in this order. Adventure notes live under Travel.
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
    cta: "Read the journal",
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
    cta: "Read the journal",
    // PLACEHOLDER — a Lisbon tram, standing in until a frame from the move replaces it.
    image: "assets/placeholders/stories/lisbon.jpg",
    imageAlt: "A yellow tram on a cobbled street in Lisbon, signed for Estrela",
    width: 1400,
    height: 1750,
  },

  journal: {
    eyebrow: "The journal",
    heading: "From the journal.",
    intro: "Short notes from the road and from Lisbon.",
    moreLabel: "More stories",
    preview: 6,
    // Copy a post to add one. status: "upcoming" or "placeholder" when it is not a finished piece.
    // hrefKey opens another section. image is a small thumbnail.
    posts: [
      {
        title: "First impressions of Lisbon",
        pillar: "lifestyle",
        excerpt: "The light sits lower than I expected, and the hills do the rest.",
        date: "November 2026",
        minutes: 4,
        image: "assets/placeholders/stories/lisbon.jpg",
        alt: "A yellow tram on a cobbled street in Lisbon, signed for Estrela",
        hrefKey: "portugal",
      },
      {
        title: "Samsun, in the notebook",
        pillar: "travel",
        excerpt: "A Black Sea city that does not perform for visitors. Notes, not a highlight reel.",
        date: "Earlier",
        minutes: 6,
        image: "assets/placeholders/stories/samsun.jpg",
        alt: "Samsun at sunset, the city on the far shore under an orange sky",
        status: "placeholder",
      },
      {
        title: "A castle in Lisbon",
        pillar: "travel",
        excerpt: "Stone above the roofs, once I have walked it enough times to tell the truth.",
        date: "Soon",
        minutes: 5,
        image: "assets/placeholders/gallery/porto-after-dark.jpg",
        alt: "The Dom Luís I Bridge lit at dusk over the river in Porto, standing in for a Lisbon castle note",
        status: "upcoming",
      },
      {
        title: "The gardens",
        pillar: "lifestyle",
        excerpt: "The gardens I keep going back to, season by season.",
        date: "Soon",
        minutes: 4,
        image: "assets/placeholders/gallery/the-planted-walk.jpg",
        alt: "A garden path between flowering hedges",
        status: "upcoming",
      },
      {
        title: "First day at work",
        pillar: "growth",
        excerpt: "How a working life actually fits into a new city.",
        date: "Soon",
        minutes: 5,
        image: "assets/placeholders/gallery/the-page-unfinished.jpg",
        alt: "A fountain pen writing on lined paper",
        status: "upcoming",
      },
      {
        title: "The quiet work of care",
        pillar: "nature",
        excerpt: "Animal care, up close: patience, routine, and the hour that stays quiet.",
        date: "Earlier",
        minutes: 3,
        image: "assets/placeholders/gallery/the-quiet-work-of-care.jpg",
        alt: "Two guinea pigs eating carrot on a wooden floor",
        status: "placeholder",
      },
      {
        title: "Gold in the grass",
        pillar: "nature",
        excerpt: "A watch in warm grass, before anything decides to move.",
        date: "Earlier",
        minutes: 3,
        image: "assets/placeholders/gallery/gold-in-the-grass.jpg",
        alt: "A lion standing in green grass",
        status: "placeholder",
      },
      {
        title: "Sun on the valley",
        pillar: "travel",
        excerpt: "Light breaking through cloud over a green valley.",
        date: "Earlier",
        minutes: 3,
        image: "assets/placeholders/gallery/sun-on-the-valley.jpg",
        alt: "Sunlight breaking through cloud over a green mountain valley",
        status: "placeholder",
      },
      {
        title: "The path up",
        pillar: "travel",
        excerpt: "Some days the only plan is the path.",
        date: "Earlier",
        minutes: 4,
        image: "assets/placeholders/gallery/the-path-up.jpg",
        alt: "A person hiking along a high mountain path",
        status: "placeholder",
      },
      {
        title: "A night with the trees",
        pillar: "lifestyle",
        excerpt: "A lit tent, and the quiet after the day stops performing.",
        date: "Earlier",
        minutes: 3,
        image: "assets/placeholders/gallery/a-night-with-the-trees.jpg",
        alt: "A lit tent among trees at night",
        status: "placeholder",
      },
      {
        title: "The long shelf",
        pillar: "growth",
        excerpt: "What I am learning, one book and one skill at a time.",
        date: "Earlier",
        minutes: 4,
        image: "assets/placeholders/gallery/the-long-shelf.jpg",
        alt: "Bookshelves in a library, with a row of hanging bulbs",
        status: "placeholder",
      },
      {
        title: "A red pause",
        pillar: "nature",
        excerpt: "The moment just before an animal decides you are not a threat.",
        date: "Earlier",
        minutes: 3,
        image: "assets/placeholders/gallery/a-red-pause.jpg",
        alt: "A red fox looking toward the camera",
        status: "placeholder",
      },
    ],
  },

  social: {
    eyebrow: "Follow the journey",
    heading: "Come further out.",
    intro: "Frames and notes from Portugal and beyond.",
  },

  contact: {
    eyebrow: "Collaborations",
    heading: "Let’s make something that feels like the wild.",
    intro: "Brand work, press, and journeys worth taking together. Send a DM.",
    action: "DM for collabs",
  },

  footer: {
    // Visible note so placeholder frames are obvious on the page, not only in this file.
    note: "Frames on this page are placeholders. Swap the paths in config.js.",
  },

  // Instagram is the only profile. Follow and collaborations both use this link.
  socials: [
    {
      network: "instagram",
      label: "@beyondthewild.journey",
      url: "https://www.instagram.com/beyondthewild.journey",
      verb: "Follow the journey",
    },
  ],
};
