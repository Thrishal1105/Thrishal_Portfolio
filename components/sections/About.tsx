import React from 'react';
import { Code, Database, BrainCircuit, Cloud } from 'lucide-react';

export const About: React.FC = () => {
  const services = [
    {
      icon: <Code size={32} className="text-neon-green" aria-hidden="true" />,
      title: 'Full-Stack Development',
      desc: 'Building responsive web applications with Python, JavaScript, React.js, and Node.js, from frontend interfaces to backend APIs.',
    },
    {
      icon: <BrainCircuit size={32} className="text-neon-green" aria-hidden="true" />,
      title: 'AI & Machine Learning',
      desc: 'Developing offline RAG systems, LLM workflows, and computer vision applications using LangChain, Ollama, and OpenCV.',
    },
    {
      icon: <Cloud size={32} className="text-neon-green" aria-hidden="true" />,
      title: 'Cloud Deployment',
      desc: 'Deploying static and web applications on AWS and automating builds and workflows with CI/CD pipelines and GitHub Actions.',
    },
    {
      icon: <Database size={32} className="text-neon-green" aria-hidden="true" />,
      title: 'Backend & Databases',
      desc: 'Designing relational, document, and vector data layers with MySQL, MongoDB, and ChromaDB to support web and AI applications.',
    },
  ];

  return (
    <section
      aria-labelledby="about-heading"
      className="h-full overflow-y-auto custom-scrollbar p-12"
    >
      <h1 id="about-heading" className="text-4xl font-heading font-bold mb-2">
        About Me
      </h1>
      <div aria-hidden="true" className="w-20 h-1.5 bg-neon-green rounded-full mb-8"></div>

      <div className="mb-16">
        <h2 className="text-2xl font-bold mb-4 text-white">
          I am Dharshanoj Thrishal, a <span className="text-neon-green">Software Engineer</span>
        </h2>
        <p className="text-gray-400 leading-relaxed mb-6 font-sans">
          I am a B.Tech Computer Science and Engineering graduate from Jayaprakash Narayan College of Engineering (JPNCE), Mahabubnagar, focused on building intelligent software solutions using AI, Machine Learning, LLMs, and modern Full-Stack technologies.
        </p>
        <p className="text-gray-400 leading-relaxed font-sans">
          I have built AI-powered applications such as offline RAG systems and machine learning models using Python, React, LangChain, ChromaDB, and OpenCV, alongside practical experience with AWS, CI/CD, and GitHub Actions. During my Python Developer internship at CodeSpeedy Tech, I worked on OpenCV-based computer vision projects and published technical tutorials on CodersPacket.
        </p>
      </div>

      <h2 className="text-2xl font-bold mb-8">What I Do</h2>
      <ul className="grid grid-cols-1 md:grid-cols-2 gap-6 pb-8 list-none">
        {services.map((service, index) => (
          <li
            key={index}
            className="bg-navy-panel p-8 rounded-3xl hover:-translate-y-2 transition-transform duration-300 border border-white/5 shadow-lg group"
          >
            <div className="mb-4 bg-gray-800 w-16 h-16 rounded-2xl flex items-center justify-center group-hover:bg-neon-green/20 transition-colors">
              {service.icon}
            </div>
            <h3 className="text-xl font-bold mb-3">{service.title}</h3>
            <p className="text-gray-400 text-sm leading-relaxed">{service.desc}</p>
          </li>
        ))}
      </ul>

      <h2 className="text-2xl font-bold mb-8 mt-8">
        GitHub <span className="text-neon-green">Stats</span>
      </h2>
      <div className="flex flex-col xl:flex-row gap-6 pb-8">
        <img
          src="https://github-readme-streak-stats.herokuapp.com/?user=Thrishal1105&theme=dark&hide_border=true&background=112240&ring=00C853&fire=00C853&currStreakLabel=00C853"
          alt="GitHub contribution streak statistics for Dharshanoj Thrishal (Thrishal1105)"
          loading="lazy"
          decoding="async"
          width={495}
          height={195}
          className="h-auto w-full md:w-auto rounded-xl border border-white/5 shadow-lg"
        />
      </div>
    </section>
  );
};
