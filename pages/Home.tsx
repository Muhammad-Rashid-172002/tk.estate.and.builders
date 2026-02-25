
import React from 'react';
import { Link } from 'react-router-dom';
import { SERVICES, PROJECTS } from '../constants';

const Home: React.FC = () => {
  return (
    <div className="animate-in fade-in duration-500">
      {/* Hero Section */}
      <section className="relative h-[85vh] bg-charcoal overflow-hidden">
        <img 
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSyhdXPCcTe_wArIAyYUI_eOIGNGUUHIBb2MQ&s=2000" 
          alt="Construction Site"
          className="absolute inset-0 w-full h-full object-cover opacity-60"
        />
        <div className="relative z-10 max-w-7xl mx-auto px-4 h-full flex items-center">
          <div className="max-w-2xl text-white">
            <div className="bg-construction-yellow h-2 w-24 mb-6"></div>
            <h1 className="text-5xl md:text-7xl font-extrabold mb-6 leading-tight uppercase">
              Reliable House Construction & Building <span className="text-construction-yellow">Experts</span>
            </h1>
            <p className="text-xl md:text-2xl mb-10 text-gray-200">
              Transforming your vision into solid reality with professional engineering and unmatched structural quality.
            </p>
            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-6">
              <Link to="/contact" className="bg-construction-yellow text-charcoal px-10 py-4 font-extrabold uppercase tracking-widest hover:bg-yellow-500 transition-colors text-center">
                Get a Quote
              </Link>
              <Link to="/projects" className="border-2 border-white text-white px-10 py-4 font-extrabold uppercase tracking-widest hover:bg-white hover:text-charcoal transition-all text-center">
                View Portfolio
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Intro Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl font-extrabold mb-8 uppercase text-charcoal">Building with <span className="text-construction-yellow">Integrity</span></h2>
            <p className="text-gray-600 text-lg mb-6 leading-relaxed">
              At TK Estate and Builders, we bring decades of combined experience in the construction industry. Our commitment goes beyond bricks and mortar; we focus on precision, engineering standards, and long-term durability.
            </p>
            <p className="text-gray-600 text-lg mb-8 leading-relaxed">
              Whether it's a premium residential villa or a complex commercial plaza, we ensure that every square foot is built with the highest quality materials and professional supervision.
            </p>
            <Link to="/about" className="text-charcoal font-bold uppercase tracking-widest border-b-4 border-construction-yellow pb-2 hover:text-yellow-600 transition-colors">
              Learn More About Us
            </Link>
          </div>
          <div className="relative">
            <img 
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTc5YuiD-J57sbDTuY4hXmZ7EEKnBQroFxAFg&s=800" 
              alt="Construction Professional"
              className="w-full h-[500px] object-cover shadow-2xl grayscale hover:grayscale-0 transition-all duration-500"
            />
            <div className="absolute -bottom-8 -left-8 bg-construction-yellow p-8 hidden lg:block">
              <p className="text-charcoal font-black text-4xl italic">10+</p>
              <p className="text-charcoal font-bold uppercase text-xs tracking-widest">Years Experience</p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-24 bg-gray-100">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-extrabold text-charcoal uppercase mb-4">Our Core <span className="text-construction-yellow">Services</span></h2>
            <div className="h-1.5 w-24 bg-construction-yellow mx-auto"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {SERVICES.slice(0, 3).map((service) => (
              <div key={service.id} className="bg-white shadow-xl group hover:-translate-y-2 transition-transform duration-300">
                <div className="h-64 overflow-hidden">
                  <img src={service.image} alt={service.title} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" />
                </div>
                <div className="p-8">
                  <h3 className="text-xl font-extrabold mb-4 uppercase text-charcoal">{service.title}</h3>
                  <p className="text-gray-600 mb-6">{service.description}</p>
                  <Link to="/services" className="text-xs font-black uppercase tracking-widest text-construction-yellow hover:text-charcoal transition-colors">
                    View Details
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div>
              <h2 className="text-4xl font-extrabold text-charcoal uppercase mb-4">Featured <span className="text-construction-yellow">Projects</span></h2>
              <p className="text-gray-500 max-w-xl">A glimpse into our portfolio of excellence, from modern villas to commercial masterpieces.</p>
            </div>
            <Link to="/projects" className="bg-charcoal text-white px-8 py-3 font-bold uppercase tracking-widest text-sm">
              See All Projects
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {PROJECTS.slice(0, 2).map((project) => (
              <div key={project.id} className="relative group overflow-hidden">
                <img src={project.image} alt={project.title} className="w-full h-[400px] object-cover" />
                <div className="absolute inset-0 bg-charcoal bg-opacity-0 group-hover:bg-opacity-80 transition-all duration-500 flex items-center justify-center p-8">
                  <div className="text-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    <h3 className="text-2xl font-extrabold text-white uppercase mb-2">{project.title}</h3>
                    <p className="text-construction-yellow font-bold uppercase text-sm mb-4">{project.location}</p>
                    <p className="text-gray-300 text-sm mb-6">{project.type} Construction</p>
                    <Link to="/projects" className="border-2 border-construction-yellow text-construction-yellow px-6 py-2 uppercase font-bold text-xs">Project Info</Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Teaser */}
      <section className="py-24 bg-charcoal text-white">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-4xl font-extrabold uppercase mb-12">Why Choose <span className="text-construction-yellow">TK Estate and Builders</span>?</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
            <div>
              <p className="text-5xl font-black text-construction-yellow mb-4">01</p>
              <h4 className="text-xl font-extrabold uppercase mb-4">Experienced Pros</h4>
              <p className="text-gray-400 text-sm">Our team consists of veteran engineers and certified supervisors.</p>
            </div>
            <div>
              <p className="text-5xl font-black text-construction-yellow mb-4">02</p>
              <h4 className="text-xl font-extrabold uppercase mb-4">Quality First</h4>
              <p className="text-gray-400 text-sm">We never compromise on the quality of steel, cement, or wood.</p>
            </div>
            <div>
              <p className="text-5xl font-black text-construction-yellow mb-4">03</p>
              <h4 className="text-xl font-extrabold uppercase mb-4">Timely Delivery</h4>
              <p className="text-gray-400 text-sm">We value your time. Project deadlines are treated as sacred.</p>
            </div>
            <div>
              <p className="text-5xl font-black text-construction-yellow mb-4">04</p>
              <h4 className="text-xl font-extrabold uppercase mb-4">Fair Pricing</h4>
              <p className="text-gray-400 text-sm">Transparent quotes with no hidden costs or unnecessary overheads.</p>
            </div>
          </div>
          <div className="mt-16">
            <Link to="/why-choose-us" className="bg-construction-yellow text-charcoal px-10 py-4 font-extrabold uppercase tracking-widest hover:bg-white transition-colors">
              Explore Our Values
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
