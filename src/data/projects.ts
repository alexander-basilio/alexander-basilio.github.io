/**
 * PROJECTS - the only file to edit when there is something new to show.
 *
 * To add one: copy an entry, give it a new `id`, and put its screenshots in
 * public/shots/<id>/ (16:10 works best). The Projects page, the pop-up and
 * the Home reel all read from this list, in this order.
 * Cards with screenshots are two columns wide, so keep the wide ones in pairs
 * or follow one with two small cards to fill the row.
 */
import { Storefront, PianoKeys, FilmStrip, Scan, Browser, Cpu, Trophy, MagnifyingGlass, ChalkboardTeacher, type Icon } from '@/components/slab'
import { skills, type Skill } from '@/data/skills'

export type ProjectCat = 'software' | 'stem' | 'teaching'

export type Project = {
  id: string
  cat: ProjectCat
  /** Small orange line: what kind of work, or where. */
  kicker: string
  title: string
  /** One line on the card. */
  desc: string
  /** A short paragraph in the pop-up. */
  about: string
  points: string[]
  /** Short labels for tools or topics. */
  tags: string[]
  Icon: Icon
  logos?: Skill[]
  images?: { src: string; alt: string }[]
  link?: { label: string; href: string }
}

export const projects: Project[] = [
  {
    id: 'pos',
    cat: 'software',
    kicker: 'Android app',
    title: 'Bossing POS',
    desc: 'An offline point of sale for Bossing Inasal x Blended Cup, from first tap to printed receipt.',
    about:
      'A point-of-sale app for two food businesses that share one counter. It runs on Android phones and tablets, works without internet, and keeps every record on the device.',
    points: [
      'Takes orders from both menus on one receipt, with sizes, add-ons, preorders and change.',
      'Prints a Customer Copy, then a Merchant Copy, on 58 mm and 80 mm Bluetooth receipt printers.',
      'Unfinished orders stay in view with the minutes waiting, so none are forgotten while serving the next customer.',
      'Staff sign in with their own PIN. Voids need a manager PIN, each one is logged, and new items can go on the same receipt.',
      'Every sale updates stock, the cash drawer and the reports, which export to Excel.',
      'Each drink has an animated recipe by size, and every sale takes its ingredients out of stock by the mL or gram.',
      'Batches of tea and pearls can be any size: the ingredients and steps adjust, and the app shows how long each stays good.',
      'Comes with a printable user guide for cashiers and managers.',
    ],
    tags: ['Coded with AI', 'Flutter', 'Dart', 'SQLite', 'Bluetooth printing', 'Excel export'],
    Icon: Storefront,
    images: [
      { src: '/shots/pos/order.webp', alt: 'New Order screen with two unfinished orders on top, the food menu and the current order' },
      { src: '/shots/pos/drink.webp', alt: 'Choosing the size and add-ons of a drink' },
      { src: '/shots/pos/making.webp', alt: 'Animated recipe filling a cup step by step, with sample amounts' },
      { src: '/shots/pos/checkout.webp', alt: 'Checkout screen working out the change' },
      { src: '/shots/pos/receipt.webp', alt: 'Finished order with its receipt and the Print receipt button' },
      { src: '/shots/pos/inventory.webp', alt: 'Inventory table with item codes, pack sizes, costs and low-stock labels' },
    ],
  },
  {
    id: 'keystage',
    cat: 'software',
    kicker: 'iPad app',
    title: 'KeyStage',
    desc: 'Plug a piano into an iPad and play it through new sounds, pads and beats.',
    about:
      'An iPad app for playing a digital piano live. Connect the piano with a MIDI cable, choose a sound, and play ambient pads and drums from the same screen. Delay, reverb and an arpeggio are built in.',
    points: [
      'Comes with more than 150 sounds and opens any SoundFont (.sf2) file.',
      'Four sounds can play at once, each with its own fader and octave.',
      'Four presets keep whole setups of sounds, effects and beats one tap apart.',
      'Ambient pads in all 12 keys keep changing by themselves: notes swell, fade and drift in while the tone moves.',
      'An arpeggio locks to the beat, with six patterns and four rhythms. The Pulse rhythm copies the timing and accents of a real keyboard, measured from a recording.',
      'Beats can be built on a 16-step grid, or started from a ready-made groove, then tuned up or down by up to an octave.',
      'Records short sounds with the microphone and turns them into pads for the beat.',
      'Audio buffer can go as low as 64 frames to keep the delay between key and sound short.',
      'Mixer-style faders, green lights on everything that is switched on, and light and dark modes for bright rooms and dim stages.',
    ],
    tags: ['Coded with AI', 'Swift', 'SwiftUI', 'AVAudioEngine', 'Core MIDI', 'SoundFont'],
    Icon: PianoKeys,
    images: [
      { src: '/shots/keystage/play.webp', alt: 'Play screen with a live ambient pad, a beat playing, drum pads and green status lights' },
      { src: '/shots/keystage/dark.webp', alt: 'The same Play screen in dark mode' },
      { src: '/shots/keystage/effects.webp', alt: 'Effects screen with delay, reverb and the arpeggio set to the Pulse rhythm' },
      { src: '/shots/keystage/steps.webp', alt: 'Step grid with a beat made of drums and recorded sounds' },
      { src: '/shots/keystage/record.webp', alt: 'Naming a newly recorded sound before saving it to a pad' },
      { src: '/shots/keystage/sounds.webp', alt: 'Sound library grouped by collection, with categories on the side' },
    ],
  },
  {
    id: 'clipjar',
    cat: 'software',
    kicker: 'Windows app',
    title: 'ClipJar',
    desc: 'Save videos and convert media files on your own PC, with a jar that fills as they finish.',
    about:
      'A Windows desktop app that downloads videos and converts video and audio files. Conversions run on the PC itself, so they work without internet and the original files stay unchanged.',
    points: [
      'Runs several downloads side by side, from single links or a whole playlist.',
      'Converts to 12 formats, including MP4, MKV, WebM, GIF, MP3, WAV and FLAC.',
      'A tracker counts downloads, conversions, items done today and total size.',
      'A searchable history opens finished files or shows them in their folder.',
      'Errors are explained in plain words, with a button to try again.',
      'Light and dark modes that follow Windows or stay as you set them.',
    ],
    tags: ['Coded with AI', 'Electron', 'JavaScript', 'Node.js', 'FFmpeg', 'yt-dlp'],
    Icon: FilmStrip,
    logos: [skills.html, skills.css, skills.js],
    images: [
      { src: '/shots/clipjar/download.webp', alt: 'Download screen with three videos in progress and two finished' },
      { src: '/shots/clipjar/dark.webp', alt: 'The Download screen in dark mode' },
      { src: '/shots/clipjar/convert.webp', alt: 'Convert screen with finished and running conversions' },
      { src: '/shots/clipjar/history.webp', alt: 'History of finished downloads and conversions' },
    ],
  },
  {
    id: 'textjar',
    cat: 'software',
    kicker: 'iPhone and Windows',
    title: 'TextJar',
    desc: 'Photograph a page on an iPhone and get a Word, PDF or Excel file on the PC.',
    about:
      'A Windows app with a matching page for the iPhone Home Screen. A photo goes to the PC over the home Wi-Fi, where the text is read and saved as a document. Nothing is sent to an online service.',
    points: [
      'Builds a real table from rows and columns, even when the picture has no table lines.',
      'Takes a new photo with the iPhone camera, or uses ones already saved.',
      'Flattens pages photographed at an angle, so rows line up before the table is worked out.',
      'Warns when a photo is blurry and highlights words that were hard to read.',
      'In Excel, amounts become numbers, while codes and phone numbers stay as text.',
      'Any word or cell can be corrected, and a table can be switched to plain text and back.',
      'Several photos can go into one file, with a page or sheet for each.',
      'The iPhone connects by scanning a QR code, and a new code disconnects old phones.',
    ],
    tags: ['Coded with AI', 'Electron', 'JavaScript', 'Node.js', 'PaddleOCR', 'ONNX Runtime'],
    Icon: Scan,
    logos: [skills.html, skills.css, skills.js],
    images: [
      { src: '/shots/textjar/phone.webp', alt: 'Sample stock count without table lines, beside the table TextJar made from it on a phone screen' },
      { src: '/shots/textjar/result.webp', alt: 'PC window with the finished table ready to check and correct' },
      { src: '/shots/textjar/send.webp', alt: 'Phone screens for taking or choosing photos and for checking the result' },
      { src: '/shots/textjar/dark.webp', alt: 'PC window in dark mode with the QR code that connects an iPhone' },
    ],
  },
  {
    id: 'portfolio',
    cat: 'software',
    kicker: 'Website',
    title: 'This portfolio',
    desc: 'The site you are on: one home for my teaching, research and app projects.',
    about:
      'A personal site that brings my classroom work and my app projects together. It is built on the Brewed Ops portfolio template, with the pages reshaped around teaching.',
    points: [
      'Separate layouts for computers and phones, in light and dark themes.',
      'Text size, contrast and motion settings for visitors who need them.',
      'New projects are added in one file and show up across the site.',
    ],
    tags: ['Coded with AI', 'React', 'TypeScript', 'Vite', 'CSS'],
    Icon: Browser,
    logos: [skills.html, skills.css, skills.js],
    images: [
      { src: '/shots/portfolio/home.webp', alt: 'Home page of this portfolio, light theme' },
      { src: '/shots/portfolio/experience.webp', alt: 'Experience page of this portfolio, dark theme' },
    ],
  },
  {
    id: 'arduino',
    cat: 'stem',
    kicker: 'Tanza National Trade School',
    title: 'Arduino in the lab',
    desc: 'Student investigations built around microcontrollers.',
    about:
      'Laboratory investigations and experimental research with Senior High School students, including projects that use Arduino and other microcontrollers.',
    points: [
      'Facilitated hands-on laboratory work and experimental research.',
      'Guided projects using Arduino and microcontroller applications.',
      "Built students' practical skills through inquiry-based learning.",
    ],
    tags: ['Arduino', 'C/C++', 'Lab work', 'Inquiry'],
    Icon: Cpu,
    logos: [skills.arduino, skills.cpp],
  },
  {
    id: 'stemazing',
    cat: 'stem',
    kicker: 'Festival of Talents',
    title: 'STEMAZING coaching',
    desc: 'Preparing students for division and regional STEM contests.',
    about:
      'Coaching and mentoring for students who compete in STEM, science and research events, including the STEMAZING category of the Festival of Talents.',
    points: [
      'Winning Coach Finalist, STEMAZING (Secondary), Division Festival of Talents, December 11, 2025.',
      'Trainer and assessor at the division cliniquing for Regional Festival of Talents qualifiers, February 10 to 14, 2025.',
      'Saw more students take part and do well in academic and scientific events.',
    ],
    tags: ['Coaching', 'STEMAZING', 'Assessment'],
    Icon: Trophy,
  },
  {
    id: 'research',
    cat: 'teaching',
    kicker: 'Senior High School',
    title: 'Practical Research',
    desc: 'Taking students from a question to a finished paper.',
    about:
      'Practical Research instruction for Senior High School, aligned with DepEd curriculum standards, with mentoring for students who bring their studies to competitions.',
    points: [
      'Taught Practical Research and General Science courses.',
      'Works with the IMRAD format, APA 7th edition and data analysis in Jamovi.',
      'Helped put academic and research programs in place with other stakeholders at school.',
    ],
    tags: ['IMRAD', 'APA 7th', 'Jamovi'],
    Icon: MagnifyingGlass,
    logos: [skills.imrad, skills.apa, skills.jamovi],
  },
  {
    id: 'courseware',
    cat: 'teaching',
    kicker: 'Cavite State University',
    title: 'Engineering courses',
    desc: 'Syllabi and materials for three college subjects.',
    about:
      'Course syllabi and instructional materials for engineering and computing subjects, written and taught as Instructor I at Cavite State University in 2021.',
    points: [
      'Covered Discrete Mathematics, Programming Logic and Design, and Digital Signal Processing.',
      'Gave lectures and ran laboratory activities on complex technical topics.',
      'Tracked student performance and gave targeted feedback and support.',
    ],
    tags: ['Discrete Math', 'Programming logic', 'DSP'],
    Icon: ChalkboardTeacher,
  },
]

/** Every project screenshot, for the Home reel. */
export const projectShots = projects.flatMap((p) => (p.images ?? []).map((im) => im.src))
