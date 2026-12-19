/**
 * Copy for 100Transform, EVHERFIT's 100-day transformation program, served at
 * 100transform.evherfit.com. Started from the old 1-to-1.evherfit.com copy and
 * the owner's reviews (Dec 2026). Text between ~tildes~ renders in the brand
 * accent. Only claims the owner has made are used — keep it that way.
 */

const IMG = "/one-to-one";

export const PROGRAM = "100Transform";
export const CTA = "Book your discovery call";
export const SCARCITY = "Manjula takes on only a handful of women every month for 100Transform.";

export const hero = {
  eyebrow: "A 100-day transformation by EVHERFIT",
  heading: "Lose 10 kg in 100 days.",
  headingAccent: "At home.",
  sub: "No supplements. No gym. The fastest way to your fittest self — a fully personalised 100-day program led by Manjula Narayanan and her team.",
  videoId: "kRimtJXYBKY",
  videoPoster: `${IMG}/video-poster.webp`,
  proof: [
    { value: "7+", label: "Years coaching" },
    { value: "20,000+", label: "Women transformed" },
    { value: "100", label: "Days, one to one" },
  ],
};

export const MARQUEE = [
  "100 days to a new you",
  "Lose 10 kg at home",
  "No supplements",
  "No gym needed",
  "Daily accountability",
  "Led by Manjula",
  "Be the woman",
];

export const guarantees = {
  eyebrow: "Your success begins with action",
  heading: "3 transformations,",
  headingAccent: "guaranteed.",
  items: [
    { title: "A shift in your identity", body: "Fitness stops being something you chase and becomes part of who you are." },
    { title: "Lose 10 kg in 100 days", body: "Organically, at home — no supplements, no gym needed." },
    { title: "Free from lifestyle disease", body: "Habits that keep working long after your 100 days are done." },
  ],
};

/** The program's arc, built only from what the program already promises. */
export const journey = {
  eyebrow: "How the 100 days work",
  heading: "One plan. One coach.",
  headingAccent: "One hundred days.",
  steps: [
    {
      when: "Day 1",
      title: "Your plan, built around you",
      body: "Your client care manager onboards you, and your trainer and clinical nutritionist build a workout and diet plan for your body and lifestyle.",
    },
    {
      when: "Every day",
      title: "You never lose momentum",
      body: "Daily check-ins with your accountability partner keep you consistent, focused and on track.",
    },
    {
      when: "Day 30",
      title: "Results you can see",
      body: "Visible improvements in your health, energy and focus within the first month.",
    },
    {
      when: "Day 100",
      title: "A new you",
      body: "Up to 10 kg lighter, organically, with habits that last a lifetime.",
    },
  ],
};

export const whyChoose = {
  eyebrow: "Why 100Transform",
  heading: "Built for results.",
  headingAccent: "Built for you.",
  cards: [
    {
      icon: "calendar",
      title: "Results you can see in the first month",
      body: "Visible improvements in your health, energy and focus within just one month.",
    },
    {
      icon: "plan",
      title: "Workout + diet plans made just for you",
      body: "Expert-crafted plans tailored to your body and lifestyle, so you reach your goal faster.",
    },
    {
      icon: "check",
      title: "Daily accountability",
      body: "Guided daily check-ins keep you consistent, disciplined and on track.",
    },
    {
      icon: "coach",
      title: "Manjula leads your journey",
      body: "Personal guidance from Manjula herself — not a faceless team.",
    },
    {
      icon: "shield",
      title: "A complete professional support system",
      body: "Experts, resources and tools behind you for every one of your 100 days.",
    },
  ],
} as const;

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
    { icon: "trainer", title: "Certified Fitness Trainer", body: "Custom workouts tailored to you" },
    { icon: "nutrition", title: "Clinical Nutritionist", body: "Plans that fit your taste & lifestyle" },
    { icon: "partner", title: "Accountability Partner", body: "Daily consistency, guaranteed" },
    { icon: "care", title: "Client Care Manager", body: "Smooth onboarding & support" },
  ],
} as const;

export const startNow = {
  heading: "Start now.",
  headingAccent: "Secure your 100Transform spot today.",
  cta: "Book your call",
};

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
      "100Transform is a premium, fully personalised 100-day program led by Manjula, with your own certified trainer, clinical nutritionist, accountability partner and client care manager. The investment is ₹35,000–₹40,000 depending on your plan.",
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
