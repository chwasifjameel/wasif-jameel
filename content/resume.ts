// All CV content lives here. Typos from the old site are fixed.

export type Role = {
  title: string;
  company: string;
  dates: string;
  bullets: string[];
  skills: string[];
};

export const roles: Role[] = [
  {
    title: 'Lead Software Engineer',
    company: 'PSYfiers',
    dates: 'Jan 2025 – present',
    bullets: [
      'Built Mission Team (missionteam.swiss), a collaboration platform with a custom video-conferencing tool that lets participants see each other, follow live task progress and run interactive group activities in one session.',
      'Engineered Mission Future (mission-future.com) on a distributed architecture of 20 micro applications, written in multiple languages and integrated into one cohesive platform.',
      'Overhauled the entire system for IBelieveinYou.ch, automating all manual workflows and resolving long-standing technical challenges.',
    ],
    skills: ['TypeScript', 'Next.js', 'Nest.js', 'Node.js', 'React', 'Python', 'PostgreSQL', 'AWS', 'Docker', 'Dokploy', 'Microservices'],
  },
  {
    title: 'Lead Software Engineer',
    company: 'BTLR',
    dates: 'Jan 2023 – Dec 2024',
    bullets: [
      'Researched and selected the core technology stack, lifting overall system performance metrics by 30%.',
      'Set coding standards for the team, cutting code errors by 15% and improving code efficiency by 20%.',
      'Built pipelines to automate deployments on EC2, S3, Elastic Beanstalk and Lambda, halving deployment time and raising deployment frequency by 30%.',
      'Scaled the applications to 1M+ users by moving from macro services to microservices.',
      'Revamped the coding infrastructure to move the existing system to a SaaS model, increasing user interest.',
      'Designed and shipped a public API plan so external developers could build on the platform, producing a 50% surge in third-party app connections.',
      'Automated onboarding, cutting time to full operation from 6 months to 1 week and reducing onboarding costs by 80%.',
    ],
    skills: ['React Native', 'React', 'Node.js', 'TypeScript', 'Python', 'MongoDB', 'PostgreSQL', 'Neo4j', 'Tailwind CSS', 'AWS', 'Docker', 'OpenAI'],
  },
  {
    title: 'Senior Full Stack Developer',
    company: 'Intermedia Marketing Group',
    dates: 'Feb 2018 – Nov 2022',
    bullets: [
      'Built and maintained web solutions that helped scale business revenue from $100K to over $1M.',
      'Implemented behavior, affiliate, retargeting and pixel-based tracking, growing website traffic by 40% and conversion rates by 15%.',
      'Shipped polished web applications to industry standards, improving customer engagement and satisfaction by 20%.',
      'Automated software testing, gaining 30% productivity and cutting manual testing time by 50%.',
    ],
    skills: ['React', 'Node.js', 'Gatsby', 'Next.js', 'TypeScript', 'JavaScript', 'Tailwind CSS', 'RedTrack', 'Google Analytics', 'Facebook Pixel'],
  },
  {
    title: 'Full Stack Developer',
    company: 'Crowdbotics',
    dates: 'Jul 2020 – Jan 2021',
    bullets: [
      'Automated build scripts for TestFlight and Android builds, reducing review time by 50%.',
      'Worked across business, design, backend and management teams to deliver both mobile apps to the App Store and Play Store on time.',
      'Introduced DevOps practices for stability and version control, reducing deployment errors by 75%.',
    ],
    skills: ['React Native', 'Node.js', 'React', 'Socket.io', 'Python', 'PubNub', 'Google Cloud Messaging', 'OAuth', 'Facebook SDK'],
  },
  {
    title: 'Software Engineer',
    company: 'CareCloud',
    dates: 'Jun 2018 – Nov 2018',
    bullets: [
      'Worked with senior leadership on the roadmap for the Telemedicine application, leading to a successful launch.',
      'Managed and reviewed 100+ pull requests to enforce code quality, reducing bugs by 15%.',
      'Connected cross-functional teams to deliver the Telemedicine application on time.',
    ],
    skills: ['Angular', 'Node.js', 'React', 'TypeScript', 'MySQL', 'CI/CD', 'Socket.io', 'Cron jobs'],
  },
  {
    title: 'Jr. Developer',
    company: 'Bitsol Technologies',
    dates: 'Jul 2015 – Sep 2015',
    bullets: [
      'Built a suite of small utility tools to streamline internal processes, improving efficiency by 20%.',
      'Picked up Python, JavaScript and SQL while contributing to internal projects.',
      "Worked with cross-functional teams to find logical tasks in the company's workflow and resolve complex challenges.",
    ],
    skills: ['Angular', 'Node.js', 'React', 'TypeScript', 'MySQL', 'Python', 'MongoDB'],
  },
  {
    title: 'Software Engineer',
    company: 'Self-employed (freelance)',
    dates: 'Jan 2016 – present',
    bullets: [
      'Led project planning and technology decisions for 70+ successful deployments, helping 20 startups reach market.',
      'Applied agile methods with React, Node.js, Next.js, TypeScript, AWS, Docker and CI/CD to hit deadlines and raise efficiency by 30%.',
      'Used a broad range of industry experience to improve communication and raise project collaboration by 15%.',
    ],
    skills: ['Angular', 'Node.js', 'React', 'React Native', 'Next.js', 'TypeScript', 'MySQL', 'Python', 'MongoDB', 'Docker', 'AWS', 'Heroku', 'Vercel'],
  },
];

export const education = {
  degree: 'BS Computer Science',
  school: 'COMSATS University',
  dates: 'Sept 2014 – Dec 2018',
  note: 'Courses in programming fundamentals, data structures, object-oriented programming and software development.',
};

export type ProjectKind = 'Web' | 'SaaS' | 'Mobile';

export type Project = {
  name: string;
  kind: ProjectKind;
  image: string;
  description: string;
  stack: string[];
};

export const projects: Project[] = [
  { name: 'Smart Tipz', kind: 'Web', image: '/smart-tipz-website.png', description: 'A social media platform where users post content and earn from it, with some services split out as Node.js microservices.', stack: ['Next.js', 'Node.js', 'Tailwind CSS', 'PostgreSQL'] },
  { name: 'LogRocket', kind: 'Web', image: '/logrocket.png', description: 'A statically generated Next.js site with an integrated blog backed by a CMS.', stack: ['Next.js', 'Tailwind CSS', 'CMS'] },
  { name: 'The Gulf Academy', kind: 'Web', image: '/gulf-academy-website.png', description: 'A marketplace where students pay to get answers from other students and teachers.', stack: ['React', 'Node.js', 'MongoDB', 'SCSS', 'Sockets'] },
  { name: 'Plural', kind: 'Web', image: '/plural.png', description: 'A statically generated Next.js site styled with Tailwind CSS.', stack: ['Next.js', 'Tailwind CSS'] },
  { name: 'Windswept Marketing', kind: 'SaaS', image: '/windswep-dashboard.png', description: 'A React and Node.js SaaS where vendors manage all employees and orders in one place, integrated with workbooks.', stack: ['React', 'Node.js'] },
  { name: 'U Save Services', kind: 'Web', image: '/usaveservices.png', description: 'A React and Gatsby site with template-based pages via gatsby-node and many marketing and tracking integrations.', stack: ['React', 'Gatsby'] },
  { name: 'Total Reviews', kind: 'SaaS', image: '/total-reviews.png', description: 'A SaaS that helps businesses manage negative reviews.', stack: ['React', 'Node.js', 'PostgreSQL'] },
  { name: 'Your Repair Experts', kind: 'Web', image: '/your-repair-experts-website.png', description: 'A React and Gatsby site with template-based pages and many marketing and tracking integrations.', stack: ['React', 'Gatsby'] },
  { name: '2Marketing', kind: 'Web', image: '/2marketing-website.png', description: 'A static React and Gatsby site with many small animations and SVGs.', stack: ['React', 'Gatsby', 'CSS'] },
  { name: 'Law on Demand', kind: 'Mobile', image: '/law-on-demand.png', description: 'A mobile app with chat, sockets and enhanced search, backed by a Node.js API.', stack: ['React Native', 'Node.js', 'MongoDB'] },
  { name: 'Vision Platform', kind: 'Mobile', image: '/vision-platform.png', description: 'A mobile app showing stats and usability reports for hardware systems, with IoT and real-time data.', stack: ['React Native', 'MongoDB', 'Sockets', 'IoT'] },
  { name: 'Yumani', kind: 'Mobile', image: '/yumani.png', description: 'A mobile app that lets students in Canada hand off tedious tasks and earn by doing small ones.', stack: ['React Native'] },
];

export const skillGroups: { group: string; items: string[] }[] = [
  { group: 'Frontend', items: ['React', 'Next.js', 'Gatsby', 'React Native', 'TypeScript', 'JavaScript', 'Tailwind CSS', 'Bootstrap', 'SCSS'] },
  { group: 'Backend', items: ['Node.js', 'Nest.js', 'Python', 'Socket.io', 'REST APIs', 'Microservices'] },
  { group: 'Databases', items: ['MongoDB', 'MySQL', 'PostgreSQL', 'Neo4j'] },
  { group: 'Cloud and DevOps', items: ['AWS (EC2, Lambda, Elastic Beanstalk, S3)', 'Docker', 'Dokploy', 'CI/CD', 'Heroku', 'Vercel', 'Git, GitHub, GitLab'] },
  { group: 'Testing', items: ['Jest', 'Cypress', 'Chai'] },
  { group: 'AI', items: ['OpenAI', 'GitHub Copilot'] },
];

export const testimonials = [
  { quote: 'This was a long-termed project with Wasif, we had a lot of meetings back and forth about the implementations and it all worked very well. Even with tight deadlines and meetings in the evening hours, Wasif was flexible and met all of our requirements.', name: 'Magnus Ejlskov', role: 'Creator of ejlskov.design' },
  { quote: "Simply put: Wasif is absolutely one of the best web developers I know. Without a doubt. He not only writes beautiful code, but he also does research, spends time understanding and editing where needed and is really communicative, and is updating me regularly. Just hire him and you'll agree!", name: 'Anna Rose', role: 'Crowdbotics' },
  { quote: 'Very satisfied with the end product and interaction! Will surely continue collaboration with Wasif and his professional team. One of the best providers I worked with.', name: 'Alfred Carmin', role: 'Owner of Alfred Carmin' },
  { quote: 'Wasif is very professional and knowledgeable. Understands tasks correctly and has great communication. I truly recommend him! Thank you.', name: 'Erkki Dreiak', role: 'Developer' },
  { quote: 'Once again, great work from Wasif. Mobile app completed from scratch within timelines. Wasif goes above and beyond for his clients!', name: 'Matthew Venter', role: 'My Smart Systems' },
  { quote: 'High quality delivery. On time. Reasonable price. A 5 star work. The outputs always exceed the expectations and he never disappointed me. It was a good decision to hire him for my projects.', name: 'Talal Alyamani', role: 'The Gulf Academy' },
];

export const videoTestimonials = [
  { id: 'JJIlOoLNDIM', title: 'Client video testimonial 1' },
  { id: '04U80oJT1iI', title: 'Client video testimonial 2' },
];
