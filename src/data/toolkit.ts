/**
 * Advance Academy AI Career Toolkit.
 *
 * The tools themselves live in the separate Advance Academy app. Every path
 * below is an existing route in that app (see `shared/config/navigation.ts`
 * and `app/` in the app's repository). Signed-out visitors are sent to the
 * app's sign-in page; access rules are enforced there, not here.
 *
 * Routes with their own page (`/cv-optimizer`, `/cv-library`,
 * `/visa-sponsorship`) keep the destination through sign-in. The other three
 * tools exist only as views of the app's home (`/?view=…`): a signed-out
 * visitor lands on the app's dashboard after signing in rather than on the
 * tool itself. See docs/OUTSTANDING-CONTENT.md.
 */

export const appUrl = (
  (import.meta.env.PUBLIC_APP_URL as string | undefined) || 'https://advanceacademy.vercel.app'
).replace(/\/+$/, '');

const appLink = (path: string) => `${appUrl}${path}`;

/**
 * The app's existing sign-up page. New accounts start on the app's free trial
 * tier and are approved by the Advance Academy team before tools unlock.
 * The 14-day length is the offer as stated by Advance Academy (website-changes
 * document, Dec 2026); the app itself does not enforce a 14-day period.
 */
export const registerHref = appLink('/register');
export const signInHref = appLink('/login');
export const jobSearchHref = appLink('/search');
export const trialLabel = '14-day free trial';

export type ToolIcon = 'file' | 'building' | 'message' | 'mic' | 'passport' | 'library';

export interface Tool {
  id: string;
  name: string;
  question: string;
  description: string;
  icon: ToolIcon;
  href: string;
}

export const tools: Tool[] = [
  {
    id: 'cv-optimizer',
    name: 'AI CV Optimizer',
    question: 'Applying but not getting interviews?',
    description: "Discover what's weakening your CV and how to improve it.",
    icon: 'file',
    href: appLink('/cv-optimizer'),
  },
  {
    id: 'dream-company-finder',
    name: 'Dream Company Finder',
    question: 'Running out of companies to apply to?',
    description: 'Uncover relevant employers beyond traditional job boards.',
    icon: 'building',
    href: appLink('/?view=companies'),
  },
  {
    id: 'outreach-networking',
    name: 'Outreach & Networking',
    question: "Don't know who to contact or what to say?",
    description: 'Learn how to approach the right people and build meaningful conversations.',
    icon: 'message',
    href: appLink('/?view=outreach'),
  },
  {
    id: 'interview-prep',
    name: 'AI Interview Prep',
    question: 'Struggling to turn interviews into offers?',
    description: 'Practise relevant questions and strengthen the way you communicate your value.',
    icon: 'mic',
    href: appLink('/?view=interview'),
  },
  {
    id: 'visa-sponsor-finder',
    name: 'Visa Sponsor Finder',
    question: 'Struggling to find potential visa sponsors?',
    description: 'Discover licensed employers and build a more targeted job search.',
    icon: 'passport',
    href: appLink('/visa-sponsorship'),
  },
  {
    id: 'cv-achievement-library',
    name: 'CV & Achievement Library',
    question: 'Tired of rewriting your CV for every job?',
    description: 'Organise your professional evidence and tailor applications more efficiently.',
    icon: 'library',
    href: appLink('/cv-library'),
  },
];
