import type { Localized } from '../i18n'

export interface Project {
  id: string
  name: string
  tagline: Localized
  description: Localized
  impact: Localized
  image: string
  /** Spine colour of the slab in the home stack (taken from the cover). */
  color: string
  tags: string[]
  /** Optional, only when confirmed by the project team. */
  status?: 'active' | 'completed'
  year?: number
  github?: string
  /** Live product site. */
  website?: string
  /** Demo video or recording. */
  demo?: string
  /** Slide deck served from public/. */
  slides?: string
}

export const projects: Project[] = [
  {
    id: 'olivebranch',
    name: 'OliveBranch',
    tagline: {
      fr: 'Veille d’appels d’offres et propositions commerciales automatisées',
      en: 'Tender intelligence and automated commercial proposals',
    },
    description: {
      fr: 'Réalisé par l’équipe Integrale IT pour le défi OliveSoft du CSTAM 3.0, OliveBranch lit chaque matin les sources publiques d’appels d’offres (TED, BOAMP, Find a Tender, HAICOP), évalue chaque avis exigence par exigence au regard des CV et références de l’entreprise, documente l’acheteur avec des sources, puis rédige une proposition PPTX/PDF modifiable, en français ou en anglais.',
      en: 'Built by team Integrale IT for the OliveSoft challenge of CSTAM 3.0, OliveBranch reads public tender sources every morning (TED, BOAMP, Find a Tender, HAICOP), scores each notice requirement by requirement against the company’s own CVs and references, researches the buyer with sources, then drafts an editable PPTX/PDF proposal in English or French.',
    },
    impact: {
      fr: 'Les équipes commerciales se concentrent sur les appels qu’elles peuvent gagner : rien n’est envoyé sans validation humaine et aucune compétence n’est inventée.',
      en: 'Bid teams focus on the tenders they can win: nothing is sent without human approval and no qualification is ever invented.',
    },
    image: '/projects/olivebranch.webp',
    color: '#13866f',
    tags: ['n8n', 'Next.js', 'RAG'],
    github: 'https://github.com/Firas-eng-hub/Olivesoft',
    website: 'https://olivesoft-lime.vercel.app/',
    demo: 'https://drive.google.com/file/d/1i0QOKRuHemrjsx_VQ-5c2UxSMvy0__rK/view?usp=drive_link',
  },
  {
    id: 'cstam-tunibot',
    name: 'CSTAM-TUNIBOT',
    tagline: {
      fr: 'Robot serveur autonome pour la restauration',
      en: 'Autonomous waiter robot for restaurants',
    },
    description: {
      fr: 'Réalisé par l’équipe ConnectENIT pour le CSTAM 3.0, TUNIBOT livre les commandes en salle de manière autonome. Les clients commandent depuis leur téléphone, au toucher ou à la voix (français, anglais ou derja), et suivent leur commande en direct. Le robot s’appuie sur ROS 2, Nav2 et Gazebo, avec une gestion de batterie, l’évitement des piétons et un tableau de bord administrateur.',
      en: 'Built by team ConnectENIT for CSTAM 3.0, TUNIBOT delivers orders inside a restaurant on its own. Guests order from their phone by tap or voice (French, English or Tunisian derja) and track their order live. The robot runs on ROS 2, Nav2 and Gazebo, with battery management, pedestrian avoidance and an admin dashboard.',
    },
    impact: {
      fr: 'Une chaîne complète, de la commande à la livraison, simulée de bout en bout sur deux salles cartographiées par SLAM.',
      en: 'A complete chain from order to delivery, simulated end to end on two restaurant floors mapped with SLAM.',
    },
    image: '/projects/tunibot.webp',
    color: '#8a5a2b',
    tags: ['ROS 2', 'Nav2', 'FastAPI'],
    github: 'https://github.com/ieee01/phase3',
    slides: '/projects/tunibot-presentation.html',
  },
  {
    id: 'nour',
    name: 'Nour',
    tagline: {
      fr: 'Compagnon d’apprentissage intelligent (RAG)',
      en: 'Smart Learning Companion (RAG)',
    },
    description: {
      fr: 'Conçu pour l’IEEE Education Week, Nour est un assistant d’apprentissage basé sur la génération augmentée par récupération (RAG). Il répond uniquement à partir du programme officiel, adapte son langage au niveau de l’élève, propose plusieurs modes pédagogiques et dispose d’une version pour les enseignants.',
      en: 'Built for IEEE Education Week, Nour is a learning companion based on Retrieval-Augmented Generation (RAG). It answers only from the official curriculum, adapts its language to the learner’s level, offers several pedagogical modes and has an educator version.',
    },
    impact: {
      fr: 'Des réponses ancrées dans des contenus vérifiés pour limiter les hallucinations, dans le respect des données personnelles, et accessibles même avec une faible connexion.',
      en: 'Answers grounded in verified material to limit hallucinations, with respect for personal data, and usable even with low connectivity.',
    },
    image: '/projects/prj1.webp',
    color: '#1f7a74',
    tags: ['RAG', 'Education', 'AI'],
  },
  {
    id: 'resilience-bot',
    name: 'Resilience BOT',
    tagline: {
      fr: 'Agentic-RAG pour le coaching appréciatif',
      en: 'Agentic-RAG for appreciative coaching',
    },
    description: {
      fr: 'Un chatbot de soutien émotionnel orchestré avec n8n. Il détecte les émotions de l’utilisateur (27 émotions regroupées en 7 catégories), récupère des connaissances en psychologie dans une base vectorielle Supabase et génère ses réponses avec Google Gemini.',
      en: 'An emotional-support chatbot orchestrated with n8n. It detects the user’s emotions (27 raw emotions grouped into 7 categories), retrieves psychology knowledge from a Supabase vector database and generates answers with Google Gemini.',
    },
    impact: {
      fr: 'Des réponses fidèles aux principes du coaching appréciatif : non-directivité, focus sur les forces de la personne et bienveillance.',
      en: 'Answers that stay true to appreciative coaching principles: non-directivity, focus on strengths and benevolence.',
    },
    image: '/projects/rbot.webp',
    color: '#2b3f68',
    tags: ['n8n', 'Supabase', 'Gemini'],
  },
]
