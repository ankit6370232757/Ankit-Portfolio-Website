// Skills Section Logo's
import htmlLogo from './assets/tech_logo/html.png';
import cssLogo from './assets/tech_logo/css.png';
import sassLogo from './assets/tech_logo/sass.png';
import javascriptLogo from './assets/tech_logo/javascript.png';
import reactjsLogo from './assets/tech_logo/reactjs.png';
import angularLogo from './assets/tech_logo/angular.png';
import reduxLogo from './assets/tech_logo/redux.png';
import nextjsLogo from './assets/tech_logo/nextjs.png';
import tailwindcssLogo from './assets/tech_logo/tailwindcss.png';
import gsapLogo from './assets/tech_logo/gsap.png';
import materialuiLogo from './assets/tech_logo/materialui.png';
import bootstrapLogo from './assets/tech_logo/bootstrap.png';
import springbootLogo from './assets/tech_logo/springboot.png';
import nodejsLogo from './assets/tech_logo/nodejs.png';
import expressjsLogo from './assets/tech_logo/express.png';
import mysqlLogo from './assets/tech_logo/mysql.png';
import mongodbLogo from './assets/tech_logo/mongodb.png';
import firebaseLogo from './assets/tech_logo/firebase.png';
import cLogo from './assets/tech_logo/c.png';
import cppLogo from './assets/tech_logo/cpp.png';
import javaLogo from './assets/tech_logo/java.png';
import pythonLogo from './assets/tech_logo/python.png';
import typescriptLogo from './assets/tech_logo/typescript.png';
import gitLogo from './assets/tech_logo/git.png';
import githubLogo from './assets/tech_logo/github.png';
import vscodeLogo from './assets/tech_logo/vscode.png';
import postmanLogo from './assets/tech_logo/postman.png';
import mcLogo from './assets/tech_logo/mc.png';
import figmaLogo from './assets/tech_logo/figma.png';
import netlifyLogo from './assets/tech_logo/netlify.png';
import vercelLogo from './assets/tech_logo/vercel.png';
import postgreLogo from './assets/tech_logo/postgre.png';
import csharpLogo from './assets/tech_logo/csharp.png';

// Experience Section Logo's
import qlithLogo from './assets/company_logo/qlith_logo.jpeg';
import litLogo from './assets/company_logo/lit_logo.jpeg';


// Education Section Logo's
import jsLogo from './assets/education_logo/js_logo.jpeg';
import gietLogo from './assets/education_logo/giet_logo.png';
import vpsLogo from './assets/education_logo/GNUB_logo.jpeg';

// Project Section Logo's
import meeshoLogo from './assets/work_logo/meesho.png';
import weatherLogo from './assets/work_logo/weather_logo.png';
import calLogo from './assets/work_logo/cal_lo.png';
import todoLogo from './assets/work_logo/todo_logo.png';
import removebgLogo from './assets/work_logo/remove_bg.png';


export const SkillsInfo = [{
        title: 'Frontend',
        skills: [
            { name: 'HTML', logo: htmlLogo },
            { name: 'CSS', logo: cssLogo },
            { name: 'SASS', logo: sassLogo },
            { name: 'JavaScript', logo: javascriptLogo },
            { name: 'React JS', logo: reactjsLogo },
            { name: 'Angular', logo: angularLogo },
            { name: 'Redux', logo: reduxLogo },
            { name: 'Next JS', logo: nextjsLogo },
            { name: 'Tailwind CSS', logo: tailwindcssLogo },
            { name: 'GSAP', logo: gsapLogo },
            { name: 'Material UI', logo: materialuiLogo },
            { name: 'Bootstrap', logo: bootstrapLogo },
        ],
    },
    {
        title: 'Backend',
        skills: [
            { name: 'Springboot', logo: springbootLogo },
            { name: 'Spring Security' },
            { name: 'Node JS', logo: nodejsLogo },
            { name: 'Express JS', logo: expressjsLogo },
            { name: 'REST APIs' },
            { name: 'Microservices' },
            { name: 'MySQL', logo: mysqlLogo },
            { name: 'MongoDB', logo: mongodbLogo },
            { name: 'Firebase', logo: firebaseLogo },
            { name: 'PostgreSQL', logo: postgreLogo },
            { name: 'AWS (EC2, S3, IAM)' },
        ],
    },
    {
        title: 'Languages',
        skills: [
            { name: 'C', logo: cLogo },
            { name: 'C++', logo: cppLogo },
            { name: 'Java', logo: javaLogo },
            { name: 'Python', logo: pythonLogo },
            { name: 'C-Sharp', logo: csharpLogo },
            { name: 'JavaScript', logo: javascriptLogo },
            { name: 'TypeScript', logo: typescriptLogo },
            { name: 'SQL' },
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
            { name: 'Vercel', logo: vercelLogo },
            { name: 'Netlify', logo: netlifyLogo },
            { name: 'Figma', logo: figmaLogo },
        ],
    },
    {
        title: 'Coursework',
        skills: [
            { name: 'Data Structures & Algorithms' },
            { name: 'Object-Oriented Programming' },
            { name: 'Operating Systems' },
            { name: 'Database Management' },
        ],
    },
];

export const experiences = [{
        id: 0,
        img: qlithLogo,
        role: "Fullstack Developer",
        company: "Qlith Innovation Private Limited",
        date: "June 2026 - August 2026",
        desc: "Developed full-stack applications and REST APIs using the MERN stack. Built responsive React and Tailwind interfaces, integrated backend services, and helped debug and optimize application performance.",
        skills: [
            "HTML",
            "CSS",
            "JavaScript",
            "React JS",
            "Node JS",
            "Express JS",
            "MongoDB",
            "Tailwind CSS",
            "REST APIs",
        ],
    },
    {
        id: 1,
        img: litLogo,
        role: "CoreJava Training",
        company: "Lakshya Institute of Technology",
        date: "August 2024 - October 2024",
        desc: "I completed a core Java training program, which covered fundamental concepts such as variables, data types, operators, control structures, functions, and object-oriented programming (OOP) principles. Through hands-on coding exercises, projects, and real-world examples, I gained practical experience in Java programming and developed skills.",
        skills: [

            "Java",

            "HTML",
            "CSS",
            "SQL",
        ],
    },

];

export const education = [{
        id: 0,
        img: gietLogo,
        date: "2022 - 2026",
        school: "Gandhi Institute for Education and Technology, Bhubaneswar",
        grade: "8.91 SGPA",
        desc: "Studied Information Technology with coursework in data structures, object-oriented programming, operating systems, databases, and software development.",
        degree: "B.Tech in Information Technology",
    },
    {
        id: 1,
        img: jsLogo,
        school: "Jhadeswar Residential College, Balasore",
        date: "Apr 2020 - May 2022",
        grade: "9.37 CGPA",
        desc: "Completed Intermediate education in Physics, Chemistry, and Mathematics at Jhadeswar Residential College, Balasore.",
        degree: "HSE(XII) - PCM with Computer Science",
    },
    {
        id: 2,
        img: vpsLogo,
        school: "GNUB School,Tuta,Sampei",
        date: "Apr 2018 - March 2020",
        grade: "81.92%",
        desc: "I completed my class 10 education from GNUB School, Tuta, under the BSE board,where I'm building a strong foundation in various subjects, including mathematics, science, and languages. Through regular assessments, projects, and extracurricular activities, I'm developing my problem-solving skills, critical thinking, and time management abilities. This academic year is crucial in shaping my future academic pursuits and helping me discover my interests and strengths.",
        degree: "BSE(X), Science with Computer Application",
    },
];

export const projects = [{
        id: 5,
        title: "Personal Portfolio",
        description: "A responsive portfolio showcasing full-stack projects and an AI-powered assistant, with a focus on clear project stories and smooth interactions.",
        visual: "portfolio",
        tags: ["React.js", "Tailwind CSS", "Node.js", "Express.js", "Gemini API", "Web3Forms"],
        webapp: "https://ankitrathportfolios.netlify.app/",
        webappLabel: "Visit portfolio",
        featured: true,
    },
    {
        id: 6,
        title: "Salon Appointment & Management System",
        description: "A role-based salon platform for appointment booking and customer management, with secure authentication and REST APIs.",
        visual: "salon",
        tags: ["React.js", "Node.js", "Express.js", "MongoDB", "JWT", "REST API"],
        webapp: "https://salon-bliss.netlify.app/",
        webappLabel: "Visit live site",
        featured: true,
    },
    {
        id: 7,
        title: "MediX IQ",
        description: "A cross-platform healthcare app for appointments, patient records, prescription tracking, and secure clinical workflows.",
        visual: "healthcare",
        tags: ["Java", "Spring Boot", "MongoDB", "AWS", "React.js", "Capacitor"],
        webapp: "https://github.com/nilamanidhal/MedixIQ-update-release/releases/download/v1.6.0/MedixIQ.1.6.0.apk",
        webappLabel: "Download Android app",
        featured: true,
    },
    {
        id: 0,
        title: "Meesho Product Listing UI",
        description: "A polished product-listing interface with a clear product grid, category navigation, and responsive shopping layout.",
        image: meeshoLogo,
        tags: ["HTML", "CSS", "JavaScript", "API"],
        github: "https://github.com/ankit6370232757/Qlith-Meesho-product-Listing-UI",
        webapp: "https://meeshoproductlistinguiproject.netlify.app/",
    },
    {
        id: 1,
        title: "Image Background Remover",
        description: "An efficient background removal app built with React.js and API integration. Users can upload any image, remove the background, and download the transparent version for further use.",
        image: removebgLogo,
        tags: ["React JS", "API", "Image Processing", "HTML", "CSS", "Javascript"],
        github: "https://github.com/ankit6370232757/Image-Background-Remover",
        webapp: "https://backgroundremovera.netlify.app/",
    },

    {
        id: 2,
        title: "Weather App",
        description: "A weather app provides users with real-time updates on current weather conditions, forecasts, and alerts. It typically features temperature, humidity, wind speed, and precipitation details, along with forecasts for the next few days. Many weather apps also offer additional features like radar imagery and air quality indexes. With intuitive interfaces and customizable settings, weather apps help users plan their daily activities and stay informed about changing weather conditions.",
        image: weatherLogo,
        tags: ["React JS", "API", "HTML", "CSS", "JavaScript"],
        github: "https://github.com/ankit6370232757/moive-app",
        webapp: "https://weatherapplicationby.netlify.app/",
    },
    {
        id: 3,
        title: "Simple Calculator",
        description: "A simple calculator built using HTML, CSS, and JavaScript performs basic arithmetic operations like addition, subtraction, multiplication, and division. The HTML structure defines the calculator's layout, while CSS styles it for a user-friendly interface. JavaScript handles the calculations, processing user input and displaying results.",
        image: calLogo,
        tags: ["React JS", "HTML", "CSS", "JavaScript"],
        github: "https://github.com/ankit6370232757/calculator",
        webapp: "https://calculatorsimpleones.netlify.app/",
    },
    {
        id: 4,
        title: "To-Do List ",
        description: "A to-do list application built with HTML, CSS, and JavaScript allows users to manage tasks efficiently. Users can add new tasks, mark them as completed, and remove them as needed. The HTML structure organizes the list, CSS styles it for a clean interface, and JavaScript adds interactivity, enabling dynamic updates and task management. This project showcases the power of front-end technologies in creating practical and user-friendly applications.",
        image: todoLogo,
        tags: ["HTML", "CSS", "JavaScript"],
        github: "https://github.com/ankit6370232757/To-Do-List",
        webapp: "https://todolistworksss.netlify.app/",
    },




];