import { I18nText } from '../data/profile';

/** Static interface copy, kept apart from the CV content in `profile.ts`. */
export const ui = {
  nav: {
    about: { pt: 'Sobre', en: 'About' },
    experience: { pt: 'Experiência', en: 'Experience' },
    education: { pt: 'Formação', en: 'Education' },
    skills: { pt: 'Habilidades', en: 'Skills' },
    contact: { pt: 'Contato', en: 'Contact' },
  },
  hero: {
    eyebrow: { pt: 'senior software engineer', en: 'senior software engineer' },
    intro: {
      pt: 'Projeto, construo e mantenho sistemas backend escaláveis e confiáveis — de APIs REST e GraphQL a microsserviços em produção na AWS.',
      en: 'I design, build and maintain scalable, reliable backend systems — from REST and GraphQL APIs to microservices running in production on AWS.',
    },
    ctaContact: { pt: 'Fale comigo', en: 'Get in touch' },
    ctaCv: { pt: 'Baixar CV', en: 'Download CV' },
    ctaWork: { pt: 'Ver experiência', en: 'View my work' },
    available: { pt: 'Disponível para projetos', en: 'Open to opportunities' },
  },
  sections: {
    about: { pt: 'Sobre mim', en: 'About me' },
    aboutLead: {
      pt: 'Quem está por trás do código',
      en: 'The person behind the code',
    },
    experience: { pt: 'Experiência', en: 'Experience' },
    experienceLead: {
      pt: 'Uma trajetória por telecom, bancos e fintechs de crédito',
      en: 'A path through telecom, banking and credit fintechs',
    },
    education: { pt: 'Formação', en: 'Education' },
    educationLead: {
      pt: 'Graduação, MBA e especialização internacional',
      en: 'Degree, MBA and international training',
    },
    skills: { pt: 'Habilidades', en: 'Skills' },
    skillsLead: {
      pt: 'As ferramentas que uso no dia a dia',
      en: 'The tools I work with every day',
    },
    contact: { pt: 'Contato', en: 'Contact' },
    contactLead: {
      pt: 'Vamos conversar sobre o seu próximo projeto',
      en: 'Let’s talk about your next project',
    },
  },
  labels: {
    present: { pt: 'Presente', en: 'Present' },
    years: { pt: 'anos de experiência', en: 'years of experience' },
    stack: { pt: 'Stack', en: 'Stack' },
    languages: { pt: 'Idiomas', en: 'Languages' },
    theme: { pt: 'Tema', en: 'Theme' },
    language: { pt: 'Idioma', en: 'Language' },
    via: { pt: 'via', en: 'via' },
    email: { pt: 'E-mail', en: 'Email' },
    phone: { pt: 'Telefone', en: 'Phone' },
    location: { pt: 'Localização', en: 'Location' },
    resume: { pt: 'Currículo em PDF', en: 'Resume as PDF' },
  },
  contact: {
    statement: {
      pt: 'Vamos construir algo juntos',
      en: 'Let’s build something together',
    },
    intro: {
      pt: 'Aberto a conversas sobre vagas, consultoria e projetos de arquitetura backend. Respondo mais rápido por e-mail ou LinkedIn.',
      en: 'Open to conversations about roles, consulting and backend architecture projects. Email or LinkedIn get the fastest reply.',
    },
    cta: {
      pt: 'Enviar e-mail',
      en: 'Send an email',
    },
  },
  themes: {
    terminal: { pt: 'Terminal', en: 'Terminal' },
    editorial: { pt: 'Editorial', en: 'Editorial' },
    glass: { pt: 'Glass', en: 'Glass' },
  },
  footer: {
    builtWith: {
      pt: 'Feito com Angular',
      en: 'Built with Angular',
    },
    rights: {
      pt: 'Todos os direitos reservados.',
      en: 'All rights reserved.',
    },
  },
} satisfies Record<string, Record<string, I18nText>>;
