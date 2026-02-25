
import React from 'react';
import { PROJECTS } from '../constants';

const Projects: React.FC = () => {
  return (
    <div className="animate-in fade-in duration-500">
      <section className="bg-charcoal text-white py-24 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <h1 className="text-5xl md:text-6xl font-extrabold uppercase mb-6 tracking-tighter">Project <span className="text-construction-yellow">Portfolio</span></h1>
          <p className="text-xl text-gray-400 max-w-2xl leading-relaxed">
            Showcasing our journey through completed landmarks and ongoing construction sites.
          </p>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-20">
            {PROJECTS.map((project) => (
              <div key={project.id} className="group">
                <div className="relative overflow-hidden mb-6 h-[450px]">
                  <img src={project.image} alt={project.title} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" />
                  <div className="absolute top-4 left-4 bg-construction-yellow px-4 py-2 font-black uppercase text-xs tracking-widest text-charcoal">
                    {project.status}
                  </div>
                </div>
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-2xl font-extrabold text-charcoal uppercase mb-2">{project.title}</h3>
                    <p className="text-gray-500 font-bold uppercase text-sm tracking-widest mb-1">{project.type} Construction</p>
                    <p className="text-gray-400 text-sm">{project.location}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-gray-100">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div className="relative">
             <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSjudrofu8dIOCAQpxPt1zIFmdi6dzk_PIxFw&s=80&w=800" alt="Construction Site" className="w-full h-[500px] object-cover grayscale" />
             <div className="absolute inset-0 border-8 border-construction-yellow transform translate-x-4 translate-y-4 -z-10"></div>
          </div>
          <div>
            <h2 className="text-4xl font-extrabold text-charcoal uppercase mb-8">Our Construction <span className="text-construction-yellow">Standards</span></h2>
            <div className="space-y-6">
              <div className="bg-white p-6 shadow-md border-l-4 border-construction-yellow">
                <h4 className="font-extrabold uppercase mb-2">High Grade Steel (60 Grade)</h4>
                <p className="text-gray-600 text-sm">We use only certified 60-grade steel for all structural reinforcements.</p>
              </div>
              <div className="bg-white p-6 shadow-md border-l-4 border-construction-yellow">
                <h4 className="font-extrabold uppercase mb-2">Concrete Mix Precision</h4>
                <p className="text-gray-600 text-sm">Controlled concrete mixes with proper curing cycles for maximum PSI strength.</p>
              </div>
              <div className="bg-white p-6 shadow-md border-l-4 border-construction-yellow">
                <h4 className="font-extrabold uppercase mb-2">Premium Bricks (A-Category)</h4>
                <p className="text-gray-600 text-sm">Exclusive use of first-class burnt clay bricks for superior insulation and strength.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Projects;
