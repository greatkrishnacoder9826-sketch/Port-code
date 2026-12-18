import { GITHUB_PROFILE_URL } from './navigation';

export const ABOUT_CONTENT = {
  eyebrow: '01 / About & Stack',
  heading: 'Building intelligent AI pipelines & data-driven systems.',
  roleBadge: 'DUCAT Institute • IGNOU BCA',
  availabilityBadge: 'Open to Work • Noida, IN',
  cardHeadline: 'Data Analyst & Machine Learning Engineer',
  bio: 'Trained in Data Science and Machine Learning at DUCAT Institute and currently pursuing BCA at IGNOU. Hands-on experience across ML, Deep Learning, Computer Vision, NLP, Generative AI, Data Analysis, and Power BI. Actively building agentic AI pipelines with LangChain/LangGraph, RAG-based meeting intelligence, and deep learning applications.',
  coreFocusPills: [
    'Agentic AI & RAG',
    'Deep Learning & CV',
    'Data Analysis & Power BI',
    'FastAPI & ML Systems',
  ],
  quickConnect: {
    linkedinUrl: 'https://www.linkedin.com/in/krishna-great-226290417/',
    email: 'greatkrishnashah@gmail.com',
    githubUrl: GITHUB_PROFILE_URL,
  },
  stats: [
    { target: 46, suffix: '+', label: 'Projects Built' },
    { target: 67, suffix: '', label: 'GitHub Repos' },
    { target: 295, suffix: '+', label: 'Yearly Contributions' },
  ],
  focusAreas: [
    {
      title: 'Agentic AI & RAG Systems',
      description:
        'Building multi-agent pipelines with LangChain/LangGraph, ChromaDB, and RAG-based meeting intelligence.',
    },
    {
      title: 'Deep Learning, CV & Analytics',
      description:
        'Shipping CNN, GRU, Transformer, and Power BI solutions backed by clean FastAPI and Python engineering.',
    },
  ],
};

export const TECH_STACK_CATEGORIES = [
  {
    id: 'languages-db',
    shortLabel: 'Languages & DB',
    title: 'Languages & Databases',
    accent: 'emerald',
    skills: ['Python', 'SQL', 'MySQL'],
  },
  {
    id: 'genai-agents',
    shortLabel: 'GenAI & Agents',
    title: 'Generative AI & Agents',
    accent: 'cyan',
    skills: [
      'LangChain',
      'LangGraph',
      'RAG',
      'Groq',
      'Mistral',
      'Gemini API',
      'ChromaDB',
      'LoRA/PEFT',
    ],
  },
  {
    id: 'machine-learning',
    shortLabel: 'Machine Learning',
    title: 'Machine Learning',
    accent: 'teal',
    skills: ['Scikit-learn', 'SVM', 'KNN', 'Decision Tree', 'Naive Bayes', 'K-Means'],
  },
  {
    id: 'deep-learning',
    shortLabel: 'Deep Learning',
    title: 'Deep Learning',
    accent: 'emerald',
    skills: ['TensorFlow', 'Keras', 'CNN', 'RNN', 'LSTM', 'GRU', 'Transformers'],
  },
  {
    id: 'cv-nlp',
    shortLabel: 'CV & NLP',
    title: 'Computer Vision & NLP',
    accent: 'cyan',
    skills: ['OpenCV', 'DeepFace', 'YOLOv8', 'SBERT', 'NLTK', 'TextBlob'],
  },
  {
    id: 'data-bi',
    shortLabel: 'Data & BI',
    title: 'Data Analysis & BI',
    accent: 'teal',
    skills: ['Pandas', 'NumPy', 'Matplotlib', 'Seaborn', 'Power BI', 'DAX', 'Excel VBA'],
  },
  {
    id: 'tools-frameworks',
    shortLabel: 'Tools',
    title: 'Tools & Frameworks',
    accent: 'emerald',
    skills: ['FastAPI', 'Streamlit', 'Tkinter', 'Git', 'GitHub', 'Jupyter'],
  },
];
