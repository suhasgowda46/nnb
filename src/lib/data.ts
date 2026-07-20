export const categories = [
  { id: '1', name: 'Milk', slug: 'milk', image: '🥛', desc: 'Fresh farm milk' },
  { id: '2', name: 'Ghee', slug: 'ghee', image: '🧈', desc: 'Pure desi ghee' },
  { id: '3', name: 'Paneer', slug: 'paneer', image: '🧀', desc: 'Soft fresh paneer' },
  { id: '4', name: 'Butter', slug: 'butter', image: '🧈', desc: 'Creamy butter' },
  { id: '5', name: 'Fresh Cream', slug: 'fresh-cream', image: '🥛', desc: 'Rich & thick cream' },
  { id: '6', name: 'Curd', slug: 'curd', image: '🫗', desc: 'Probiotic curd' },
  { id: '7', name: 'Cheese', slug: 'cheese', image: '🧀', desc: 'Premium cheese' },
  { id: '8', name: 'Yogurt', slug: 'yogurt', image: '🍶', desc: 'Flavored yogurt' },
  { id: '9', name: 'Flavoured Milk', slug: 'flavoured-milk', image: '🥤', desc: 'Tasty flavored milk' },
  { id: '10', name: 'Buttermilk', slug: 'buttermilk', image: '🥤', desc: 'Refreshing buttermilk' },
];

export const products = [
  {
    id: '1', name: 'Pure Cow Ghee', slug: 'pure-cow-ghee', category: 'ghee',
    price: 899, discountPrice: 699, discount: 22, image: '🧈',
    description: 'Traditional wood-churned cow ghee, rich in aroma and golden in color.',
    rating: 4.8, reviews: 124, weightOptions: ['500ml', '1L'],
    isFeatured: true, isBestSeller: true, inStock: true,
  },
  {
    id: '2', name: 'Fresh Paneer', slug: 'fresh-paneer', category: 'paneer',
    price: 349, discountPrice: 299, discount: 14, image: '🧀',
    description: 'Soft, fresh, and protein-rich cottage cheese made from pure milk.',
    rating: 4.7, reviews: 98, weightOptions: ['250g', '500g'],
    isFeatured: true, isBestSeller: true, inStock: true,
  },
  {
    id: '3', name: 'Fresh Cream', slug: 'fresh-cream', category: 'fresh-cream',
    price: 179, discountPrice: 149, discount: 17, image: '🥛',
    description: 'Thick and creamy fresh cream perfect for desserts and cooking.',
    rating: 4.6, reviews: 76, weightOptions: ['200ml', '500ml'],
    isFeatured: true, isBestSeller: true, inStock: true,
  },
  {
    id: '4', name: 'Full Cream Milk', slug: 'full-cream-milk', category: 'milk',
    price: 84, discountPrice: 74, discount: 12, image: '🥛',
    description: 'Pure full-cream milk from grass-fed cows, pasteurized for safety.',
    rating: 4.9, reviews: 256, weightOptions: ['500ml', '1L'],
    isFeatured: true, isBestSeller: false, inStock: true,
  },
  {
    id: '5', name: 'Salted Butter', slug: 'salted-butter', category: 'butter',
    price: 299, discountPrice: 249, discount: 17, image: '🧈',
    description: 'Creamy salted butter made from fresh dairy cream.',
    rating: 4.5, reviews: 62, weightOptions: ['100g', '250g', '500g'],
    isFeatured: true, isBestSeller: false, inStock: true,
  },
  {
    id: '6', name: 'Natural Curd', slug: 'natural-curd', category: 'curd',
    price: 99, discountPrice: 79, discount: 20, image: '🫗',
    description: 'Thick, probiotic-rich curd made from fresh milk cultures.',
    rating: 4.7, reviews: 134, weightOptions: ['500g', '1kg'],
    isFeatured: true, isBestSeller: false, inStock: true,
  },
  {
    id: '7', name: 'Mozzarella Cheese', slug: 'mozzarella-cheese', category: 'cheese',
    price: 399, discountPrice: 349, discount: 13, image: '🧀',
    description: 'Soft and stretchy mozzarella cheese, perfect for pizzas.',
    rating: 4.6, reviews: 45, weightOptions: ['200g', '400g'],
    isFeatured: false, isBestSeller: false, inStock: true,
  },
  {
    id: '8', name: 'Strawberry Yogurt', slug: 'strawberry-yogurt', category: 'yogurt',
    price: 59, discountPrice: 49, discount: 17, image: '🍶',
    description: 'Creamy strawberry-flavored yogurt with real fruit pieces.',
    rating: 4.4, reviews: 88, weightOptions: ['100g', '200g'],
    isFeatured: false, isBestSeller: false, inStock: true,
  },
  {
    id: '9', name: 'Badam Flavoured Milk', slug: 'badam-flavoured-milk', category: 'flavoured-milk',
    price: 69, discountPrice: 59, discount: 14, image: '🥤',
    description: 'Rich and nutty badam (almond) flavored milk drink.',
    rating: 4.5, reviews: 56, weightOptions: ['200ml', '500ml'],
    isFeatured: false, isBestSeller: false, inStock: true,
  },
  {
    id: '10', name: 'Masala Buttermilk', slug: 'masala-buttermilk', category: 'buttermilk',
    price: 49, discountPrice: 39, discount: 20, image: '🥤',
    description: 'Spiced chaas with mint and cumin, a refreshing summer drink.',
    rating: 4.6, reviews: 72, weightOptions: ['200ml', '500ml'],
    isFeatured: false, isBestSeller: false, inStock: true,
  },
];

export const reviews = [
  { id: '1', name: 'Priya Sharma', rating: 5, comment: 'Best ghee I have ever tasted. The aroma is incredible and the quality is top-notch!', image: '' },
  { id: '2', name: 'Rahul Verma', rating: 5, comment: 'Fresh paneer delivered on time. So soft and delicious. My family loves it!', image: '' },
  { id: '3', name: 'Anita Patel', rating: 5, comment: 'The milk tastes just like what we used to get back home in the village. Pure and fresh.', image: '' },
  { id: '4', name: 'Vikram Singh', rating: 4, comment: 'Great quality products. The butter is exceptionally creamy. Highly recommended!', image: '' },
  { id: '5', name: 'Meera Joshi', rating: 5, comment: 'Finally found a brand I can trust. Their curd is thick and authentic. Ordered twice already!', image: '' },
];

export const features = [
  { icon: '🌿', title: '100% Fresh', desc: 'No preservatives or additives. Pure dairy goodness.' },
  { icon: '🚜', title: 'Farm Direct', desc: 'Straight from our farms to your doorstep.' },
  { icon: '✅', title: 'Quality Tested', desc: 'Every batch is lab-tested for purity.' },
  { icon: '🧪', title: 'Chemical Free', desc: 'No artificial hormones or chemicals.' },
  { icon: '⚡', title: 'Fast Delivery', desc: 'Same-day delivery within city limits.' },
  { icon: '💰', title: 'Affordable Prices', desc: 'Premium quality at the best prices.' },
  { icon: '🔒', title: 'Secure Payment', desc: '100% secure & encrypted transactions.' },
];
