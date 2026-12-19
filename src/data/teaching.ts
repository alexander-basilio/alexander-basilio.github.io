import { Notebook, ChalkboardTeacher, UsersThree, Flask, Code, MagnifyingGlass, Trophy, BookOpen, type Icon } from '@/components/slab'
import { skills as s, type Skill } from '@/data/skills'

export type Stage = { index: string; label: string; body: string; Icon: Icon; chips: string[] }

/** How I work, in three steps. */
export const stages: Stage[] = [
  {
    index: '01',
    label: 'Plan',
    body: 'Syllabi and daily lesson plans that follow the curriculum.',
    Icon: Notebook,
    chips: ['DepEd curriculum', 'Syllabi', 'Lesson plans'],
  },
  {
    index: '02',
    label: 'Teach',
    body: 'Hands-on lessons with labs, code and real equipment.',
    Icon: ChalkboardTeacher,
    chips: ['Lectures', 'Lab work', 'Arduino'],
  },
  {
    index: '03',
    label: 'Mentor',
    body: 'Feedback and coaching, from class work to competitions.',
    Icon: UsersThree,
    chips: ['Feedback', 'Research', 'Contests'],
  },
]

export type Service = {
  index: string
  title: string
  /** Short version for the Home card. */
  note: string
  description: string
  chip: string
  logos: Skill[]
  bullets: string[]
  Icon: Icon
}

export const services: Service[] = [
  {
    index: '01',
    title: 'Science',
    note: 'Senior High School General Science',
    description: 'General Science lessons built around investigation.',
    chip: 'Senior High School',
    logos: [s.lab, s.lessons],
    bullets: ['DepEd-aligned lessons', 'Laboratory investigations', 'STEM-oriented activities'],
    Icon: Flask,
  },
  {
    index: '02',
    title: 'Research',
    note: 'Practical Research, from topic to paper',
    description: 'Practical Research, from choosing a topic to the final paper.',
    chip: 'Senior High School',
    logos: [s.imrad, s.apa, s.jamovi],
    bullets: ['IMRAD format', 'APA 7th edition', 'Data analysis in Jamovi'],
    Icon: MagnifyingGlass,
  },
  {
    index: '03',
    title: 'Computing',
    note: 'Programming and engineering subjects',
    description: 'Programming and engineering subjects for college students.',
    chip: 'College',
    logos: [s.python, s.cpp, s.js],
    bullets: ['Programming Logic and Design', 'Discrete Mathematics', 'Digital Signal Processing'],
    Icon: Code,
  },
  {
    index: '04',
    title: 'STEM coaching',
    note: 'Preparing students for competitions',
    description: 'Preparing students for STEM, science and research contests.',
    chip: 'Competitions',
    logos: [s.arduino, s.lab],
    bullets: ['Festival of Talents', 'STEMAZING', 'Training and assessment'],
    Icon: Trophy,
  },
  {
    index: '05',
    title: 'Materials',
    note: 'Syllabi, lesson plans and more',
    description: 'Teaching materials that are ready for the classroom.',
    chip: 'Course design',
    logos: [s.lessons, s.imrad],
    bullets: ['Course syllabi', 'Daily lesson plans', 'Instructional materials'],
    Icon: BookOpen,
  },
]
