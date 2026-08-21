import type {
  AboutContent,
  AcademicsContent,
  AdmissionsContent,
  ContactContent,
  HomeContent,
  PageSlug,
} from "@/types/content";

export const schoolDefaults = {
  name: "Rapti Modern Academy",
  shortName: "Rapti Modern",
  tagline: "Your Journey Starts Here",
} as const;

export const contactDefaults = {
  address: "Ghorahi Sub-Metropolitan City-16, Sarra, Dang, Nepal",
  email: "raptimodernacademy@gmail.com",
  phone: "9857835990",
} as const;

export const socialLinksDefaults = [
  { label: "Facebook", href: "https://facebook.com", icon: "facebook" },
  { label: "YouTube", href: "https://youtube.com", icon: "youtube" },
] as const;

export const homeContentDefaults: HomeContent = {
  heroEyebrow: "Welcome to Rapti Modern Academy",
  heroHeading: "Rapti Modern Academy",
  heroTagline: "Your Journey Starts Here",
  heroDescription:
    "Quality higher secondary education in Science and Management at Ghorahi, Dang. Modern facilities, dedicated teachers, and a community built on trust and achievement.",
  heroSlides: [
    {
      image: "https://picsum.photos/seed/rapti-hero-1/1920/1080",
      alt: "Placeholder photo of students celebrating together on campus",
    },
    {
      image: "https://picsum.photos/seed/rapti-hero-2/1920/1080",
      alt: "Placeholder photo of a school sports event",
    },
    {
      image: "https://picsum.photos/seed/rapti-hero-3/1920/1080",
      alt: "Placeholder photo of the school campus",
    },
  ],
  missionQuote:
    "Our mission is to nurture confident, curious learners who lead with integrity, think with rigor, and engage thoughtfully with the wider world.",
  missionAttribution: "School Leadership",
  missionAttributionRole: "Principal's Office",
  missionVideoImage: "https://picsum.photos/seed/rapti-leadership/900/1000",
  missionVideoImageAlt: "Placeholder portrait of the school principal in an office",
  missionCaption: "Principal",
  missionCaptionSubtitle: "School Leadership Team",
};

export const aboutContentDefaults: AboutContent = {
  intro:
    "Rapti Modern Academy is a co-educational school in Ghorahi, Dang, Nepal, offering quality higher secondary education in Science and Management with a commitment to academic excellence and character.",
  storyHeading: "A School Built on Excellence and Care",
  storyParagraphs: [
    "Founded on the belief that every student can achieve more than they imagine, Rapti Modern Academy pairs a rigorous academic program with a warm, supportive community. We prepare students not only for examinations but for the challenges of a rapidly changing world.",
    "Our campus brings together modern classrooms, well-equipped laboratories, and dedicated educators who know each student by name. We celebrate curiosity, reward effort, and hold every member of our community to high standards of integrity.",
  ],
  storyImage: "https://picsum.photos/seed/rapti-about-campus/1200/900",
  storyImageAlt: "Placeholder photo of the Rapti Modern Academy campus",
  valuesHeading: "What We Stand For",
  values: [
    {
      title: "Integrity",
      description:
        "We act honestly and take responsibility for our actions, in and out of the classroom.",
    },
    {
      title: "Curiosity",
      description:
        "We ask bold questions and pursue understanding for its own sake, not just for marks.",
    },
    {
      title: "Excellence",
      description: "We set high standards and support every student in reaching them.",
    },
    {
      title: "Community",
      description: "We care for one another and contribute to the wider world beyond our gates.",
    },
  ],
};

export const academicsContentDefaults: AcademicsContent = {
  intro:
    "Our academic program moves from a strong foundation in the early years to focused preparation for national examinations and university study. Small classes and dedicated teachers support every stage of the journey.",
  approachHeading: "How We Teach",
  approach: [
    {
      title: "Small Class Sizes",
      description:
        "Teachers know every student's strengths and challenges, and adapt instruction accordingly.",
    },
    {
      title: "Hands-On Learning",
      description:
        "Laboratories, libraries, and projects bring concepts to life beyond the textbook.",
    },
    {
      title: "Continuous Assessment",
      description:
        "Regular feedback helps students improve steadily rather than cram before exams.",
    },
    {
      title: "Global Perspective",
      description:
        "English-medium instruction and an international outlook prepare students for the world stage.",
    },
  ],
};

export const admissionsContentDefaults: AdmissionsContent = {
  intro:
    "We welcome families who share our commitment to academic excellence and character. The admissions process is straightforward and personal — here is how to begin.",
  steps: [
    {
      title: "Enquire",
      description:
        "Get in touch with our admissions office by phone, email, or by visiting the campus.",
    },
    {
      title: "Visit Campus",
      description:
        "Tour the school with your child and meet our teachers to see learning in action.",
    },
    {
      title: "Submit Application",
      description:
        "Complete the application form and provide the required documents listed below.",
    },
    {
      title: "Student Assessment",
      description:
        "Your child completes an age-appropriate assessment to help us understand their readiness.",
    },
    {
      title: "Offer & Enrollment",
      description:
        "Successful applicants receive an offer letter; confirm your place by completing enrollment.",
    },
  ],
  requirementsHeading: "Documents Required",
  requirements: [
    "Completed application form",
    "Birth certificate (photocopy)",
    "Recent passport-size photographs",
    "Previous school records or report cards",
    "Transfer certificate from the previous school (where applicable)",
  ],
  ctaTitle: "Ready to Apply?",
  ctaDescription:
    "Contact our admissions office and we will guide you through every step of the process.",
};

export const contactContentDefaults: ContactContent = {
  intro:
    "We would love to hear from you. Reach out with any questions about admissions, academics, or campus life.",
};

export const pageDefaults: Record<PageSlug, object> = {
  home: homeContentDefaults,
  about: aboutContentDefaults,
  academics: academicsContentDefaults,
  admissions: admissionsContentDefaults,
  contact: contactContentDefaults,
};
