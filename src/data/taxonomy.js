// Technology Stack Taxonomy
// Layer → Category → Technology (three-level taxonomy)

export const TAXONOMY = [
  // ─── FRONTEND ─────────────────────────────────────────────────────────────
  {
    layer: 'Frontend',
    categories: [
      {
        category: 'UI Framework',
        technologies: [
          { id: 'react',     name: 'React',     aliases: ['reactjs', 'react.js'] },
          { id: 'vue',       name: 'Vue.js',    aliases: ['vuejs', 'vue'] },
          { id: 'angular',   name: 'Angular',   aliases: ['angularjs'] },
          { id: 'svelte',    name: 'Svelte',    aliases: [] },
          { id: 'nextjs',    name: 'Next.js',   aliases: ['next', 'nextjs'] },
          { id: 'nuxtjs',    name: 'Nuxt.js',   aliases: ['nuxt'] },
          { id: 'flutter',   name: 'Flutter',   aliases: [] },
          { id: 'reactnative', name: 'React Native', aliases: ['react-native'] },
        ],
      },
      {
        category: 'Markup',
        technologies: [
          { id: 'html',  name: 'HTML',  aliases: ['html5'] },
          { id: 'jsx',   name: 'JSX',   aliases: [] },
          { id: 'tsx',   name: 'TSX',   aliases: [] },
        ],
      },
      {
        category: 'Styling',
        technologies: [
          { id: 'css',        name: 'CSS',        aliases: ['css3'] },
          { id: 'tailwind',   name: 'Tailwind CSS', aliases: ['tailwindcss'] },
          { id: 'sass',       name: 'Sass',       aliases: ['scss'] },
          { id: 'styledcomp', name: 'Styled Components', aliases: ['styled-components'] },
          { id: 'mui',        name: 'Material UI', aliases: ['material-ui', 'mui'] },
          { id: 'chakra',     name: 'Chakra UI',  aliases: ['chakra-ui'] },
          { id: 'antd',       name: 'Ant Design', aliases: ['antd', 'ant-design'] },
        ],
      },
      {
        category: 'Build Tool',
        technologies: [
          { id: 'vite',    name: 'Vite',    aliases: [] },
          { id: 'webpack', name: 'Webpack', aliases: [] },
          { id: 'parcel',  name: 'Parcel',  aliases: [] },
          { id: 'rollup',  name: 'Rollup',  aliases: [] },
        ],
      },
      {
        category: 'State Management',
        technologies: [
          { id: 'redux',   name: 'Redux',   aliases: ['react-redux'] },
          { id: 'zustand', name: 'Zustand', aliases: [] },
          { id: 'mobx',    name: 'MobX',    aliases: [] },
          { id: 'recoil',  name: 'Recoil',  aliases: [] },
        ],
      },
    ],
  },
  // ─── BACKEND ──────────────────────────────────────────────────────────────
  {
    layer: 'Backend',
    categories: [
      {
        category: 'Language',
        technologies: [
          { id: 'nodejs',  name: 'Node.js',  aliases: ['node', 'nodejs'] },
          { id: 'python',  name: 'Python',   aliases: [] },
          { id: 'java',    name: 'Java',     aliases: [] },
          { id: 'go',      name: 'Go',       aliases: ['golang'] },
          { id: 'rust',    name: 'Rust',     aliases: [] },
          { id: 'csharp',  name: 'C#',       aliases: ['csharp', 'dotnet'] },
          { id: 'ruby',    name: 'Ruby',     aliases: [] },
          { id: 'php',     name: 'PHP',      aliases: [] },
          { id: 'typescript', name: 'TypeScript', aliases: ['ts'] },
          { id: 'javascript', name: 'JavaScript', aliases: ['js'] },
        ],
      },
      {
        category: 'Application Framework',
        technologies: [
          { id: 'express',   name: 'Express.js', aliases: ['express', 'expressjs'] },
          { id: 'fastapi',   name: 'FastAPI',    aliases: [] },
          { id: 'django',    name: 'Django',     aliases: [] },
          { id: 'flask',     name: 'Flask',      aliases: [] },
          { id: 'spring',    name: 'Spring Boot', aliases: ['spring', 'springboot'] },
          { id: 'rails',     name: 'Ruby on Rails', aliases: ['rails', 'ror'] },
          { id: 'nestjs',    name: 'NestJS',    aliases: ['nest'] },
          { id: 'gin',       name: 'Gin',        aliases: [] },
          { id: 'actix',     name: 'Actix',      aliases: [] },
          { id: 'laravel',   name: 'Laravel',    aliases: [] },
        ],
      },
      {
        category: 'API Protocol',
        technologies: [
          { id: 'rest',     name: 'REST API',  aliases: ['restapi', 'restful'] },
          { id: 'graphql',  name: 'GraphQL',   aliases: [] },
          { id: 'grpc',     name: 'gRPC',      aliases: [] },
          { id: 'websocket', name: 'WebSocket', aliases: ['ws', 'socket.io'] },
          { id: 'mqtt',     name: 'MQTT',      aliases: [] },
        ],
      },
    ],
  },
  // ─── DATA ─────────────────────────────────────────────────────────────────
  {
    layer: 'Data',
    categories: [
      {
        category: 'Relational Database',
        technologies: [
          { id: 'postgresql', name: 'PostgreSQL', aliases: ['postgres', 'pg'] },
          { id: 'mysql',      name: 'MySQL',      aliases: [] },
          { id: 'sqlite',     name: 'SQLite',     aliases: [] },
          { id: 'mssql',      name: 'SQL Server', aliases: ['mssql'] },
        ],
      },
      {
        category: 'NoSQL Database',
        technologies: [
          { id: 'mongodb',    name: 'MongoDB',    aliases: ['mongo'] },
          { id: 'firestore',  name: 'Firestore',  aliases: [] },
          { id: 'redis',      name: 'Redis',      aliases: [] },
          { id: 'cassandra',  name: 'Cassandra',  aliases: [] },
          { id: 'dynamodb',   name: 'DynamoDB',   aliases: [] },
          { id: 'supabase',   name: 'Supabase',   aliases: [] },
        ],
      },
      {
        category: 'ORM / ODM',
        technologies: [
          { id: 'prisma',    name: 'Prisma',    aliases: [] },
          { id: 'sqlalchemy', name: 'SQLAlchemy', aliases: [] },
          { id: 'mongoose',  name: 'Mongoose',  aliases: [] },
          { id: 'sequelize', name: 'Sequelize', aliases: [] },
          { id: 'typeorm',   name: 'TypeORM',   aliases: [] },
        ],
      },
      {
        category: 'Data Processing',
        technologies: [
          { id: 'pandas',  name: 'Pandas',  aliases: [] },
          { id: 'spark',   name: 'Apache Spark', aliases: ['pyspark'] },
          { id: 'kafka',   name: 'Apache Kafka', aliases: ['kafka'] },
          { id: 'airflow', name: 'Apache Airflow', aliases: [] },
        ],
      },
    ],
  },
  // ─── INFRASTRUCTURE ───────────────────────────────────────────────────────
  {
    layer: 'Infrastructure',
    categories: [
      {
        category: 'Containerization',
        technologies: [
          { id: 'docker',     name: 'Docker',     aliases: [] },
          { id: 'kubernetes', name: 'Kubernetes',  aliases: ['k8s'] },
          { id: 'compose',    name: 'Docker Compose', aliases: ['docker-compose'] },
        ],
      },
      {
        category: 'Cloud Platform',
        technologies: [
          { id: 'aws',   name: 'AWS',         aliases: ['amazon web services'] },
          { id: 'gcp',   name: 'Google Cloud', aliases: ['gcp', 'google cloud'] },
          { id: 'azure', name: 'Azure',        aliases: ['microsoft azure'] },
          { id: 'vercel', name: 'Vercel',      aliases: [] },
          { id: 'netlify', name: 'Netlify',    aliases: [] },
          { id: 'heroku', name: 'Heroku',      aliases: [] },
          { id: 'render', name: 'Render',      aliases: [] },
        ],
      },
      {
        category: 'CI / CD',
        technologies: [
          { id: 'githubactions', name: 'GitHub Actions', aliases: ['github-actions'] },
          { id: 'jenkins',       name: 'Jenkins',        aliases: [] },
          { id: 'gitlab-ci',     name: 'GitLab CI',      aliases: ['gitlab-ci/cd'] },
          { id: 'circleci',      name: 'CircleCI',       aliases: [] },
        ],
      },
      {
        category: 'Monitoring',
        technologies: [
          { id: 'prometheus', name: 'Prometheus', aliases: [] },
          { id: 'grafana',    name: 'Grafana',    aliases: [] },
          { id: 'sentry',     name: 'Sentry',     aliases: [] },
          { id: 'datadog',    name: 'Datadog',    aliases: [] },
        ],
      },
    ],
  },
  // ─── AI / ANALYTICS ───────────────────────────────────────────────────────
  {
    layer: 'AI / Analytics',
    categories: [
      {
        category: 'Machine Learning',
        technologies: [
          { id: 'tensorflow', name: 'TensorFlow', aliases: ['tf'] },
          { id: 'pytorch',    name: 'PyTorch',    aliases: ['torch'] },
          { id: 'sklearn',    name: 'scikit-learn', aliases: ['sklearn', 'scikit'] },
          { id: 'keras',      name: 'Keras',      aliases: [] },
          { id: 'xgboost',    name: 'XGBoost',    aliases: [] },
        ],
      },
      {
        category: 'LLM / NLP',
        technologies: [
          { id: 'openai',     name: 'OpenAI API', aliases: ['openai', 'chatgpt', 'gpt'] },
          { id: 'langchain',  name: 'LangChain',  aliases: [] },
          { id: 'huggingface', name: 'Hugging Face', aliases: ['transformers'] },
          { id: 'llamaindex', name: 'LlamaIndex', aliases: [] },
          { id: 'gemini',     name: 'Gemini API', aliases: ['google-generativeai'] },
        ],
      },
      {
        category: 'Computer Vision',
        technologies: [
          { id: 'opencv',    name: 'OpenCV',    aliases: ['cv2'] },
          { id: 'yolo',      name: 'YOLO',      aliases: ['yolov5', 'yolov8', 'ultralytics'] },
          { id: 'pillow',    name: 'Pillow',    aliases: ['pil'] },
          { id: 'detectron', name: 'Detectron2', aliases: [] },
        ],
      },
      {
        category: 'Data Visualization',
        technologies: [
          { id: 'matplotlib', name: 'Matplotlib', aliases: ['plt'] },
          { id: 'seaborn',    name: 'Seaborn',    aliases: [] },
          { id: 'plotly',     name: 'Plotly',     aliases: [] },
          { id: 'd3',         name: 'D3.js',      aliases: ['d3js'] },
          { id: 'recharts',   name: 'Recharts',   aliases: [] },
        ],
      },
    ],
  },
  // ─── EMBEDDED / IOT ───────────────────────────────────────────────────────
  {
    layer: 'Embedded / IoT',
    categories: [
      {
        category: 'Platform',
        technologies: [
          { id: 'arduino',    name: 'Arduino',       aliases: [] },
          { id: 'raspberrypi', name: 'Raspberry Pi', aliases: ['raspi', 'rpi'] },
          { id: 'esp32',      name: 'ESP32',         aliases: ['esp-idf'] },
          { id: 'stm32',      name: 'STM32',         aliases: [] },
        ],
      },
      {
        category: 'Communication',
        technologies: [
          { id: 'mqtt_proto', name: 'MQTT',       aliases: [] },
          { id: 'ble',        name: 'Bluetooth LE', aliases: ['ble', 'bluetooth'] },
          { id: 'zigbee',     name: 'Zigbee',     aliases: [] },
          { id: 'lora',       name: 'LoRa',       aliases: ['lorawan'] },
        ],
      },
    ],
  },
  // ─── MOBILE ───────────────────────────────────────────────────────────────
  {
    layer: 'Mobile',
    categories: [
      {
        category: 'Framework',
        technologies: [
          { id: 'kotlin',     name: 'Kotlin (Android)', aliases: ['kotlin'] },
          { id: 'swift',      name: 'Swift (iOS)',       aliases: ['swiftui'] },
          { id: 'flutter_mob', name: 'Flutter',         aliases: [] },
          { id: 'expo',       name: 'Expo',             aliases: [] },
        ],
      },
    ],
  },
  // ─── SECURITY ─────────────────────────────────────────────────────────────
  {
    layer: 'Security',
    categories: [
      {
        category: 'Authentication',
        technologies: [
          { id: 'jwt',   name: 'JWT',   aliases: ['json web token'] },
          { id: 'oauth', name: 'OAuth', aliases: ['oauth2'] },
          { id: 'firebase_auth', name: 'Firebase Auth', aliases: [] },
          { id: 'auth0', name: 'Auth0', aliases: [] },
          { id: 'supabase_auth', name: 'Supabase Auth', aliases: [] },
        ],
      },
      {
        category: 'Encryption',
        technologies: [
          { id: 'bcrypt', name: 'bcrypt',    aliases: [] },
          { id: 'aes',    name: 'AES',       aliases: [] },
          { id: 'ssl_tls', name: 'SSL/TLS',  aliases: ['https'] },
        ],
      },
    ],
  },
];

// Build flat technology lookup by id
export const TECH_BY_ID = {};
export const TECH_BY_ALIAS = {};

TAXONOMY.forEach(({ layer, categories }) => {
  categories.forEach(({ category, technologies }) => {
    technologies.forEach((tech) => {
      TECH_BY_ID[tech.id] = { ...tech, layer, category };
      TECH_BY_ALIAS[tech.name.toLowerCase()] = tech.id;
      tech.aliases.forEach((alias) => {
        TECH_BY_ALIAS[alias.toLowerCase()] = tech.id;
      });
    });
  });
});

/**
 * Normalize a technology name to its canonical id.
 * Returns null if not found.
 */
export function normalizeTechName(name) {
  if (!name) return null;
  const lower = name.toLowerCase().trim();
  return TECH_BY_ALIAS[lower] || null;
}

/**
 * Get tech info by id.
 */
export function getTechById(id) {
  return TECH_BY_ID[id] || null;
}

/**
 * Get all unique layers.
 */
export function getLayers() {
  return TAXONOMY.map(t => t.layer);
}

/**
 * Get categories for a layer.
 */
export function getCategoriesForLayer(layer) {
  const entry = TAXONOMY.find(t => t.layer === layer);
  return entry ? entry.categories.map(c => c.category) : [];
}

/**
 * Get all technologies flat.
 */
export function getAllTechnologies() {
  const all = [];
  TAXONOMY.forEach(({ layer, categories }) => {
    categories.forEach(({ category, technologies }) => {
      technologies.forEach(tech => all.push({ ...tech, layer, category }));
    });
  });
  return all;
}

/**
 * Maturity label metadata.
 */
export const MATURITY_LEVELS = {
  IDEA: {
    label: 'Idea',
    color: 'idea',
    badgeClass: 'badge-idea',
    description: 'The concept or problem is documented, but no implementation evidence has been established.',
    icon: 'lightbulb',
    criteria: [
      'Problem statement or concept is documented',
      'No implementation evidence required',
    ],
    insufficient: [
      'A README that describes planned features',
      'A repository with no code commits',
    ],
  },
  PROTOTYPE: {
    label: 'Prototype',
    color: 'prototype',
    badgeClass: 'badge-prototype',
    description: 'A demonstration or partial workflow is available, showing early implementation.',
    icon: 'flask',
    criteria: [
      'Some implementation code is present',
      'A partial workflow or demonstration can be identified',
    ],
    insufficient: [
      'Only dependency files without implementation code',
      'Only configuration files',
    ],
  },
  WORKING: {
    label: 'Working',
    color: 'working',
    badgeClass: 'badge-working',
    description: 'The core intended workflow has been tested against stated criteria, with relevant execution or test evidence.',
    icon: 'check-circle',
    criteria: [
      'Core workflow implementation is present',
      'Test files or CI configuration exists with passing evidence',
    ],
    insufficient: [
      'A test file does not prove tests pass',
      'A CI configuration alone does not prove passing builds',
    ],
  },
  DEPLOYED: {
    label: 'Deployed',
    color: 'deployed',
    badgeClass: 'badge-deployed',
    description: 'An accessible deployment has been checked, with a recorded verification date.',
    icon: 'globe',
    criteria: [
      'An accessible deployment URL has been verified',
      'Verification date is recorded',
    ],
    insufficient: [
      'A Dockerfile or deployment config alone',
      'A README mentioning deployment',
    ],
  },
  UNKNOWN: {
    label: 'Needs Review',
    color: 'unknown',
    badgeClass: 'badge-unknown',
    description: 'Evidence is missing, contradictory, inaccessible or too weak to support a reliable label.',
    icon: 'help-circle',
    criteria: [],
    insufficient: [],
  },
};

export const DOMAINS = [
  'Healthcare & Biotech',
  'Agriculture & Food Tech',
  'Education Technology',
  'Fintech & Payments',
  'Smart Cities & Infrastructure',
  'Environment & Sustainability',
  'Defense & Security',
  'Logistics & Supply Chain',
  'Social Impact',
  'Energy',
  'Manufacturing',
  'Tourism & Culture',
  'Legal & Governance',
  'Transportation',
  'Entertainment & Media',
  'Other',
];

export const DETECTION_METHODS = {
  DEPENDENCY_FILE: 'dependency_file',
  README: 'readme',
  FILE_EXTENSION: 'file_extension',
  DIRECTORY_STRUCTURE: 'directory_structure',
  CI_CONFIG: 'ci_config',
  DEPLOYMENT_CONFIG: 'deployment_config',
  DECLARED: 'declared',
  MANUAL: 'manual',
};

export const EVIDENCE_TYPES = {
  DEPENDENCY_MANIFEST: 'Dependency Manifest',
  README_MENTION: 'README Mention',
  SOURCE_FILE: 'Source File',
  CI_PIPELINE: 'CI Pipeline',
  DEPLOYMENT_CONFIG: 'Deployment Configuration',
  LIVE_URL: 'Live URL Check',
  TEST_FILE: 'Test File',
  DIRECTORY_STRUCTURE: 'Directory Structure',
  MANUAL: 'Manual Review',
};

export const EVIDENCE_STATUSES = {
  DETECTED: 'detected',
  SUGGESTED: 'suggested',
  REVIEWED: 'reviewed',
  NEEDS_CORRECTION: 'needs_correction',
  UNAVAILABLE: 'unavailable',
  CONFLICTING: 'conflicting',
};

export const REVIEW_STATUSES = {
  UNREVIEWED: 'unreviewed',
  REVIEWED: 'reviewed',
  NEEDS_CORRECTION: 'needs_correction',
  IN_PROGRESS: 'in_progress',
};

export const REPO_ACCESS_STATUSES = {
  ACCESSIBLE: 'accessible',
  PRIVATE: 'private',
  NOT_FOUND: 'not_found',
  RATE_LIMITED: 'rate_limited',
  NOT_CHECKED: 'not_checked',
  ERROR: 'error',
};
