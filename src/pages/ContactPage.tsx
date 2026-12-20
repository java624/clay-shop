import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import Layout from '../components/Layout';
import toolsImage from '../assets/pottery-tools.jpg';

const ContactPage = () => {
  const [searchParams] = useSearchParams();
  const prefilledProduct = searchParams.get('product');
  const prefilledTopic = searchParams.get('topic');

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    topic: prefilledTopic === 'commission' ? 'Bespoke Commission' : prefilledProduct ? 'Piece Inquiry' : 'General Question',
    message: prefilledProduct ? `Hello, I would like to inquire about "${prefilledProduct}".` : '',
  });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (prefilledProduct) {
      setFormData((prev) => ({
        ...prev,
        topic: 'Piece Inquiry',
        message: `Hello, I would like to inquire about "${prefilledProduct}".`,
      }));
    }
  }, [prefilledProduct]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (submitted) setSubmitted(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <Layout>
      <div className="pt-24 sm:pt-28 md:pt-36 pb-20 md:pb-24 px-4 sm:px-8 md:px-16 max-w-7xl mx-auto">
        <div className="max-w-2xl mb-10 md:mb-14">
          <p className="text-[11px] uppercase tracking-[0.38em] text-stone-600 font-semibold mb-4">
            Studio & Commissions
          </p>
          <h1
            className="text-[36px] sm:text-5xl md:text-7xl font-light tracking-wide text-stone-900 uppercase leading-[1.02] mb-5 sm:mb-6"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            Get in Touch
          </h1>
          <p className="text-stone-700 text-sm md:text-base font-light leading-relaxed">
            Whether you are commissioning custom tableware for a dining space or inquiring about an individual vessel, write to our studio team and we will reply within two business days.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-5 space-y-8">
            <div className="aspect-[4/3] overflow-hidden bg-stone-200">
              <img
                src={toolsImage}
                alt="Handcrafted clay plates and wooden pottery tools on the studio workbench"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-6 pt-2 text-sm">
              <div>
                <h2 className="text-[11px] uppercase tracking-[0.3em] text-stone-600 font-semibold mb-2">
                  Showroom & Kiln Studio
                </h2>
                <p className="text-stone-800 font-light">14 Yaroslaviv Val St, Kyiv, Ukraine</p>
                <p className="text-stone-600 font-light mt-1">Tue – Sat: 11:00 – 19:00</p>
              </div>
              <div>
                <h2 className="text-[11px] uppercase tracking-[0.3em] text-stone-600 font-semibold mb-2">
                  Direct Contact
                </h2>
                <p className="text-stone-800 font-light">
                  <a href="mailto:studio@kleiworks.example" className="underline underline-offset-4 hover:text-stone-600">
                    studio@kleiworks.example
                  </a>
                </p>
                <p className="text-stone-600 font-light mt-1">+380 (44) 000 00 00</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 bg-[#f2ede4] p-6 sm:p-10 md:p-12">
            <h2
              className="text-3xl font-light uppercase text-stone-900 mb-8"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              Send an inquiry
            </h2>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-[11px] uppercase tracking-[0.26em] text-stone-700 font-semibold mb-2"
                >
                  Full Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="Olena Kovalenko"
                  className="w-full bg-transparent border-b border-stone-500/50 py-2.5 text-stone-900 placeholder-stone-500 text-sm md:text-base focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-900 focus:border-stone-900"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-[11px] uppercase tracking-[0.26em] text-stone-700 font-semibold mb-2"
                >
                  Email Address
                </label>
                <input
                  id="contact-email"
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="you@example.com"
                  className="w-full bg-transparent border-b border-stone-500/50 py-2.5 text-stone-900 placeholder-stone-500 text-sm md:text-base focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-900 focus:border-stone-900"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-topic"
                  className="block text-[11px] uppercase tracking-[0.26em] text-stone-700 font-semibold mb-2"
                >
                  Inquiry Type
                </label>
                <select
                  id="contact-topic"
                  name="topic"
                  value={formData.topic}
                  onChange={handleChange}
                  className="w-full bg-[#f2ede4] border-b border-stone-500/50 py-2.5 text-stone-900 text-sm md:text-base focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-900 focus:border-stone-900"
                >
                  <option value="General Question">General Question</option>
                  <option value="Piece Inquiry">Piece Inquiry</option>
                  <option value="Bespoke Commission">Bespoke Commission</option>
                  <option value="Press & Collaboration">Press & Collaboration</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-[11px] uppercase tracking-[0.26em] text-stone-700 font-semibold mb-2"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={4}
                  placeholder="Tell us about the piece, quantities, or timeline..."
                  className="w-full bg-transparent border-b border-stone-500/50 py-2.5 text-stone-900 placeholder-stone-500 text-sm md:text-base focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-900 focus:border-stone-900 resize-y"
                />
              </div>

              <button
                type="submit"
                className="px-10 py-4 text-[11px] uppercase tracking-[0.28em] font-semibold bg-stone-900 text-stone-50 hover:bg-stone-700 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-900"
              >
                Send Message
              </button>

              {submitted && (
                <p
                  role="status"
                  aria-live="polite"
                  className="p-4 bg-stone-900 text-stone-50 text-sm font-light"
                >
                  Thank you, {formData.name || 'friend'}. Your inquiry has been received by the Klei Works studio.
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default ContactPage;
