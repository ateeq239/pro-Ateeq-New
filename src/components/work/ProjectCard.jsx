import React from 'react';
import { Briefcase } from 'lucide-react';


export const ProjectCard = ({ project }) => {
  return (
    <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl overflow-hidden border border-slate-700 hover:border-blue-500/50 transition-all duration-300 hover:transform hover:scale-105 group">
      <div className={`h-48 bg-gradient-to-br ${project.gradient} flex items-center justify-center relative overflow-hidden`}>
        <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-all duration-300"></div>
        <img src={project.img}  alt="" />
      </div>
      <div className="p-6">
        <div className="flex items-center justify-between mb-3">
          <span className="text-blue-400 text-sm font-semibold">{project.category}</span>
        </div>
        <h3 className="text-2xl font-bold text-white mb-3">{project.title}</h3>
        <p className="text-slate-300 leading-relaxed mb-4">{project.description}</p>
        
        <div className="flex flex-wrap gap-2 mb-4">
          {project.technologies.map((tech, techIdx) => (
            <span key={techIdx} className="bg-slate-700/50 text-slate-300 px-3 py-1 rounded text-xs">
              {tech}
            </span>
          ))}
        </div>

        <div className="border-t border-slate-700">
          <div className='flex justify-between items-center mt-3'>
           <p className={[ project.status === "Complete" ? "text-green-400": "text-red-500"]}>{project.status}</p>
              <a href={project.value} rel='noopener noreferrer' target='_black'>Github</a>
              <a className={ [ project.Hosted === 'No' ? "hidden" : "block"]} href={project.Hosted} rel='noopener norefferer' target='_blank'>visit</a>
            </div>        
        </div>
      </div>
    </div>
  );
};