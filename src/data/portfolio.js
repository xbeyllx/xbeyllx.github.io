// ✏️ Edit this file to make the portfolio yours.
// Everything on the site (name, bio, projects, skills, links) comes from here.

export const profile = {
  name: 'Minh Ngo',
  role: 'Research & Development Engineer',
  tagline: 'I build clean, fast, and accessible things for the web.',
  location: 'Tucson, Arizona 85747',
  email: 'minnercirc1@gmail.com',
  resumeUrl: '/resume.pdf',
  about: [
    "I'm a developer who enjoys turning ideas into working software. I like projects that sit at the intersection of good design and solid engineering.",
    "When I'm not coding, I'm usually hike and rock climb, and tinker with small modding projects. I also do marching band as a color guard member.",
  ],
  photos: [
    {
      src: '/profile/hiking1.jpg',
      alt: 'Me going on a hike',
    },
    {
      src: '/profile/hiking2.JPG',
      alt: 'Me at a pond',
    },
    {
      src: '/profile/colorguard1.JPG',
      alt: 'Me performing at a UofA wildcat walk',
    },
    {
      src: '/profile/colorguard2.JPG',
      alt: 'Me performing at a UofA football game',
    },
    {
      src: '/profile/studentID.JPEG',
      alt: 'Photo of me',
    }
  ],
};

export const socials = [
  { label: 'GitHub', url: 'https://github.com/xbeyllx' },
  { label: 'LinkedIn', url: 'https://www.linkedin.com/in/minh-duc-ngo' },
  { label: 'Email', url: 'mailto:minnercirc1@gmail.com' },
];

export const skills = [
  { group: 'Languages', items: ['JavaScript', 'Java', 'C++', 'Arduino', 'SQL', 'Python', 'HTML'] },
  { group: 'Frameworks', items: ['React', 'Node.js', 'Express', 'Vite'] },
  { group: 'Tools', items: ['Git', 'GitHub Actions', 'VS Code'] },
  { group: 'Databases', items: ['Firestore (NoSQL)', 'MongoDB', 'MySQL', 'PostgresQL']},
  { group: 'Management Skills', items: ['Agile/Scrum', 'Unit Testing', 'Modular Architecture', 'Version Control']},
  { group: 'API\'s', items: ['REST API Integration', 'FastAPI', 'Flask']}
];

// Add, remove or reorder projects here.
// `image` is optional: put a file in /public/projects/ and use '/projects/name.png'.
export const projects = [
  {
    title: 'CookFlow',
    description:
      'A mobile app providing cooking guidance to users, adding automatic cooking timers for convenience, and developing and online database for sharing recipes.',
    tags: ['TypeScript', 'UI Design (Mobile)'],
    liveUrl: null,
    repoUrl: 'https://github.com/xbeyllx/cookflow',
    image: '/projects/cookFlow.PNG',
    featured: true,
  },
  {
    title: 'Machine Learning Playground',
    description:
      'A machine learning website that provides an intuitive interface to play around with different learning models.',
    tags: ['Node.js', 'Vue', 'JavaScript', 'Machine Learning'],
    liveUrl: 'ml-playground.mngo1.workers.dev',
    repoUrl: 'https://github.com/xbeyllx/ml-playground',
    image: '/projects/mlPlayground.jpeg',
    featured: false,
  },
  {
    title: 'Monsoon Fantasy',
    description:
      'A web app game with 500+ playing users to compete for most accurate forecasts during the south-west monsoon season. ',
    tags: ['Python', 'JavaScript', 'Vue', 'Firebase', 'Unit Testing'],
    liveUrl: 'https://monsoonfantasy.arizona.edu/',
    image: 'projects/monsoonFantasy.jpeg',
    featured: false,
    status: 'In progress',
  },
];