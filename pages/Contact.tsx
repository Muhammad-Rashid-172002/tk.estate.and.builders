import React from 'react';
import { CONTACT_INFO } from '../constants';
import { FaTiktok, FaInstagram, FaFacebookF, FaPhone, FaWhatsapp } from 'react-icons/fa';

const Contact: React.FC = () => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Thank you for reaching out. Our engineering team will contact you shortly.");
  };

  return (
    <div className="animate-in fade-in duration-500">
      
      {/* HERO */}
      <section className="bg-charcoal text-white py-24 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <h1 className="text-5xl md:text-6xl font-extrabold uppercase mb-6 tracking-tighter">
            Contact <span className="text-construction-yellow">Us</span>
          </h1>
          <p className="text-xl text-gray-400 max-w-2xl leading-relaxed">
            Ready to discuss your construction requirements? Get in touch with us for a detailed consultation.
          </p>
        </div>
      </section>

      {/* CONTENT */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-20">

          {/* LEFT */}
          <div>
            <h2 className="text-4xl font-extrabold text-charcoal uppercase mb-12">
              Get in <span className="text-construction-yellow">Touch</span>
            </h2>

            {/* FORM */}
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <input required placeholder="Full Name"
                  className="w-full bg-gray-100 p-4 focus:ring-2 focus:ring-construction-yellow outline-none" />
                <input required placeholder="Phone Number"
                  className="w-full bg-gray-100 p-4 focus:ring-2 focus:ring-construction-yellow outline-none" />
              </div>

              <input type="email" required placeholder="Email Address"
                className="w-full bg-gray-100 p-4 focus:ring-2 focus:ring-construction-yellow outline-none" />

              <select className="w-full bg-gray-100 p-4 font-bold uppercase text-sm focus:ring-2 focus:ring-construction-yellow outline-none">
                <option>Residential Construction</option>
                <option>Commercial Building</option>
                <option>Renovation</option>
                <option>Interior Finishing</option>
              </select>

              <textarea rows={4} required placeholder="Tell us about your project..."
                className="w-full bg-gray-100 p-4 focus:ring-2 focus:ring-construction-yellow outline-none"></textarea>

              <button
                type="submit"
                className="w-full bg-charcoal text-white py-5 font-black uppercase tracking-widest hover:bg-construction-yellow hover:text-charcoal transition-all">
                Submit Inquiry
              </button>
            </form>

      

{/* CONTACT INFO */}
<div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-10">
  <div>
    <h4 className="text-xs uppercase tracking-widest text-gray-400 mb-2">Call / WhatsApp</h4>
    <div className="flex flex-col gap-2 text-xl font-bold text-charcoal">
      {/* Call */}
      <a href="tel:+923129421940" className="flex items-center gap-2 underline hover:text-construction-yellow">
        <FaPhone size={20} /> Call: 0312 9421940
      </a>
      {/* WhatsApp */}
      <a href="https://wa.me/923349421940" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 underline hover:text-construction-yellow">
        <FaWhatsapp size={20} /> WhatsApp: 0334 9421940
      </a>
    </div>
  </div>
  <div>
    <h4 className="text-xs uppercase tracking-widest text-gray-400 mb-2">Email</h4>
    <p className="text-xl font-bold text-charcoal underline">{CONTACT_INFO.email}</p>
  </div>
</div>


            {/* SOCIAL MEDIA */}
            <div className="mt-16">
              <h4 className="text-xs uppercase tracking-widest text-gray-400 mb-6">
                Follow Us On Social Media
              </h4>

              <div className="flex gap-6">
                <a
                  href="https://www.tiktok.com/@engr_taha?_r=1&_t=ZS-94DaBhfI7RF"
                  target="_blank"
                  className="w-14 h-14 flex items-center justify-center bg-black text-white hover:bg-construction-yellow hover:text-black transition-all"
                >
                  <FaTiktok size={22} />
                </a>

                <a
                  href="https://www.instagram.com/engr_taha1?igsh=MXRiNTNmd3d0M2dkbA%3D%3D&utm_source=qr"
                  target="_blank"
                  className="w-14 h-14 flex items-center justify-center bg-black text-white hover:bg-construction-yellow hover:text-black transition-all"
                >
                  <FaInstagram size={22} />
                </a>

                <a
                  href="https://www.facebook.com/share/1D7N7u7Kw8/?mibextid=wwXIfr"
                  target="_blank"
                  className="w-14 h-14 flex items-center justify-center bg-black text-white hover:bg-construction-yellow hover:text-black transition-all"
                >
                  <FaFacebookF size={22} />
                </a>
              </div>
            </div>
          </div>

          {/* RIGHT */}
          <div className="space-y-8">
            <img
              src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=800"
              className="h-[400px] w-full object-cover grayscale"
              alt="Office"
            />

            <div className="bg-charcoal p-10 text-white">
              <h3 className="text-xl font-extrabold uppercase mb-4 text-construction-yellow">
                Our Headquarters
              </h3>
              <p className="text-gray-400 mb-6">{CONTACT_INFO.address}</p>

              <div className="border-t border-gray-700 pt-6 text-sm text-gray-400">
                <div className="flex justify-between">
                  <span>Sat - Thru</span>
                  <span>8:00 AM - 6:00 PM</span>
                </div>
                <div className="flex justify-between mt-2">
                  <span>Friday</span>
                  <span className="text-construction-yellow">Closed</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>
    </div>
  );
};

export default Contact;
