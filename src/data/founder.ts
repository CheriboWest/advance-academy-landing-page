/**
 * Founder profile content.
 *
 * Basic details and areas of expertise (from the specification's business
 * overview), plus the founders' "Get to know me" Q&A from the
 * website-changes document.
 */

export const founder = {
  name: 'Violet Dao',
  firstName: 'Violet',
  role: 'Founder & UK Career Coach',

  /** Areas of expertise, from the specification's business overview. Used in structured data. */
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
};

/**
 * "Get to know me" Q&A blocks for the founders. Copy supplied in the
 * website-changes document (December 2026). One answer in Violet's set was cut
 * off in the source ("…approach decision-makers, build professional"); it ends
 * at the last complete phrase until the full sentence is supplied.
 */
export interface QaItem {
  question: string;
  /** Paragraphs. */
  answer: string[];
  /** Optional bullet list after the paragraphs. */
  list?: string[];
}

export interface FounderProfile {
  id: string;
  name: string;
  firstName: string;
  title: string;
  headline: string;
  intro: string;
  connect: {
    label: string;
    href: string;
    icon: 'linkedin' | 'facebook' | 'instagram' | 'youtube' | 'mail';
  }[];
  qa: QaItem[];
}

export const violetProfile: FounderProfile = {
  id: 'violet',
  name: 'Violet Dao',
  firstName: 'Violet',
  title: 'Founder & Career Development Coach',
  headline: "I've been on your side of the hiring process.",
  intro:
    'Now I help others understand the job market, develop their potential and build careers on their own terms.',
  connect: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/violet-dao/', icon: 'linkedin' },
    { label: 'Facebook', href: 'https://www.facebook.com/tuong.vi.ao', icon: 'facebook' },
    { label: 'Instagram', href: 'https://www.instagram.com/violet_career/', icon: 'instagram' },
    { label: 'YouTube', href: 'https://www.youtube.com/@Violet_Dao', icon: 'youtube' },
    { label: 'violetdao.work@gmail.com', href: 'mailto:violetdao.work@gmail.com', icon: 'mail' },
  ],
  qa: [
    {
      question: 'Why did you become a career coach?',
      answer: [
        "I wanted to bridge the gap between what we're taught about building a career and what actually works in the job market. Having navigated different industries, career transitions and an unfamiliar employment market myself, I realised how much difference the right guidance can make.",
      ],
    },
    {
      question: 'What makes your approach different?',
      answer: [
        "I don't simply help people write better CVs. I teach them how employers make hiring decisions, how to identify the right opportunities and how to approach decision-makers.",
      ],
    },
    {
      question: 'Can you help me if I feel stuck in my career?',
      answer: [
        "Absolutely. Whether you're looking for your first job, changing industries, struggling to secure interviews or trying to progress professionally, we start by understanding your individual challenges and developing a practical roadmap.",
      ],
    },
    {
      question: 'What experience do you bring?',
      answer: [
        'My expertise comes from both building my own career and helping hundreds of others build theirs. With 7+ years of professional experience across multiple industries and international markets, three years of entrepreneurship and 500+ job seekers personally coached, I bring a perspective that goes beyond traditional career advice.',
        'I understand both sides of the employment journey: what businesses need and what job seekers need to succeed.',
      ],
    },
    {
      question: 'What do you believe makes someone employable?',
      answer: [
        "Not just qualifications. It's a combination of relevant skills, commercial awareness, professional communication, self-awareness and the ability to demonstrate your value to the right people.",
      ],
    },
    {
      question: 'What will I teach you?',
      answer: ["What I'll teach you that qualifications alone can't:"],
      list: [
        'Think like a hiring manager',
        'Create your own opportunities',
        'Master professional conversations',
        'Know and negotiate your value',
        'Build skills for long-term success',
      ],
    },
  ],
};

export const conorProfile: FounderProfile = {
  id: 'conor',
  name: 'Conor Terry',
  firstName: 'Conor',
  title: 'Co-Founder & Business Strategy Coach',
  headline: 'To get ahead in your career, learn to think like a business.',
  intro:
    'I help job seekers understand what drives hiring decisions, build strategic relationships and communicate their value to employers.',
  /** No profile links supplied for Conor yet. */
  connect: [],
  qa: [
    {
      question: 'What experience do you bring?',
      answer: [
        "With over 10 years of experience across finance, sales and recruitment, I've developed a commercial understanding of how businesses operate, build relationships and identify the right talent. At Advance Academy, I bring these perspectives together to develop strategies, systems and connections that help job seekers access the right opportunities.",
      ],
    },
    {
      question: 'What do employers really look for when hiring?',
      answer: [
        "Employers aren't simply looking for someone who meets every requirement in a job description. They're looking for people who understand their business needs, solve problems and contribute to their objectives. I help job seekers understand that commercial perspective and demonstrate their potential value.",
      ],
    },
    {
      question: 'How can business and sales strategies help my job search?',
      answer: [
        'A successful job search shares many principles with business development: identifying the right people, understanding their needs, communicating your value and building trust. I help job seekers apply these techniques to strategic outreach, professional conversations, relationship building and negotiation.',
      ],
    },
    {
      question: 'What makes a strong candidate commercially valuable?',
      answer: [
        'It’s the ability to connect your skills to what a business actually needs. Commercial awareness, problem-solving, adaptability and effective communication can make you stand out beyond your qualifications and technical experience.',
      ],
    },
    {
      question: 'How do you help create better career opportunities?',
      answer: [
        'My role is to help build the strategies, systems and professional relationships behind Advance Academy. By combining recruitment insights with business intelligence, we help job seekers become more targeted, proactive and effective in pursuing opportunities.',
      ],
    },
  ],
};
