/**
 * Founder profile content.
 *
 * Sources:
 * - The existing landing page ("Our story" and the founder bios).
 * - The specification's homepage reference ("Meet Violet", hero copy).
 * - The specification's business overview (services and expertise areas).
 *
 * Qualifications, employer names, dates and certifications were not supplied.
 * Those arrays are empty, and the About page hides a section until it has
 * entries.
 */

export const founder = {
  name: 'Violet Dao',
  firstName: 'Violet',
  role: 'Founder & UK Career Coach',

  heroIntro:
    "I'm Violet, founder and career coach at Advance Academy. I help international students, graduates and professionals navigate the UK job market with personalised career strategies, practical training and ongoing support.",

  summary: [
    'As a former international student and a professional with experience across different industries, I understand the realities of building a career in a competitive and unfamiliar employment market.',
    'My approach to career coaching combines academic knowledge, practical professional experience and insights developed through supporting international students and graduates throughout their job-search journeys.',
    "That's why I founded Advance Academy, to provide international talent with practical, personalised and transparent career support.",
  ],

  story: [
    'I came to the UK from Vietnam as an international student, with a dream to change my life and build a better future.',
    'I quickly realised how overwhelming, and at times unfair, that journey could be. Despite their hard work, talented people kept getting overlooked.',
    'After landing a marketing position at one of the biggest insurance companies in Europe, I started coaching and mentoring students and professionals to help them do the same.',
  ],

  /** Professional experience entries supplied by the founder. */
  experience: [
    {
      title: 'Marketing',
      organisation: 'One of the largest insurance companies in Europe',
      detail: 'Built a UK career in marketing after arriving as an international student.',
    },
    {
      title: 'Founder & Career Coach',
      organisation: 'Advance Academy',
      detail:
        'Coaching and mentoring international students, graduates and early-career professionals through the UK recruitment process.',
    },
  ],

  /** Formal qualifications. Add entries when supplied (degree, institution, year, certifications). */
  qualifications: [] as { title: string; institution?: string; year?: string }[],

  /** Areas of expertise, from the specification's business overview. */
  expertise: [
    'Career coaching and career strategy',
    'Graduate Scheme applications',
    'Internship and placement applications',
    'Entry-level job applications',
    'CV and cover letter optimisation',
    'LinkedIn profile optimisation',
    'Interview preparation',
    'Online assessment preparation',
    'Assessment Centre preparation',
    'Networking and recruiter outreach',
    'Visa sponsorship job-search strategies',
    'Career transitions',
  ],

  philosophy: [
    {
      title: 'Practical over generic',
      text: 'Guidance should be actionable and grounded in how UK recruitment actually works, not recycled motivational advice.',
    },
    {
      title: 'Strategy before volume',
      text: "The solution isn't always to send more applications. Sometimes, it's about changing your approach.",
    },
    {
      title: 'Personal and transparent',
      text: 'Every career journey is different. Support should reflect your experience, circumstances and objectives, with honest advice about your options.',
    },
  ],

  whyFounded:
    'I built Advance Academy because I have been on the other side of the gap. Talented international students and graduates often have the skills employers need. What they lack is a clear understanding of the UK market and a strategy to show their value. Advance Academy exists to close that gap with practical, personalised and transparent career support.',
};

/** Co-founder of Advance Group, from the existing landing page. */
export const coFounder = {
  name: 'Conor Terry',
  role: 'Co-Founder, Advance Group',
  bio: 'With 10+ years across finance, sales and recruitment, Conor is the strategist behind the scenes, building systems and relationships that place the right people in the right roles.',
};
