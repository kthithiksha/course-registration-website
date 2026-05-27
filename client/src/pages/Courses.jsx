import React from 'react';
import { BookOpen, Layers, HardDrive, Terminal, Palette, BrainCircuit, Clock, BarChart, ArrowUpRight } from 'lucide-react';

const Courses = ({ setActivePage, setSelectedCourse }) => {
  const courseList = [
    {
      title: 'Full Stack Development',
      icon: Layers,
      duration: '16 Weeks',
      level: 'All Levels',
      color: 'from-blue-600 to-indigo-500',
      description: 'Master complete end-to-end development. Learn how to architect, develop, build, and deploy production-grade database-driven software applications from scratch.',
      syllabus: ['HTML5, CSS3, & Modern Tailwind Utility Styling', 'JavaScript (ES6+) & Modern Client States', 'MongoDB Database Architecture & Mongoose Modeling', 'Node.js & Express RESTful API Development', 'Git/GitHub, CI/CD Pipelines & Cloud Deployment'],
    },
    {
      title: 'React Development',
      icon: BookOpen,
      duration: '8 Weeks',
      level: 'Intermediate',
      color: 'from-cyan-500 to-blue-600',
      description: 'Acquire expert-level React programming skills. Learn structural pattern design, state optimization, hooks, custom state providers, and high-performance component rendering.',
      syllabus: ['Advanced React Hooks (useEffect, useMemo, useCallback)', 'State Management (Redux Toolkit & Context API)', 'Vite Bundler Optimization & Production Building', 'Custom Hook Systems & Complex Form Management', 'Integration with REST APIs & Secure Token Auth'],
    },
    {
      title: 'Node.js Backend Development',
      icon: HardDrive,
      duration: '10 Weeks',
      level: 'Intermediate',
      color: 'from-emerald-600 to-teal-500',
      description: 'Build enterprise-grade, high-performance APIs. Master async design, robust database schemas, secure cookie authentications, CORS configurations, and automated email dispatches.',
      syllabus: ['Express.js App Structuring & Route Middlewares', 'Mongoose Modeling & Aggregation Pipelines', 'JWT (JSON Web Token) Security & Password Salting', 'CORS, Dotenv and Security Headers Configuration', 'SMTP Services, REST APIs, & EmailJS Cloud Operations'],
    },
    {
      title: 'Python Programming',
      icon: Terminal,
      duration: '8 Weeks',
      level: 'Beginner Friendly',
      color: 'from-yellow-500 to-amber-600',
      description: 'Kickstart your software engineering journey. Learn modern Pythonic programming concepts, data structures, algorithms, object-oriented systems, and clean codebase hygiene.',
      syllabus: ['Core Syntax, Conditionals, and Loop Mechanisms', 'Lists, Dictionaries, Tuples, & Custom Functions', 'Object-Oriented Programming (OOP) & Custom Classes', 'File I/O Processes & Exception Handling Libraries', 'Introduction to API Scripting & Simple Data Scraping'],
    },
    {
      title: 'UI/UX Design',
      icon: Palette,
      duration: '6 Weeks',
      level: 'Beginner Friendly',
      color: 'from-pink-600 to-rose-500',
      description: 'Learn the psychology of high-end visual product designs. Build breathtaking modern high-fidelity interactive wireframes, user personas, and professional custom design systems.',
      syllabus: ['Figma Mastery, Vector Operations & Custom Autolayouts', 'Typography Rules, Harmonious Colors, and Spacings', 'Wireframing, High-Fidelity Mockups & Interactive Prototyping', 'Component Library Creation & Design Tokens Definition', 'Usability Audits & Mobile vs Desktop Responsive Frameworks'],
    },
    {
      title: 'Artificial Intelligence',
      icon: BrainCircuit,
      duration: '12 Weeks',
      level: 'Advanced',
      color: 'from-purple-600 to-violet-500',
      description: 'Step into the future of computing. Build practical custom neural networks, train predictive regression models, and learn how to safely integrate cutting-edge LLMs via REST APIs.',
      syllabus: ['Machine Learning Basics: Regression, Decision Trees', 'Neural Networks, Activation Functions & Model Tuning', 'Natural Language Processing (NLP) & Vector Search', 'OpenAI API, Prompt Engineering, & AI Agent Creation', 'Data Wrangling with Pandas, NumPy, & Scikit-Learn'],
    },
  ];

  const handleEnrollClick = (courseTitle) => {
    setSelectedCourse(courseTitle);
    setActivePage('register');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      {/* Page Header */}
      <div className="text-center max-w-3xl mx-auto mb-16">
        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white font-display">
          Elite Training <span className="text-gradient">Programs</span>
        </h1>
        <p className="mt-4 text-dark-300 leading-relaxed text-base">
          Explore our standard, highly curated curriculums designed to elevate your technical capability and make you job-ready. Select any program below to enroll immediately.
        </p>
      </div>

      {/* Courses Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {courseList.map((course, i) => {
          const Icon = course.icon;
          return (
            <div 
              key={i} 
              className="group rounded-3xl glass-panel glass-panel-hover flex flex-col justify-between overflow-hidden transition-all duration-300 shadow-xl hover:-translate-y-2"
            >
              {/* Header Gradient Accent */}
              <div className={`h-2.5 w-full bg-gradient-to-r ${course.color}`} />

              <div className="p-8 flex-grow flex flex-col justify-between space-y-6">
                <div>
                  {/* Meta Tags */}
                  <div className="flex items-center justify-between text-xs font-semibold text-dark-400 mb-4">
                    <span className="flex items-center space-x-1">
                      <Clock className="w-4.5 h-4.5 text-primary-400" />
                      <span>{course.duration}</span>
                    </span>
                    <span className="flex items-center space-x-1">
                      <BarChart className="w-4.5 h-4.5 text-secondary-400" />
                      <span>{course.level}</span>
                    </span>
                  </div>

                  {/* Icon & Title */}
                  <div className="flex items-center space-x-3.5 mb-4">
                    <div className={`p-3 rounded-xl bg-gradient-to-tr ${course.color} text-white shadow-md`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <h3 className="text-xl font-bold text-white group-hover:text-primary-300 transition-colors duration-300">
                      {course.title}
                    </h3>
                  </div>

                  {/* Description */}
                  <p className="text-dark-300 text-sm leading-relaxed mb-6">
                    {course.description}
                  </p>

                  {/* Syllabus / Highlights */}
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-primary-400 mb-3">Syllabus Highlights</h4>
                    <ul className="space-y-2.5">
                      {course.syllabus.map((item, idx) => (
                        <li key={idx} className="flex items-start space-x-2 text-xs text-dark-400">
                          <span className="w-1.5 h-1.5 rounded-full bg-secondary-400 mt-1.5 shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Enrollment Button */}
                <button
                  onClick={() => handleEnrollClick(course.title)}
                  className="mt-6 flex items-center justify-center space-x-2 w-full py-3.5 px-4 rounded-xl border border-white/10 hover:border-primary-500/50 bg-white/5 hover:bg-primary-600 text-white font-semibold text-sm transition-all duration-300 shadow-md group-hover:shadow-primary-600/10"
                >
                  <span>Enroll in Program</span>
                  <ArrowUpRight className="w-4 h-4 text-dark-300 group-hover:text-white transition-colors duration-200" />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Courses;
