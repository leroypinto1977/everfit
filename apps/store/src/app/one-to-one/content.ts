/**
 * Copy for the 1-to-1 landing page, ported from 1-to-1.evherfit.com and then
 * revised per the owner's review (Dec 2026). Text between ~tildes~ renders in
 * the cyan accent.
 */

const IMG = "/one-to-one";

export const CTA = "Book Your Discovery Call";
export const SCARCITY = "Manjula takes on only a handful of clients every month for EVHERFIT One-to-One.";

export const hero = {
  logo: `${IMG}/icon-1-1-Edited.png`,
  background: `${IMG}/hero-background.webp`,
  heading: "The Fastest Way to Your Fittest Self",
  // Two lines on purpose: as one run-on sentence the accent wrapped mid-phrase ("…at Home No / Supplements…").
  promise: "Lose 10 Kgs in 90 Days at Home",
  promiseAccent: "No Supplements, No Gym Needed.",
  videoId: "kRimtJXYBKY",
  videoPoster: `${IMG}/video-poster.webp`,
  actionTitle: "Your success begins with action",
  guaranteeTitle: "3 Transformations I Guarantee",
  guarantees: ["Shift in your Identity", "Lose 10kgs in 90 days (organically)", "Free from lifestyle disease forever"],
};

export const whyChoose = {
  heading: "Why Choose ~EVHERFIT One-to-One?~",
  cards: [
    {
      img: `${IMG}/30-days.webp`,
      title: "Results you can see in the first month",
      body: "Experience visible improvements in your health, energy, and focus within just one month.",
    },
    {
      img: `${IMG}/personal-trainer.webp`,
      title: "Personalized workout + diet plans made just for you",
      body: "Achieve your fitness goals faster with expert-crafted workout and diet plans tailored to your body and lifestyle.",
    },
    {
      img: `${IMG}/calendar.webp`,
      title: "Daily accountability so you never lose momentum",
      body: "Stay consistent with guided daily check-ins that keep you focused, disciplined, and on track toward your goals.",
    },
    {
      img: `${IMG}/journey.webp`,
      title: "Manjula directly leads your journey not just a faceless team",
      body: "Get personal guidance from Manjula for a truly transformative journey.",
    },
    {
      img: `${IMG}/system-administration.webp`,
      title: "Backed by a complete professional support system",
      body: "Guided by experts, resources, and tools for your continuous success.",
    },
  ],
};

export const coach = {
  sectionHeading: "Your ~Transformation Coach~",
  photo: `${IMG}/manju-mam-2.webp`,
  name: "~Manjula Narayanan~ certified women’s fitness coach",
  achievementsLabel: "Achievements",
  achievements: [
    { img: `${IMG}/certificate.webp`, text: "7+ Years of Fitness Training Experience" },
    { img: `${IMG}/certificate-1.webp`, text: "Transformed 20,000+ Women’s Lives" },
    { img: `${IMG}/certificate.webp`, text: "Recognized as Tamil Nadu’s Trusted Women’s Fitness Coach" },
  ],
};

export const supportTeam = {
  heading: "Your Dedicated Fitness Support Team",
  blurb:
    "Along with Manjula’s personal guidance, a dedicated support team is assigned to you helping track progress, answer questions, and keep you motivated every step of the way",
  members: [
    { img: `${IMG}/Certified-Fitness-Trainer.webp`, title: "Certified Fitness Trainer", body: "Custom workouts tailored to you" },
    { img: `${IMG}/Nutritionist-.webp`, title: "Clinical Nutritionist", body: "Plans that fit your taste & lifestyle" },
    { img: `${IMG}/Accountability-Partner.webp`, title: "Accountability Partner", body: "Daily consistency guaranteed" },
    { img: `${IMG}/Client-Care-Manager.webp`, title: "Client Care Manager", body: "Smooth onboarding & support" },
  ],
};

export const startNow = { heading: "Start Now Secure Your Evherfit One-to-One Spot Today!", cta: "Book Your Call" };

export const beforeAfter = {
  heading: "Before ~and ~After",
  // Newest client photos first, then the ones carried over from the old site.
  images: [
    ...[1, 2, 3, 4, 5, 6].map((n) => `${IMG}/transformation-${n}.webp`),
    ...[11, 10, 6, 7, 12, 8].map((n) => `${IMG}/before-after-${n}.webp`),
  ],
};

/** Real WhatsApp messages from clients, shown alongside the results they describe. */
export const stories = {
  heading: "Stories ~of Success~",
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
  ].map((about, i) => ({ src: `${IMG}/story-${i + 1}.webp`, alt: `WhatsApp message from ${about}` })),
  resultsHeading: "The Life-Changing ~Results You Can Expect~",
  results: [
    "Lose up to 10kg in 90 days (visible body transformation)",
    "Clearer skin & better hair (from healthy diet & workouts)",
    "Hormonal balance support (reduced bloating, regular cycles, less PMS pain)",
    "Boosted confidence (feel attractive, proud of your own body)",
    "Stress & anxiety relief (exercise + diet stabilises mood)",
    "Regain control over body & health",
    "No more “I tried everything but nothing worked”",
  ],
};

export const footer = {
  links: ["Privacy Policy", "Terms & Conditions", "Refund policy"],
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
      "Evherfit 1-to-1 is a premium, fully personalised 90-day program led by Manjula, with your own certified trainer, clinical nutritionist, accountability partner and client care manager. The investment is ₹35,000–₹40,000 depending on your plan.",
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
        label: "When would you like to start your 90 days?",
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
