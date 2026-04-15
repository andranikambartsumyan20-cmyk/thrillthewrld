import { useState } from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { products } from '../data/products';

export default function Shop() {
  const [activeCategory, setActiveCategory] = useState('All');
  const categories = ['All', 'Outerwear', 'Bottoms', 'Tops', 'Accessories'];

  const filteredProducts = activeCategory === 'All' 
    ? products 
    : products.filter(p => p.category === activeCategory);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-12">
        <h1 className="text-6xl md:text-8xl font-display mb-8">COLLECTION</h1>
        
        {/* Category Filter */}
        <div className="flex flex-wrap gap-4">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-6 py-2 rounded-full text-sm font-bold uppercase tracking-widest transition-colors ${
                activeCategory === category
                  ? 'bg-accent text-bg'
                  : 'border border-surface hover:border-accent text-muted hover:text-ink'
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
        {filteredProducts.map((product, index) => (
          <motion.div
            key={product.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
            className="group cursor-pointer"
          >
            <Link to={`/product/${product.id}`}>
              <div className="relative aspect-[3/4] bg-surface rounded-2xl overflow-hidden mb-6">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute bottom-4 left-4 right-4 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                  <button className="w-full bg-accent text-bg py-3 rounded-full font-bold uppercase tracking-widest text-sm">
                    View Details
                  </button>
                </div>
              </div>
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-xs text-muted uppercase tracking-widest mb-1">{product.category}</p>
                  <h3 className="font-bold uppercase text-lg">{product.name}</h3>
                </div>
                <span className="font-display text-xl">${product.price}</span>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
