/**
 * Copy for the 100Transform Challenge, EVHERFIT's 100-day one-to-one program,
 * served at 100transform.evherfit.com. Follows the client's brand concept
 * ("100 Days. 5 Rules. 1 Stronger You.", Dec 2026): the challenge is the
 * product, one-to-one coaching is how it is delivered. Only claims the owner
 * has made are used — keep it that way.
 */

const IMG = "/one-to-one";

export const PROGRAM = "100Transform";
export const CTA = "Apply for 100Transform";
export const SCARCITY = "Manjula takes on only 35 women every month for 100Transform.";
export const PRICE = { amount: "₹35,400", perDay: "₹354" };

export const hero = {
  eyebrow: "The 100Transform Challenge",
  heading: "100 Days. 5 Rules.",
  headingAccent: "1\u00a0Stronger\u00a0You.",
  sub: "Not just a fitness program. A commitment to yourself. 100 days of personalised one-to-one coaching from Manjula and her team, to build a stronger body, lasting discipline and healthier habits. At home. No supplements.",
  videoId: "kRimtJXYBKY",
  videoPoster: `${IMG}/video-poster.webp`,
  proof: [
    { value: "7+", label: "Years coaching" },
    { value: "20,000+", label: "Women transformed" },
    { value: "100", label: "Days, one to one" },
  ],
};

export const MARQUEE = [
  "100 days · 5 rules · 1 stronger you",
  "Fuel with intention",
  "Build your strength",
  "Move every day",
  "Stay hydrated",
  "Recover and recharge",
  "Be the woman",
];

/** The problem the challenge solves, and who it is for — from the application form's own answers. */
export const problem = {
  eyebrow: "The problem",
  heading: "You already know what to do.",
  headingAccent: "Doing it for 100 days is the hard part.",
  body: "Most women don’t need another diet chart or workout plan. They need someone to keep them going when work, home and family take over, and a plan built for their body, not everyone’s.",
  yesTitle: "100Transform is for you if…",
  yes: [
    "You’ve tried diets and workouts before, but the weight keeps coming back",
    "You’re carrying stubborn belly fat, or weight from your pregnancy",
    "You’re managing PCOS, thyroid or hormonal weight gain",
    "Knee, back or joint pain keeps you from regular workouts",
    "You start strong, then lose steam after a few weeks",
    "Work, home and family leave you almost no time for yourself",
  ],
  noTitle: "It’s not for you if…",
  no: [
    "You want a quick crash diet, a pill or a supplement",
    "You aren’t ready to commit to yourself for 100 days",
    "You’d rather train in a live group. Our 4-Week Challenge is made for that",
  ],
  groupHref: "https://4week.evherfit.com/",
};

/** The core promise: three dimensions, and how it differs from ordinary fitness coaching. */
export const promise = {
  eyebrow: "The 100Transform promise",
  heading: "We don’t just teach you how to get fit.",
  headingAccent: "We coach you for 100 days to become a woman who knows how to stay fit.",
  pillars: [
    { title: "Stronger body", body: "Strength, fitness and physical progress you can see and feel." },
    { title: "Disciplined mind", body: "Consistency, commitment and accountability, every single day." },
    { title: "Healthier lifestyle", body: "Sustainable habits, and the independence to keep fit for life." },
  ],
  compareHeading: "Not another fitness package.",
  them: "Fitness coaching",
  us: "100Transform",
  // The concept's intended difference, not claims about any named competitor.
  rows: [
    { them: "Diet charts", us: "A personalised transformation" },
    { them: "Workout plans", us: "Daily accountability" },
    { them: "Weight-loss targets", us: "Sustainable discipline" },
    { them: "Trainer instructions", us: "Real lifestyle change" },
    { them: "A program you follow", us: "A signature challenge you live" },
  ],
};

/** The five rules: the signature framework. Each is personalised by the coach. */
export const rules = {
  eyebrow: "The signature framework",
  heading: "The five rules",
  headingAccent: "of 100Transform.",
  closing: "Five commitments. One hundred days. Each one set for your health, your body and your recovery.",
  items: [
    { icon: "fuel", title: "Fuel with intention", body: "Follow your customised nutrition plan, including a personal commitment to cutting added sugar." },
    { icon: "strength", title: "Build your strength", body: "Complete your prescribed strength-training program, typically 3–4 times a week." },
    { icon: "move", title: "Move every day", body: "Hit the daily step or movement target your coach sets for you." },
    { icon: "hydrate", title: "Stay hydrated", body: "Meet the daily hydration goal recommended for you." },
    { icon: "recover", title: "Recover and recharge", body: "Prioritise 7–8 hours of sleep and proper recovery." },
  ],
} as const;

/** The 100 days in four phases, ending as a 100Transform Finisher. */
export const roadmap = {
  eyebrow: "The 100-day roadmap",
  heading: "Four phases.",
  headingAccent: "One transformation.",
  phases: [
    { when: "Day 1–25", title: "Foundation", body: "Set your routines, understand what your body needs and build consistency." },
    { when: "Day 26–50", title: "Momentum", body: "Build strength, refine your habits and keep showing up." },
    { when: "Day 51–75", title: "Progression", body: "Review your progress and adapt your nutrition, training and recovery." },
    { when: "Day 76–100", title: "Transformation", body: "Lock in your progress and build a lifestyle that lasts after the challenge." },
  ],
  finisher: "Day 100: you become a 100Transform Finisher. A milestone worth celebrating.",
};

/** What the ₹35,400 covers, and the commitment EVHERFIT makes in return. */
export const investment = {
  eyebrow: "What’s included",
  heading: "Everything you need,",
  headingAccent: "for all 100 days.",
  includes: [
    "Initial fitness and lifestyle assessment",
    "100-day customised nutrition plan",
    "Personalised strength-training program",
    "Dedicated one-to-one transformation coach",
    "Daily five-rule accountability tracker",
    "Weekly progress review",
    "Continuous nutrition and training adjustments",
    "Transformation milestone assessments",
    "Post-challenge maintenance roadmap",
  ],
  priceLabel: "The complete 100-day challenge",
  guaranteeTitle: "The 100Transform Guarantee",
  guarantee:
    "100 days of personalised guidance, dedicated accountability, progress monitoring and continuous coaching. If we miss an agreed coaching session, we make it up at no extra cost.",
};

export const application = {
  heading: "Ready to commit to yourself",
  headingAccent: "for the next 100 days?",
  body: "Your transformation begins with a conversation. Apply, and if 100Transform is the right fit, our team will call you to plan your 100 days.",
};

export const coach = {
  eyebrow: "Your transformation coach",
  name: "Manjula Narayanan",
  title: "Certified women’s fitness coach",
  photo: `${IMG}/manju-mam-2.webp`,
  badge: "Tamil Nadu’s trusted women’s fitness coach",
  // From the storefront's coach section.
  bio: "Real, lasting fitness is built on sustainable habits, not crash diets or punishing gym hours. Every workout Manjula designs is meant to be done at home, because she coaches with a cultural understanding of everyday Indian households — where a woman’s time is never fully her own.",
  achievements: [
    { value: "7+", label: "Years of fitness training" },
    { value: "20,000+", label: "Women’s lives transformed" },
  ],
};

export const supportTeam = {
  eyebrow: "Never alone",
  heading: "Your dedicated",
  headingAccent: "support team.",
  blurb:
    "Along with Manjula’s personal guidance, a dedicated team is assigned to you — tracking your progress, answering your questions and keeping you motivated every step of the way.",
  members: [
    { art: "trainer", title: "Certified Fitness Trainer", body: "Custom workouts tailored to you" },
    { art: "nutrition", title: "Clinical Nutritionist", body: "Plans that fit your taste & lifestyle" },
    { art: "partner", title: "Accountability Partner", body: "Daily consistency, guaranteed" },
    { art: "care", title: "Client Care Manager", body: "Smooth onboarding & support" },
  ],
} as const;

export const beforeAfter = {
  eyebrow: "Real women, real results",
  heading: "Before",
  headingAccent: "and after.",
  // Newest client photos first, then the ones carried over from the old site.
  images: [
    ...[1, 2, 3, 4, 5, 6].map((n) => `${IMG}/transformation-${n}.webp`),
    ...[11, 10, 6, 7, 12, 8].map((n) => `${IMG}/before-after-${n}.webp`),
  ],
};

/** Real WhatsApp messages from clients, shown alongside the results they describe. */
export const stories = {
  eyebrow: "In their own words",
  heading: "Stories",
  headingAccent: "of success.",
  // Client WhatsApp messages, phone numbers blanked. Strongest results first.
  screenshots: [
    "a client who went from 71.5 kg to 66.2 kg and gained flexibility and confidence in 12 weeks",
    "a client who lost 5 kg in her 12-week journey and thanks her dietitian, trainer and managers",
    "a client who lost nearly 4 kg and learned how to maintain her weight",
    "a client thanking the trainer, dietician and team after completing three months",
    "a client grateful for her 12-week journey with the EVHERFIT team",
    "a client calling her 12 weeks amazing and life changing",
    "a client leaving her journey stronger, healthier and forever grateful",
    "a client who became more disciplined and consistent in fitness and lifestyle",
    "a client who learned to understand her body and push her boundaries",
    "a client thanking her trainer for outstanding motivation and support",
  ].map((about, i) => ({ src: `${IMG}/message-${i + 1}.webp`, alt: `WhatsApp message from ${about}` })),
  resultsHeading: "The life-changing results",
  resultsAccent: "you can expect.",
  results: [
    "Lose up to 10 kg in 100 days — a visible body transformation",
    "Clearer skin & better hair, from a healthy diet & workouts",
    "Hormonal balance support — less bloating, regular cycles, less PMS pain",
    "Boosted confidence — feel proud of your own body",
    "Stress & anxiety relief, as exercise and diet steady your mood",
    "Regain control over your body & health",
    "No more “I tried everything but nothing worked”",
  ],
};

/**
 * Client video testimonials, unlisted on Manju's YouTube channel (Dec 2026).
 * All vertical. Two of the seven links sent were re-uploads of these
 * (XpeQ0SP-vRY = fcVl1605Gn4, kie0lrvzU68 = X7hJbC6aXKU), so they're left out.
 * `poster` is YouTube's vertical frame where it has one; fcVl1605Gn4 only has
 * the 4:3 one, which the card crops to its centre.
 */
export const videos = {
  eyebrow: "In their own voices",
  heading: "Hear it",
  headingAccent: "from them.",
  // Names as given by the owner, in this order.
  items: [
    ["fcVl1605Gn4", "Rashmi"],
    ["X7hJbC6aXKU", "Madura"],
    ["D-Khf_n-etM", "Chithra"],
    ["tE9RgIMX8Mc", "Deepthi"],
    ["9Ycu_D8dZIk", "Ramah"],
  ].map(([id, name]) => ({
    id,
    name,
    poster: `https://i.ytimg.com/vi/${id}/${id === "fcVl1605Gn4" ? "hqdefault" : "oardefault"}.jpg`,
  })),
};

export const footer = {
  links: [
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms & Conditions", href: "/terms" },
    { label: "Refund policy", href: "/refunds" },
  ],
  socials: [
    { name: "Facebook", url: "https://www.facebook.com/Manjubfit/" },
    { name: "YouTube", url: "https://www.youtube.com/channel/UCosLEzG_ZUXB9EuOgSiZfIA" },
    { name: "Instagram", url: "https://www.instagram.com/bfitwithmanju/?hl=en" },
  ],
};

export interface Field {
  id: string;
  label: string;
  type: "text" | "tel" | "email" | "number" | "radio" | "checkbox";
  autoComplete?: string;
  placeholder?: string;
  min?: number;
  max?: number;
  half?: boolean;
  hint?: string;
  other?: boolean;
  options?: string[];
}

export interface Step {
  title: string;
  accent: string;
  blurb?: string;
  fields: Field[];
}

/** The application form. Question ids feed lead scoring (packages/core/src/lib/lead-score.ts) — keep them stable. */
export const STEPS: Step[] = [
  {
    title: "About",
    accent: "you",
    blurb:
      "Please answer honestly so we can understand whether the program is the right fit for you. It takes about a minute.",
    fields: [
      { id: "name", label: "Full Name", type: "text", autoComplete: "name" },
      { id: "whatsapp", label: "WhatsApp Number", type: "tel", autoComplete: "tel-national", placeholder: "Mobile number" },
      { id: "email", label: "Email ID", type: "email", autoComplete: "email", placeholder: "you@example.com" },
      { id: "age", label: "Age", type: "number", min: 13, max: 100, half: true },
      { id: "city", label: "Current City & Country", type: "text", half: true },
      {
        id: "profession",
        label: "Profession / Occupation",
        type: "text",
        autoComplete: "organization-title",
        placeholder: "e.g. Teacher, Homemaker, IT Professional",
      },
    ],
  },
  {
    title: "Your",
    accent: "goal",
    fields: [
      {
        id: "goal",
        label: "What would you most love to change about your body and health?",
        type: "radio",
        other: true,
        options: [
          "Lose stubborn weight, especially belly fat",
          "Lose the weight I gained after pregnancy",
          "Manage PCOS / thyroid / hormonal weight gain",
          "Get my energy, stamina and confidence back",
        ],
      },
      { id: "kg", label: "How many kg would you like to lose?", type: "text", placeholder: "e.g. 10 kg" },
      {
        id: "health",
        label: "Do you have any of these health concerns?",
        hint: "Select all that apply.",
        type: "checkbox",
        options: ["PCOS / PCOD", "Thyroid", "Diabetes, high BP or cholesterol", "Knee, back or joint pain", "No health concerns"],
      },
    ],
  },
  {
    title: "Your",
    accent: "struggle",
    fields: [
      {
        id: "challenge",
        label: "What usually stops you from reaching your goal?",
        type: "radio",
        other: true,
        options: [
          "I start strong but stop after a few weeks",
          "I don’t get time for myself between work, home and family",
          "I lose weight but it comes back",
          "I don’t know what’s right for my body",
        ],
      },
      {
        id: "impact",
        label: "How is your weight and health affecting you day to day?",
        hint: "Select all that apply.",
        type: "checkbox",
        options: [
          "I avoid photos or don’t like what I see in the mirror",
          "I feel tired and low on energy most days",
          "My health reports or doctor have warned me",
          "I worry about my long-term health",
        ],
      },
    ],
  },
  {
    title: "Your next",
    accent: "step",
    blurb:
      "The 100Transform Challenge is a premium, fully personalised 100-day program led by Manjula, with your own one-to-one coach, clinical nutritionist and daily accountability. The investment is ₹35,400 for the complete 100 days.",
    fields: [
      {
        id: "afford",
        label: "Are you willing to invest ₹35,000 in your health?",
        type: "radio",
        options: [
          "Yes, my health is worth it. I’m ready to invest ₹35,000",
          "Yes, once Manjula explains my personalised plan on the call",
          "Yes, after I discuss it with my family",
        ],
      },
      {
        id: "invest",
        label: "How would you like to move forward?",
        type: "radio",
        options: [
          "I’m ready to invest in myself and start right away",
          "I’d like Manjula to walk me through my personalised plan on the call, then start",
          "I’d like to go through my plan together with my family on the call",
        ],
      },
      {
        id: "start",
        label: "When would you like to start your 100 days?",
        type: "radio",
        options: [
          "This week",
          "Within the next 2 weeks",
          "Within the next month",
          "Right after an upcoming commitment ends (I’ll share the date on the call)",
        ],
      },
    ],
  },
];
