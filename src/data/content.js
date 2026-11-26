// Single source of truth for everything the portfolio says about me.
// Keep this honest: only facts I can stand behind.

export const SITE = {
  name: 'SYED ABBAS KHAN',
  role: 'AI STUDENT. BUILDER. FUTURE AI ENGINEER.',
  intro:
    "I'm a BS Artificial Intelligence student interested in machine learning, software development, and building practical AI applications. I enjoy exploring ideas, experimenting with technologies, and turning concepts into working projects.",
  availability: 'Open to AI internships and learning opportunities.',
}

const pretty = (href) => href.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')

const GITHUB = 'https://github.com/syedabbaskhan'
const LINKEDIN = 'https://www.linkedin.com/in/syed-abbas-khan-2b29492b6/'

export const LINKS = {
  github: { label: 'GitHub', href: GITHUB, display: pretty(GITHUB) },
  linkedin: { label: 'LinkedIn', href: LINKEDIN, display: pretty(LINKEDIN) },
}

export const NAV = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
]

export const ABOUT = {
  lead: "I'm currently pursuing a Bachelor's degree in Artificial Intelligence at Shifa Tameer-e-Millat University, Islamabad.",
  interests:
    'My interests include machine learning, Python development, computer vision, and practical AI applications.',
  learning:
    'I learn by building projects, experimenting with technologies, and understanding how software systems work.',
}

export const PROJECTS = [
  {
    id: 'insaaf-ai',
    title: 'Insaaf AI',
    category: 'AI / Legal Technology',
    description: [
      'Insaaf AI is a Pakistan focused legal assistance prototype designed to make basic legal information more accessible.',
      'The project explores features such as legal chat, FIR drafting support, and court guidance.',
    ],
    note: 'Prototype. General legal information only, not legal advice.',
    tech: ['Python', 'FastAPI', 'React', 'AI integration'],
    repo: 'https://github.com/syedabbaskhan/insaaf-ai-demo',
    layout: 'half',
    visual: {
      type: 'image',
      src: '/insaaf-preview.png',
      width: 1023,
      height: 543,
      alt: 'Screenshot of the Insaaf AI home page',
      caption: 'UI preview',
      position: 'left top',
    },
  },
  {
    id: 'evidencechain-ai',
    title: 'EvidenceChain AI',
    category: 'AI / Computer Vision / Digital Evidence',
    description: [
      'EvidenceChain AI is a prototype for examining digital images and maintaining basic evidence records.',
      'It explores image Error Level Analysis (ELA), EXIF metadata inspection, SHA256 hashing, evidence custody records, and PDF report generation.',
    ],
    note: 'Prototype. Not a certified forensic system.',
    tech: ['Python', 'FastAPI', 'OpenCV', 'Pillow', 'ReportLab'],
    repo: null,
    layout: 'half',
    visual: {
      type: 'diagram',
      caption: 'Conceptual illustration, not a screenshot',
    },
  },
  {
    id: 'netpulse',
    title: 'NetPulse',
    category: 'Software Project',
    description: ['NetPulse is one of my software projects. More details coming soon.'],
    note: null,
    tech: [],
    repo: 'https://github.com/syedabbaskhan/netpulse',
    layout: 'wide',
    visual: {
      type: 'image',
      src: '/netpulse-preview.png',
      width: 1600,
      height: 729,
      alt: 'Screenshot of the NetPulse dashboard',
      caption: 'UI preview',
      position: 'left top',
    },
  },
]

export const SKILLS = [
  { title: 'Programming', items: ['Python'] },
  { title: 'AI and Data', items: ['Machine Learning Fundamentals', 'NumPy', 'Pandas'] },
  { title: 'Backend', items: ['FastAPI'] },
  { title: 'Frontend', items: ['React'] },
  { title: 'Computer Vision', items: ['OpenCV', 'Pillow'] },
  { title: 'Tools', items: ['Git', 'GitHub'] },
]

export const EDUCATION = {
  degree: 'BS Artificial Intelligence',
  school: 'Shifa Tameer-e-Millat University',
  place: 'Islamabad, Pakistan',
}

export const CONTACT = {
  heading: ['HAVE AN IDEA?', 'LET’S CONNECT.'],
  text: "I'm interested in AI projects, internship opportunities, and connecting with people working on useful technology.",
}
