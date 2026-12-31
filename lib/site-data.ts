export type EventCategory = {
  slug: string;
  title: string;
  shortTitle: string;
  bookingPrompt: string;
  description: string;
  introduction: string;
  detail: string;
  image: string;
  gallery: string[];
  videoUrl: string;
  imageAlt: string;
  accent: string;
  sectionTitle: string;
};

export const siteData = {
  name: "Nitisha",
  tagline: "The art of hosting",
  description: "A thoughtful, lively host for the moments that bring people together.",
  instagramUrl: "https://www.instagram.com/anchornishitagoa",
  instagramHandle: "@anchornishitagoa",
  phone: "+91 95522 75887",
  whatsappUrl: "https://wa.me/919552275887",
  location: "Goa, India",
  heroImages: [
    { src: "/images/nitisha-hero-1.webp", alt: "Nitisha welcoming guests on stage" },
    { src: "/images/IMG-20261125-WA0246.jpg", alt: "Nitisha in a silver gown, smiling for the camera" },
    { src: "/images/IMG-20261125-WA0254.jpg", alt: "Nitisha in a silver gown, looking toward the stage" }
  ],
  marqueeCategories: [
    "Corporate Events",
    "Sangeet Nights",
    "Haldi Carnival",
    "Wedding Emcee",
    "Birthday Celebrations",
    "Destination Weddings",
    "Baby Showers",
    "Mehndi Celebrations"
  ],
  categories: [
    {
      slug: "corporate-events",
      title: "Corporate Events",
      shortTitle: "Corporate",
      bookingPrompt: "Planning a corporate event?",
      description: "Confident stagecraft and clear, engaging programme flow.",
      introduction: "A polished, people-first presence for the moments that move a business forward.",
      detail: "From awards evenings and leadership gatherings to conferences and brand launches, thoughtful hosting keeps a programme moving while making every guest feel included. Nitisha brings preparation, presence and an easy connection with the room.",
      image: "/images/event-corporate-placeholder.jpg",
      gallery: ["/images/event-corporate-placeholder.jpg", "/images/event-stage-placeholder.jpg", "/images/event-detail-placeholder.jpg"],
      videoUrl: "",
      imageAlt: "An audience gathered for a corporate event",
      accent: "Clear, considered, connected.",
      sectionTitle: "A programme with purpose."
    },
    {
      slug: "sangeet-nights",
      title: "Sangeet Nights",
      shortTitle: "Sangeet",
      bookingPrompt: "Planning your sangeet?",
      description: "A joyful build from the first performance to the last song.",
      introduction: "A night of family stories, big performances and a dance floor that finds its own rhythm.",
      detail: "A sangeet is as personal as the people celebrating. From welcoming each family to bringing performances together, the right host balances heartfelt moments with joyful energy and keeps the night feeling effortless.",
      image: "/images/event-wedding-placeholder.jpg",
      gallery: ["/images/event-wedding-placeholder.jpg", "/images/event-celebration-placeholder.jpg", "/images/event-stage-placeholder.jpg"],
      videoUrl: "",
      imageAlt: "A warm, festive wedding celebration",
      accent: "All heart. All rhythm.",
      sectionTitle: "A night that feels like you."
    },
    {
      slug: "haldi-carnival",
      title: "Haldi Carnival",
      shortTitle: "Haldi",
      bookingPrompt: "Planning a haldi?",
      description: "Colourful traditions, happy chaos and plenty of heart.",
      introduction: "Bright traditions and spontaneous joy, held together with a light touch.",
      detail: "The best haldi celebrations are full of little surprises. Nitisha helps every ritual, family moment and burst of laughter find its place, making room for the unscripted fun that guests remember.",
      image: "/images/event-celebration-placeholder.jpg",
      gallery: ["/images/event-celebration-placeholder.jpg", "/images/event-wedding-placeholder.jpg", "/images/event-detail-placeholder.jpg"],
      videoUrl: "",
      imageAlt: "A colourful gathering ready for a celebration",
      accent: "A little colour. A lot of joy.",
      sectionTitle: "Make room for the magic."
    },
    {
      slug: "wedding-emcee",
      title: "Wedding Emcee",
      shortTitle: "Weddings",
      bookingPrompt: "Planning your wedding?",
      description: "A seamless celebration, shaped around your story.",
      introduction: "The thoughtful thread between two families, one story and all the moments in between.",
      detail: "Every wedding has its own traditions, personalities and pace. With careful planning and a warm, intuitive stage presence, Nitisha helps guests feel part of the celebration from the first welcome to the final farewell.",
      image: "/images/event-detail-placeholder.jpg",
      gallery: ["/images/event-detail-placeholder.jpg", "/images/event-wedding-placeholder.jpg", "/images/event-celebration-placeholder.jpg"],
      videoUrl: "",
      imageAlt: "An elegant wedding celebration with warm details",
      accent: "Personal, poised, unforgettable.",
      sectionTitle: "Your story, beautifully told."
    },
    {
      slug: "birthday-celebrations",
      title: "Birthday Celebrations",
      shortTitle: "Birthdays",
      bookingPrompt: "Planning a birthday?",
      description: "A personal, playful celebration made for your people.",
      introduction: "Another trip around the sun deserves a celebration as individual as the person at its centre.",
      detail: "From milestone birthdays to intimate family gatherings, a good host brings people into the story. Nitisha creates an easy, joyful atmosphere, with the right amount of structure and plenty of space for a little spontaneity.",
      image: "/images/event-stage-placeholder.jpg",
      gallery: ["/images/event-stage-placeholder.jpg", "/images/event-celebration-placeholder.jpg", "/images/event-corporate-placeholder.jpg"],
      videoUrl: "",
      imageAlt: "An atmospheric party ready for a birthday celebration",
      accent: "One more reason to gather.",
      sectionTitle: "A celebration in your style."
    }
  ] satisfies EventCategory[],
  testimonials: [
    {
      quote: "Nitisha brought such a lovely energy to the evening. Every moment felt effortless, engaging and full of life.",
      name: "Client name",
      event: "Corporate celebration",
      image: "/images/event-detail-placeholder.jpg"
    },
    {
      quote: "The perfect balance of elegance, warmth and fun. Our guests were with her from the first moment to the last.",
      name: "Client name",
      event: "Wedding celebration",
      image: "/images/event-wedding-placeholder.jpg"
    }
  ],
  showreelUrl: "",
  videoPoster: "/images/event-stage-placeholder.jpg"
};
