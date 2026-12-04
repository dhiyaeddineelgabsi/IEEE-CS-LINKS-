import type { Localized } from '../i18n'

export type ResourceKind = 'pdf' | 'video' | 'link'

export interface WorkshopResource {
  title: Localized
  meta: Localized
  url: string
  kind: ResourceKind
}

export interface Workshop {
  id: string
  image: string
  /** Short label shown on the card (e.g. session number). */
  tag?: Localized
  title: Localized
  /** Short text for cards. */
  summary: Localized
  /** Longer text for the detail page. */
  description: Localized
  resources: WorkshopResource[]
}

export const workshops: Workshop[] = [
  {
    id: 'bootcamp-cp-1',
    image: '/workshops/bootcamp-session-1.png',
    tag: { fr: 'Session 1', en: 'Session 1' },
    title: { fr: 'From Theory to Victory — Session 1', en: 'From Theory to Victory — Session 1' },
    summary: {
      fr: 'Introduction au Competitive Programming : les bases, la méthodologie et les premiers réflexes de résolution.',
      en: 'Introduction to Competitive Programming: the basics, methodology and first problem-solving reflexes.',
    },
    description: {
      fr: 'Première session du bootcamp Competitive Programming : découverte de l’univers CP, méthodologie de résolution de problèmes et premiers algorithmes fondamentaux. Retrouvez ici le support de la session.',
      en: 'First session of the Competitive Programming bootcamp: discovering the CP world, problem-solving methodology and the first fundamental algorithms. Find the session slides here.',
    },
    resources: [
      {
        title: {
          fr: 'Support — Introduction to Competitive Programming',
          en: 'Slides — Introduction to Competitive Programming',
        },
        meta: { fr: 'PDF · Session 1', en: 'PDF · Session 1' },
        url: '/workshops/bootcamp-session-1.pdf',
        kind: 'pdf',
      },
    ],
  },
  {
    id: 'bootcamp-cp-2',
    image: '/workshops/bootcamp-session-2.png',
    tag: { fr: 'Session 2', en: 'Session 2' },
    title: { fr: 'From Theory to Victory — Session 2', en: 'From Theory to Victory — Session 2' },
    summary: {
      fr: 'Deuxième session du bootcamp : structures de données et techniques essentielles pour les concours.',
      en: 'Second bootcamp session: data structures and essential techniques for contests.',
    },
    description: {
      fr: 'Deuxième session du bootcamp Competitive Programming : structures de données et techniques essentielles pour aborder sereinement les concours. Retrouvez ici le support de la session.',
      en: 'Second session of the Competitive Programming bootcamp: data structures and essential techniques to approach contests with confidence. Find the session slides here.',
    },
    resources: [
      {
        title: { fr: 'Support — Bootcamp Session 2', en: 'Slides — Bootcamp Session 2' },
        meta: { fr: 'PDF · Session 2', en: 'PDF · Session 2' },
        url: '/workshops/bootcamp-session-2.pdf',
        kind: 'pdf',
      },
    ],
  },
  {
    id: 'bootcamp-cp-3',
    image: '/workshops/bootcamp-session-3.png',
    tag: { fr: 'Session 3', en: 'Session 3' },
    title: { fr: 'From Theory to Victory — Session 3', en: 'From Theory to Victory — Session 3' },
    summary: {
      fr: 'Troisième session du bootcamp : algorithmes avancés et entraînement sur des problèmes types.',
      en: 'Third bootcamp session: advanced algorithms and practice on typical problems.',
    },
    description: {
      fr: 'Troisième session du bootcamp Competitive Programming : algorithmes avancés et entraînement sur des problèmes types. Retrouvez ici le support et le replay vidéo de la session.',
      en: 'Third session of the Competitive Programming bootcamp: advanced algorithms and practice on typical problems. Find the slides and the video replay here.',
    },
    resources: [
      {
        title: { fr: 'Support — Bootcamp Session 3', en: 'Slides — Bootcamp Session 3' },
        meta: { fr: 'PDF · Session 3', en: 'PDF · Session 3' },
        url: '/workshops/bootcamp-session-3.pdf',
        kind: 'pdf',
      },
      {
        title: { fr: 'Replay vidéo — Session 3', en: 'Video replay — Session 3' },
        meta: { fr: 'YouTube', en: 'YouTube' },
        url: 'https://youtu.be/DWdz0jcq2kg',
        kind: 'video',
      },
    ],
  },
  {
    id: 'git-github',
    image: '/workshops/git-github.jpeg',
    title: { fr: 'Workshop Git & GitHub', en: 'Git & GitHub Workshop' },
    summary: {
      fr: 'Versionner son code avec Git et collaborer sur GitHub : commits, branches, pull requests et plus.',
      en: 'Version your code with Git and collaborate on GitHub: commits, branches, pull requests and more.',
    },
    description: {
      fr: 'Apprendre à versionner son code avec Git et à collaborer sur GitHub : commits, branches, pull requests et bonnes pratiques. Retrouvez ici la présentation et le replay vidéo du workshop.',
      en: 'Learn to version your code with Git and collaborate on GitHub: commits, branches, pull requests and best practices. Find the presentation and the video replay of the workshop here.',
    },
    resources: [
      {
        title: { fr: 'Présentation — Git & GitHub', en: 'Presentation — Git & GitHub' },
        meta: { fr: 'Support en ligne', en: 'Online slides' },
        url: 'https://eyaannabi.github.io/git-github/',
        kind: 'link',
      },
      {
        title: {
          fr: 'Replay vidéo — Workshop Git & GitHub',
          en: 'Video replay — Git & GitHub Workshop',
        },
        meta: { fr: 'YouTube', en: 'YouTube' },
        url: 'https://youtu.be/mAFoROnOfHs',
        kind: 'video',
      },
    ],
  },
]
