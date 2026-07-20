'use client';

import { motion } from 'framer-motion';
import { Phone, Mail, MessageCircle, MapPin } from 'lucide-react';

const contactInfo = [
  { icon: Phone, label: 'Phone', value: '+91 98765 43210' },
  { icon: Mail, label: 'Email', value: 'hello@nnbproducts.com' },
  { icon: MessageCircle, label: 'WhatsApp', value: '+91 98765 43210' },
  { icon: MapPin, label: 'Address', value: 'Pune, Maharashtra, India' },
];

export default function ContactSection() {
  return (
    <section className="py-20 px-4 bg-gray-bg">
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-dark">
            Get In Touch
          </h2>
          <p className="mt-3 text-gray-500 text-lg">
            We&rsquo;d love to hear from you
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <motion.div
            className="space-y-6"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: 'easeOut' as const }}
          >
            {contactInfo.map((info, i) => (
              <div key={i} className="flex items-center gap-5 p-5 rounded-xl bg-white border border-gray-100 shadow-sm hover:shadow-md transition-all duration-300">
                <div className="w-12 h-12 rounded-full bg-[#E8F5E9] flex items-center justify-center flex-shrink-0">
                  <info.icon size={22} className="text-[#2E7D32]" />
                </div>
                <div>
                  <p className="text-sm text-gray-400">{info.label}</p>
                  <p className="font-heading font-semibold text-dark">{info.value}</p>
                </div>
              </div>
            ))}
          </motion.div>

          <motion.form
            className="rounded-2xl bg-white border border-gray-100 p-8 shadow-sm space-y-5"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: 'easeOut', delay: 0.1 }}
            onSubmit={(e) => e.preventDefault()}
          >
            <div>
              <input
                type="text"
                placeholder="Your Name"
                className="w-full rounded-xl border border-gray-200 px-5 py-3.5 outline-none focus:border-[#2E7D32] transition-colors text-dark placeholder-gray-400"
              />
            </div>
            <div>
              <input
                type="email"
                placeholder="Your Email"
                className="w-full rounded-xl border border-gray-200 px-5 py-3.5 outline-none focus:border-[#2E7D32] transition-colors text-dark placeholder-gray-400"
              />
            </div>
            <div>
              <input
                type="tel"
                placeholder="Your Phone"
                className="w-full rounded-xl border border-gray-200 px-5 py-3.5 outline-none focus:border-[#2E7D32] transition-colors text-dark placeholder-gray-400"
              />
            </div>
            <div>
              <textarea
                rows={4}
                placeholder="Your Message"
                className="w-full rounded-xl border border-gray-200 px-5 py-3.5 outline-none focus:border-[#2E7D32] transition-colors text-dark placeholder-gray-400 resize-none"
              />
            </div>
            <button
              type="submit"
              className="w-full rounded-xl px-8 py-3.5 font-semibold bg-[#2E7D32] text-white hover:bg-[#1B5E20] transition-colors shadow-md hover:shadow-lg"
            >
              Send Message
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
