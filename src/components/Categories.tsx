'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';

const categories = [
  { name: 'Milk', icon: '🥛', count: '12', slug: 'milk' },
  { name: 'Ghee', icon: '🧈', count: '8', slug: 'ghee' },
  { name: 'Paneer', icon: '🧀', count: '6', slug: 'paneer' },
  { name: 'Butter', icon: '🧈', count: '5', slug: 'butter' },
  { name: 'Fresh Cream', icon: '🥛', count: '4', slug: 'fresh-cream' },
  { name: 'Curd', icon: '🫗', count: '7', slug: 'curd' },
  { name: 'Cheese', icon: '🧀', count: '9', slug: 'cheese' },
  { name: 'Yogurt', icon: '🍶', count: '6', slug: 'yogurt' },
  { name: 'Flavoured Milk', icon: '🥤', count: '4', slug: 'flavoured-milk' },
  { name: 'Buttermilk', icon: '🥤', count: '3', slug: 'buttermilk' },
];

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.08 },
  },
};

const item = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' as const } },
};

export default function Categories() {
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
            Shop by Category
          </h2>
          <p className="mt-3 text-gray-500 text-lg">
            Explore our range of fresh dairy products
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-5"
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-50px' }}
        >
          {categories.map((cat) => (
            <motion.div key={cat.slug} variants={item}>
              <Link
                href={`/category/${cat.slug}`}
                className="block rounded-2xl bg-white border border-gray-100 p-6 text-center shadow-sm hover:shadow-md hover:border-green-200 hover:bg-[#F1F8E9] transition-all duration-300 group"
              >
                <span className="text-5xl block mb-3 group-hover:scale-110 transition-transform duration-300">
                  {cat.icon}
                </span>
                <h3 className="font-heading font-semibold text-dark text-lg">
                  {cat.name}
                </h3>
                <p className="text-sm text-gray-400 mt-1">
                  {cat.count} Products
                </p>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
