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

/** A client engagement inside one employment, each with its own function. */
export interface ExperienceEngagement {
  id: string;
  client: string;
  logo?: string;
  /** Marks the engagement that is active now. */
  current?: boolean;
  role: I18nText;
  highlights: I18nList;
  stack: string[];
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
  /** When set, the job is shown as separate client topics instead of one bullet list. */
  engagements?: ExperienceEngagement[];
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

const experience: ExperienceItem[] = [
    {
      id: 'sysmap',
      company: 'SysMap Solutions',
      logos: ['img/sysmap.png'],
      role: {
        pt: 'Engenheiro de Software — Backend Java',
        en: 'Software Engineer — Java Backend',
      },
      start: '2022-08',
      end: null,
      location: { pt: 'Remoto', en: 'Remote' },
      summary: {
        pt: 'Engenheiro de software na SysMap, em telecomunicações, com atuações distintas na Vivo e na Claro.',
        en: 'Software engineer at SysMap in telecommunications, with distinct work at Vivo and at Claro.',
      },
      highlights: { pt: [], en: [] },
      stack: ['Java 21', 'Spring Boot', 'Maven', 'Azure DevOps', 'Git'],
      engagements: [
        {
          id: 'vivo',
          client: 'Vivo',
          logo: 'img/vivo.png',
          current: true,
          role: {
            pt: 'Microsserviços Java e entrega corporativa',
            en: 'Java microservices and enterprise delivery',
          },
          highlights: {
            pt: [
              'Desenvolvo e mantenho microsserviços em Java 21 e Spring Boot para fluxos de gestão de serviços de telecomunicações, incluindo serviços de gestão de squads no ambiente HÉRCULES.',
              'Analiso requisitos de negócio, contratos de serviço e o comportamento das integrações para implementar mudanças de backend sustentáveis em aplicações corporativas.',
              'Trabalho com parent POMs do Maven, dependências corporativas, configuração de repositório, Git e Azure DevOps, e investigo falhas de build e de resolução de dependências.',
              'Colaboro com engenharia e QA no planejamento da implementação, code review, testes, investigação de defeitos e entrega.',
            ],
            en: [
              'Develop and maintain Java 21 and Spring Boot microservices for telecommunications service-management workflows, including squad-management services within the HÉRCULES environment.',
              'Analyze business requirements, service contracts and integration behavior to implement maintainable backend changes across enterprise applications.',
              'Work with Maven parent POMs, enterprise dependencies, repository configuration, Git and Azure DevOps; troubleshoot build and dependency-resolution issues.',
              'Collaborate with engineering and QA teams on implementation planning, peer reviews, testing, defect investigation and delivery.',
            ],
          },
          stack: ['Java 21', 'Spring Boot', 'Maven', 'Azure DevOps', 'Git'],
        },
        {
          id: 'claro',
          client: 'Claro',
          logo: 'img/claro.png',
          role: {
            pt: 'BFF do Digital Flex, CRM e integrações corporativas',
            en: 'Digital Flex BFF, CRM and enterprise integrations',
          },
          highlights: {
            pt: [
              'Desenvolvi e mantive microsserviços Java/Spring Boot e serviços Backend for Frontend (BFF) para o CRM e os fluxos digitais de cliente do Claro Flex.',
              'Implementei integrações de API REST com OpenFeign e Apache Camel, tratando contratos downstream, mapeamento de request e response, validação e regras de negócio.',
              'Contribuí com serviços internos de autorização OAuth e integrações de dados de consumo de internet, voz e SMS.',
              'Investiguei problemas de persistência com Hibernate/JPA e SQL envolvendo sintaxe de query, binding de parâmetros, transformações de data e consistência dos dados.',
              'Desenvolvi a geração de PDF de contrato com Thymeleaf e Flying Saucer/iTextRenderer, com conteúdo dinâmico, imagens, cabeçalhos e paginação.',
              'Apoiei troubleshooting, testes automatizados, code reviews e correções de produção nos ambientes de desenvolvimento e homologação.',
            ],
            en: [
              'Developed and maintained Java/Spring Boot microservices and Backend for Frontend (BFF) services supporting CRM and Claro Flex digital customer workflows.',
              'Implemented REST API integrations with OpenFeign and Apache Camel, handling downstream service contracts, request/response mappings, validation and business rules.',
              'Contributed to internal OAuth authorization services and integrations supporting internet, voice and SMS consumption data.',
              'Investigated Hibernate/JPA and SQL persistence issues involving query syntax, parameter binding, date transformations and data consistency.',
              'Developed contract PDF generation using Thymeleaf and Flying Saucer/iTextRenderer, including dynamic content, image resources, headers and pagination.',
              'Supported application troubleshooting, automated testing, code reviews and production fixes across development and staging environments.',
            ],
          },
          stack: [
            'Java',
            'Spring Boot',
            'OpenFeign',
            'Apache Camel',
            'Hibernate/JPA',
            'OAuth',
            'Thymeleaf',
          ],
        },
      ],
    },
    {
      id: 'zflow',
      company: 'zFlow',
      logos: ['img/zflow.png'],
      role: { pt: 'Desenvolvedor Backend', en: 'Backend Developer' },
      start: '2021-05',
      end: '2022-07',
      location: { pt: 'São Paulo, Brasil', en: 'São Paulo, Brazil' },
      summary: {
        pt: 'APIs REST em Java/Spring para financiamento automotivo e integrações com terceiros, com persistência em MongoDB, Apache Camel, Docker e AWS CodeBuild.',
        en: 'Java/Spring REST APIs for automotive financing and third-party integrations, with MongoDB persistence, Apache Camel, Docker and AWS CodeBuild.',
      },
      highlights: {
        pt: [
          'Desenhei e mantive APIs REST em Java/Spring para fluxos de financiamento automotivo e integrações com terceiros, implementando a lógica de negócio no backend e a persistência em MongoDB.',
          'Usei Apache Camel para integração entre serviços e mantive ambientes Docker e pipelines no AWS CodeBuild para builds e entregas reproduzíveis.',
        ],
        en: [
          'Designed and maintained Java/Spring REST APIs for automotive financing workflows and third-party integrations, implementing backend business logic and MongoDB persistence.',
          'Used Apache Camel for service-to-service integration and maintained Docker environments and AWS CodeBuild pipelines for repeatable builds and delivery.',
        ],
      },
      stack: ['Java', 'Spring', 'REST APIs', 'MongoDB', 'Apache Camel', 'Docker', 'AWS CodeBuild'],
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
        pt: 'Microsserviços Java/Spring e APIs REST para serviços de negócio e integrações corporativas, com frontend em React e ambientes na AWS.',
        en: 'Java/Spring microservices and REST APIs for business services and enterprise integrations, with a React frontend and AWS-hosted environments.',
      },
      highlights: {
        pt: [
          'Desenvolvi microsserviços Java/Spring e APIs REST para serviços de negócio e integrações entre aplicações corporativas.',
          'Implementei funcionalidades de frontend em React integradas às APIs de backend e apoiei ambientes hospedados na AWS, testes, code reviews e a entrega ágil.',
        ],
        en: [
          'Developed Java/Spring microservices and REST APIs for business services and enterprise application integrations.',
          'Implemented React frontend features integrated with backend APIs; supported AWS-hosted environments, testing, code reviews and Agile delivery.',
        ],
      },
      stack: ['Java', 'Spring', 'REST APIs', 'React', 'AWS', 'Microservices'],
    },
    {
      id: 'visualmix',
      company: 'Visual Mix',
      logos: ['img/visualmix.png'],
      role: { pt: 'Desenvolvedor Backend', en: 'Backend Developer' },
      start: '2018-08',
      end: '2020-02',
      location: { pt: 'São Paulo, Brasil', en: 'São Paulo, Brazil' },
      summary: {
        pt: 'Serviços backend em Java e integrações REST ligando aplicações legadas em VB6 a componentes corporativos modernos, com Oracle, PostgreSQL e SQL Server.',
        en: 'Java backend services and REST integrations connecting legacy VB6 applications to modern enterprise components, across Oracle, PostgreSQL and SQL Server.',
      },
      highlights: {
        pt: [
          'Desenvolvi serviços backend em Java e integrações REST conectando aplicações legadas em VB6 a componentes corporativos modernos.',
          'Implementei acesso a dados SQL e lógica de integração em Oracle, PostgreSQL e SQL Server, traduzindo requisitos do cliente em soluções técnicas.',
        ],
        en: [
          'Developed Java backend services and REST integrations connecting legacy VB6 applications with modern enterprise components.',
          'Implemented SQL data access and integration logic across Oracle, PostgreSQL and SQL Server; translated customer requirements into technical solutions.',
        ],
      },
      stack: ['Java', 'VB6', 'REST APIs', 'Oracle', 'PostgreSQL', 'SQL Server'],
    },
];

export const profile = {
  name: 'Lucas Paglia',
  initials: 'LP',
  headline: {
    pt: 'Engenheiro Backend Java Sênior',
    en: 'Senior Java Backend Engineer',
  } satisfies I18nText,
  tagline: {
    pt: 'Telecom e serviços financeiros',
    en: 'Telecom and financial services',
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
    pt: `Engenheiro de Software Sênior com mais de ${careerYears} anos de experiência no desenvolvimento de aplicações backend corporativas, APIs REST, microsserviços e integrações distribuídas. Forte atuação em Java 8–21, incluindo Java 17 e desenvolvimento atual com Java 21, Spring Boot, bancos relacionais e NoSQL, AWS e aplicações em containers. Experiência técnica com frameworks de IA agêntica, integração de LLMs e serviços de AI/ML. Atuação em telecomunicações e serviços financeiros, do desenho da solução e da implementação a testes, CI/CD e suporte em produção.`,
    en: `Senior Software Engineer with ${careerYears}+ years of experience developing enterprise backend applications, REST APIs, microservices and distributed integrations. Strong background in Java 8–21, including Java 17 and current development with Java 21, Spring Boot, relational and NoSQL databases, AWS and containerized applications. Technical experience with agentic AI frameworks, LLM integration and AI/ML services. Experienced in telecommunications and financial services, from solution design and implementation to testing, CI/CD and production support.`,
  } satisfies I18nText,

  stats: [
    {
      value: `${careerYears}+`,
      label: { pt: 'anos de experiência', en: 'years of experience' },
    },
    {
      value: 'Vivo · Claro',
      label: { pt: 'telecom em produção', en: 'telecom in production' },
    },
    {
      value: 'Java 21',
      label: { pt: 'Java atual em produção', en: 'current production Java' },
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

  experience,

  education: [
    {
      id: 'tamwood',
      institution: 'Tamwood Careers College',
      logo: 'img/tamwood.png',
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
      logo: 'img/fatec.png',
      degree: { pt: 'Graduação tecnológica', en: 'Technology Degree' },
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
      id: 'production',
      label: { pt: 'Em produção', en: 'In production' },
      icon: 'fa-solid fa-server',
      blurb: {
        pt: 'O que sustenta os serviços na Vivo, na Claro, na Quod, na zFlow e na Visual Mix.',
        en: 'What runs the services at Vivo, Claro, Quod, zFlow and Visual Mix.',
      },
      items: [
        { name: 'Java 21', logo: 'img/java.png' },
        { name: 'Spring Boot', logo: 'img/spring-boot.png' },
        { name: 'REST APIs', icon: 'fa-solid fa-plug' },
        { name: 'Hibernate/JPA', icon: 'fa-solid fa-layer-group' },
        { name: 'OpenFeign', icon: 'fa-solid fa-share-nodes' },
        { name: 'Apache Camel', icon: 'fa-solid fa-route' },
        { name: 'PostgreSQL', logo: 'img/postgres.png' },
        { name: 'Oracle', logo: 'img/oracle.png' },
        { name: 'MongoDB', logo: 'img/mongo.png' },
        { name: 'AWS', logo: 'img/aws.png' },
        { name: 'Docker', logo: 'img/docker.webp' },
        { name: 'Azure DevOps', icon: 'fa-solid fa-infinity' },
      ],
    },
    {
      id: 'delivery',
      label: { pt: 'Também na entrega', en: 'Also in delivery' },
      icon: 'fa-solid fa-boxes-stacked',
      blurb: {
        pt: 'Build, outros bancos e a tela, quando o produto pede.',
        en: 'Build, other databases, and the screen, when the product needs them.',
      },
      items: [
        { name: 'Maven', icon: 'fa-solid fa-feather' },
        { name: 'React', icon: 'fa-brands fa-react' },
        { name: 'SQL Server', logo: 'img/sqlserverm.png' },
        { name: 'MySQL', logo: 'img/mysql.png' },
      ],
    },
    {
      id: 'llm',
      label: { pt: 'Integração com LLMs', en: 'LLM integration' },
      icon: 'fa-solid fa-robot',
      blurb: {
        pt: 'Experiência de integração no backend. Não é o sistema em produção nas teles.',
        en: 'Integration experience on the backend. Not the system in production at the telecoms.',
      },
      items: [
        { name: 'Spring AI', icon: 'fa-solid fa-leaf' },
        { name: 'LangChain4j', icon: 'fa-solid fa-link' },
        { name: 'OpenAI API', icon: 'fa-solid fa-comments' },
        { name: 'Amazon Bedrock', icon: 'fa-solid fa-cube' },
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
        pt: 'Proficiência profissional',
        en: 'Professional working proficiency',
      },
    },
  ],
};
