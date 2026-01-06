
import React from 'react';
import { SKILLS, CATEGORIES } from '../constants';

const Skills: React.FC = () => {
  return (
    <section id="skills" className="py-24 bg-black">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="text-center mb-16">
          <h2 className="text-blue-500 font-mono mb-2">// Technical Expertise</h2>
          <h3 className="text-4xl md:text-5xl font-bold">What I Bring to the Table</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {CATEGORIES.map(category => (
            <div key={category.name} className="p-8 bg-neutral-900 rounded-3xl border border-white/5 hover:bg-neutral-800 transition-colors">
              <div className="w-12 h-12 bg-blue-600/10 rounded-2xl flex items-center justify-center text-blue-500 mb-6">
                {category.icon}
              </div>
              <h4 className="text-xl font-bold mb-6">{category.name}</h4>
              <div className="space-y-6">
                {SKILLS.filter(s => s.category === category.name).map(skill => (
                  <div key={skill.name}>
                    <div className="flex justify-between text-sm mb-2">
                      <span className="text-gray-300">{skill.name}</span>
                      <span className="text-blue-500 font-mono">{skill.level}%</span>
                    </div>
                    <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-blue-600 rounded-full transition-all duration-1000"
                        style={{ width: `${skill.level}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
