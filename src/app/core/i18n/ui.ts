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
    eyebrow: { pt: 'engenheiro backend java sênior', en: 'senior java backend engineer' },
    intro: {
      pt: 'Desenho, construo e mantenho sistemas backend escaláveis e confiáveis, de APIs REST e GraphQL a microsserviços em produção na AWS.',
      en: 'I design, build and maintain scalable, reliable backend systems, from REST and GraphQL APIs to microservices running in production on AWS.',
    },
    ctaContact: { pt: 'Fale comigo', en: 'Get in touch' },
    ctaCv: { pt: 'Baixar CV', en: 'Download CV' },
    ctaLinkedIn: { pt: 'LinkedIn', en: 'LinkedIn' },
    available: { pt: 'Aberto a vagas sênior', en: 'Open to senior roles' },
  },
  sections: {
    about: { pt: 'Sobre mim', en: 'About me' },
    aboutLead: {
      pt: 'Quem está por trás do código',
      en: 'The person behind the code',
    },
    experience: { pt: 'Experiência', en: 'Experience' },
    experienceLead: {
      pt: 'Telecomunicações e serviços financeiros, do desenho da solução à produção',
      en: 'Telecommunications and financial services, from solution design to production',
    },
    education: { pt: 'Formação', en: 'Education' },
    educationLead: {
      pt: 'MBA na USP, graduação e certificado internacional',
      en: 'USP MBA, a degree, and an international certificate',
    },
    skills: { pt: 'Habilidades', en: 'Skills' },
    skillsLead: {
      pt: 'O que está em produção, e o que eu discuto numa entrevista',
      en: 'What is in production, and what I will discuss in an interview',
    },
    contact: { pt: 'Contato', en: 'Contact' },
    contactLead: {
      pt: 'Vaga sênior de backend Java, remota a partir de São Paulo',
      en: 'Senior Java backend role, remote from São Paulo',
    },
  },
  labels: {
    present: { pt: 'Presente', en: 'Present' },
    current: { pt: 'Atual', en: 'Current' },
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
      pt: 'Vaga sênior de backend Java',
      en: 'Senior Java backend role',
    },
    intro: {
      pt: 'Busco uma vaga sênior de backend Java, remota a partir de São Paulo, CLT ou contrato. Respondo mais rápido por LinkedIn ou e-mail.',
      en: 'Looking for a senior Java backend role, remote from São Paulo, permanent or contract. LinkedIn or email gets the fastest reply.',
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
