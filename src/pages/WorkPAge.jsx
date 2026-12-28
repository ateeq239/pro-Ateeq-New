import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from '../components/common/Link';
import { ProjectCard } from '../components/work/ProjectCard';
import { projects } from '../components/utils/Constants';

export const WorkPage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      <section className="pt-32 pb-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-blue-400 font-semibold text-sm tracking-wider uppercase mb-4 block">
              Portfolio
            </span>
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
              Featured Work
            </h1>
            <p className="text-xl text-slate-300 max-w-3xl mx-auto">
              A selection of projects showcasing expertise in full-stack development, cloud architecture, and scalable solutions.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project, idx) => (
              <ProjectCard key={idx} project={project} />
            ))}
          </div>

          <div className="text-center mt-16">
            <Link to="/contact" className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 py-4 rounded-lg transition-all duration-300 inline-flex items-center gap-2">
              Discuss Your Project
              <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};