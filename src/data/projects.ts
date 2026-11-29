import { screens } from './projectImages'

import type { Project } from '@/types/portfolio'

export const projects: Project[] = [
  {
    slug: 'grimoire',
    title: 'Mon vieux Grimoire',
    summary:
      ' Le projet Vieux Grimoire consiste à développer une API sécurisée permettant la gestion d’une plateforme de notation de livres. Ce projet a été réalisé dans le cadre de la formation Développeur Web chez OpenClassrooms. ',
    stack: [
      'Node.js',
      'Express.js',
      'MongoDB',
      'Mongoose',
      'JWT',
      'Multer',
      'Sharp',
      'bcrypt',
      'Git',
    ],
    images: screens('grimoire'),
    links: { demo: '', github: 'https://github.com/CorentinNOC/vieux-grimoire' },
  },
  {
    slug: 'kasa',
    title: 'Kasa',
    summary:
      'Le projet Kasa consiste à développer une application front-end pour une plateforme de location d’appartements entre particuliers. Ce projet a été réalisé dans le cadre de la formation Développeur Web chez OpenClassrooms.',
    stack: ['React', 'React Router', 'Javascript', 'HTML & SCSS', 'Node.js', 'Git'],
    images: screens('kasa'),
    links: {
      demo: 'https://corentinnoc.github.io/kasa/',
      github: 'https://github.com/CorentinNOC/kasa',
    },
  },
  {
    slug: 'optimistation',
    title: 'Optimisation site de Nina Carducci',
    summary: `Le projet Nina Carducci consiste à optimiser le site web d’une photographe professionnelle afin d’améliorer ses performances, son accessibilité et son référencement naturel. 
    Ce projet a été réalisé dans le cadre de la formation Développeur Web chez OpenClassrooms. 
    Site avant optimisation: https://nina-carducci.github.io/`,
    stack: ['HTML & CSS', 'Javascript', 'Lighthouse', 'Google Rich Results Test', 'Wave', 'Git'],
    images: screens('optimisation'),
    links: {
      demo: 'https://corentinnoc.github.io/Nina-Carducci-Dev/',
      github: 'https://github.com/CorentinNOC/Nina-Carducci-Dev',
    },
  },
  {
    slug: 'portfolio',
    title: 'Portfolio Sophie Buel',
    summary:
      'Le projet Portfolio Architecte – Sophie Bluel consiste à développer un site web dynamique permettant de présenter les travaux d’une architecte. Ce projet a été réalisé dans le cadre de la formation Développeur Web chez OpenClassrooms.',
    stack: ['HTML & CSS', 'Javascript', 'API REST', 'Fetch API', 'Local Storage', 'Git'],
    images: screens('portfolio'),
    links: { demo: '', github: 'https://github.com/CorentinNOC/Portfolio-architecte-sophie-bluel' },
  },
  {
    slug: 'booki',
    title: 'Booki',
    summary:
      'Booki est une application web permettant aux utilisateurs de trouver des hébergements et des activités dans une ville donnée. Ce projet a été réalisé dans le cadre de la formation Développeur Web chez OpenClassrooms.',
    stack: ['HTML & SCSS'],
    images: screens('booki'),
    links: { demo: '', github: 'https://github.com/CorentinNOC/booki' },
  },
]
