// Skills Section Logo's
import htmlLogo from './assets/tech_logo/html.png';
import cssLogo from './assets/tech_logo/tech2-css.png';
import javascriptLogo from './assets/tech_logo/tech4-javascript.png';
import reactjsLogo from './assets/tech_logo/tech5-reactjs.png';
import tailwindcssLogo from './assets/tech_logo/tech9-tailwindcss.png';
import gsapLogo from './assets/tech_logo/tech10-gsap.png';
import bootstrapLogo from './assets/tech_logo/tech12-bootstrap.png';
import nodejsLogo from './assets/tech_logo/tech14-nodejs.png';
import expressjsLogo from './assets/tech_logo/tech15-express.png';
import mongodbLogo from './assets/tech_logo/tech17-mongodb.png';
import cLogo from './assets/tech_logo/tech20-c.png';
import javaLogo from './assets/tech_logo/tech22-java.png';
import pythonLogo from './assets/tech_logo/tech23-python.png';
import typescriptLogo from './assets/tech_logo/tech25-typescript.png';
import gitLogo from './assets/tech_logo/tech26-git.png';
import githubLogo from './assets/tech_logo/tech27-github.png';
import vscodeLogo from './assets/tech_logo/tech28-vscode.png';
import postmanLogo from './assets/tech_logo/tech29-postman.png';
import mcLogo from './assets/tech_logo/tech30-mc.png';
import motion from './assets/tech_logo/motion2.webp'

// Experience Section Logo's
import apexPlanet from './assets/company_logo/apexpl.png';

// Education Section Logo's
import aktuLogo from './assets/education_logo/aktuLogo.png';
import ccsuLogo from './assets/education_logo/ccsuLogo.png';
import upLogo from './assets/education_logo/upLogo.png';


// Project Section Logo's
import tictactoe from './assets/work_logo/tic-tac-toe.png';
import fruitStore from './assets/work_logo/fruitStore.png'
import textUtils from './assets/work_logo/textUtils.png'


export const SkillsInfo = [
  {
    title: 'Frontend',
    skills: [
      { name: 'HTML', logo: htmlLogo },
      { name: 'CSS', logo: cssLogo },
      { name: 'JavaScript', logo: javascriptLogo },
      { name: 'React JS', logo: reactjsLogo },
      { name: 'Tailwind CSS', logo: tailwindcssLogo },
      { name: 'GSAP', logo: gsapLogo },
      { name: 'Bootstrap', logo: bootstrapLogo },
      { name: 'Framer-Motion', logo: motion },
    ],
  },
  {
    title: 'Backend',
    skills: [
      { name: 'Node JS', logo: nodejsLogo },
      { name: 'Express JS', logo: expressjsLogo },
      { name: 'MongoDB', logo: mongodbLogo },
    ],
  },
  {
    title: 'Languages',
    skills: [
      { name: 'C', logo: cLogo },
      { name: 'Java', logo: javaLogo },
      { name: 'Python', logo: pythonLogo },
      { name: 'JavaScript', logo: javascriptLogo },
      { name: 'TypeScript', logo: typescriptLogo },
    ],
  },
  {
    title: 'Tools',
    skills: [
      { name: 'Git', logo: gitLogo },
      { name: 'GitHub', logo: githubLogo },
      { name: 'VS Code', logo: vscodeLogo },
      { name: 'Postman', logo: postmanLogo },
      { name: 'Compass', logo: mcLogo },
    ],
  },
];

  export const experiences = [
    {
      id: 0,
      img: apexPlanet,
      role: "Frontend Internship",
      company: "ApexPlanet Software Pvt.Ltd",
      date: "August 2025 - Present",
      desc: "Worked as a Frontend Developer Intern, designing and implementing scalable UI components and responsive websites using HTML, CSS, JavaScript, and Bootstrap. user-friendly web pages.",
      skills: [
        "HTML",
        "CSS",
        "JavaScript",
      ],
    },
  ];
  
  export const education = [
    {
      id: 0,
      img: aktuLogo,
      school: "Dr A.P.J. Abdul Kalam University, Lucknow",
      date: "2025",
      grade: "7.54 CGPA",
      desc: "I have completed my Master's degree (MCA) in Computer Applications from Dr A.P.J. Abdul Kalam University, Lucknow. During my time at GLA, I gained a strong foundation in programming, software development, and computer science principles. I have studied courses such as Data Structures, Algorithms, Object-Oriented Programming, Database Management Systems, Web Development, and Software Engineering. I actively participated in various workshops and technical events, which enhanced my skills and knowledge. My experience at GLA University has been instrumental in shaping my technical abilities and professional growth.",
      degree: "Master of Computer Applications - MCA",
    },
    {
      id: 1,
      img: ccsuLogo,
      school: "Modern Degree College, Meerut",
      date: "2023",
      grade: "60.1%",
      desc: "I completed my Bachelor's degree in Computer Application (B.C.A) from Chaudhary Charan Singh University, Meerut. Throughout my studies, I was immersed in a variety of subjects that deepened my understanding of computing and technology. From exploring Web Development , I gained practical insights into the world of software development. My time at Modern College allowed me to work on projects that applied theoretical concepts to real-world problems.",
      degree: "Bachelor of Computer Application - BCA ",
    },
    {
      id: 2,
      img: upLogo,
      school: "Baba Inter College Muradnagar, Ghaziabad",
      date: "2020",
      grade: "54%",
      desc: "I completed my class 12 education from Baba Inter College Muradnagar Ghaziabad, under the UP board, where I studied Physics, Chemistry, and Mathematics (PCM) with Computer Science.",
      degree: "UP-Board(XII) - PCM (Physic, Chemistry, Math",
    },
    {
      id: 3,
      img: upLogo,
      school: "Baba Inter College Muradnagar, Ghaziabad",
      date: "2018",
      grade: "66.7%",
      desc: "I completed my class 10 education from Baba Inter College Muradnagar, Ghaziabad, under the UP board.",
      degree: "UP-Board(X)",
    },
  ];
  
  export const projects = [
    {
      id: 0,
      title: "Tic Tac Toe",
      description:
       " A sleek and responsive browser-based Tic Tac Toe game crafted using pure HTML, CSS, and JavaScript. This project offers a smooth and engaging user experience with intuitive gameplay mechanics and a clean, modern interface. Whether you're playing to pass time or challenge a friend, the game ensures fun and strategy in every move. Designed with simplicity and performance in mind, it's a great showcase of core web development skills and dynamic UI interactions.",
      image: tictactoe,
      tags: ["HTML", "CSS", "JavaScript"],
      github: "https://github.com/Sumit0055/tick-tack-toe-Live/blob/main/index.html",
      webapp: "https://sumit0055.github.io/tick-tack-toe-Live/",
    },
    {
      id: 1,
      title: "Animated Home Page",
      description:
        "A responsive fruit store web app built using React.js, HTML, Tailwind CSS, and Framer Motion. It features animated product cards, smooth cart transitions, and playful UI effects. Designed with clean layout and mobile-first styling, this project showcases my frontend skills, animation logic, and attention to detail in creating engaging, modern webapplication.",
      image: fruitStore,
      tags: ["React.js","BootStrap", "HTML", "CSS", "JavaScript", "Framer-Motion", "Tailwind.css"],
      github: "https://github.com/Sumit0055/FruitStore",
      webapp: "https://fruit-store-pink.vercel.app/",
    },
    {
      id: 2,
      title: "Text-Utils",
      description:
        "A React-based web application that is Text Utility is a Free Online Word Counter and character counter tool which can manipulate your text the way you want. Free tool to change text case, change Uppercase to lowercase, lowercase to uppercase, remove extra space for Free",
      image: textUtils,
      tags: ["React JS", "BootStrap", "HTML", "CSS", "JavaScript"],
      github: "https://github.com/Sumit0055/Text-Utility",
      webapp: "https://text-utility-liart.vercel.app/",
    },
  ];  
