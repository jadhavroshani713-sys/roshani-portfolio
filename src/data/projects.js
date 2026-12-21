export const categories = [
  'All',
  'Data Science',
  'Social Impact',
  'Web & Civic Tech',
]

export const projects = [
  {
    title: 'Data Analysis Dashboard',
    description:
      'Interactive CSV dashboard for exploring data, reviewing summary metrics and statistics, and creating visualizations.',
    category: 'Data Science',
    tech: ['Python', 'Pandas', 'Matplotlib', 'Seaborn', 'Streamlit'],
    highlights: [
      'Loads a sample CSV dataset and displays summary metrics and data-quality information',
      'Includes interactive data analysis, visualizations, and generated observations',
    ],
    repo: 'https://github.com/jadhavroshani713-sys/data-analysis-dashboard',
    demo: 'https://jadhavroshani713-sys-data-analysis-dashboard-app-ysb6ba.streamlit.app/',
    image: '/images/data-analysis-dashboard.png',
  },
  {
    title: 'RiverGuard AI',
    description:
      'Community river-monitoring platform for reporting pollution, coordinating cleanup drives, and tracking restoration activity.',
    category: 'Social Impact',
    tech: ['React', 'Vite', 'Tailwind CSS', 'Gemini AI'],
    highlights: [
      'Supports pollution reports and community cleanup coordination',
      'Tracks reports through cleanup and restoration workflows',
    ],
    repo: 'https://github.com/jadhavroshani713-sys/Rivergaurd--AI',
    demo: 'https://riverguard-ai.vercel.app/',
    image: '/images/riverguard-ai.png',
  },
  {
    title: 'City Life Navigator',
    description:
      'Interactive city navigation experience combining maps, local discovery, safety tools, and citizen-focused urban information.',
    category: 'Web & Civic Tech',
    tech: ['Interactive Maps', 'Urban Navigation', 'Safety Tools'],
    highlights: [
      'Offers interactive map, food and stays, history, and safety views',
      'Supports city selection for Pune, Mumbai, and Bengaluru',
    ],
    repo: 'https://github.com/jadhavroshani713-sys/prompt-war-dypcoei',
    demo: 'https://prompt-war-dypcoei.vercel.app/',
    image: '/images/city-life-navigator.png',
  },
]
