import React, { useEffect, useState } from 'react';
import { ArrowRight, ChevronDown, Github, Linkedin, Twitter } from 'lucide-react';

const phrases = [
  'Crafting Modern Digital Experiences',
  'Crafting Future-Ready Digital Experiences',
  'Crafting Innovative Digital Experiences',
  'Crafting Smart Digital Experiences',
  'Crafting Advanced Digital Experiences',
  'Crafting Cutting-Edge Digital Experiences',
  'Crafting Intelligent Digital Experiences',
  'Crafting Progressive Digital Experiences',
  'Crafting Transformative Digital Experiences',
  'Crafting Futuristic Digital Experiences'
];

const animationStyles = [
  'opacity-0 translate-y-4', // Slide up
  'opacity-0 -translate-y-4', // Slide down
  'opacity-0 translate-x-4', // Slide right
  'opacity-0 -translate-x-4', // Slide left
  'opacity-0 scale-150 rotate-45', // Scale up & rotate
  'opacity-0 scale-75 -rotate-12', // Scale down & rotate
  'opacity-0 blur-sm', // Blur out
  'opacity-0 scale-50', // Shrink
  'opacity-0 translate-y-8 translate-x-4', // Diagonal slide
  'opacity-0 scale-125 -rotate-45' // Scale up reverse rotate
];

const Hero: React.FC = () => {
  const [index, setIndex] = useState(0);
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setAnimate(true);
      setTimeout(() => {
        setIndex(i => (i + 1) % phrases.length);
        setAnimate(false);
      }, 500);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative min-h-screen flex flex-col justify-center items-center overflow-hidden pt-20">
      {/* Background decoration */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-600/20 rounded-full blur-[120px] -z-10 animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-600/20 rounded-full blur-[120px] -z-10 animate-pulse delay-1000" />
      
      <div className="max-w-5xl mx-auto px-4 text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-sm font-medium mb-8 animate-bounce">
          <span className="w-2 h-2 bg-blue-500 rounded-full" />
          Available for new high-impact projects
        </div>
        
        <h1 className="text-5xl md:text-8xl font-extrabold tracking-tighter mb-6 leading-tight">
          <span className="hidden md:inline">Crafting </span>
          <span 
            className={`text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500 transition-all duration-500 inline-block ${
              animate ? animationStyles[index] : 'opacity-100 translate-y-0 -translate-y-0 translate-x-0 -translate-x-0 scale-100 rotate-0 blur-0'
            }`}
          >
            {phrases[index].replace(/^Crafting\s*/i, '')}
          </span>
          <br className="md:hidden" />
          <span className="block md:inline"> Digital Experiences</span>
        </h1>
        
        <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto mb-10 leading-relaxed">
          I'm <span className="text-white font-semibold">Yash Nagpure</span>, a world-class senior developer specializing in scalable web architectures and AI integrations. Building the future, one pixel at a time.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
          <a 
            href="#projects"
            className="group px-8 py-4 bg-white text-black rounded-full font-bold text-lg hover:bg-blue-500 hover:text-white transition-all flex items-center gap-2"
          >
            View My Work
            <ArrowRight className="group-hover:translate-x-1 transition-transform" />
          </a>
          <a 
            href="#contact"
            className="px-8 py-4 border border-white/20 rounded-full font-bold text-lg hover:bg-white/10 transition-all"
          >
            Let's Talk
          </a>
        </div>
        
        <div className="flex items-center justify-center gap-6">
          <a href="#" className="text-gray-500 hover:text-white transition-colors"><Github className="w-6 h-6" /></a>
          <a href="#" className="text-gray-500 hover:text-white transition-colors"><Linkedin className="w-6 h-6" /></a>
          <a href="#" className="text-gray-500 hover:text-white transition-colors"><Twitter className="w-6 h-6" /></a>
        </div>
      </div>
      
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce opacity-20">
        <ChevronDown className="w-8 h-8" />
      </div>
    </section>
  );
};

export default Hero;