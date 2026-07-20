'use client';

import { motion } from 'framer-motion';

const features = [
  { icon: '🌿', title: '100% Fresh', desc: 'No preservatives or additives. Freshness guaranteed.' },
  { icon: '🚜', title: 'Farm Direct', desc: 'Straight from our farms to your home.' },
  { icon: '🔬', title: 'Quality Tested', desc: 'Every batch is lab-tested for purity.' },
  { icon: '🧪', title: 'Chemical Free', desc: 'No artificial hormones or chemicals.' },
  { icon: '🚚', title: 'Fast Delivery', desc: 'Same-day delivery across all serviceable areas.' },
  { icon: '🔒', title: 'Secure Payment', desc: '100% encrypted and secure transactions.' },
];

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.1 },
  },
};

const item = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' as const } },
};

export default function WhyChooseUs() {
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
            Why Choose NNB Products?
          </h2>
          <p className="mt-3 text-gray-500 text-lg">
            We are committed to bringing you the finest dairy experience
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-50px' }}
        >
          {features.map((feat, i) => (
            <motion.div
              key={i}
              variants={item}
              className="rounded-2xl p-8 bg-white border border-gray-100 shadow-sm hover:shadow-lg transition-all duration-300 group"
            >
              <span className="text-4xl block mb-4 group-hover:scale-110 transition-transform duration-300">
                {feat.icon}
              </span>
              <h3 className="text-xl font-heading font-bold text-dark mb-2">
                {feat.title}
              </h3>
              <p className="text-gray-500 leading-relaxed">
                {feat.desc}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
