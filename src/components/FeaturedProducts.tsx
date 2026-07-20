'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import ProductCard from '@/components/ProductCard';

const featuredProducts = [
  { id: '1', name: 'Pure Cow Ghee', slug: 'pure-cow-ghee', category: 'Ghee', price: 899, discountPrice: 699, discount: 22, image: '🧈', rating: 4.8, weightOptions: ['500ml', '1L'], inStock: true },
  { id: '2', name: 'Fresh Paneer', slug: 'fresh-paneer', category: 'Paneer', price: 349, discountPrice: 299, discount: 14, image: '🧀', rating: 4.7, weightOptions: ['250g', '500g'], inStock: true },
  { id: '3', name: 'Fresh Cream', slug: 'fresh-cream', category: 'Fresh Cream', price: 179, discountPrice: 149, discount: 17, image: '🥛', rating: 4.6, weightOptions: ['200ml', '500ml'], inStock: true },
  { id: '4', name: 'Full Cream Milk', slug: 'full-cream-milk', category: 'Milk', price: 84, discountPrice: 74, discount: 12, image: '🥛', rating: 4.9, weightOptions: ['500ml', '1L'], inStock: true },
  { id: '5', name: 'Salted Butter', slug: 'salted-butter', category: 'Butter', price: 299, discountPrice: 249, discount: 17, image: '🧈', rating: 4.5, weightOptions: ['100g', '250g', '500g'], inStock: true },
  { id: '6', name: 'Natural Curd', slug: 'natural-curd', category: 'Curd', price: 99, discountPrice: 79, discount: 20, image: '🫗', rating: 4.7, weightOptions: ['500g', '1kg'], inStock: true },
];

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.1 },
  },
};

const item = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' as const } },
};

export default function FeaturedProducts() {
  return (
    <section className="py-20 px-4 bg-white">
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-dark">
            Featured Products
          </h2>
          <p className="mt-3 text-gray-500 text-lg">
            Handpicked favorites loved by our customers
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-50px' }}
        >
          {featuredProducts.map((product) => (
            <motion.div key={product.id} variants={item}>
              <ProductCard product={product} />
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          className="text-center mt-12"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <Link
            href="/shop"
            className="inline-block rounded-full px-10 py-4 font-semibold bg-[#2E7D32] text-white hover:bg-[#1B5E20] transition-colors shadow-md hover:shadow-lg"
          >
            View All Products
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
