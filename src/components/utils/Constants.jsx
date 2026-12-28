
import adminPanel from "../../assets/admin_dashboard.png"
import shades from "../../assets/shades.png"
import zentry from "../../assets/zentry.png"
import Uslepp from "../../assets/u-slepp.png"
import statment from "../../assets/statement.png"
import vs from "../../assets/vs.png"


export const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'Services', path: '/services' },
  { name: 'Work', path: '/work' },
  { name: 'Contact', path: '/contact' },
  { name: 'Resume', path: '/resume' },
];


export const impactItems = [
  {
    title: 'File converter&compressor',
    description: 'Designed File converter, Develope APIs and integrate them. Developed analytics with chart and graph with real time data processing..'
  },
  {
    title: 'Upwork Automation tool',
    description: 'Build User Dashboard and Admin panel with real time data, steps that will use to build a job fetching structure, Demo Scheduling'
  },
  {
    title: 'Zentry Gaming',
    description: 'Build this animated website recently, a simple, easy design bbut totaly different design.'
  }
];

export const stats = [
  { number: '2+', label: 'Years of Experience' },
  { number: '5+', label: 'Projects Completed' },
  { number: '6+', label: 'Technologies Mastered' },
  { number: '200+', label: 'Code Commits' }
];

export const services = [
  {
    title: 'Full Stack Development',
    description: 'End-to-end application development from database design to user interface. Building scalable, maintainable solutions with modern frameworks.',
    features: [
      'MERN/MEAN Stack Development',
      'Database Architecture & Design',
      'API Development & Integration',
      'Real-time Applications',
      'Progressive Web Apps (PWA)',
      'Performance Optimization'
    ],
    technologies: ['React', 'Node.js', 'MongoDB', 'SQL', 'Next.js', 'Express']
  },
  {
    title: 'Frontend Development',
    description: 'Creating beautiful, responsive, and performant user interfaces that provide exceptional user experiences across all devices.',
    features: [
      'Responsive Web Design',
      'React',
      'UI/UX Implementation',
      'Component Libraries',
      'State Management',
      'Cross-browser Compatibility'
    ],
    technologies: ['React', 'JavaScript', 'Tailwind CSS', 'Redux', 'Webpack', 'webhooks', 'stripe', 'Socket.io', 'Redis']
  },
  {
    title: 'Backend Development',
    description: 'Building robust server-side applications, APIs, and cloud infrastructure that power modern web applications at scale.',
    features: [
      'RESTful & GraphQL APIs',
      'Microservices Architecture',
      'Cloud Infrastructure (AWS/Azure)',
      'Database Optimization',
      'Authentication & Security',
      'CI/CD Pipeline Setup'
    ],
    technologies: ['Node.js','Express',  'Docker', 'Redis']
  }
];

export const projects = [
  {
    img: adminPanel,
    title: 'Universal File Converter and Image Compression',
    category: 'Mern Stack',
    description: 'Built a comprehensive File converter and image compression, supported 100+ file  with real-time data processing,real tiime analytics and monitoring, and interactive visualizations.',
    technologies: ['React', 'Node','Express' ,'Socket.io' , 'Redis'],
    gradient: 'from-blue-500 to-purple-600',
    metrics: ['500K+ users', '99.9% uptime', '2s avg response'],
    status: "Complete",
<<<<<<< HEAD
    value : "",
=======
    value : "https://github.com/hadiid1718/extention-converter",
>>>>>>> origin/main
    Hosted: "No"
  },
  {
    img: vs,
    title: 'Departmental Voting system',
    category: 'Mern Stack',
    description: 'Developed an online deparmental voting system. Secure admin dashboard With voters management, blog management, Election Schedulig, and Interactive Visualization ',
    technologies: ['Node.js', 'Express', 'MongoDB', 'Cloudinary', 'React', 'Tailwindcss', 'Redux Toolikit'],
    gradient: 'from-green-500 to-teal-600',
    status: "Complete",
<<<<<<< HEAD
      value : "",
=======
      value : "https://github.com/hadiid1718/voting_system",
>>>>>>> origin/main
    Hosted: "No"

  },
  {
    img: Uslepp,
    title: 'U sleep || Upwork - Automation tool',
    category: 'Mern Stack',
    description: 'Creating a scalable platform that fetch job from upwork using their upwork profile url and auto genrated proposal and auto reponsed to the cient',
    technologies: ['React.js', 'REST API', "GraphQL  ", 'SQL', 'Socket.io', 'Redis', 'Node', 'Express'],
    gradient: 'from-orange-500 to-red-600',
    status: "Working",
<<<<<<< HEAD
      value : "",
=======
      value : "https://github.com/hadiid1718/u-sleep",
>>>>>>> origin/main
      Hosted: "No"

  },
  {
    img: shades,
    title: 'Shades - Customize your UI/UX',
    category: 'Frontend',
    description: 'Design the Frontend of shades. Which gives source to customize your UI/UX ',
    technologies: ['Html 5', 'CSS 3', ' JavaScript ES6', ],
    gradient: 'from-pink-500 to-rose-600',
    status: "Complete",
<<<<<<< HEAD
      value : "",
=======
      value : "https://github.com/hadiid1718/shades",
>>>>>>> origin/main
    Hosted: "https://createyourownui.netlify.app"

  },
  {
    img: zentry,
    title: 'Zentry Gaming - A Gaming website',
    category: 'Frontend',
    description: 'Design the frontend of this website. use audio, animation, and smoooth scrolling',
    technologies: ['React', 'Tailwindcss', 'gsap', 'framer-motion'],
    gradient: 'from-indigo-500 to-blue-600',
    status: "Complete",
<<<<<<< HEAD
      value : "",
=======
      value : "https://github.com/hadiid1718/zentrygaming",
>>>>>>> origin/main
    Hosted: "https://zentrygaming.netlify.app"

  },
  {
    img: statment,
    title: 'Statement Converter - ',
    category: 'Frontend',
    description: 'Build this to convert the back statement in to pdf. Interactive visualization , User dashboard with conversion history, and admin panel with complete monitoring. Secure fast and relieable',
    technologies: ['React', 'Tailwindcss', 'Custom css', ' Node ', 'Express', 'MongoDB'],
    gradient: 'from-indigo-500 to-blue-600',
    status: "Complete",
<<<<<<< HEAD
      value : "",
=======
      value : "https://github.com/hadiid1718/zentrygaming",
>>>>>>> origin/main
    Hosted: "https://zentrygaming.netlify.app"

  },

];

