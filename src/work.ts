import personal from '../contents/personal.json';

export const jobs = [
  {
    company: 'Iterative.ai',
    role: 'Software Engineer',
    work: 'Backend for Iterative Studio: GitLab integration, billing and the model registry.',
    details: 'I work remotely on the backend of Iterative Studio. My parts are the GitLab integration, billing and the model registry.',
    dates: '2021 to now',
  },
  {
    company: 'Johnson Care Group',
    role: 'Software Developer',
    work: 'Web applications that record and manage day-to-day work in care homes.',
    details:
      'I have done this alongside my other jobs since 2018, working in a team of three. We build and maintain the web applications that care homes use to record and manage each day. I also look after the servers, and introduced a SaaS system with backup jobs.',
    dates: '2018 to now',
  },
  {
    company: 'Leapfrog Technology',
    role: 'Software Engineer, then Senior Software Engineer',
    work: 'Backend and web development, then tech lead on a project with a team of 11 to 25.',
    details:
      'I joined in Kathmandu to work on Java backends and web components, and learned AWS along the way. In 2021 I was promoted to tech lead on a client project with a team of 11 to 25. I worked out what was feasible, defined the solutions, guided the team through them, and presented the project to the client.',
    dates: '2019 to 2021',
  },
];

export const openSource = [
  { title: 'Jira Terminal', note: 'Work with Jira from the command line, in Rust' },
  { title: 'Django Page Hits', note: 'Middleware that counts page views, in Python' },
  { title: 'Share Terminal', note: 'Share market information for Nepal in the terminal, in Rust' },
  { title: 'Document Generator', note: 'Makes documents from a template, in Java' },
  { title: 'Express User Model', note: 'A starting point for user accounts with Mongoose, in JavaScript' },
  { title: 'Cookiecutter Express', note: 'A project template for Express, in JavaScript' },
].map((project) => ({ ...project, url: personal.projects.find(({ title }) => title === project.title)?.link }));
