export type Job = { role: string; place: string; where: string; when: string; points: string[]; tags: string[] }
export type School = { name: string; what: string; where: string; when: string }

export const jobs: Job[] = [
  {
    role: 'Special Science Teacher I',
    place: 'Tanza National Trade School',
    where: 'Tanza, Cavite',
    when: 'Sep 2021 - Sep 2026',
    points: [
      'Taught Senior High School General Science and Practical Research, aligned with DepEd curriculum standards.',
      'Wrote daily lesson plans with hands-on, technology-enhanced and STEM-oriented activities.',
      'Coached students for STEM, science and research competitions, leading to more participation and achievement.',
      'Ran laboratory investigations and experimental research, including Arduino projects.',
      'Worked with education stakeholders on academic and research programs.',
    ],
    tags: ['General Science', 'Practical Research', 'Arduino', 'Coaching'],
  },
  {
    role: 'Instructor I',
    place: 'Cavite State University',
    where: 'Indang, Cavite',
    when: 'Feb - Jun 2021',
    points: [
      'Wrote course syllabi and instructional materials for engineering and computing subjects.',
      'Gave lectures and ran laboratory activities on complex technical concepts.',
      'Assessed student performance and gave targeted feedback and interventions.',
    ],
    tags: ['Discrete Mathematics', 'Programming Logic and Design', 'Digital Signal Processing'],
  },
]

export const schools: School[] = [
  { name: 'Granby Colleges of Science and Technology', what: 'Teaching Certificate Program', where: 'Naic, Cavite', when: '2025 - 2026' },
  { name: 'Cavite State University - Main Campus', what: 'BS Computer Engineering', where: 'Indang, Cavite', when: '2015 - 2020' },
]
