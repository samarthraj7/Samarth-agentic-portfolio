/**
 * Everything the site renders. Edit here, not in the components.
 *
 * The chat assistant reads from `profileData.js` (SYSTEM_PROMPT) instead — the
 * two files describe the same person for two different audiences.
 */

export const PROFILE = {
  name: 'Samarth Rajendra',
  initials: 'SR',
  role: 'Agentic AI & Robotics Perception',
  location: 'Los Angeles, CA',
  /* Non-breaking hyphens (\u2011): on a phone this line wraps, and a break in
     the middle of "Full-time" reads badly. */
  status: 'Open to 6\u2011month Spring 2027 co\u2011ops · Full\u2011time from June 2027',
  tagline: 'I build agentic AI that ships to real people.',
  intro:
    'Founder of Priora and MS Computer Science (AI) at USC, working on agentic systems, robot perception and GPU-accelerated inference. Before that I spent a year and a half at British Telecom taking generative AI from notebook to production — 27,000 people use what I built. Three published papers, and I play cricket for USC.',
};

export const LINKS = {
  email: 'samarth.rajendra@usc.edu',
  phone: '+1 (213) 868-0656',
  linkedin: 'https://www.linkedin.com/in/samarth-rajendra',
  github: 'https://github.com/samarthraj7',
  instagram: 'https://www.instagram.com/samarth_raj7',
  resume: '/resume.pdf',
};

/** The band that runs between sections. */
export const MARQUEE_LINES = [
  'Agentic AI in production',
  'Robot perception and GPU-accelerated inference',
  'Research that leaves the lab',
];

export const STATS = [
  { value: '27K+', label: 'Users on systems I shipped' },
  { value: '£10M', label: 'Projected five-year savings' },
  { value: '3', label: 'Published papers' },
  { value: '~90%', label: 'AI spend cut on Priora' },
];

export const EXPERIENCE = [
  {
    n: '01',
    company: 'Priora',
    role: 'Founder',
    period: 'May 2026 — Present',
    place: 'Los Angeles, CA',
    body: 'Priora turns multi-tab pre-meeting research into a ready dossier in about three minutes. It began as my work at Second Differential and grew into a product of its own — applied to Y Combinator.',
    points: [
      'A wave-based orchestrator runs 10+ enrichment connectors in parallel with failure isolation',
      'Identity-locked LLM synthesis grounds every fact to one canonical profile, so nothing is attributed to the wrong person',
      'Cut AI spend by roughly 90% with a dual-layer cache serving repeat lookups at zero model cost, plus RAG top-k retrieval over profile facts',
      'Shipped on React Native and Expo with a FastAPI backend, instrumented with per-call token and cost telemetry',
    ],
  },
  {
    n: '02',
    company: 'Second Differential',
    role: 'Agentic AI Intern',
    period: 'May 2026 — Present',
    place: 'Los Angeles, CA',
    body: 'Building agentic systems end to end — the work that Priora grew out of.',
    points: [
      'Architected a full-stack AI pitch deck analysis tool: automated team research by web scraping, due diligence question generation, valuation estimation, and an invest/pass recommendation',
      'Tested on 50+ decks, cutting analysis from 15+ minutes to under 2 while matching human VC investment calls in the majority of cases',
    ],
  },
  {
    n: '03',
    company: 'USC Information Technology Services',
    role: 'Solutions Programmer',
    period: 'Nov 2025 — Present',
    place: 'Los Angeles, CA',
    body: 'Automating classroom space utilization analysis from cameras nobody would call fit for the purpose.',
    points: [
      'Engineered a computer vision pipeline on legacy low-resolution classroom cameras, reaching 91% detection accuracy against a 98% production target',
      'Replaces manual inspection of room usage across campus',
    ],
  },
  {
    n: '04',
    company: 'British Telecom Group',
    role: 'Data Science & Gen AI Professional',
    period: 'Jul 2024 — Jul 2025',
    place: 'Bengaluru, India',
    body: 'Architected and launched the core modules of the Summary Assist Model — config-driven prompt orchestration, fine-tuning, RAG with top-10 embedding retrieval, and agentic prompting.',
    points: [
      'Cut summary rejection rates from 70% to roughly 20% across successive releases',
      'Served 27,000+ active users, with projected savings of £10M over five years',
      'Built a customer persona module on GCP and Gemini that turns engineer visit notes into plain language — £600K of annual potential',
      'Evaluated 5+ LLMs (GPT, Claude Sonnet, Llama, Gemini) and guided stakeholders to a 30% cost reduction at equal response quality',
      'Pioneered a RAGAs-based LLM evaluation guide that halved issue identification and resolution cycles',
    ],
  },
  {
    n: '05',
    company: 'British Telecom Group',
    role: 'Associate Software Intern',
    period: 'Jan 2024 — Jul 2024',
    place: 'Bengaluru, India',
    body: 'Designed LLM pipelines on GCP for contract management and call record summarization.',
    points: [
      'Reduced document processing time by 75%',
      'Took pipeline execution from 120s to 20s — an 83% reduction — and shipped it to production',
    ],
  },
];

export const EDUCATION = [
  {
    school: 'University of Southern California',
    degree: 'MS Computer Science — Artificial Intelligence',
    period: 'Aug 2025 — May 2027',
    place: 'Los Angeles, CA',
    detail: 'GPA 3.9 / 4.0 · Deep Learning · NLP · Analysis of Algorithms · Multimedia System Design',
  },
  {
    school: 'PES University',
    degree: 'B.Tech Computer Science',
    period: 'Dec 2020 — May 2024',
    place: 'Bengaluru, India',
    detail: 'GPA 8.87 / 10',
  },
];

/**
 * `link` is the live repo. Entries still pointing at the bare profile URL have
 * no public repo yet — swap in the real one when you push it.
 */
const GH = 'https://github.com/samarthraj7';

export const PROJECTS = [
  {
    n: '01',
    title: 'FailureNet',
    kind: 'Robotics · Multimodal · Ongoing',
    year: '2026',
    body: 'Proactive robot fault detection. A Swin Transformer visual backbone and a 1D-CNN telemetry stream are fused by an attention layer that emits real-time fault probability scores, trained on simulated joint and motor signals in PyBullet.',
    metrics: ['Multimodal fusion', 'Real-time scoring'],
    link: GH,
  },
  {
    n: '02',
    title: 'CUDA Segmentation Inference Engine',
    kind: 'GPU systems · CUDA · ViT',
    year: '2026',
    body: 'ViT-based semantic segmentation made fast enough for live video. Custom CUDA kernels for patch embedding and multi-head self-attention cut per-frame latency below 12ms on Cityscapes.',
    metrics: ['8× faster than CPU', '<12ms per frame'],
    link: GH,
  },
  {
    n: '03',
    title: 'Cricket Scenario Recommender',
    kind: 'Research · BERT · Published',
    year: '2023',
    body: 'A first-of-its-kind BERT system for cricket tactics. An ANN predicts batting motive from runs required, balls remaining and wickets down; a masked language model then recommends the shot, and KeyBERT pulls line, length and field position straight out of match commentary.',
    metrics: ['85% tactical accuracy', '500+ scenarios analysed'],
    link: GH,
  },
  {
    n: '04',
    title: 'From Pixels to Plow',
    kind: 'Research · LSTM · Published',
    year: '2024',
    body: 'Twelve years of NASA MODIS imagery over Karnataka, turned into crop yield forecasts. Three stacked LSTM layers read NDVI as a 12-step monthly sequence and map the output back onto real growth stages for rice, jowar, ragi, corn and areca nut.',
    metrics: ['0.12 test RMSE', '12 years of satellite data'],
    link: `${GH}/Agricultural-Predictions-Using-Satellite-Imagery-and-NDVI`,
  },
  {
    n: '05',
    title: 'StatHive',
    kind: 'Dataset · Published',
    year: '2023',
    body: 'A ball-by-ball cricket dataset built from scratch: commentary scraped from ESPNCricinfo and Cricbuzz, structured events from Cricsheet, then BERT keyword extraction to recover the shot played on every delivery.',
    metrics: ['5-phase pipeline', 'Ball-level granularity'],
    link: GH,
  },
  {
    n: '06',
    title: 'Student Life Optimization',
    kind: 'Ongoing research at USC',
    year: '2026',
    body: 'Predicting student wellbeing without ever asking students to label their own stress. An MLP handles stress prediction, random forests forecast satisfaction across ten life domains, and Ollama-served LLMs generate interventions with no templates.',
    metrics: ['R² 0.78 preliminary', '50+ behavioural features'],
    link: GH,
  },
  {
    n: '07',
    title: 'Street Scene Segmentation',
    kind: 'Vision Transformer · PyTorch',
    year: '2023',
    body: 'Urban scene classification on Cityscapes with a Vision Transformer, tuned through optimized patch embedding strategies.',
    metrics: ['96% accuracy'],
    link: GH,
  },
  {
    n: '08',
    title: 'Kafka Emulation',
    kind: 'Distributed systems · Sockets',
    year: '2023',
    body: 'A messaging broker written on raw sockets, holding 10+ concurrent clients across 5 distributed nodes.',
    metrics: ['90% delivery reliability'],
    link: `${GH}/BigData-Kafka_clone_using_socket_programming`,
  },
];

export const PUBLICATIONS = [
  {
    title:
      'The Winning Edge: Dominating the Game with a Hybrid Content-Based Cricket Scenario Recommender System',
    venue: 'WorldS4 2023, London — Springer',
    authors: 'S. N. Bhargav, S. Rajendra, C. B. Sankalp, Rohan, K. S. Srinivas',
  },
  {
    title: 'From Pixels to Plow: Enhancing Agricultural Yield with Satellite Data',
    venue: 'ICICC 2024 — Springer',
    authors: 'S. N. Bhargav, S. Rajendra, C. B. Sankalp, Rohan, K. S. Srinivas',
  },
  {
    title: 'Unveiling StatHive: Decoding the Game Ball By Ball',
    venue: 'Gradiva Review Journal, Vol 9 Issue 7, 2023 — ISSN 0363-8057',
    authors: 'S. N. Bhargav, S. Rajendra, C. B. Sankalp, Rohan, K. S. Srinivas',
  },
];

export const SKILLS = [
  {
    group: 'Robotics & vision',
    items: ['ROS 2', 'PyBullet', 'Gazebo', 'OpenCV', 'Semantic segmentation', 'Object detection'],
  },
  {
    group: 'Deep learning',
    items: ['PyTorch', 'TensorFlow', 'Hugging Face', 'ViT · Swin · CvT · MViT', 'LSTM', 'RL'],
  },
  {
    group: 'GPU & systems',
    items: ['CUDA', 'Parallel computing', 'GPU memory optimization', 'Docker', 'Kubernetes'],
  },
  {
    group: 'Agentic AI',
    items: ['LangChain', 'LangGraph', 'Agents SDK', 'RAG', 'Multi-agent systems', 'Fine-tuning'],
  },
  {
    group: 'Cloud',
    items: ['GCP Vertex AI', 'BigQuery', 'AWS SageMaker', 'Lambda', 'DynamoDB'],
  },
  {
    group: 'Building',
    items: ['Python', 'C++', 'JavaScript', 'React · React Native', 'FastAPI · Flask', 'Postgres'],
  },
];

/**
 * The other half of the page. Drop matching files into `public/images/` —
 * see the README there for the expected names.
 */
export const LIFE = {
  intro:
    'I am not only the résumé. I grew up around farming, which is why the agriculture research is personal rather than academic. I open the bowling for USC, I am in the gym most mornings, and I will drive across LA for a café I have not tried yet.',
  /* The gallery is a 6-column grid: a standard card takes 2 columns, `wide`
     takes 3. Two wides fill the first row, three standard cards the second. */
  cards: [
    {
      src: '/images/cricket.jpg',
      caption: 'USC cricket',
      note: 'Opening the bowling for the university team. The reason half my research is about cricket.',
      span: 'wide',
    },
    {
      src: '/images/usc.jpg',
      caption: 'USC',
      note: 'Los Angeles since 2025, for the MS in AI. One more year of it.',
      span: 'wide',
    },
    {
      src: '/images/travel.jpg',
      caption: 'The Golden Gate',
      note: 'New cities, new cafés, one long list of places still to go.',
    },
    {
      src: '/images/sequoia.jpg',
      caption: 'General Sherman',
      note: 'Sequoia National Park. Worth every hour of the drive up.',
    },
    {
      src: '/images/bigsur.jpg',
      caption: 'Big Sur',
      note: 'Highway 1, with no particular plan and no hurry.',
    },
  ],
};

export const NOW = [
  'Building Priora into a product people pay for',
  'Working towards AI agents that do real work, not demos',
  'Going deeper on robot perception, Vision Transformers and CUDA',
  'Researching new applications of AI in agriculture and sports analytics',
  'Looking for a research lab or a team shipping GenAI at scale',
  'Considering a PhD if the right advisor and problem line up',
  'Building toward a startup out of the next few years of work',
];

export const NAV = [
  { id: 'work', label: 'Work' },
  { id: 'projects', label: 'Projects' },
  { id: 'research', label: 'Research' },
  { id: 'life', label: 'Life' },
  { id: 'contact', label: 'Contact' },
];
