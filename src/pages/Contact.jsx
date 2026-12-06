import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle2, ChevronDown } from 'lucide-react';

const faqs = [
  {
    q: 'Can I customize an existing Safarnama itinerary?',
    a: 'Yes! Every itinerary can be tailored for private groups, families, or solo travelers. Mention your preferences on the booking form.',
  },
  {
    q: 'What is included in the listed package price?',
    a: 'All listed prices cover boutique accommodation, daily breakfast, private ground transport, and certified local guides.',
  },
  {
    q: 'How does the Wishlist feature work?',
    a: 'Click the heart icon on any destination card to save trips to your personal Wishlist while comparing options.',
  },
];

export default function Contact() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');
  const [openFaq, setOpenFaq] = useState(0);

  const handleContactSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !email.includes('@') || !message.trim()) {
      setError('Please fill in your name, a valid email address, and your message.');
      return;
    }
    setError('');
    setSent(true);
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-10">
        <span className="text-xs font-bold uppercase tracking-widest text-brand-700">
          24/7 Traveler Support
        </span>
        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-slate-900 mt-1">
          Contact Safarnama
        </h1>
        <p className="text-slate-600 mt-2 max-w-2xl text-sm sm:text-base">
          Have questions about seasonal weather, custom group tours, or visas? Reach out to our travel planners.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Contact Form */}
        <div className="lg:col-span-7 bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-sm">
          <h2 className="font-serif text-2xl font-bold text-slate-900 mb-5">Send Us a Message</h2>

          {sent && (
            <div className="mb-6 p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm flex items-center gap-2.5">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
              <span>Message received! A Safarnama travel advisor will reply within 24 hours.</span>
            </div>
          )}

          {error && (
            <div className="mb-5 p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-medium">
              {error}
            </div>
          )}

          <form onSubmit={handleContactSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5">
                Your Name
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your name"
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-brand-600"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5">
                Email Address
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-brand-600"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5">
                Message
              </label>
              <textarea
                rows="4"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell us about your dream destination or travel dates..."
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-brand-600"
              />
            </div>

            <button
              type="submit"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-brand-700 hover:bg-brand-800 text-white font-semibold text-sm transition-colors"
            >
              <Send className="w-4 h-4" />
              <span>Send Inquiry</span>
            </button>
          </form>
        </div>

        {/* Office Info & Interactive FAQ */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
            <h3 className="font-serif text-xl font-bold text-slate-900">Office Headquarters</h3>
            <div className="space-y-3 text-sm text-slate-600">
              <p className="flex items-center gap-3">
                <MapPin className="w-4 h-4 text-brand-600 shrink-0" />
                <span>Suite 402, Horizon Tower, Shahrah-e-Faisal, Karachi</span>
              </p>
              <p className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-brand-600 shrink-0" />
                <span>+92 (21) 3555-0194</span>
              </p>
              <p className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-brand-600 shrink-0" />
                <span>hello@safarnama.travel</span>
              </p>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <h3 className="font-serif text-xl font-bold text-slate-900 mb-4">
              Frequently Asked Questions
            </h3>
            <div className="space-y-2.5">
              {faqs.map((faq, idx) => (
                <div key={idx} className="border border-slate-100 rounded-xl overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(openFaq === idx ? -1 : idx)}
                    className="w-full px-4 py-3 text-left text-sm font-semibold text-slate-800 flex items-center justify-between hover:bg-slate-50"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-slate-400 transition-transform ${
                        openFaq === idx ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {openFaq === idx && (
                    <div className="px-4 pb-3 text-xs text-slate-600 leading-relaxed">
                      {faq.a}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
