import { motion, AnimatePresence } from 'motion/react';
import { X, Minus, Plus, ShoppingBag } from 'lucide-react';
import { products } from '../data/products';

interface CartProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function Cart({ isOpen, onClose }: CartProps) {
  // Mock cart items using the first two products
  const cartItems = [
    { ...products[0], quantity: 1 },
    { ...products[4], quantity: 2 },
  ];

  const subtotal = cartItems.reduce((total, item) => total + item.price * item.quantity, 0);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
          />

          {/* Cart Drawer */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 h-full w-full sm:w-[400px] bg-surface z-50 flex flex-col border-l border-surface/50"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-surface/50">
              <h2 className="text-2xl font-display uppercase tracking-wider flex items-center gap-2">
                <ShoppingBag size={24} className="text-accent" />
                Your Cart
              </h2>
              <button
                onClick={onClose}
                className="p-2 hover:text-accent transition-colors rounded-full hover:bg-bg"
              >
                <X size={24} />
              </button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {cartItems.map((item) => (
                <div key={item.id} className="flex gap-4">
                  <div className="w-24 h-24 bg-bg rounded-lg overflow-hidden shrink-0">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="font-bold uppercase text-sm">{item.name}</h3>
                      <p className="text-muted text-sm">${item.price}</p>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center border border-surface/50 rounded-full bg-bg">
                        <button className="p-1.5 hover:text-accent transition-colors">
                          <Minus size={14} />
                        </button>
                        <span className="w-8 text-center text-sm font-medium">
                          {item.quantity}
                        </span>
                        <button className="p-1.5 hover:text-accent transition-colors">
                          <Plus size={14} />
                        </button>
                      </div>
                      <button className="text-xs text-muted hover:text-red-500 uppercase tracking-wider underline underline-offset-4">
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Footer */}
            <div className="p-6 border-t border-surface/50 bg-surface">
              <div className="flex justify-between items-center mb-6">
                <span className="text-muted uppercase tracking-widest text-sm">Subtotal</span>
                <span className="text-2xl font-display">${subtotal}</span>
              </div>
              <button className="w-full bg-accent text-bg py-4 rounded-full font-bold uppercase tracking-widest hover:bg-white transition-colors">
                Checkout
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
