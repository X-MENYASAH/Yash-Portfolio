
import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Experience from './components/Experience';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-black">
        <Header />
        <main>
          <Hero />
          
          {/* About Section */}
          <section id="about" className="py-24 relative overflow-hidden">
            {/* Subtle light effect */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-600/5 blur-[120px] -z-10" />
            
            <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div className="relative group">
                <div className="absolute -inset-4 bg-gradient-to-r from-blue-600 to-purple-600 rounded-[40px] blur opacity-10 group-hover:opacity-20 transition duration-1000"></div>
                <div className="relative aspect-square overflow-hidden rounded-[40px] border border-white/10 shadow-2xl">
                  <img 
                    src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=800" 
                    alt="Yash Nagpure" 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
              </div>
              
              <div className="space-y-8">
                <div>
                  <h2 className="text-blue-500 font-mono mb-2 uppercase tracking-widest text-sm font-bold">// The Visionary</h2>
                  <h3 className="text-4xl md:text-6xl font-bold leading-tight tracking-tight">Crafting Digital <br /><span className="text-blue-500">Masterpieces</span></h3>
                </div>
                
                <p className="text-gray-400 text-lg leading-relaxed max-w-xl">
                  I'm a freelancer based in Mumbai with a passion for building websites that push the boundaries of what's possible on the web. My work balances elite aesthetics with bulletproof performance.
                </p>
                
                <div className="grid grid-cols-2 gap-x-12 gap-y-8">
                  <div>
                    <p className="text-5xl font-bold text-white mb-2">10</p>
                    <p className="text-gray-500 text-xs uppercase tracking-widest font-bold">Elite Projects</p>
                  </div>
                  <div>
                    <p className="text-5xl font-bold text-white mb-2">5+</p>
                    <p className="text-gray-500 text-xs uppercase tracking-widest font-bold">Years Experience</p>
                  </div>
                  <div>
                    <p className="text-5xl font-bold text-white mb-2">99%</p>
                    <p className="text-gray-500 text-xs uppercase tracking-widest font-bold">Client Satisfaction</p>
                  </div>
                  <div>
                    <p className="text-5xl font-bold text-white mb-2">24h</p>
                    <p className="text-gray-500 text-xs uppercase tracking-widest font-bold">Support Response</p>
                  </div>
                </div>

                <div className="pt-4">
                   <a href="#contact" className="inline-flex items-center gap-2 text-blue-500 font-bold hover:text-white transition-colors group">
                     Let's discuss your next project 
                     <span className="group-hover:translate-x-1 transition-transform">→</span>
                   </a>
                </div>
              </div>
            </div>
          </section>

          <Experience />
          <Projects />
          <Skills />
          <Contact />
        </main>
        <Footer />
      </div>
  );
};

export default App;
