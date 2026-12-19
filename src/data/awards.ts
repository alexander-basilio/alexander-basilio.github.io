import { SealCheck, Trophy, ClipboardText, GraduationCap, Medal, type Icon } from '@/components/slab'

export type Award = { title: string; org: string; when: string; note: string; Icon: Icon }

/** Shown large, beside the photo. */
export const topAward = { title: 'Outstanding Teacher', org: 'Gawad Pandayan 2026', when: 'August 2026', Icon: Medal }

export const awards: Award[] = [
  {
    title: 'LET Passer (TLED-ICT)',
    org: 'Professional Regulation Commission',
    when: 'Nov 2026',
    note: 'Passed the Licensure Examination for Teachers on November 25, 2026.',
    Icon: SealCheck,
  },
  {
    title: 'Winning Coach Finalist',
    org: 'Division Festival of Talents',
    when: 'Dec 2025',
    note: 'STEMAZING, Secondary level, December 11, 2025.',
    Icon: Trophy,
  },
  {
    title: 'Trainer and Assessor',
    org: 'Regional Festival of Talents qualifiers',
    when: 'Feb 2025',
    note: 'Division cliniquing for STEMAZING-AGHAMAZING, February 10 to 14, 2025.',
    Icon: ClipboardText,
  },
  {
    title: 'DOST JLSS Scholar',
    org: 'Department of Science and Technology',
    when: '2017 - 2020',
    note: 'Scholar under RA 10612 while studying Computer Engineering.',
    Icon: GraduationCap,
  },
]
