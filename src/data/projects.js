/**
 * projects.js — Ankit Singh's actual projects.
 *
 * githubUrl / liveUrl: set to null until real links are available.
 * To add links, replace null with the real URL string.
 */
export const projects = [
  {
    id: 1,
    title: 'AI-Based Fraud Detection & Risk Scoring System',
    slug: 'fraud-detection-risk-scoring',
    image: '/images/projects/Screenshot%202026-08-28%20114110.png',
    shortDescription:
      'An intelligent fraud detection and risk assessment platform designed to identify suspicious transactions and generate real-time risk scores using machine learning and rule-based analysis.',
    problem:
      'Traditional fraud detection systems often depend heavily on static rules and may fail to identify new or evolving fraud patterns.',
    solution:
      'The system combines machine-learning based analysis with configurable fraud rules and risk scoring to identify suspicious transactions and help administrators investigate potential fraud.',
    myContribution:
      'Architected and built the full-stack web platform — developing the real-time analytics dashboard, transaction risk evaluation logic, REST APIs, and interactive risk level monitoring.',
    technologies: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Machine Learning', 'Data Analysis', 'REST API', 'JavaScript'],
    keyFeatures: [
      'Transaction fraud detection and pattern analysis',
      'Real-time risk scoring across Low, Medium, High, and Critical tiers',
      'Suspicious activity detection with explainable risk indicators',
      'Fraud analytics dashboard with live stream trends and risk breakdown',
      'Transaction history, multi-criteria filtering, and admin monitoring',
    ],
    category: 'AI / Machine Learning / Full Stack',
    githubUrl: null, // REPLACE: e.g. 'https://github.com/yourhandle/repo-name'
    liveUrl: null,   // REPLACE: e.g. 'https://your-live-demo.com'
    featured: true,
  },
  {
    id: 2,
    title: 'Hospital Database Management System',
    slug: 'hospital-database-management-system',
    image: '/images/projects/Screenshot%202026-08-28%20000011.png',
    shortDescription:
      'A structured hospital management application for managing patients, doctors, appointments, medical records, departments, and hospital-related information through a centralized database system.',
    problem:
      'Manual hospital record management can lead to duplicated information, slow retrieval, and data-management problems.',
    solution:
      'A centralized database-driven system organizes hospital information and provides efficient CRUD operations and structured record management.',
    myContribution:
      'Designed the centralized database schema, built the doctor portal with live schedule status, and implemented patient record management and appointment workflows.',
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'React.js', 'Node.js', 'Express.js', 'MySQL', 'DBMS', 'REST API'],
    keyFeatures: [
      'Patient registration, medical records, and status management',
      'Doctor profile and daily schedule management',
      'Appointment tracking with consultation time metrics and status workflows',
      'Emergency alert monitoring and department management',
      'Structured relational CRUD operations with search and filtering',
    ],
    category: 'Full Stack / DBMS',
    githubUrl: null,
    liveUrl: null,
    featured: true,
  },
  {
    id: 3,
    title: 'Student Performance Prediction System',
    slug: 'student-performance-prediction-system',
    image: '/images/projects/Screenshot%202026-08-28%20111313.png',
    shortDescription:
      'An intelligent academic analytics system designed to analyze student-related data and predict academic performance using data-driven and machine-learning techniques.',
    problem:
      'Educational institutions often need early indicators to identify students who may require additional academic support.',
    solution:
      'The system analyzes academic and related student data to generate performance insights and prediction results that can help identify students who may need intervention.',
    myContribution:
      'Developed the analytics engine interface, integrated logistic regression prediction metrics, and created interactive sliders for real-time performance estimation.',
    technologies: ['Python', 'Machine Learning', 'Logistic Regression', 'Data Analysis', 'React.js', 'JavaScript', 'REST API'],
    keyFeatures: [
      'Student academic data management and historical record tracking',
      'Performance prediction engine with model accuracy and confidence scores',
      'Attendance and study-hour impact analysis with feature importance breakdown',
      'Early risk identification for students requiring academic intervention',
      'Interactive estimation tools with dynamic visual feedback',
    ],
    category: 'AI / Machine Learning / Education',
    githubUrl: null,
    liveUrl: null,
    featured: false,
  },
  {
    id: 4,
    title: 'AI Study Assistant',
    slug: 'ai-study-assistant',
    image: '/images/projects/Screenshot%202026-08-28%20113113.png',
    shortDescription:
      'An AI-powered study assistant designed to help students understand concepts, generate explanations, organize learning, and interact with an intelligent educational assistant.',
    problem:
      'Students often need immediate explanations and personalized learning assistance while studying.',
    solution:
      'The AI Study Assistant provides an interactive AI-based interface where students can ask questions and receive contextual explanations and learning support.',
    myContribution:
      'Designed the conversational interface with interactive learning modes (Explain Again, Quick Quiz, Go Deeper, Simplify), multi-session management, and responsive chat UI.',
    technologies: ['React.js', 'JavaScript', 'Generative AI API', 'Node.js', 'REST API', 'Tailwind CSS'],
    keyFeatures: [
      'AI-powered question answering and structured concept explanations',
      'Personalized learning guidance tailored to student comprehension levels',
      'Interactive study actions: Explain Again, Quick Quiz, Go Deeper, and Simplify',
      'Multi-session workspace with persistent topic history and progression',
      'Responsive conversation interface with quick prompt exploration',
    ],
    category: 'Generative AI / Education',
    githubUrl: null,
    liveUrl: null,
    featured: false,
  },
  {
    id: 5,
    title: 'Real-Time Chat Application',
    slug: 'realtime-chat-application',
    image: '/images/projects/Screenshot%202026-08-28%20112521.png',
    shortDescription:
      'A real-time communication application that enables users to exchange messages through an interactive chat interface with fast message delivery and conversation management.',
    problem:
      'Users need fast and reliable communication without repeatedly refreshing the application.',
    solution:
      'The application uses real-time communication mechanisms to deliver messages instantly and keep conversations synchronized between users.',
    myContribution:
      'Built the full-stack chat application — creating responsive contact management, instant messaging flows, online/offline presence indicators, and clean UI components.',
    technologies: ['React.js', 'Node.js', 'Express.js', 'Socket.IO', 'MongoDB', 'REST API', 'JavaScript'],
    keyFeatures: [
      'Instant real-time messaging with synchronized conversation feeds',
      'One-to-one chat, contact list management, and online status badges',
      'Message history and timestamp tracking',
      'Responsive dark-mode chat layout with media and emoji support',
      'Secure client-server communication with REST API integration',
    ],
    category: 'Full Stack / Real-Time Communication',
    githubUrl: null,
    liveUrl: null,
    featured: false,
  },
];
