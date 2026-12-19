/** Skills and tools. Icons are square SVGs in public/icons/skills/. */
export type Skill = { name: string; icon: string }

const i = (file: string) => `/icons/skills/${file}.svg`

export const skills = {
  python: { name: 'Python', icon: i('python') },
  html: { name: 'HTML', icon: i('html5') },
  css: { name: 'CSS', icon: i('css') },
  js: { name: 'JavaScript', icon: i('javascript') },
  c: { name: 'C', icon: i('c') },
  cpp: { name: 'C++', icon: i('cplusplus') },
  arduino: { name: 'Arduino', icon: i('arduino') },
  flutter: { name: 'Flutter', icon: i('flutter') },
  jamovi: { name: 'Jamovi', icon: i('chart-bar') },
  apa: { name: 'APA 7th', icon: i('quotes') },
  imrad: { name: 'IMRAD', icon: i('article') },
  lessons: { name: 'Lesson planning', icon: i('chalkboard-teacher') },
  lab: { name: 'Lab investigations', icon: i('flask') },
} satisfies Record<string, Skill>

/** The strip on Home, in order. */
export const skillList: Skill[] = Object.values(skills)
