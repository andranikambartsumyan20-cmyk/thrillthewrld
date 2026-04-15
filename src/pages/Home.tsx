import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { products } from '../data/products';

export default function Home() {
  const featuredProducts = products.slice(0, 3);

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?auto=format&fit=crop&q=80&w=2000"
            alt="Emoto Rider"
            className="w-full h-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/50 to-transparent" />
        </div>

        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="title-wrapper"
          >
            <h1 className="text-[15vw] md:text-[12vw] leading-[0.85] tracking-tighter mb-6 text-outline-accent">
              THRILL
              <br />
              <span className="text-ink text-outline-none">THE WRLD</span>
            </h1>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="flex flex-col items-center"
          >
            <p className="text-lg md:text-xl text-muted max-w-2xl mx-auto mb-10 uppercase tracking-widest font-medium">
              High-performance streetwear engineered for the emoto community.
            </p>
            <Link
              to="/shop"
              className="inline-flex items-center gap-2 bg-accent text-bg px-8 py-4 rounded-full font-bold uppercase tracking-widest hover:bg-white transition-all hover:scale-105"
            >
              Shop Collection <ArrowRight size={20} />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Marquee */}
      <div className="bg-accent text-bg py-4 border-y border-surface overflow-hidden">
        <div className="marquee-container">
          <div className="marquee-content text-2xl font-display uppercase tracking-widest">
            <span className="mx-8">Ride Fast</span> • 
            <span className="mx-8">Look Good</span> • 
            <span className="mx-8">Stay Safe</span> • 
            <span className="mx-8">Thrill The Wrld</span> • 
            <span className="mx-8">Ride Fast</span> • 
            <span className="mx-8">Look Good</span> • 
            <span className="mx-8">Stay Safe</span> • 
            <span className="mx-8">Thrill The Wrld</span> • 
          </div>
        </div>
      </div>

      {/* Featured Products */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="flex justify-between items-end mb-12">
          <h2 className="text-5xl md:text-7xl font-display">New Arrivals</h2>
          <Link to="/shop" className="hidden md:flex items-center gap-2 text-muted hover:text-accent uppercase tracking-widest font-bold text-sm transition-colors">
            View All <ArrowRight size={16} />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {featuredProducts.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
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
                      Quick View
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
        <div className="mt-8 md:hidden flex justify-center">
          <Link to="/shop" className="inline-flex items-center gap-2 text-ink border border-surface px-6 py-3 rounded-full hover:border-accent hover:text-accent uppercase tracking-widest font-bold text-sm transition-colors">
            View All <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      {/* Culture Section */}
      <section className="py-24 bg-surface relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-6xl md:text-8xl font-display mb-6 leading-none">
                BUILT FOR<br/>THE <span className="text-accent">STREETS</span>
              </h2>
              <p className="text-muted text-lg mb-8 max-w-md">
                We blend high-performance technical fabrics with raw streetwear aesthetics. 
                Whether you're pushing 50mph on a Sur-Ron or navigating the trails on a Talaria, 
                our gear keeps you protected without compromising your fit.
              </p>
              <Link
                to="/about"
                className="inline-block border-b-2 border-accent pb-1 font-bold uppercase tracking-widest hover:text-accent transition-colors"
              >
                Our Story
              </Link>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative aspect-square rounded-full overflow-hidden border-2 border-accent/20 p-2"
            >
              <div className="w-full h-full rounded-full overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1571068316322-81bb07312109?auto=format&fit=crop&q=80&w=1000"
                  alt="Emoto Culture"
                  className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
