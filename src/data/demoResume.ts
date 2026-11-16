// Canonical resume data shape used by the builder, preview, and PDF importer.
export type ResumeData = {
  basics: {
    name: string;
    objective: string;
    email: string;
    phone: string;
    website: string;
    location: string;
  };
  experience: { company: string; position: string; date: string; description: string }[];
  education: { school: string; degree: string; date: string; gpa: string }[];
  skills: string[];
  settings: { color: string };
};

/** A truly blank resume, used by the "Clear / start fresh" action. */
export const emptyResume: ResumeData = {
  basics: { name: '', objective: '', email: '', phone: '', website: '', location: '' },
  experience: [{ company: '', position: '', date: '', description: '' }],
  education: [{ school: '', degree: '', date: '', gpa: '' }],
  skills: [],
  settings: { color: '#000000' },
};

/**
 * Flagship professional demo resume.
 * Pre-loaded in the Resume Builder so visitors immediately see a polished,
 * recruiter-ready, ATS-optimized example (quantified impact, strong action
 * verbs, realistic metrics).
 */
export const demoResume: ResumeData = {
  basics: {
    name: 'Alex Morgan',
    objective:
      'Results-driven Senior Software Engineer with 8+ years of experience architecting scalable cloud-native applications and leading high-performing engineering teams. Proven track record of improving system performance, cutting infrastructure costs, and shipping reliable software used by millions.',
    email: 'alex.morgan@example.com',
    phone: '(415) 555-0182',
    website: 'linkedin.com/in/alexmorgan',
    location: 'San Francisco, CA',
  },
  experience: [
    {
      company: 'Northwind Cloud',
      position: 'Senior Software Engineer',
      date: 'Mar 2021 - Present',
      description:
        '- Architected a multi-tenant SaaS platform on AWS serving 1.5M+ monthly active users with 99.95% uptime.\n- Led a monolith-to-microservices migration, reducing deployment time by 68% and cutting infrastructure costs by $240K annually.\n- Optimized React frontends and Node.js APIs, improving Core Web Vitals by 35% and lifting conversion 12%.\n- Mentored six engineers and set code review standards that cut production incidents by 40%.',
    },
    {
      company: 'Bluepeak Systems',
      position: 'Software Engineer',
      date: 'Jun 2017 - Feb 2021',
      description:
        '- Built and maintained REST and GraphQL APIs in TypeScript handling 40M+ requests per day.\n- Reduced database query latency by 45% through indexing and query optimization in PostgreSQL.\n- Designed an event-driven notification pipeline with Kafka that increased user engagement by 22%.',
    },
    {
      company: 'StartupForge',
      position: 'Junior Developer',
      date: 'Aug 2015 - May 2017',
      description:
        '- Developed responsive web applications with React, Redux, and SCSS across 12+ client projects.\n- Automated QA workflows, reducing regression testing from 3 days to 4 hours.',
    },
  ],
  education: [
    {
      school: 'University of California, Berkeley',
      degree: 'B.S. Computer Science',
      date: 'May 2015',
      gpa: '3.8',
    },
  ],
  skills: [
    'TypeScript',
    'JavaScript',
    'React',
    'Next.js',
    'Node.js',
    'Python',
    'AWS',
    'Docker',
    'Kubernetes',
    'PostgreSQL',
    'GraphQL',
    'CI/CD',
    'Microservices',
    'System Design',
    'Agile',
  ],
  settings: { color: '#000000' },
};
