import type { Localized } from '../i18n'

export interface Project {
  id: string
  name: string
  tagline: Localized
  description: Localized
  impact: Localized
  image: string
  tags: string[]
  /** Optional, only when confirmed by the project team. */
  status?: 'active' | 'completed'
  year?: number
  github?: string
  demo?: string
}

export const projects: Project[] = [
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
    tags: ['n8n', 'Supabase', 'Gemini'],
  },
]
