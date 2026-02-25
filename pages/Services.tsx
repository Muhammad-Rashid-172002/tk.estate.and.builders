
import React from 'react';
import { SERVICES } from '../constants';

const Services: React.FC = () => {
  return (
    <div className="animate-in fade-in duration-500">
      <section className="bg-charcoal text-white py-24 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <h1 className="text-5xl md:text-6xl font-extrabold uppercase mb-6 tracking-tighter">Our <span className="text-construction-yellow">Services</span></h1>
          <p className="text-xl text-gray-400 max-w-2xl leading-relaxed">
            Professional construction solutions tailored to meet the highest standards of structural integrity and aesthetic finishing.
          </p>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {SERVICES.map((service, index) => (
              <div key={service.id} className="flex flex-col bg-gray-50 overflow-hidden shadow-lg hover:shadow-2xl transition-shadow">
                <div className="h-80 overflow-hidden">
                  <img src={service.image} alt={service.title} className="w-full h-full object-cover transition-transform duration-700 hover:scale-110" />
                </div>
                <div className="p-10">
                  <span className="text-construction-yellow font-black text-2xl mb-4 block italic">0{index + 1}</span>
                  <h3 className="text-3xl font-extrabold text-charcoal uppercase mb-6 leading-tight">{service.title}</h3>
                  <p className="text-gray-600 mb-8 text-lg">{service.description}</p>
                  <ul className="space-y-4">
                    {service.details.map((detail, idx) => (
                      <li key={idx} className="flex items-center space-x-3 text-gray-700 font-bold uppercase text-sm tracking-wide">
                        <span className="w-2 h-2 bg-construction-yellow block"></span>
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-charcoal text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-4xl font-extrabold uppercase mb-8">Ready to Start Your <span className="text-construction-yellow">Project</span>?</h2>
          <p className="text-xl text-gray-400 mb-12">
            Contact our engineering team today for a comprehensive consultation and a transparent structural quote.
          </p>
          <a href="#/contact" className="bg-construction-yellow text-charcoal px-12 py-5 font-black uppercase tracking-widest hover:bg-white transition-all">
            Get Started Now
          </a>
        </div>
      </section>
    </div>
  );
};

export default Services;
