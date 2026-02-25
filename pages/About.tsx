
import React from 'react';

const About: React.FC = () => {
  return (
    <div className="animate-in slide-in-from-bottom duration-500">
      <section className="bg-charcoal text-white py-24 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <h1 className="text-5xl md:text-6xl font-extrabold uppercase mb-6 tracking-tighter">About <span className="text-construction-yellow">Us</span></h1>
          <p className="text-xl text-gray-400 max-w-2xl leading-relaxed">
            Delivering excellence in construction and structural engineering across Pakistan for over 15 years.
          </p>
        </div>
        <div className="absolute top-0 right-0 w-1/2 h-full bg-construction-yellow transform skew-x-12 translate-x-32 hidden lg:block opacity-10"></div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 flex flex-col lg:flex-row gap-20">
          <div className="lg:w-1/2">
            <h2 className="text-4xl font-extrabold text-charcoal uppercase mb-8 leading-tight">Expertise, Quality, and <span className="text-construction-yellow">Professionalism</span></h2>
            <div className="space-y-6 text-gray-600 leading-relaxed text-lg">
              <p>
                TK Estate and Builders was founded on the principle that construction should be more than just building—it should be about creating lasting value and safety. We specialize in both residential and commercial projects, bringing a holistic approach to every site we manage.
              </p>
              <p>
                Our philosophy centers around strict engineering standards. We understand that a building is only as strong as its foundation and the materials used in its core structure. That is why we employ rigorous quality control checks at every stage of the building process.
              </p>
              <p>
                From initial excavation to the final polish of the interior, our team of dedicated architects, engineers, and supervisors work in unison to deliver results that exceed client expectations.
              </p>
            </div>
          </div>
          <div className="lg:w-1/2 grid grid-cols-2 gap-4">
            <img src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&q=80&w=600" alt="Construction 1" className="w-full h-64 object-cover" />
            <img src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&q=80&w=600" alt="Construction 2" className="w-full h-64 object-cover" />
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ-4UbgzRhHbgs1LBRYr02hOcJXDIUI90_PVw&s=80&w=600" alt="Construction 3" className="w-full h-64 object-cover" />
            <img src="https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&q=80&w=600" alt="Construction 4" className="w-full h-64 object-cover" />
          </div>
        </div>
      </section>

      <section className="py-24 bg-gray-50 border-y border-gray-200">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
          <div className="p-8 bg-white shadow-lg">
            <h3 className="text-6xl font-black text-construction-yellow mb-4">150+</h3>
            <p className="text-charcoal font-bold uppercase tracking-widest">Projects Completed</p>
          </div>
          <div className="p-8 bg-white shadow-lg">
            <h3 className="text-6xl font-black text-construction-yellow mb-4">10+</h3>
            <p className="text-charcoal font-bold uppercase tracking-widest">Years of Excellence</p>
          </div>
          <div className="p-8 bg-white shadow-lg">
            <h3 className="text-6xl font-black text-construction-yellow mb-4">100%</h3>
            <p className="text-charcoal font-bold uppercase tracking-widest">Safety Record</p>
          </div>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-extrabold text-charcoal uppercase mb-4">Our Commitment</h2>
            <div className="h-1.5 w-24 bg-construction-yellow mx-auto"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <img src="https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&q=80&w=800" alt="Engineering Standards" className="shadow-2xl grayscale" />
            <div className="space-y-8">
              <div className="border-l-4 border-construction-yellow pl-6">
                <h4 className="text-xl font-extrabold uppercase mb-2">Safety Standards</h4>
                <p className="text-gray-600">We adhere to international health and safety protocols to ensure zero accidents on site.</p>
              </div>
              <div className="border-l-4 border-construction-yellow pl-6">
                <h4 className="text-xl font-extrabold uppercase mb-2">Sustainability</h4>
                <p className="text-gray-600">Building for the future means using materials and methods that are environmentally responsible.</p>
              </div>
              <div className="border-l-4 border-construction-yellow pl-6">
                <h4 className="text-xl font-extrabold uppercase mb-2">Client Transparency</h4>
                <p className="text-gray-600">Regular site visits and detailed progress reports keep our clients informed and confident.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
