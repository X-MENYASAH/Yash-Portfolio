
import React from 'react';
import { EXPERIENCE, PROJECTS } from '../constants';
import { Briefcase, ArrowRight } from 'lucide-react';

const Experience: React.FC = () => {
  return (
    <section id="experience" className="py-24 bg-neutral-900/50">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
          <div>
            <h2 className="text-blue-500 font-mono mb-2">// Career Journey</h2>
            <h3 className="text-4xl md:text-5xl font-bold">Experience by Milestones</h3>
          </div>
        </div>

        <div className="relative">
          {/* Vertical Line */}
          <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-blue-600/0 via-blue-600 to-blue-600/0 hidden md:block" />

          <div className="space-y-16">
            {EXPERIENCE.map((exp, idx) => (
              <div key={exp.company} className={`relative flex flex-col md:flex-row gap-8 items-start ${idx % 2 === 1 ? 'md:flex-row-reverse' : ''}`}>
                {/* Timeline Dot */}
                <div className="absolute left-[-4px] md:left-1/2 md:ml-[-12px] top-0 w-6 h-6 bg-blue-600 rounded-full border-4 border-black z-10 hidden md:block" />
                
                <div className="w-full md:w-[45%] group">
                  <div className="p-8 bg-neutral-900 border border-white/5 rounded-3xl hover:border-blue-500/30 transition-all duration-500 hover:translate-y-[-5px]">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="w-12 h-12 bg-blue-600/10 rounded-2xl flex items-center justify-center text-blue-500">
                        <Briefcase className="w-6 h-6" />
                      </div>
                      <div>
                        <p className="text-blue-500 font-mono text-sm">{exp.year}</p>
                        <h4 className="text-xl font-bold">{exp.role}</h4>
                        <p className="text-gray-400 font-medium">{exp.company}</p>
                      </div>
                    </div>
                    <p className="text-gray-400 mb-6 leading-relaxed">
                      {exp.description}
                    </p>
                    <div className="pt-6 border-t border-white/5">
                      <p className="text-xs uppercase tracking-widest font-bold text-gray-500 mb-4">Key Projects Delivered</p>
                      <div className="flex flex-wrap gap-2">
                        {exp.associatedProjects.map(id => {
                          const proj = PROJECTS.find(p => p.id === id);
                          return (
                            <span key={id} className="text-[10px] font-mono px-2 py-1 bg-blue-500/10 text-blue-400 rounded">
                              {proj?.title}
                            </span>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="hidden md:block w-[45%]" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
