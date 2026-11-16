// ✏️ Edit this file to make the portfolio yours.
// Everything on the site (name, bio, projects, skills, links) comes from here.

export const profile = {
  name: 'Your Name',
  role: 'Software Developer',
  tagline: 'I build clean, fast, and accessible things for the web.',
  location: 'Your City',
  email: 'you@example.com',
  resumeUrl: '', // e.g. '/resume.pdf' (put the file in /public)
  about: [
    "I'm a developer who enjoys turning ideas into working software. I like projects that sit at the intersection of good design and solid engineering.",
    "When I'm not coding, I'm usually learning something new, tinkering with side projects, or exploring the outdoors.",
  ],
};

export const socials = [
  { label: 'GitHub', url: 'https://github.com/your-username' },
  { label: 'LinkedIn', url: 'https://www.linkedin.com/in/your-profile' },
  { label: 'Email', url: 'mailto:you@example.com' },
];

export const skills = [
  { group: 'Languages', items: ['JavaScript', 'TypeScript', 'Python', 'HTML', 'CSS'] },
  { group: 'Frameworks', items: ['React', 'Node.js', 'Express', 'Vite'] },
  { group: 'Tools', items: ['Git', 'GitHub Actions', 'VS Code', 'Figma'] },
];

// Add, remove or reorder projects here.
// `image` is optional: put a file in /public/projects/ and use '/projects/name.png'.
export const projects = [
  {
    title: 'Project One',
    description:
      'A short description of what this project does, the problem it solves, and what you learned building it.',
    tags: ['React', 'CSS', 'API'],
    liveUrl: 'https://example.com',
    repoUrl: 'https://github.com/your-username/project-one',
    image: '',
    featured: true,
  },
  {
    title: 'Project Two',
    description:
      'Another project. Mention the interesting technical challenge and how you approached it.',
    tags: ['Node.js', 'Express', 'MongoDB'],
    liveUrl: '',
    repoUrl: 'https://github.com/your-username/project-two',
    image: '',
    featured: false,
  },
  {
    title: 'Project Three',
    description:
      'Something you are working on right now. It is fine to list in-progress work. Just say so!',
    tags: ['Python', 'Data'],
    liveUrl: '',
    repoUrl: '',
    image: '',
    featured: false,
    status: 'In progress',
  },
];
