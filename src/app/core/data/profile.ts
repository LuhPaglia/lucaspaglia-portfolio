export type Lang = 'pt' | 'en';

/** A string that exists in both languages. */
export type I18nText = Record<Lang, string>;

/** A bullet list that exists in both languages. */
export type I18nList = Record<Lang, string[]>;

/** A technology badge. Falls back to a Font Awesome icon when there is no logo. */
export interface TechBadge {
  name: string;
  logo?: string;
  icon?: string;
}

export interface ExperienceItem {
  id: string;
  company: string;
  /** End client, when the role was through a consultancy. Remove to hide it. */
  client?: string;
  logos: string[];
  role: I18nText;
  start: string;
  /** `null` means the role is ongoing. */
  end: string | null;
  location: I18nText;
  summary: I18nText;
  highlights: I18nList;
  stack: string[];
}

export interface EducationItem {
  id: string;
  institution: string;
  logo: string;
  degree: I18nText;
  field: I18nText;
  period: string;
  location: I18nText;
}

export interface SkillGroup {
  id: string;
  label: I18nText;
  icon: string;
  blurb: I18nText;
  items: TechBadge[];
}

export interface StatItem {
  value: string;
  label: I18nText;
}

export interface SocialLink {
  id: string;
  label: string;
  handle: string;
  url: string;
  icon: string;
}

const CAREER_START_YEAR = 2018;

const careerYears = new Date().getFullYear() - CAREER_START_YEAR;

export const profile = {
  name: 'Lucas Paglia',
  initials: 'LP',
  headline: {
    pt: 'Engenheiro de Software Sênior',
    en: 'Senior Software Engineer',
  } satisfies I18nText,
  tagline: {
    pt: 'Backend Java · Spring Boot · Microsserviços · AWS',
    en: 'Backend Java · Spring Boot · Microservices · AWS',
  } satisfies I18nText,
  location: {
    pt: 'São Paulo, SP — Brasil',
    en: 'São Paulo, SP — Brazil',
  } satisfies I18nText,
  email: 'lucasgrisa@hotmail.com',
  phone: '+55 11 94951-0913',
  cvUrl: 'files/cv-lucas-paglia.pdf',
  avatar: 'img/avatar.png',

  years: careerYears,

  summary: {
    pt: `Engenheiro de Software Sênior especializado em backend, com mais de ${careerYears} anos de experiência projetando, construindo e mantendo sistemas escaláveis. Domínio de Java, Spring Boot, microsserviços, APIs REST e GraphQL, AWS e bancos SQL e NoSQL. Atuo na construção de serviços confiáveis, na otimização de aplicações e bancos de dados e em times ágeis e colaborativos, incluindo desenvolvimento assistido por IA com Cursor, Claude, ChatGPT e GitHub Copilot.`,
    en: `Senior Software Engineer specialized in backend development with ${careerYears}+ years of experience designing, building and maintaining scalable software systems. Strong expertise in Java, Spring Boot, microservices, REST and GraphQL APIs, AWS, and SQL and NoSQL databases. I build reliable backend services, optimize applications and databases, and work in collaborative Agile environments, including AI-assisted development with Cursor, Claude, ChatGPT and GitHub Copilot.`,
  } satisfies I18nText,

  stats: [
    {
      value: `${careerYears}+`,
      label: { pt: 'anos de experiência', en: 'years of experience' },
    },
    {
      value: '4',
      label: { pt: 'empresas e projetos', en: 'companies & projects' },
    },
    {
      value: '5',
      label: { pt: 'bancos de dados em produção', en: 'databases in production' },
    },
  ] satisfies StatItem[],

  socials: [
    {
      id: 'github',
      label: 'GitHub',
      handle: 'LuhPaglia',
      url: 'https://github.com/LuhPaglia',
      icon: 'fa-brands fa-github',
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      handle: 'lucas-paglia-grisa',
      url: 'https://www.linkedin.com/in/lucas-paglia-grisa/',
      icon: 'fa-brands fa-linkedin',
    },
    {
      id: 'email',
      label: 'E-mail',
      handle: 'lucasgrisa@hotmail.com',
      url: 'mailto:lucasgrisa@hotmail.com',
      icon: 'fa-solid fa-envelope',
    },
  ] satisfies SocialLink[],

  experience: [
    {
      id: 'sysmap',
      company: 'SysMap Solutions',
      client: 'Claro',
      logos: ['img/sysmap.png', 'img/claro.png'],
      role: { pt: 'Engenheiro de Software', en: 'Software Engineer' },
      start: '2022-08',
      end: null,
      location: { pt: 'Remoto', en: 'Remote' },
      summary: {
        pt: 'Projeto e mantenho aplicações backend em Java e Spring Boot que sustentam sistemas de produção escaláveis e confiáveis, com entrega contínua em time ágil.',
        en: 'I design and maintain backend applications in Java and Spring Boot that support scalable, reliable production systems, delivering continuously within an Agile team.',
      },
      highlights: {
        pt: [
          'Projeto e mantenho aplicações backend com Java e Spring Boot em sistemas de produção escaláveis.',
          'Desenvolvo e mantenho APIs REST e microsserviços.',
          'Colaboro com times ágeis no levantamento de requisitos, implementação, testes e entrega.',
          'Otimizo operações de banco de dados e componentes backend para melhorar performance e manutenibilidade.',
          'Sustento qualidade de código e práticas de entrega por meio de pipelines de CI/CD.',
        ],
        en: [
          'Design and maintain backend applications with Java and Spring Boot in scalable production systems.',
          'Develop and maintain REST APIs and microservices.',
          'Collaborate with Agile teams on requirements, implementation, testing and delivery.',
          'Optimize database operations and backend components to improve performance and maintainability.',
          'Support code quality and delivery practices through CI/CD pipelines.',
        ],
      },
      stack: ['Java', 'Spring Boot', 'AWS', 'SQL', 'REST APIs', 'Microservices', 'CI/CD'],
    },
    {
      id: 'zflow',
      company: 'zFlow',
      client: 'Itaú',
      logos: ['img/zflow.jpeg', 'img/itau.png'],
      role: { pt: 'Desenvolvedor Back End', en: 'Back End Developer' },
      start: '2021-05',
      end: '2022-07',
      location: { pt: 'São Paulo, Brasil', en: 'São Paulo, Brazil' },
      summary: {
        pt: 'Desenvolvi APIs de financiamento em Java e Spring, com integrações entre aplicações e processos de entrega automatizados.',
        en: 'Built financing APIs in Java and Spring, with application integrations and automated delivery processes.',
      },
      highlights: {
        pt: [
          'Desenvolvi APIs de financiamento no backend com Java e Spring.',
          'Construí e mantive APIs REST que suportavam integrações entre aplicações.',
          'Trabalhei com MongoDB para a gestão dos dados do backend.',
          'Mantive workflows no AWS CodeBuild e apoiei processos de entrega automatizada.',
          'Containerizei aplicações e fluxos de desenvolvimento com Docker.',
        ],
        en: [
          'Developed backend financing APIs using Java and Spring.',
          'Built and maintained REST APIs supporting application integrations.',
          'Worked with MongoDB for backend data management.',
          'Maintained AWS CodeBuild workflows and supported automated delivery processes.',
          'Containerized applications and development workflows using Docker.',
        ],
      },
      stack: ['Java', 'Spring', 'MongoDB', 'AWS', 'Docker', 'REST APIs'],
    },
    {
      id: 'quod',
      company: 'Quod',
      logos: ['img/quod.png'],
      role: { pt: 'Desenvolvedor Full Stack', en: 'Full Stack Developer' },
      start: '2020-03',
      end: '2021-05',
      location: { pt: 'São Paulo, Brasil', en: 'São Paulo, Brazil' },
      summary: {
        pt: 'Atuei em microsserviços backend de uma fintech de dados de crédito, também entregando funcionalidades de front end em React quando o produto exigia.',
        en: 'Worked on backend microservices for a credit data fintech, also delivering React front end features when the product required it.',
      },
      highlights: {
        pt: [
          'Desenvolvi microsserviços backend com Java e Spring.',
          'Mantive a infraestrutura AWS que sustentava os serviços da aplicação.',
          'Participei de code reviews e das atividades de entrega ágil.',
          'Desenvolvi funcionalidades de front end em React conforme a necessidade do produto.',
        ],
        en: [
          'Developed backend microservices using Java and Spring.',
          'Maintained AWS infrastructure supporting application services.',
          'Participated in code reviews and Agile delivery activities.',
          'Developed React-based front end features when required by the product.',
        ],
      },
      stack: ['Java', 'Spring', 'AWS', 'Microservices', 'React'],
    },
    {
      id: 'visualmix',
      company: 'Visual Mix',
      logos: ['img/visualmix.jpeg'],
      role: { pt: 'Desenvolvedor Back End', en: 'Back End Developer' },
      start: '2018-08',
      end: '2020-02',
      location: { pt: 'São Paulo, Brasil', en: 'São Paulo, Brazil' },
      summary: {
        pt: 'Desenvolvi integrações backend em Java e VB6, conectando sistemas externos ao CRM do cliente e falando diretamente com ele para alinhar requisitos.',
        en: 'Built backend integrations in Java and VB6, connecting external systems to the client’s CRM and speaking directly with them to align requirements.',
      },
      highlights: {
        pt: [
          'Desenvolvi integrações backend com Java e VB6.',
          'Criei e mantive APIs REST.',
          'Trabalhei com bancos Oracle, PostgreSQL e SQL Server.',
          'Implementei funcionalidades e integrações a partir dos requisitos de negócio.',
          'Conversei diretamente com clientes para esclarecer requisitos e apoiar a entrega.',
        ],
        en: [
          'Developed backend integrations using Java and VB6.',
          'Created and maintained REST APIs.',
          'Worked with Oracle, PostgreSQL and SQL Server databases.',
          'Implemented backend features and integrations based on business requirements.',
          'Communicated with clients to clarify requirements and support delivery.',
        ],
      },
      stack: ['Java', 'Spring', 'REST APIs', 'Oracle', 'PostgreSQL', 'SQL Server'],
    },
  ] satisfies ExperienceItem[],

  education: [
    {
      id: 'tamwood',
      institution: 'Tamwood Careers College',
      logo: 'img/tamwood.jpeg',
      degree: { pt: 'Certificado · Co-op', en: 'Certificate · Co-op' },
      field: { pt: 'Desenvolvimento Web', en: 'Web Development' },
      period: '2022 – 2023',
      location: { pt: 'Vancouver, Canadá', en: 'Vancouver, Canada' },
    },
    {
      id: 'usp',
      institution: 'Universidade de São Paulo',
      logo: 'img/usp.png',
      degree: { pt: 'MBA', en: 'MBA' },
      field: {
        pt: 'Data Science e Analytics',
        en: 'Data Science and Analytics',
      },
      period: '2021 – 2022',
      location: { pt: 'São Paulo, Brasil', en: 'São Paulo, Brazil' },
    },
    {
      id: 'fatec',
      institution: 'Fatec Carapicuíba',
      logo: 'img/fatec.jpeg',
      degree: { pt: 'Graduação', en: 'Degree' },
      field: {
        pt: 'Tecnologia em Jogos Digitais',
        en: 'Technology in Digital Games',
      },
      period: '2015 – 2019',
      location: { pt: 'Carapicuíba, Brasil', en: 'Carapicuíba, Brazil' },
    },
  ] satisfies EducationItem[],

  skills: [
    {
      id: 'backend',
      label: { pt: 'Back End', en: 'Back End' },
      icon: 'fa-solid fa-server',
      blurb: {
        pt: 'Onde passo a maior parte do tempo: APIs, microsserviços e performance.',
        en: 'Where I spend most of my time: APIs, microservices and performance.',
      },
      items: [
        { name: 'Java', logo: 'img/java.png' },
        { name: 'Spring Boot', logo: 'img/spring-boot.png' },
        { name: 'Spring WebFlux', logo: 'img/sprinfoficial.png' },
        { name: 'Hibernate', icon: 'fa-solid fa-layer-group' },
        { name: 'REST APIs', icon: 'fa-solid fa-plug' },
        { name: 'GraphQL', icon: 'fa-solid fa-circle-nodes' },
        { name: 'Microservices', icon: 'fa-solid fa-cubes' },
      ],
    },
    {
      id: 'database',
      label: { pt: 'Bancos de Dados', en: 'Databases' },
      icon: 'fa-solid fa-database',
      blurb: {
        pt: 'SQL e NoSQL, da modelagem à otimização de consultas.',
        en: 'SQL and NoSQL, from modelling to query tuning.',
      },
      items: [
        { name: 'MongoDB', logo: 'img/mongo.png' },
        { name: 'PostgreSQL', logo: 'img/postgres.png' },
        { name: 'MySQL', logo: 'img/mysql.png' },
        { name: 'Oracle', logo: 'img/oracle.png' },
        { name: 'SQL Server', logo: 'img/sqlserverm.png' },
      ],
    },
    {
      id: 'cloud',
      label: { pt: 'Cloud e DevOps', en: 'Cloud & DevOps' },
      icon: 'fa-solid fa-cloud',
      blurb: {
        pt: 'Containers, pipelines e infraestrutura para colocar tudo em produção.',
        en: 'Containers, pipelines and infrastructure to get everything to production.',
      },
      items: [
        { name: 'AWS', logo: 'img/aws.png' },
        { name: 'Docker', logo: 'img/docker.webp' },
        { name: 'CI/CD', icon: 'fa-solid fa-arrows-rotate' },
        { name: 'Git', logo: 'img/git.png' },
      ],
    },
    {
      id: 'ai',
      label: {
        pt: 'Desenvolvimento com IA',
        en: 'AI-Assisted Development',
      },
      icon: 'fa-solid fa-wand-magic-sparkles',
      blurb: {
        pt: 'Ferramentas de IA integradas ao fluxo de trabalho do dia a dia.',
        en: 'AI tooling wired into the day-to-day workflow.',
      },
      items: [
        { name: 'Cursor', icon: 'fa-solid fa-i-cursor' },
        { name: 'Claude', icon: 'fa-solid fa-brain' },
        { name: 'ChatGPT', icon: 'fa-solid fa-comments' },
        { name: 'GitHub Copilot', icon: 'fa-brands fa-github' },
      ],
    },
    {
      id: 'practices',
      label: {
        pt: 'Práticas de Desenvolvimento',
        en: 'Development Practices',
      },
      icon: 'fa-solid fa-compass-drafting',
      blurb: {
        pt: 'Como o trabalho acontece, não só com o que é feito.',
        en: 'How the work gets done, not just what it is built with.',
      },
      items: [
        { name: 'Code Reviews', icon: 'fa-solid fa-code-pull-request' },
        { name: 'Technical Design', icon: 'fa-solid fa-compass-drafting' },
        { name: 'Agile', icon: 'fa-solid fa-arrows-spin' },
        { name: 'Testing', icon: 'fa-solid fa-vial-circle-check' },
        { name: 'Documentation', icon: 'fa-solid fa-book' },
      ],
    },
  ] satisfies SkillGroup[],

  languages: [
    {
      name: { pt: 'Português', en: 'Portuguese' },
      level: { pt: 'Nativo', en: 'Native' },
    },
    {
      name: { pt: 'Inglês', en: 'English' },
      level: {
        pt: 'Profissional',
        en: 'Professional working proficiency',
      },
    },
  ],
};
