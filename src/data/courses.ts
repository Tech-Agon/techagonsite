import { Code, Server, Layers, Palette, Terminal, TrendingUp, Smartphone, BarChart3, Database } from "lucide-react";

import frontendImg from "@/assets/courses/frontend-engineering.jpg";
import backendImg from "@/assets/courses/backend-engineering.jpg";
import fullstackImg from "@/assets/courses/fullstack-engineering.jpg";
import webDesignImg from "@/assets/courses/web-designing.jpg";
import codingImg from "@/assets/courses/coding-fundamentals.jpg";
import forexImg from "@/assets/courses/forex-trading.jpg";
import mobileImg from "@/assets/courses/mobile-repairs.jpg";
import dataScienceImg from "@/assets/courses/data-science.jpg";
import dataAnalysisImg from "@/assets/courses/data-analysis.jpg";
import dataEngineeringImg from "@/assets/courses/data-engineering.jpg";

export interface Course {
  id: string;
  title: string;
  duration: string;
  description: string;
  icon: typeof Code;
  image: string;
  fullDescription: string;
  curriculum: string[];
  skills: string[];
  careerPaths: string[];
  prerequisites: string[];
}

export const courses: Course[] = [
  {
    id: "frontend-engineering",
    title: "Frontend Engineering",
    duration: "4 Months",
    description: "Master React, TypeScript, and modern CSS frameworks to build beautiful, responsive web applications.",
    icon: Code,
    image: frontendImg,
    fullDescription: "Become a proficient frontend developer capable of building modern, responsive, and interactive web applications. This comprehensive program covers everything from HTML/CSS fundamentals to advanced React patterns, state management, and performance optimization.",
    curriculum: [
      "HTML5 & CSS3 Fundamentals",
      "JavaScript ES6+ Deep Dive",
      "React.js & Component Architecture",
      "TypeScript for React Development",
      "Tailwind CSS & Modern Styling",
      "State Management (Redux, Zustand)",
      "API Integration & Data Fetching",
      "Testing with Jest & React Testing Library",
      "Performance Optimization",
      "Deployment & CI/CD Basics"
    ],
    skills: ["React.js", "TypeScript", "Tailwind CSS", "JavaScript", "HTML/CSS", "Git", "REST APIs", "Responsive Design"],
    careerPaths: ["Frontend Developer", "React Developer", "UI Engineer", "Web Developer"],
    prerequisites: ["Basic computer literacy", "Willingness to learn", "No prior coding experience required"]
  },
  {
    id: "backend-engineering",
    title: "Backend Engineering",
    duration: "4 Months",
    description: "Learn Node.js, databases, APIs, and cloud deployment to build scalable server-side applications.",
    icon: Server,
    image: backendImg,
    fullDescription: "Master the art of building robust, scalable server-side applications. This program covers Node.js, database design, API development, authentication, and cloud deployment strategies used by industry professionals.",
    curriculum: [
      "Node.js & Express.js Fundamentals",
      "RESTful API Design & Development",
      "Database Design (SQL & NoSQL)",
      "PostgreSQL & MongoDB",
      "Authentication & Authorization",
      "Security Best Practices",
      "API Documentation with Swagger",
      "Testing & Debugging",
      "Cloud Deployment (AWS/GCP basics)",
      "Docker & Containerization"
    ],
    skills: ["Node.js", "Express.js", "PostgreSQL", "MongoDB", "REST APIs", "Docker", "Authentication", "Cloud Services"],
    careerPaths: ["Backend Developer", "Node.js Developer", "API Developer", "Full Stack Developer"],
    prerequisites: ["Basic programming knowledge helpful", "Understanding of web concepts", "Logical thinking ability"]
  },
  {
    id: "fullstack-engineering",
    title: "Full Stack Engineering",
    duration: "6 Months",
    description: "Complete end-to-end web development mastery combining frontend and backend technologies.",
    icon: Layers,
    image: fullstackImg,
    fullDescription: "Become a versatile full-stack developer capable of building complete web applications from scratch. This intensive program combines frontend and backend technologies, teaching you to architect, develop, and deploy production-ready applications.",
    curriculum: [
      "Frontend Fundamentals (HTML, CSS, JS)",
      "React.js & TypeScript",
      "Node.js & Express.js",
      "Database Design & Management",
      "Full Stack Architecture Patterns",
      "Authentication & User Management",
      "Real-time Features (WebSockets)",
      "Cloud Services & Deployment",
      "DevOps & CI/CD Pipelines",
      "Capstone Project Development"
    ],
    skills: ["React.js", "Node.js", "TypeScript", "PostgreSQL", "MongoDB", "Docker", "Git", "AWS/GCP", "REST APIs"],
    careerPaths: ["Full Stack Developer", "Software Engineer", "Web Developer", "Technical Lead"],
    prerequisites: ["Basic computer skills", "Dedication to intensive learning", "Problem-solving mindset"]
  },
  {
    id: "web-designing",
    title: "Web Designing",
    duration: "3 Months",
    description: "Create stunning user interfaces with UI/UX principles, Figma, and modern design systems.",
    icon: Palette,
    image: webDesignImg,
    fullDescription: "Transform your creative vision into stunning digital experiences. Learn UI/UX design principles, master industry-standard tools, and develop the skills to create beautiful, user-centered designs that convert.",
    curriculum: [
      "Design Fundamentals & Theory",
      "Color Theory & Typography",
      "UI Design Principles",
      "UX Research & User Personas",
      "Figma Mastery",
      "Wireframing & Prototyping",
      "Design Systems & Components",
      "Responsive Design Principles",
      "Design Handoff to Developers",
      "Portfolio Development"
    ],
    skills: ["Figma", "UI Design", "UX Design", "Prototyping", "Design Systems", "Adobe Creative Suite", "Wireframing"],
    careerPaths: ["UI Designer", "UX Designer", "Product Designer", "Visual Designer", "Freelance Designer"],
    prerequisites: ["Creative mindset", "Eye for aesthetics", "No prior design experience required"]
  },
  {
    id: "coding-fundamentals",
    title: "Coding Fundamentals",
    duration: "2 Months",
    description: "Start your programming journey with Python and JavaScript fundamentals and problem-solving skills.",
    icon: Terminal,
    image: codingImg,
    fullDescription: "Begin your programming journey with a solid foundation. This beginner-friendly course introduces core programming concepts using Python and JavaScript, building your problem-solving skills and preparing you for advanced learning paths.",
    curriculum: [
      "Introduction to Programming Concepts",
      "Python Basics & Syntax",
      "JavaScript Fundamentals",
      "Variables, Data Types & Operators",
      "Control Flow & Loops",
      "Functions & Modules",
      "Data Structures (Arrays, Objects)",
      "Basic Algorithms",
      "Debugging & Problem Solving",
      "Mini Projects & Exercises"
    ],
    skills: ["Python", "JavaScript", "Problem Solving", "Logical Thinking", "Basic Algorithms", "Debugging"],
    careerPaths: ["Junior Developer", "Coding Bootcamp Graduate", "Tech Career Starter"],
    prerequisites: ["Basic computer skills", "Curiosity and willingness to learn", "No prior coding experience needed"]
  },
  {
    id: "forex-trading",
    title: "Forex Trading Academy",
    duration: "3 Months",
    description: "Master currency trading strategies, technical analysis, and risk management for financial markets.",
    icon: TrendingUp,
    image: forexImg,
    fullDescription: "Learn to trade the world's largest financial market with confidence. This comprehensive program covers technical and fundamental analysis, risk management, trading psychology, and proven strategies used by professional traders.",
    curriculum: [
      "Introduction to Forex Markets",
      "Currency Pairs & Market Structure",
      "Technical Analysis Fundamentals",
      "Chart Patterns & Candlesticks",
      "Indicators & Oscillators",
      "Fundamental Analysis",
      "Risk Management Strategies",
      "Trading Psychology",
      "Developing Trading Plans",
      "Live Trading Practice"
    ],
    skills: ["Technical Analysis", "Chart Reading", "Risk Management", "Trading Platforms", "Market Analysis", "Trading Psychology"],
    careerPaths: ["Forex Trader", "Financial Analyst", "Trading Educator", "Investment Advisor"],
    prerequisites: ["Basic math skills", "Interest in financial markets", "Disciplined mindset"]
  },
  {
    id: "mobile-phone-repairs",
    title: "Mobile Phone Repairs",
    duration: "2 Months",
    description: "Hands-on training in smartphone diagnostics, hardware repairs, and software troubleshooting.",
    icon: Smartphone,
    image: mobileImg,
    fullDescription: "Develop practical skills in mobile phone repair and diagnostics. This hands-on program covers hardware components, common repair procedures, software troubleshooting, and business skills for starting your repair service.",
    curriculum: [
      "Mobile Phone Components Overview",
      "Diagnostic Tools & Techniques",
      "Screen Replacement Procedures",
      "Battery Replacement & Safety",
      "Charging Port & Speaker Repairs",
      "Software Troubleshooting",
      "Data Recovery Basics",
      "Soldering & Micro-soldering",
      "Customer Service Skills",
      "Starting Your Repair Business"
    ],
    skills: ["Hardware Repair", "Diagnostics", "Soldering", "Software Troubleshooting", "Customer Service", "Component Identification"],
    careerPaths: ["Mobile Repair Technician", "Electronics Technician", "Repair Shop Owner", "Device Support Specialist"],
    prerequisites: ["Manual dexterity", "Patience and attention to detail", "Basic technical aptitude"]
  },
  {
    id: "data-science",
    title: "Data Science",
    duration: "5 Months",
    description: "Learn machine learning, statistical modeling, and Python for data-driven decision making.",
    icon: BarChart3,
    image: dataScienceImg,
    fullDescription: "Unlock the power of data with comprehensive data science training. Learn to analyze complex datasets, build predictive models, and extract actionable insights using Python, machine learning algorithms, and visualization techniques.",
    curriculum: [
      "Python for Data Science",
      "Statistics & Probability",
      "Data Cleaning & Preprocessing",
      "Exploratory Data Analysis",
      "Machine Learning Fundamentals",
      "Supervised Learning Algorithms",
      "Unsupervised Learning",
      "Deep Learning Introduction",
      "Data Visualization (Matplotlib, Seaborn)",
      "Capstone Data Science Project"
    ],
    skills: ["Python", "Machine Learning", "Statistics", "Pandas", "NumPy", "Scikit-learn", "Data Visualization", "SQL"],
    careerPaths: ["Data Scientist", "Machine Learning Engineer", "AI Specialist", "Research Analyst"],
    prerequisites: ["Basic math and statistics knowledge", "Analytical mindset", "Basic Python helpful but not required"]
  },
  {
    id: "data-analysis",
    title: "Data Analysis",
    duration: "3 Months",
    description: "Master Excel, SQL, and visualization tools to extract insights from complex datasets.",
    icon: BarChart3,
    image: dataAnalysisImg,
    fullDescription: "Become proficient in analyzing and interpreting data to drive business decisions. Learn essential tools like Excel, SQL, and visualization platforms to transform raw data into meaningful insights and compelling reports.",
    curriculum: [
      "Excel Advanced Functions",
      "Data Cleaning Techniques",
      "SQL Fundamentals",
      "Database Querying & Joins",
      "Statistical Analysis Basics",
      "Data Visualization Principles",
      "Power BI / Tableau Basics",
      "Report Writing & Presentation",
      "Business Intelligence Concepts",
      "Real-world Case Studies"
    ],
    skills: ["Excel", "SQL", "Power BI", "Tableau", "Data Cleaning", "Statistical Analysis", "Report Writing"],
    careerPaths: ["Data Analyst", "Business Analyst", "BI Analyst", "Reporting Specialist"],
    prerequisites: ["Basic Excel knowledge", "Attention to detail", "Analytical thinking"]
  },
  {
    id: "data-engineering",
    title: "Data Engineering",
    duration: "4 Months",
    description: "Build data pipelines, ETL processes, and manage big data infrastructure at scale.",
    icon: Database,
    image: dataEngineeringImg,
    fullDescription: "Master the infrastructure that powers modern data systems. Learn to design, build, and maintain scalable data pipelines, work with big data technologies, and create robust ETL processes for enterprise applications.",
    curriculum: [
      "Data Engineering Fundamentals",
      "SQL & Database Design",
      "Python for Data Engineering",
      "ETL Pipeline Development",
      "Apache Spark Basics",
      "Data Warehousing Concepts",
      "Cloud Data Services (AWS/GCP)",
      "Data Quality & Governance",
      "Workflow Orchestration (Airflow)",
      "Capstone Pipeline Project"
    ],
    skills: ["Python", "SQL", "Apache Spark", "ETL", "Data Warehousing", "Cloud Platforms", "Airflow", "Data Modeling"],
    careerPaths: ["Data Engineer", "ETL Developer", "Big Data Engineer", "Analytics Engineer"],
    prerequisites: ["Basic programming knowledge", "SQL fundamentals helpful", "Interest in data systems"]
  }
];

export const getCourseById = (id: string): Course | undefined => {
  return courses.find(course => course.id === id);
};
