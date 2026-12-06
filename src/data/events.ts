import type { Localized } from '../i18n'

export type EventCategory =
  | 'flagship'
  | 'competition'
  | 'bootcamp'
  | 'workshop'
  | 'collaboration'
  | 'outreach'
  | 'external'

export interface EventItem {
  slug: string
  /** ISO date of the (first) day. */
  date: string
  endDate?: string
  title: string
  category: EventCategory
  /** Groups editions/sessions of a recurring programme (key of `seriesTitles`). */
  series?: string
  location?: string
  online?: boolean
  attendees?: number
  attendeesApprox?: boolean
  /** Cover image path under /public, e.g. `/events/im1.webp`. */
  image?: string
  /** Cover is a screen capture (online session): kept off the home page. */
  imageIsScreenshot?: boolean
  /** Extra photos shown on the detail page. */
  gallery?: string[]
  /** When present, the event gets its own detail page. */
  summary?: Localized
  impact?: Localized
  /** vTools event id → https://events.vtools.ieee.org/m/<id>. */
  vtools?: number
  /** Link to the matching resources page in `workshops.ts`. */
  workshopId?: string
}

export const seriesTitles: Record<string, string> = {
  ieeextreme: 'IEEEXtreme',
  'from-theory-to-victory': 'From Theory to Victory',
  'aws-ai-essentials': 'AWS & AI Essentials',
  'brains-and-blocks': 'Brains & Blocks',
  'ctrl-alt-career': 'CTRL + ALT + Career',
  'computer-vision': 'Computer Vision workshops',
  'web-training-2020': 'Web development training 2020-21',
  'cs-workshops-2018': 'CS Workshops 2018',
  'cs-workshops-2019': 'CS Workshops 2019',
  n8n: 'Introduction to n8n',
}

/** Short description of a series as a whole (falls back to its first session's summary). */
export const seriesSummaries: Record<string, Localized> = {
  'from-theory-to-victory': {
    fr: 'Bootcamp de programmation compétitive en cinq sessions pour préparer IEEEXtreme : des bases du CP aux structures de données, à la STL et aux algorithmes de recherche et de tri.',
    en: 'A five-session competitive programming bootcamp to prepare for IEEEXtreme: from CP basics to data structures, the STL, and searching and sorting.',
  },
  'aws-ai-essentials': {
    fr: 'Trois sessions en ligne avec Orange Digital Center : fondamentaux du cloud, services AWS, puis IA et Machine Learning sur AWS.',
    en: 'Three online sessions with Orange Digital Center: cloud fundamentals, AWS services, then AI and machine learning on AWS.',
  },
  n8n: {
    fr: 'Deux ateliers d’automatisation avec n8n : premiers workflows et bot Telegram, puis intégrations de services et projet de gestion de tâches.',
    en: 'Two automation workshops with n8n: first workflows and a Telegram bot, then service integrations and a task-management project.',
  },
}

const e = (
  slug: string,
  date: string,
  title: string,
  category: EventCategory,
  rest: Partial<EventItem> = {},
): EventItem => ({ slug, date, title, category, ...rest })

const L = (fr: string, en: string): Localized => ({ fr, en })

/**
 * All relevant chapter events, 2018 → 2026 (internal meetings, general assemblies
 * and handovers are intentionally left out). Sources: vTools event reports and the
 * 2025-26 activity report. Dates follow the vTools event list.
 */
export const events: EventItem[] = [
  // ───────────── 2026 ─────────────
  e('techx-2026', '2026-11-07', 'IEEE CS SYP TechX ENIT × ENICarthage', 'flagship', {
    endDate: '2026-11-08',
    location: 'Ben Arous Youth Cultural and Sports Center, Ben Arous',
    attendees: 180,
    attendeesApprox: true,
    image: '/events/techx/group.webp',
    gallery: [
      '/events/techx/workshop.webp',
      '/events/techx/speaker.webp',
      '/events/techx/audience.webp',
      '/events/techx/9465.webp',
      '/events/techx/9441.webp',
      '/events/techx/9489.webp',
      '/events/techx/9516.webp',
      '/events/techx/0033.webp',
      '/events/techx/0057.webp',
      '/events/techx/9600.webp',
      '/events/techx/9644.webp',
      '/events/techx/9714.webp',
      '/events/techx/9866.webp',
      '/events/techx/9931.webp',
      '/events/techx/0030.webp',
      '/events/techx/0055.webp',
      '/events/techx/9204.webp',
      '/events/techx/9247.webp',
      '/events/techx/9271.webp',
      '/events/techx/9469.webp',
      '/events/techx/9487.webp',
      '/events/techx/9521.webp',
      '/events/techx/9621.webp',
      '/events/techx/9666.webp',
      '/events/techx/9711.webp',
      '/events/techx/9764.webp',
      '/events/techx/9838.webp',
      '/events/techx/9878.webp',
      '/events/techx/9918.webp',
      '/events/techx/9930.webp',
    ],
    vtools: 583143,
    summary: L(
      'Hackathon FinTech de deux jours co-organisé avec IEEE CS ENICarthage : panel, cinq workshops (IA sur AWS, Vibe Coding, comment gagner un hackathon, BMC, prise de parole), nano-mentoring de 7 mentors pour 27 mentees et pitch final devant un jury.',
      'Two-day FinTech hackathon co-organised with IEEE CS ENICarthage: a panel, five workshops (AI on AWS, Vibe Coding, how to win a hackathon, BMC, public speaking), nano-mentoring with 7 mentors and 27 mentees, and a final pitch before a jury.',
    ),
    impact: L(
      'Un événement qui a encouragé l’innovation et l’entrepreneuriat, renforcé les compétences techniques et humaines et connecté les jeunes talents à l’écosystème FinTech tunisien.',
      'The event fostered innovation and entrepreneurship, strengthened technical and soft skills, and connected young talents with Tunisia’s FinTech ecosystem.',
    ),
  }),
  e('ieeextreme-20', '2026-10-30', 'IEEEXtreme 20.0', 'competition', {
    endDate: '2026-10-31',
    series: 'ieeextreme',
    location: 'iTeam University, Tunis',
    attendees: 70,
    image: '/events/imxt2.webp',
    gallery: ['/events/imxt.webp', '/events/im16.webp'],
    vtools: 591651,
    summary: L(
      'Compétition de programmation de 24 h organisée avec IEEE iTeams SB : 70 participants en 10 équipes, accueil et jeux de networking avant le début des épreuves à 1h00, tableau des scores en direct.',
      'A 24-hour programming competition organised with IEEE iTeams SB: 70 participants in 10 teams, a networking evening before the contest started at 1:00 AM, and a live scoreboard.',
    ),
    impact: L(
      'Renforcement de la résolution de problèmes et du travail d’équipe, dans un cadre convivial sous pression réelle.',
      'Strengthened problem-solving and teamwork in a friendly environment under real-time pressure.',
    ),
  }),
  e('problem-solving-2026', '2026-10-14', 'Problem Solving Workshop', 'workshop', {
    location: 'ENIT',
    attendees: 13,
    image: '/events/im15.webp',
    vtools: 586718,
    summary: L(
      'Atelier de préparation à IEEEXtreme 20.0 : rappels de C++, boucles, complexité algorithmique et choix d’un algorithme efficace sur des problèmes Codeforces.',
      'A preparation workshop for IEEEXtreme 20.0: C++ review, loops, algorithmic complexity and choosing an efficient algorithm on Codeforces problems.',
    ),
  }),
  e('tuned-8', '2026-10-10', 'Tunisian Engineering Day (TunED 8.0)', 'flagship', {
    location: 'ENIT',
    attendees: 120,
    image: '/events/tund.webp',
    gallery: ['/events/im14.webp'],
    vtools: 567519,
    summary: L(
      'Journée d’ingénierie organisée par IEEE ENIT SB pour l’IEEE Day : keynotes, panels, workshops techniques, présentations de recherche et défis d’innovation.',
      'A full-day engineering event by IEEE ENIT SB for IEEE Day: keynotes, panel discussions, technical workshops, research presentations and innovation challenges.',
    ),
  }),
  e('aws-3', '2026-10-06', 'AWS & AI Essentials — Session 3', 'bootcamp', {
    series: 'aws-ai-essentials',
    online: true,
    attendees: 50,
    image: '/events/im7.webp',
    imageIsScreenshot: true,
    vtools: 586431,
    summary: L(
      'Introduction à l’IA et au Machine Learning et à leur intégration avec les services AWS, avec Orange Digital Center.',
      'Introduction to AI and machine learning and how they integrate with AWS services, with Orange Digital Center.',
    ),
  }),
  e('aws-2', '2026-10-05', 'AWS & AI Essentials — Session 2', 'bootcamp', {
    series: 'aws-ai-essentials',
    online: true,
    attendees: 60,
    image: '/events/im6.webp',
    imageIsScreenshot: true,
    vtools: 586427,
    summary: L(
      'Services AWS et applications pratiques du cloud : calcul, stockage, réseau et gestion des ressources.',
      'AWS services and practical cloud applications: computing, storage, networking and resource management.',
    ),
  }),
  e('aws-1', '2026-10-04', 'AWS & AI Essentials — Session 1', 'bootcamp', {
    series: 'aws-ai-essentials',
    online: true,
    attendees: 80,
    image: '/events/im5.webp',
    imageIsScreenshot: true,
    vtools: 586317,
    summary: L(
      'Fondamentaux du cloud computing : modèles de service et de déploiement, puis introduction à Amazon Web Services, dans le cadre de TunED 8.0 et de l’IEEE Day.',
      'Cloud computing fundamentals: service and deployment models, then an introduction to Amazon Web Services, as part of TunED 8.0 and IEEE Day.',
    ),
  }),
  e('git-github-2026', '2026-09-30', 'Git & GitHub Workshop', 'workshop', {
    location: 'ENIT',
    attendees: 26,
    image: '/events/im11.webp',
    vtools: 591649,
    workshopId: 'git-github',
    summary: L(
      'Atelier pratique en ligne de commande : vocabulaire Git, lien avec GitHub, push et pull, branches, fusion et conflits de merge.',
      'A hands-on command-line workshop: Git vocabulary, connecting to GitHub, push and pull, branching, merging and merge conflicts.',
    ),
  }),
  e('ftv-5', '2026-10-09', 'From Theory to Victory — Session 5: Searching & Sorting', 'bootcamp', {
    series: 'from-theory-to-victory',
    online: true,
    attendees: 21,
    image: '/events/im13.webp',
    imageIsScreenshot: true,
    vtools: 591646,
    summary: L(
      'Algorithmes de recherche et de tri, complexité en temps et en espace, et exercice final sur Codeforces en Python.',
      'Searching and sorting algorithms, time and space complexity, and a final Codeforces exercise in Python.',
    ),
  }),
  e('ftv-4', '2026-10-08', 'From Theory to Victory — Session 4: Mastering the STL', 'bootcamp', {
    series: 'from-theory-to-victory',
    online: true,
    attendees: 26,
    image: '/events/im12.webp',
    imageIsScreenshot: true,
    vtools: 591626,
    summary: L(
      'Bases du C++ et pourquoi il domine la programmation compétitive : syntaxe, STL et résolution d’un vrai problème Codeforces.',
      'C++ basics and why it dominates competitive programming: syntax, the STL and solving a real Codeforces problem.',
    ),
  }),
  e('ftv-3', '2026-09-25', 'From Theory to Victory — Session 3: Problem’s Solution', 'bootcamp', {
    series: 'from-theory-to-victory',
    online: true,
    attendees: 21,
    image: '/events/im10.webp',
    imageIsScreenshot: true,
    vtools: 591624,
    workshopId: 'bootcamp-cp-3',
    summary: L(
      'Révision des structures de données, puis vecteurs et intervalles en Python (tri et fusion d’intervalles) et comparaison Python / C++.',
      'A data-structures recap, then vectors and intervals in Python (sorting and merging intervals) and a Python vs C++ comparison.',
    ),
  }),
  e('ftv-2', '2026-09-24', 'From Theory to Victory — Session 2: Data Structures', 'bootcamp', {
    series: 'from-theory-to-victory',
    online: true,
    attendees: 31,
    image: '/events/im9.webp',
    imageIsScreenshot: true,
    vtools: 591620,
    workshopId: 'bootcamp-cp-2',
    summary: L(
      'Piles, files, arbres et tables de hachage avec illustrations visuelles, puis pratique sur des défis de type Xtreme.',
      'Stacks, queues, trees and hash tables with visual explanations, followed by practice on Xtreme-style challenges.',
    ),
  }),
  e('ftv-1', '2026-09-18', 'From Theory to Victory — Session 1: Intro to CP', 'bootcamp', {
    series: 'from-theory-to-victory',
    online: true,
    attendees: 60,
    image: '/events/im8.webp',
    imageIsScreenshot: true,
    gallery: ['/events/imbc.webp'],
    vtools: 591608,
    workshopId: 'bootcamp-cp-1',
    summary: L(
      'Qu’est-ce que la programmation compétitive, pourquoi elle compte en entretien et au travail, et comment s’entraîner sur Codeforces.',
      'What competitive programming is, why it matters for interviews and work, and how to practise on Codeforces.',
    ),
  }),
  e('futurise-21', '2026-07-18', 'FutuRise 21: Beyond the Student Branch', 'flagship', {
    location: 'ENIT',
    attendees: 30,
    image: '/events/im55.webp',
    vtools: 563034,
    summary: L(
      'Célébration des 21 ans de IEEE ENIT SB autour du développement de carrière : keynotes, tables rondes et fireside talks avec des alumni sur la transition vers la vie professionnelle.',
      'Celebration of IEEE ENIT SB’s 21st anniversary focused on career development: keynotes, round tables and fireside talks with alumni on moving into professional life.',
    ),
  }),
  e('n8n-2', '2026-05-03', 'Introduction to n8n — Session 2', 'workshop', {
    series: 'n8n',
    location: 'ENIT',
    attendees: 22,
    image: '/events/im4.webp',
    vtools: 558701,
    summary: L(
      'Intégrations de services (Google Sheets, Tavily, Perplexity), projet de gestion de tâches automatisé et conseils pour chercher un emploi sur LinkedIn.',
      'Service integrations (Google Sheets, Tavily, Perplexity), an automated task-management project and LinkedIn job-search tips.',
    ),
  }),
  e('code-it-up-6', '2026-04-25', 'CODE IT UP 6.0', 'external', {
    endDate: '2026-04-26',
    location: 'Bizerte',
    image: '/events/dhiyaa.webp',
    vtools: 560008,
    summary: L(
      'Hackathon intensif organisé par IEEE ISET Bizerte SB : défis de code, workshops et panels sur l’IA et l’entrepreneuriat. Nos membres y ont participé.',
      'An intensive hackathon organised by IEEE ISET Bizerte SB with coding challenges, workshops and panels on AI and entrepreneurship. Our members took part.',
    ),
  }),
  e('ains-4-pre', '2026-04-25', 'AINS 4.0 Pre-Workshops', 'external', {
    location: 'INSAT, Tunis',
    image: '/events/ains.webp',
    summary: L(
      'Série d’ateliers IA organisée par IEEE CS INSAT avant l’Artificial Intelligence National Summit, pour préparer hackathon et compétitions data science / MLOps. Nos membres y ont participé.',
      'A series of hands-on AI sessions by IEEE CS INSAT ahead of the Artificial Intelligence National Summit. Our members took part.',
    ),
  }),
  e('python-ai-lycee', '2026-04-17', 'Python and AI Tools Workshop', 'outreach', {
    location: 'Lycée Pilote Hammam-Lif',
    attendees: 25,
    image: '/events/im3.webp',
    vtools: 555709,
    summary: L(
      'Visite éducative pendant l’IEEE Education Week : un outil d’IA pour mieux réviser, puis une initiation à Python avec une chasse au trésor de codage.',
      'An educational visit during IEEE Education Week: an AI study tool, then a Python introduction with a coding treasure hunt.',
    ),
    impact: L(
      'Culture numérique, usage responsable de l’IA et goût pour la programmation chez les lycéens.',
      'Promoted digital literacy, responsible use of AI and an interest in coding among high-school students.',
    ),
  }),
  e('n8n-1', '2026-02-25', 'Introduction to n8n', 'workshop', {
    series: 'n8n',
    location: 'ENIT',
    attendees: 23,
    image: '/events/im2.webp',
    vtools: 544923,
    summary: L(
      'Introduction à l’automatisation : création de workflows, intégration d’API et création d’un bot Telegram.',
      'Introduction to workflow automation: building workflows, API integration and creating a Telegram bot.',
    ),
  }),
  e('tlt-2026', '2026-02-08', 'IEEE Tunisian Leadership Tour (TLT)', 'external', {
    image: '/events/tlt.webp',
    vtools: 543806,
    summary: L(
      'Programme de formation au leadership de la section Tunisie, organisé simultanément au Nord, au Centre et au Sud. Notre chair y a participé.',
      'A leadership training programme of the Tunisia Section, run simultaneously in the North, Centre and South. Our chair attended.',
    ),
  }),

  // ───────────── 2025 ─────────────
  e('web-html-css-2025', '2025-11-26', 'Intro to Web Development: HTML & CSS', 'workshop', {
    location: 'ENIT',
    attendees: 26,
    image: '/events/im1.webp',
    vtools: 518435,
    summary: L(
      'Atelier pour débutants : structure HTML, balises courantes, mise en forme CSS et création d’une première page statique avec Visual Studio Code.',
      'A beginner workshop: HTML structure, common tags, CSS styling and building a first static page with Visual Studio Code.',
    ),
  }),
  e('wiempower-2', '2025-11-01', 'WIEmpower 2.0', 'external', {
    endDate: '2025-11-02',
    location: 'SUP’COM, Tunis',
    image: '/events/maram.webp',
    vtools: 513934,
    summary: L(
      'Hackathon de deux jours organisé par IEEE WIE SUP’COM autour de l’edge computing, de l’IA et de l’IoT, pour valoriser la place des femmes dans la tech. Nos membres y ont participé.',
      'A two-day hackathon by IEEE WIE SUP’COM on edge computing, AI and IoT, promoting women in technology. Our members took part.',
    ),
  }),
  e('ieeextreme-19', '2025-10-24', 'IEEEXtreme 19.0', 'competition', {
    series: 'ieeextreme',
    location: 'Manouba Youth Centre',
    vtools: 513156,
    summary: L(
      'Marathon de programmation de 24 h accueilli par IEEE CS ISTIC avec IEEE CS ENIT et IEEE Polytech SB : accueil, activités de networking et compétition mondiale.',
      'A 24-hour programming marathon hosted by IEEE CS ISTIC with IEEE CS ENIT and IEEE Polytech SB: welcome, networking activities and the global contest.',
    ),
  }),
  e('pre-xtreme-codeforces-2025', '2025-10-23', 'Pre-Xtreme — Codeforces Contest', 'competition', { series: 'ieeextreme', vtools: 513284 }),
  e('pre-xtreme-2', '2025-10-19', 'Pre-Xtreme 2 — Competitive Programming Workshop', 'workshop', { series: 'ieeextreme', online: true, vtools: 513281 }),
  e('pre-xtreme-1', '2025-10-17', 'Pre-Xtreme 1 — Competitive Programming Workshop', 'workshop', { series: 'ieeextreme', online: true, vtools: 509243 }),
  e('unlocking-ieee-cs', '2025-10-14', 'Unlocking Opportunities with the IEEE Computer Society', 'workshop', { online: true, vtools: 508542 }),
  e('algo-thinking-cpp', '2025-10-08', 'Algorithmic Thinking with C++ — IEEEXtreme 19.0 preparation', 'workshop', { series: 'ieeextreme', vtools: 506370 }),
  e('intro-cp-2025', '2025-10-01', 'Introduction to Competitive Programming — IEEEXtreme 19.0 preparation', 'workshop', { series: 'ieeextreme', vtools: 506355 }),
  e('lumen-1', '2025-09-27', 'IEEE LUMEN 1.0 — Career-Oriented IT Event', 'flagship', {
    location: 'Sports and Cultural Center for Young People, Tunis',
    vtools: 501870,
    summary: L(
      'Première édition de LUMEN, journée orientée carrière IT avec des experts : IA (Google Developer Expert GCP), IoT, cybersécurité et ingénierie logicielle.',
      'First edition of LUMEN, a career-oriented IT day with industry experts in AI (a Google Developer Expert in GCP), IoT, cybersecurity and software engineering.',
    ),
  }),
  e('brains-blocks-4', '2025-08-27', 'Brains & Blocks — Session 4: Implementing Blockchain in Real Projects', 'collaboration', { series: 'brains-and-blocks', online: true, vtools: 504435 }),
  e('brains-blocks-3', '2025-08-26', 'Brains & Blocks — Session 3: How AI is Used in Blockchain', 'collaboration', { series: 'brains-and-blocks', online: true, vtools: 504083 }),
  e('brains-blocks-2', '2025-08-25', 'Brains & Blocks — Session 2: Introduction to AI', 'collaboration', { series: 'brains-and-blocks', online: true, vtools: 504074 }),
  e('brains-blocks-1', '2025-08-24', 'Brains & Blocks — Session 1: Introduction to Blockchain', 'collaboration', {
    series: 'brains-and-blocks',
    online: true,
    vtools: 503861,
    summary: L(
      'Série de webinaires lancée avec IEEE CS ISTIC et IEEE CS SESAME sur les synergies entre blockchain et IA, en quatre sessions.',
      'A four-session webinar series launched with IEEE CS ISTIC and IEEE CS SESAME on the synergies between blockchain and AI.',
    ),
  }),
  e('ctrl-alt-career-2', '2025-05-14', 'CTRL + ALT + Career — LinkedIn Profile Management', 'workshop', { series: 'ctrl-alt-career', vtools: 489242 }),
  e('ctrl-alt-career-1', '2025-05-06', 'CTRL + ALT + Career Workshop', 'workshop', { series: 'ctrl-alt-career', vtools: 484345 }),
  e('fest-2025', '2025-04-30', 'Festival of Engineering, Science and Technology', 'outreach', {
    location: 'ENIT',
    vtools: 504973,
    summary: L(
      'Journée organisée par l’Association des Diplômés de l’ENIT avec IEEE ENIT SB pour promouvoir les formations de l’école auprès des lycéens, avec une visite guidée de l’ENIT animée par nos membres.',
      'A day organised by the ENIT alumni association with IEEE ENIT SB to promote the school to secondary-school students, including an ENIT tour led by our members.',
    ),
  }),
  e('iot-bootcamp-2025', '2025-04-17', 'IoT Bootcamp', 'bootcamp', {
    location: 'Orange Digital Center FabLab',
    vtools: 483947,
    summary: L(
      'Bootcamp pratique avec Orange Digital Center sur les capteurs, la connexion au cloud et des applications IoT avec Node-RED, en deux journées complètes.',
      'A hands-on bootcamp with Orange Digital Center on sensors, cloud connectivity and IoT applications with Node-RED, over two full days.',
    ),
  }),
  e('docker-k8s-2025', '2025-04-08', 'Introduction to Docker & Kubernetes', 'workshop', {
    online: true,
    attendees: 24,
    vtools: 480659,
    summary: L(
      'Workshop en ligne de l’Education Week avec IEEE SIGHT ENIT : conteneurisation, Dockerfile, architecture Kubernetes et démo sur Minikube.',
      'An online Education Week workshop with IEEE SIGHT ENIT: containerisation, Dockerfiles, Kubernetes architecture and a Minikube demo.',
    ),
  }),
  e('js-dynamic-2025', '2025-02-27', 'Make Dynamic Web Pages with JavaScript', 'workshop', { vtools: 472189 }),
  e('web-intro-2025', '2025-02-19', 'Introduction to Web Development', 'workshop', { vtools: 472184 }),
  e('latex-2025', '2025-02-13', 'LaTeX Online Workshop', 'workshop', { online: true, vtools: 469519 }),
  e('flutter-2025', '2025-02-05', 'Flutter Development Session', 'workshop', { vtools: 467777 }),

  // ───────────── 2024 ─────────────
  e('git-github-2024', '2024-11-21', 'Git and GitHub Workshop', 'workshop', { vtools: 447962 }),
  e('cstam-2024', '2024-11-16', 'Participation in CSTAM', 'external', { vtools: 449900 }),
  e('intro-ml-2024', '2024-11-12', 'Introduction to Machine Learning', 'workshop', { vtools: 446003 }),
  e('ieeextreme-18', '2024-10-25', 'IEEEXtreme 18.0', 'competition', {
    endDate: '2024-10-26',
    series: 'ieeextreme',
    location: 'Ben Arous Youth Cultural and Sports Center',
    vtools: 445990,
    summary: L(
      'Compétition de programmation de 24 h organisée avec IEEE CS ISTIC et IEEE CS SUP’COM : accueil, soirée karaoké et cinéma, puis épreuves à 1h00 jusqu’au petit-déjeuner.',
      'A 24-hour programming contest organised with IEEE CS ISTIC and IEEE CS SUP’COM: check-in, karaoke and movie night, then the contest from 1:00 AM until breakfast.',
    ),
  }),
  e('web-workshop-2024', '2024-10-16', 'Web Development Workshop', 'workshop', { vtools: 446006 }),
  e('adv-cp-2024', '2024-10-12', 'Advanced Competitive Programming', 'workshop', { series: 'ieeextreme', vtools: 439617 }),
  e('cybersecurity-roadmap-2024', '2024-10-10', 'Roadmap to Cybersecurity', 'workshop', { vtools: 439603 }),
  e('cp-contest-2024', '2024-10-06', 'Competitive Programming Contest', 'competition', { series: 'ieeextreme', vtools: 447959 }),
  e('intro-cp-2024', '2024-10-02', 'Introduction to Competitive Programming', 'workshop', { series: 'ieeextreme', vtools: 439553 }),
  e('anniversary-19', '2024-05-25', 'IEEE ENIT SB 19th Anniversary Celebration', 'flagship', { vtools: 421294 }),
  e('ev-iot-panel-2024', '2024-04-04', 'Electric Cars & IoT: A Collaborative Panel Discussion', 'collaboration', { vtools: 425294 }),
  e('mediapipe-2024', '2024-03-25', 'Online Workshop 3: MediaPipe Pose Detection', 'workshop', { series: 'computer-vision', online: true, vtools: 414906 }),
  e('keras-cv-2024', '2024-03-22', 'Online Workshop 2: Object Detection with Keras-CV', 'workshop', { series: 'computer-vision', online: true, vtools: 413587 }),
  e('computer-vision-2024', '2024-03-20', 'Online Workshop 1: Introduction to Computer Vision', 'workshop', { series: 'computer-vision', online: true, vtools: 413586 }),
  e('first-website-2024', '2024-02-28', 'Create Your First Website', 'workshop', { vtools: 413487 }),
  e('git-github-feb-2024', '2024-02-21', 'Git and GitHub', 'workshop', { vtools: 413437 }),
  e('devops-docker-2024', '2024-02-15', 'DevOps 101: Digital Certified Docker Essentials', 'workshop', { vtools: 413359 }),

  // ───────────── 2023 ─────────────
  e('tsyp11-info-2023', '2023-11-09', 'First Info Session for the TSYP11 CS Challenge', 'competition', { vtools: 384180 }),
  e('ieeextreme-17', '2023-10-27', 'IEEEXtreme 17.0', 'competition', {
    endDate: '2023-10-28',
    series: 'ieeextreme',
    location: 'Tunis Science City',
    vtools: 382651,
    summary: L(
      'Compétition de programmation de 24 h organisée avec IEEE FST CS Chapter à la Cité des Sciences de Tunis.',
      'A 24-hour programming competition organised with the IEEE FST CS Chapter at the Tunis Science City.',
    ),
  }),
  e('cp-training-2-2023', '2023-10-15', 'Second Training Session of Competitive Programming', 'workshop', { series: 'ieeextreme', vtools: 379127 }),
  e('xtreme-info-2023', '2023-10-06', 'IEEEXtreme Info Session', 'workshop', { series: 'ieeextreme', vtools: 379124 }),
  e('cp-training-1-2023', '2023-10-04', 'First Training Session of Competitive Programming', 'workshop', { series: 'ieeextreme', vtools: 379117 }),
  e('xtreme-booth-2023', '2023-10-04', 'IEEEXtreme Event Insights Booth', 'workshop', { series: 'ieeextreme', vtools: 379107 }),
  e('git-github-2023', '2023-08-29', 'Workshop Git/GitHub', 'workshop', { vtools: 376827 }),

  // ───────────── 2022–2023 ─────────────
  e('cp-axis-2023', '2023-01-01', 'Competitive Programming Axis', 'workshop', { vtools: 337585 }),
  e('tsyp-meet-2022', '2022-11-28', 'TSYP CS Challenge Meet', 'competition', { vtools: 335636 }),
  e('xtreme-night-2022', '2022-10-21', 'IEEEXtreme Night', 'competition', { series: 'ieeextreme', vtools: 332970 }),
  e('cp-workshop-2-2022', '2022-10-11', 'Second Competitive Programming Workshop', 'workshop', { series: 'ieeextreme', vtools: 335631 }),
  e('cp-workshop-2022', '2022-10-01', 'Competitive Programming Workshop', 'workshop', { series: 'ieeextreme', vtools: 326769 }),
  e('xtreme-info-2022', '2022-09-09', 'Xtreme Info Session', 'workshop', { series: 'ieeextreme', vtools: 337018 }),
  e('orange-visit-2022', '2022-03-02', 'Company Visit to Orange', 'outreach', { vtools: 335629 }),

  // ───────────── 2020–2021 ─────────────
  e('ai-workshop-2-2021', '2021-11-22', '2nd Artificial Intelligence Workshop', 'workshop', { vtools: 335625 }),
  e('ai-workshop-2021', '2021-10-13', 'Artificial Intelligence Workshop', 'workshop', { vtools: 335623 }),
  e('data-science-2021', '2021-03-24', 'Data Science Workshop', 'workshop', { vtools: 275214 }),
  e('upgrade-2021', '2021-02-20', 'Attending UPGRADE 2.1', 'external', { vtools: 275213 }),
  e('web-certificates-2021', '2021-02-17', 'Celebration Awarding of Certificates in Web Development', 'workshop', { series: 'web-training-2020', vtools: 275161 }),
  e('web-training-5', '2021-01-08', 'Web Development 5th Training Session', 'workshop', { series: 'web-training-2020', vtools: 275156 }),
  e('web-training-4', '2021-01-07', 'Web Development 4th Training Session', 'workshop', { series: 'web-training-2020', vtools: 275154 }),
  e('web-training-3', '2020-12-29', 'Web Development 3rd Training Session', 'workshop', { series: 'web-training-2020', vtools: 275153 }),
  e('web-training-2', '2020-12-25', 'Web Development 2nd Training Session', 'workshop', { series: 'web-training-2020', vtools: 275152 }),
  e('web-training-1', '2020-12-22', 'Web Development 1st Training Session', 'workshop', { series: 'web-training-2020', vtools: 275151 }),
  e('crococoder-2020', '2020-12-08', 'Collaboration with Crococoder Academy', 'collaboration', { vtools: 275159 }),
  e('ai-workshop-2020', '2020-11-14', 'AI Workshop', 'workshop', { vtools: 250248 }),
  e('xtreme-night-2020', '2020-10-23', 'IEEEXtreme Night', 'competition', { series: 'ieeextreme', vtools: 248350 }),
  e('xtreme-training-2-2020', '2020-10-16', 'Second IEEEXtreme Training Session', 'workshop', { series: 'ieeextreme', vtools: 248027 }),
  e('xtreme-training-1-2020', '2020-10-07', 'First IEEEXtreme Training Session', 'workshop', { series: 'ieeextreme', vtools: 247538 }),
  e('leo-club-2020', '2020-09-20', 'Collaboration with Leo Club Carthage Sunshine', 'collaboration', { vtools: 242897 }),

  // ───────────── 2018–2019 ─────────────
  e('arduino-2019', '2019-11-30', 'Initiation to Arduino and App Inventor', 'workshop', { vtools: 213315 }),
  e('ieee-day-2019', '2019-10-09', 'IEEE Day 2019 — CS Booth', 'outreach', { vtools: 210090 }),
  e('cs-workshop-2019-2', '2019-09-25', 'Workshop Computer Society Chapter 2.0', 'workshop', { series: 'cs-workshops-2019', vtools: 210089 }),
  e('cs-workshop-2019-1', '2019-09-18', 'Workshop Computer Society Chapter 1.0', 'workshop', { series: 'cs-workshops-2019', vtools: 210088 }),
  e('web-training-2018', '2018-11-10', 'HTML, CSS, JS Training Session', 'workshop', { vtools: 183763 }),
  e('cs-workshop-2018-4', '2018-10-17', 'Workshop CS 4.0', 'workshop', { series: 'cs-workshops-2018', vtools: 182750 }),
  e('ieee-day-2018', '2018-10-10', 'IEEE Day 2018 — CS Booth', 'outreach', { vtools: 182751 }),
  e('cs-workshop-2018-3', '2018-10-06', 'Workshop CS 3.0', 'workshop', { series: 'cs-workshops-2018', vtools: 182749 }),
  e('cs-workshop-2018-2', '2018-09-26', 'Workshop CS 2.0', 'workshop', { series: 'cs-workshops-2018', vtools: 182747 }),
  e('cs-workshop-2018-1', '2018-09-19', 'Workshop CS 1.0', 'workshop', { series: 'cs-workshops-2018', vtools: 182537 }),
]

export const vtoolsUrl = (id: number) => `https://events.vtools.ieee.org/m/${id}`

/** Events with enough content for their own page. */
export const hasDetail = (event: EventItem) => Boolean(event.summary)

export const eventYears = [...new Set(events.map((ev) => ev.date.slice(0, 4)))]
  .sort()
  .reverse()

/** Newest first. */
export const sortedEvents = [...events].sort((a, b) => b.date.localeCompare(a.date))

export const findEvent = (slug: string | undefined) => events.find((ev) => ev.slug === slug)
