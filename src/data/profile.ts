/**
 * YOUR IDENTITY - name, photo, socials, email and the Home headline.
 * Projects live in projects.ts, jobs and schools in experience.ts, awards in
 * awards.ts, skills in skills.ts, and the FAQ answers in faqs.ts.
 */

import { Briefcase, SealCheck, Medal, type Icon } from '@/components/slab'

export type SocialLink = {
  label: string
  href: string
  iconPath: string
}

/** A proof fact on the phone's Home: a glyph, a short value, a caption. */
export type Stat = { value: string; label: string; Icon: Icon }

export type Profile = {
  name: string
  /** First name, used in "Hi, I'm ___." on About. */
  firstName: string
  /** Line under the name. */
  handle: string
  /** Short role line beside the handle on phones. */
  role: string
  /** Square image for the rail and the phone header. */
  avatarSrc: string
  /** Tall photo for About and Awards. */
  portraitSrc: string
  /** Tooltip / screen-reader label on the tick next to the name. */
  verifiedLabel: string
  email: string
  location: string
  /** Three short proof facts shown on phones under the Home lede. */
  stats: Stat[]
  displayName: { line1: string; line2: string }
  hero: { body: string }
  socials: SocialLink[]
}

export const profile: Profile = {
  name: 'Alexander Basilio',
  firstName: 'Alexander',
  handle: 'STEM Educator',
  role: 'Computer Engineering',
  avatarSrc: '/avatar.webp',
  portraitSrc: '/portrait.webp',
  verifiedLabel: 'LET Passer (TLED-ICT)',
  email: 'alexanderbasilio08@gmail.com',
  location: 'Trece Martires City, Cavite',
  stats: [
    { value: '5 yrs', label: 'SHS teaching', Icon: Briefcase },
    { value: 'LET', label: 'TLED-ICT passer', Icon: SealCheck },
    { value: 'DOST', label: 'JLSS scholar', Icon: Medal },
  ],
  // The intro types this line, then flies it into the Home headline.
  // If you change it, retune --headline-em in src/styles/mobile-pass.css.
  displayName: { line1: 'I teach science.', line2: 'I teach code.' },
  hero: {
    body: 'Computer Engineering graduate and STEM educator from Cavite. I teach science, research and programming, coach student competitors, and plan apps for small businesses, with AI writing the code.',
  },
  socials: [
    { label: 'LinkedIn profile', href: 'https://www.linkedin.com/in/alexander-basilio-255b5536a', iconPath: '/icons/linkedin.svg' },
    { label: 'GitHub profile', href: 'https://github.com/AlexBasilio1208', iconPath: '/icons/skills/github.svg' },
    { label: 'JobStreet profile', href: 'https://ph.jobstreet.com/profiles/alexandergerimi-basilio-qgn2ld2lfm', iconPath: '/icons/skills/briefcase.svg' },
  ],
}
