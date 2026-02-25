
import React from 'react';

const WhyChooseUs: React.FC = () => {
  return (
    <div className="animate-in fade-in duration-500">
      <section className="bg-charcoal text-white py-24 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <h1 className="text-5xl md:text-6xl font-extrabold uppercase mb-6 tracking-tighter">Why Choose <span className="text-construction-yellow">TK Estate and Builders</span></h1>
          <p className="text-xl text-gray-400 max-w-2xl leading-relaxed">
            The foundation of our company is built on transparency, quality, and a commitment to excellence.
          </p>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-20">
            <div className="space-y-16">
              <div>
                <h3 className="text-2xl font-black text-charcoal uppercase mb-4 border-b-4 border-construction-yellow inline-block pb-2">Skilled Professional Labor</h3>
                <p className="text-gray-600 text-lg leading-relaxed">
                  We don't just hire workers; we employ craftsmen. Our team is led by veteran site supervisors who ensure that every brick is laid with precision and every joint is secure.
                </p>
              </div>
              <div>
                <h3 className="text-2xl font-black text-charcoal uppercase mb-4 border-b-4 border-construction-yellow inline-block pb-2">Superior Quality Materials</h3>
                <p className="text-gray-600 text-lg leading-relaxed">
                  We believe that what's inside the walls is more important than what's on them. We source only the highest grade of materials, ensuring your building stands for generations.
                </p>
              </div>
              <div>
                <h3 className="text-2xl font-black text-charcoal uppercase mb-4 border-b-4 border-construction-yellow inline-block pb-2">Deadlines Are Sacred</h3>
                <p className="text-gray-600 text-lg leading-relaxed">
                  Time is money, and we respect yours. Our project management systems are designed to keep the construction moving efficiently without compromising on quality.
                </p>
              </div>
            </div>
            <div className="relative">
              <img src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&q=80&w=1200" alt="Workmanship" className="w-full h-full object-cover shadow-2xl grayscale" />
              <div className="absolute top-0 right-0 bg-construction-yellow text-charcoal p-10 font-black text-2xl uppercase italic">
                Uncompromising <br /> Quality
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="bg-charcoal text-white p-16 relative overflow-hidden">
            <div className="relative z-10 text-center max-w-3xl mx-auto">
              <h2 className="text-4xl font-extrabold uppercase mb-8">Building Peace of Mind</h2>
              <p className="text-gray-300 text-lg mb-10">
                When you choose TK Estate and Builders, you're not just hiring a contractor. You're partnering with a team that values your investment as much as you do. We provide clear, itemized contracts and regular financial updates to ensure total transparency.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 text-left">
                <div className="flex space-x-4">
                  <div className="w-1.5 h-full bg-construction-yellow"></div>
                  <div>
                    <h4 className="font-extrabold uppercase">Fixed Quotes</h4>
                    <p className="text-sm text-gray-400">No unexpected price hikes during construction.</p>
                  </div>
                </div>
                <div className="flex space-x-4">
                  <div className="w-1.5 h-full bg-construction-yellow"></div>
                  <div>
                    <h4 className="font-extrabold uppercase">Site Supervision</h4>
                    <p className="text-sm text-gray-400">Daily professional oversight on every project.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default WhyChooseUs;
