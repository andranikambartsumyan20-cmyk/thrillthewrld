import { useParams, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowLeft, Plus, Minus } from 'lucide-react';
import { useState } from 'react';
import { products } from '../data/products';

export default function Product() {
  const { id } = useParams();
  const product = products.find(p => p.id === id) || products[0];
  const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState('M');

  const sizes = ['S', 'M', 'L', 'XL'];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <Link to="/shop" className="inline-flex items-center gap-2 text-muted hover:text-accent mb-8 uppercase tracking-widest text-sm font-bold transition-colors">
        <ArrowLeft size={16} /> Back to Shop
      </Link>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-24">
        {/* Image Gallery */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="aspect-[3/4] bg-surface rounded-3xl overflow-hidden"
        >
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover"
          />
        </motion.div>

        {/* Product Info */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex flex-col justify-center"
        >
          <p className="text-accent uppercase tracking-widest font-bold mb-4">{product.category}</p>
          <h1 className="text-5xl lg:text-7xl font-display mb-6 leading-none">{product.name}</h1>
          <p className="text-3xl font-display mb-8">${product.price}</p>
          
          <p className="text-muted text-lg mb-12 leading-relaxed">
            {product.description}
          </p>

          {/* Size Selector */}
          <div className="mb-8">
            <div className="flex justify-between items-center mb-4">
              <span className="uppercase tracking-widest font-bold text-sm">Size</span>
              <button className="text-muted text-xs uppercase tracking-widest underline underline-offset-4 hover:text-accent">Size Guide</button>
            </div>
            <div className="flex gap-4">
              {sizes.map(size => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={`w-14 h-14 rounded-full flex items-center justify-center font-display text-xl transition-colors ${
                    selectedSize === size
                      ? 'bg-ink text-bg'
                      : 'border border-surface hover:border-accent text-muted hover:text-ink'
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* Quantity and Add to Cart */}
          <div className="flex gap-4 mb-12">
            <div className="flex items-center border border-surface rounded-full px-4">
              <button 
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="p-2 hover:text-accent transition-colors"
              >
                <Minus size={20} />
              </button>
              <span className="w-12 text-center font-display text-xl">{quantity}</span>
              <button 
                onClick={() => setQuantity(quantity + 1)}
                className="p-2 hover:text-accent transition-colors"
              >
                <Plus size={20} />
              </button>
            </div>
            <button className="flex-1 bg-accent text-bg rounded-full font-bold uppercase tracking-widest hover:bg-white transition-colors">
              Add to Cart
            </button>
          </div>

          {/* Details Accordion (Static for now) */}
          <div className="border-t border-surface pt-8 space-y-4">
            <div className="flex justify-between items-center cursor-pointer group">
              <span className="uppercase tracking-widest font-bold text-sm group-hover:text-accent transition-colors">Details & Specs</span>
              <Plus size={20} className="text-muted group-hover:text-accent transition-colors" />
            </div>
            <div className="flex justify-between items-center cursor-pointer group">
              <span className="uppercase tracking-widest font-bold text-sm group-hover:text-accent transition-colors">Shipping & Returns</span>
              <Plus size={20} className="text-muted group-hover:text-accent transition-colors" />
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
