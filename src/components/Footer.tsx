import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-surface border-t border-surface/50 pt-16 pb-8 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-2">
            <h2 className="text-4xl font-display text-accent mb-4">THRILLTHEWRLD</h2>
            <p className="text-muted max-w-sm">
              Premium streetwear engineered for the emoto community. Inspired by Sur-Ron, Talaria, and E-Ride Pro culture, built for the streets and trails.
            </p>
          </div>
          
          <div>
            <h3 className="text-sm font-bold uppercase tracking-widest mb-4">Shop</h3>
            <ul className="space-y-2 text-muted">
              <li><Link to="/shop" className="hover:text-accent transition-colors">All Products</Link></li>
              <li><Link to="/shop?category=outerwear" className="hover:text-accent transition-colors">Outerwear</Link></li>
              <li><Link to="/shop?category=bottoms" className="hover:text-accent transition-colors">Bottoms</Link></li>
              <li><Link to="/shop?category=accessories" className="hover:text-accent transition-colors">Accessories</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-widest mb-4">Support</h3>
            <ul className="space-y-2 text-muted">
              <li><Link to="/contact" className="hover:text-accent transition-colors">Contact Us</Link></li>
              <li><Link to="/about" className="hover:text-accent transition-colors">About</Link></li>
              <li><a href="#" className="hover:text-accent transition-colors">Shipping & Returns</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">FAQ</a></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-surface/50 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-muted uppercase tracking-widest">
          <p>&copy; {new Date().getFullYear()} THRILLTHEWRLD. All rights reserved.</p>
          <div className="flex space-x-4 mt-4 md:mt-0">
            <a href="#" className="hover:text-accent transition-colors">Instagram</a>
            <a href="#" className="hover:text-accent transition-colors">Twitter</a>
            <a href="#" className="hover:text-accent transition-colors">TikTok</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
