export const site = {
  practiceName: "Dr. Anawar's Pet Care",
  tagline: "Compassionate care for every paw.",
  city: "Dhaka",
  established: 2021,
} as const;

export const navLinks = [
  { href: "#about", label: "About" },
  { href: "#services", label: "Services" },
  { href: "#hours", label: "Hours" },
  { href: "#doctors", label: "Doctors" },
  { href: "#pricing", label: "Pricing" },
  { href: "#reviews", label: "Reviews" },
  { href: "#gallery", label: "Gallery" },
  { href: "#contact", label: "Contact" },
] as const;

const u = (id: string) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=2000&q=80`;

// ponytail: Unsplash placeholders — swap the ids in this file when client photos land.
export const hero = {
  ownerAvatars: [
    u("photo-1632498301446-5f78baad40d0"),
    u("photo-1522276498395-f4f68f7f8454"),
    u("photo-1594283255808-ee728c775ba6"),
  ],
  socialProof: "30,000+ pets treated · BVC-registered vets",
};

export type FacilityIconKey =
  | "stethoscope"
  | "syringe"
  | "scissors"
  | "microscope"
  | "siren"
  | "bath";

export const facilities: {
  title: string;
  icon: FacilityIconKey;
  imageSrc: string;
  description: string;
}[] = [
  {
    title: "Medical consultation",
    icon: "stethoscope",
    imageSrc: u("photo-1770836037289-e00e5f351d11"),
    description:
      "Complete health exam and accurate diagnosis for dogs, cats, birds and rabbits. From ৳400 for stray and rescue animals.",
  },
  {
    title: "Vaccination",
    icon: "syringe",
    imageSrc: u("photo-1770836037275-38b44e4b101f"),
    description:
      "Core and booster shots for dogs and cats against rabies, distemper, parvo and more. Deworming and tick-flea control too.",
  },
  {
    title: "Surgery",
    icon: "scissors",
    imageSrc: u("photo-1725859189289-a48cca8ad6af"),
    description:
      "Soft tissue, neutering, spaying, caesarean, orthopaedic and emergency procedures by a consultant surgeon.",
  },
  {
    title: "Laboratory diagnostics",
    icon: "microscope",
    imageSrc: u("photo-1639772823907-a716be4bdecc"),
    description:
      "Blood chemistry, urine analysis, faecal exam, microscopy and rapid kit tests — results explained in plain language.",
  },
  {
    title: "Emergency care",
    icon: "siren",
    imageSrc: u("photo-1725409796872-8b41e8eca929"),
    description:
      "Immediate attention for trauma, poisoning and breathing distress. Oxygen support and nebulization on site.",
  },
  {
    title: "Grooming & wellness",
    icon: "bath",
    imageSrc: u("photo-1719464454959-9cf304ef4774"),
    description:
      "Trimming, medicated baths, ear cleaning and nail trimming — plus nutrition planning and travel health certificates.",
  },
];

export const about = {
  eyebrow: "Since 2021 in Nikunja",
  heading: "Medical expertise,",
  headingAccent: "genuine compassion",
  body: "Dr. Anawar's Pet Care combines medical expertise with genuine compassion to deliver exceptional veterinary care. The clinic is equipped with modern diagnostic facilities and follows evidence-based treatment protocols for the best possible outcome for every patient.",
  mission:
    "To improve the health and quality of life of pets through professional, ethical and compassionate veterinary care.",
  values: [
    "Compassion",
    "Integrity",
    "Professionalism",
    "Excellence",
    "Continuous learning",
    "Animal welfare",
  ],
};

export const stats: { value: string; label: string }[] = [
  { value: "30,000+", label: "Pets treated" },
  { value: "5", label: "Years serving Dhaka" },
  { value: "22", label: "Years combined experience" },
  { value: "2", label: "BVC-registered vets" },
];

export const petsTreated: { name: string; imageSrc: string }[] = [
  { name: "Dogs", imageSrc: u("photo-1534361960057-19889db9621e") },
  { name: "Cats", imageSrc: u("photo-1728013274420-ed02b1f58887") },
  { name: "Birds", imageSrc: u("photo-1458410489211-ba19aa2f2902") },
  { name: "Rabbits", imageSrc: u("photo-1718211766162-e5d2413d88d6") },
];

export const whyChooseUs: string[] = [
  "Experienced, BVC-registered veterinarians",
  "Modern diagnostic equipment on site",
  "Transparent, affordable pricing",
  "Caring staff who handle anxious pets gently",
  "Clean, disinfected treatment rooms",
  "Trusted by thousands of Dhaka pet owners",
];

export type ScheduleSlotType = "standard" | "featured";

export type ScheduleSlot = {
  timeLabel: string;
  type: ScheduleSlotType;
  /** Short line for card */
  detail: string;
};

export const scheduleRegular: {
  title: string;
  subtitle: string;
  slots: ScheduleSlot[];
} = {
  title: "Saturday – Monday · Wednesday – Thursday",
  subtitle:
    "Two sittings a day. Walk-ins welcome, but a call or WhatsApp ahead means no waiting with a stressed pet.",
  slots: [
    {
      timeLabel: "11:30 AM – 2:30 PM",
      type: "standard",
      detail:
        "Morning sitting · Consultation, vaccination, lab sampling and follow-ups",
    },
    {
      timeLabel: "3:30 PM – 9:30 PM",
      type: "featured",
      detail:
        "Evening sitting · Longest block — surgery slots, grooming and after-work visits",
    },
  ],
};

export const scheduleLimited: {
  title: string;
  subtitle: string;
  slots: ScheduleSlot[];
} = {
  title: "Friday & Tuesday",
  subtitle:
    "Shorter Friday hours, and Tuesday is reserved for emergencies and pre-booked cases only.",
  slots: [
    {
      timeLabel: "Friday · 11:00 AM – 1:00 PM",
      type: "standard",
      detail: "Morning sitting · Consultation and vaccination",
    },
    {
      timeLabel: "Friday · 3:30 PM – 9:30 PM",
      type: "standard",
      detail: "Evening sitting · Full service, same as regular days",
    },
    {
      timeLabel: "Tuesday · Emergency only",
      type: "featured",
      detail:
        "Emergencies and advance appointments · Call first, we will open for you",
    },
  ],
};

export const professionals: {
  name: string;
  designation: string;
  experience: string;
  expertise: string[];
  imageSrc: string;
  imageAlt: string;
}[] = [
  {
    name: "Dr. Md. Anawar Hossain",
    designation: "DVM, MPH · Small animal consultant & surgeon",
    experience:
      "12 years of compassionate, evidence-based care for companion animals — accurate diagnosis, personalised treatment, and surgery you can trust. BVC Reg. No. 4375.",
    expertise: ["Small animal medicine", "Soft tissue surgery", "Preventive care"],
    imageSrc: u("photo-1645066928295-2506defde470"),
    imageAlt: "Dr. Md. Anawar Hossain, small animal consultant and surgeon",
  },
  {
    name: "Dr. Md. Ahsanul Kabir",
    designation: "DVM · Small animal consultant & surgeon",
    experience:
      "10 years in small animal medicine and surgery, committed to compassionate, high-quality care for every patient that comes through the door. BVC Reg. No. 4673.",
    expertise: ["Small animal medicine", "Surgery", "Emergency care"],
    imageSrc: u("photo-1678940805950-73f2127f9d4e"),
    imageAlt: "Dr. Md. Ahsanul Kabir, small animal consultant and surgeon",
  },
];

export type HeroBadgeIcon =
  | "stethoscope"
  | "syringe"
  | "siren"
  | "scissors"
  | "pawPrint";

export type HeroSlide = {
  src: string;
  alt: string;
  badge: string;
  badgeIcon: HeroBadgeIcon;
  /** First line of the headline (upper line) */
  line1: string;
  /** Accent word on the second line */
  highlight: string;
  /** Text after the highlight on the second line */
  line2Suffix: string;
  description: string;
  ctaLabel: string;
  ctaHref: string;
};

export const heroSlides: HeroSlide[] = [
  {
    src: u("photo-1770836037289-e00e5f351d11"),
    alt: "Veterinarian examining a dog on a clinic examination table",
    badgeIcon: "stethoscope",
    badge: "Open 6 days a week",
    line1: "Professional",
    highlight: "vet care",
    line2Suffix: " you can trust",
    description:
      "Compassionate, modern and affordable healthcare for dogs, cats, birds and rabbits in Nikunja, Khilkhet and nearby Dhaka.",
    ctaLabel: "Call now",
    ctaHref: "tel:+8801723256771",
  },
  {
    src: u("photo-1770836037275-38b44e4b101f"),
    alt: "Veterinarian giving a vaccination injection to a small dog",
    badgeIcon: "syringe",
    badge: "Vaccination & deworming",
    line1: "Prevention",
    highlight: "beats",
    line2Suffix: " treatment",
    description:
      "Core shots, boosters, deworming and tick-flea control from ৳300 — with a reminder schedule so you never miss a dose.",
    ctaLabel: "See services",
    ctaHref: "#services",
  },
  {
    src: u("photo-1725409796872-8b41e8eca929"),
    alt: "Veterinarian gently examining a white kitten",
    badgeIcon: "siren",
    badge: "Emergency support",
    line1: "Something's",
    highlight: "wrong?",
    line2Suffix: " Call us.",
    description:
      "Trauma, poisoning, breathing distress — we triage immediately, with oxygen support and nebulization on site.",
    ctaLabel: "Call the emergency line",
    ctaHref: "tel:+8801723256771",
  },
  {
    src: u("photo-1725859189289-a48cca8ad6af"),
    alt: "Cat resting on a clean blanket while recovering after surgery",
    badgeIcon: "scissors",
    badge: "Consultant surgeon",
    line1: "Surgery,",
    highlight: "priced",
    line2Suffix: " up front",
    description:
      "Neutering, spaying, caesarean, orthopaedic and tumour surgery — with the price range explained before you consent.",
    ctaLabel: "View pricing",
    ctaHref: "#pricing",
  },
  {
    src: u("photo-1632498301446-5f78baad40d0"),
    alt: "Pet owner hugging her dog after a clinic visit",
    badgeIcon: "pawPrint",
    badge: "30,000+ pets treated",
    line1: "Your pet is",
    highlight: "family.",
    line2Suffix: " We treat them that way.",
    description:
      "Five years in Nikunja, two BVC-registered veterinarians, and a clinic built to keep anxious animals calm.",
    ctaLabel: "Meet the doctors",
    ctaHref: "#doctors",
  },
];

export type PlanVariant = "default" | "featured" | "pro";

export type PlanFeature = { text: string; included: boolean };

/** Service price groups — indicative ranges, final quote after examination. */
export const pricingPlans: {
  name: string;
  price: string;
  unit: string;
  variant: PlanVariant;
  badge?: string;
  features: PlanFeature[];
  cta: string;
}[] = [
  {
    name: "Consultation & prevention",
    price: "400–600",
    unit: "/ visit",
    variant: "default",
    features: [
      { text: "Dog & cat consultation — ৳600", included: true },
      { text: "Rabbit & bird consultation — ৳500", included: true },
      { text: "Stray / rescue consultation — ৳400", included: true },
      { text: "Deworming — ৳300", included: true },
      { text: "Vaccination — ৳500–2,000", included: true },
    ],
    cta: "Book a consultation",
  },
  {
    name: "Diagnostics & emergency",
    price: "200–1,500",
    unit: "/ service",
    variant: "featured",
    badge: "Most requested",
    features: [
      { text: "Faecal exam — ৳300", included: true },
      { text: "Microscopy — ৳200–500", included: true },
      { text: "Rapid kit test — ৳500–1,000", included: true },
      { text: "Emergency support — ৳1,500", included: true },
      { text: "Oxygen (30 min) / nebulization — ৳300", included: true },
    ],
    cta: "Ask about a test",
  },
  {
    name: "Surgery & grooming",
    price: "1,500+",
    unit: "/ procedure",
    variant: "pro",
    features: [
      { text: "Neuter — ৳1,800–3,000", included: true },
      { text: "Spay — ৳3,000–5,000", included: true },
      { text: "Caesarean — ৳5,000–9,000", included: true },
      { text: "Grooming & medicated bath — ৳300–3,000", included: true },
      { text: "Health certificate — ৳1,000–2,500", included: true },
    ],
    cta: "Get a surgery quote",
  },
];

export const reviews: {
  name: string;
  tenure: string;
  imageSrc: string;
  quote: string;
  rating: number;
}[] = [
  {
    name: "Tanvir Rahman",
    tenure: "Dog owner · Khilkhet",
    imageSrc: hero.ownerAvatars[1],
    rating: 5,
    quote:
      "My Labrador came in limping at 8pm and Dr. Anawar stayed past closing to X-ray and splint him. The bill was exactly what he quoted before starting. That kind of honesty is rare.",
  },
  {
    name: "Nusrat Jahan",
    tenure: "Cat owner · Nikunja-2",
    imageSrc: hero.ownerAvatars[0],
    rating: 5,
    quote:
      "My cat panics at every clinic. Here they dimmed the lights, let her settle in the carrier first, and did the whole vaccination without a single scratch. We have not gone anywhere else since.",
  },
  {
    name: "Shakil Ahmed",
    tenure: "Spay surgery · Bashundhara",
    imageSrc: hero.ownerAvatars[2],
    rating: 5,
    quote:
      "Spaying was explained step by step — the risks, the recovery, the cost range. They called twice after the surgery to check on her. Professional from start to finish.",
  },
  {
    name: "Farzana Akter",
    tenure: "Rescue & rabbit owner · Uttara",
    imageSrc: hero.ownerAvatars[1],
    rating: 5,
    quote:
      "I bring in strays I find on the road and they charge the rescue rate without any fuss. My own rabbit is treated here too. Genuinely good people who care about animals.",
  },
];

export const faqs: { question: string; answer: string }[] = [
  {
    question: "Do I need an appointment?",
    answer:
      "Walk-ins are welcome during clinic hours, but calling or messaging on WhatsApp first means less waiting with a stressed pet. A typical appointment runs 20–30 minutes. Tuesday is by advance appointment or emergency only.",
  },
  {
    question: "What vaccinations does my pet need?",
    answer:
      "Dogs and cats need core shots against rabies and common infectious diseases, followed by annual boosters. The exact schedule depends on your pet's age, species and vaccination history — bring any previous record and we will map out the plan at the first visit.",
  },
  {
    question: "Do you treat emergencies?",
    answer:
      "Yes. Emergency cases are prioritised during clinic hours, and we take emergency and advance-booked appointments on Tuesday when the clinic is otherwise closed. Call ahead so the team is ready when you arrive. Oxygen support and nebulization are available on site.",
  },
  {
    question: "Which animals do you treat?",
    answer:
      "Dogs, cats, birds and rabbits. Consultation is ৳600 for dogs and cats, ৳500 for rabbits and birds, and ৳400 for strays and rescues.",
  },
  {
    question: "What payment methods do you accept?",
    answer:
      "Cash at the clinic, plus the common mobile financial services used in Dhaka. Ask the front desk when you book if you need to confirm a specific method.",
  },
  {
    question: "Do you offer online consultation?",
    answer:
      "Yes, for follow-up cases. If your pet has already been seen at the clinic, you can send an update over WhatsApp and the doctor will advise on the next step.",
  },
];

export const galleryImages: { src: string; alt: string }[] = [
  {
    src: u("photo-1700665537604-412e89a285c3"),
    alt: "Pet owners with their dog during a consultation at the clinic",
  },
  {
    src: u("photo-1770836037793-95bdbf190f71"),
    alt: "Veterinarian examining a dachshund on the treatment table",
  },
  {
    src: u("photo-1733783506192-653df6185a7d"),
    alt: "White cat being examined by a veterinarian",
  },
  {
    src: u("photo-1611173622933-91942d394b04"),
    alt: "Freshly groomed Pomeranian wrapped in a towel",
  },
  {
    src: u("photo-1733783489145-f3d3ee7a9ccf"),
    alt: "Owner calming a white cat before treatment",
  },
  {
    src: u("photo-1628009368231-7bb7cfcb0def"),
    alt: "Clinic staff holding a tabby cat during a wellness check",
  },
  {
    src: u("photo-1770836037816-4445dbd449fd"),
    alt: "Veterinarian checking a dog's teeth during a dental exam",
  },
  {
    src: u("photo-1700665537650-1bf37979aae0"),
    alt: "Veterinarian holding a small dog in the treatment room",
  },
  {
    src: u("photo-1596272875729-ed2ff7d6d9c5"),
    alt: "Silver tabby cat held gently before its check-up",
  },
  {
    src: u("photo-1547955326-921fec152788"),
    alt: "Happy puppy after a healthy check-up",
  },
];

export const contact = {
  address: "House 11 (Ground Floor), Road 04, Nikunja-2, Khilkhet, Dhaka-1229",
  /** Primary line, also the WhatsApp number. */
  phone: "+8801723256771",
  phoneAlt: "+8801312461122",
  email: "dapetcarebd@gmail.com",
  googleMapsUrl: "https://maps.app.goo.gl/PWCAA4vXQXM5Fwir7",
  /** Embed pinned to the clinic's own Google Business listing (not an address search). */
  mapEmbedUrl:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3972.838200228749!2d90.4180925!3d23.829667!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3755c7fb3f6b3e25%3A0xb3778cb95a610168!2sDr.%20Anawar's%20Pet%20Care%20-%20Veterinary%20Clinic!5e1!3m2!1sen!2sbd!4v1785128039029!5m2!1sen!2sbd",
  facebookUrl: "https://www.facebook.com/DrAnawarsPetCare/",
  whatsappPrefillMessage: `Hi ${site.practiceName} — I'd like to book an appointment for my pet. Please share your next available slot. Thanks!`,
  emailSubject: "Appointment request — Dr. Anawar's Pet Care",
  emailBody: `Hi,

I'd like to book an appointment for my pet. Please confirm availability and anything I should bring.

Pet type / age:
Concern:

Thank you!`,
};

export const seo = {
  title: `${site.practiceName} | Best Veterinary Clinic in Dhaka`,
  description:
    "Dr. Anawar's Pet Care provides professional veterinary consultation, vaccination, surgery, diagnostics and emergency pet care in Nikunja, Khilkhet and nearby areas of Dhaka.",
  keywords: [
    "Best Pet Clinic in Dhaka",
    "Veterinary Clinic in Nikunja",
    "Vet Near Khilkhet",
    "Cat Doctor Dhaka",
    "Pet Vaccination Dhaka",
    "Pet Surgery Dhaka",
    "Emergency Vet Dhaka",
    "Animal Hospital Dhaka",
  ],
  serviceAreas: [
    "Nikunja",
    "Khilkhet",
    "Kuril",
    "Uttara",
    "Baridhara",
    "Bashundhara",
  ],
};

/** schema.org opening hours — Tuesday omitted (emergency / advance booking only). */
export const openingHoursSpec = [
  {
    days: ["Saturday", "Sunday", "Monday", "Wednesday", "Thursday"],
    opens: "11:30",
    closes: "14:30",
  },
  {
    days: ["Saturday", "Sunday", "Monday", "Wednesday", "Thursday"],
    opens: "15:30",
    closes: "21:30",
  },
  { days: ["Friday"], opens: "11:00", closes: "13:00" },
  { days: ["Friday"], opens: "15:30", closes: "21:30" },
];
