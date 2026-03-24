import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShoppingCart, Menu, X, Search, User, ChevronRight, Star, ShieldCheck, Truck, RotateCcw, Facebook, Instagram, Twitter, Mail, Phone, MapPin, ArrowRight, Filter, ShoppingBag, Trash2, Plus, Minus } from 'lucide-react';
import { Product, CartItem } from './types';
import { PRODUCTS, REVIEWS } from './constants';

// --- Components ---

const Button = ({ children, variant = 'primary', className = '', ...props }: any) => {
  const variants: any = {
    primary: 'bg-accent text-black hover:bg-white transition-colors font-bold uppercase tracking-widest px-8 py-4',
    secondary: 'bg-transparent border-2 border-white text-white hover:bg-white hover:text-black transition-all font-bold uppercase tracking-widest px-8 py-4',
    outline: 'border border-white/20 hover:border-accent text-white transition-colors px-4 py-2',
    ghost: 'text-white hover:text-accent transition-colors',
    accent: 'bg-accent-red text-white hover:bg-white hover:text-black transition-colors font-bold uppercase tracking-widest px-8 py-4',
  };

  return (
    <button className={`${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
};

const Badge = ({ children, className = '' }: { children: React.ReactNode; className?: string }) => (
  <span className={`bg-accent-red text-white text-[10px] font-bold uppercase px-2 py-1 tracking-tighter ${className}`}>
    {children}
  </span>
);

const SectionHeading = ({ title, subtitle }: { title: string; subtitle?: string }) => (
  <div className="mb-12 text-center">
    {subtitle && <p className="text-accent text-sm font-bold tracking-[0.3em] uppercase mb-2">{subtitle}</p>}
    <h2 className="text-4xl md:text-6xl">{title}</h2>
    <div className="w-24 h-1 bg-accent mx-auto mt-4"></div>
  </div>
);

const ProductCard = ({ product, onAddToCart, onClick }: { product: Product; onAddToCart: (p: Product) => void; onClick: (p: Product) => void }) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    className="group relative bg-surface-muted overflow-hidden"
  >
    <div className="aspect-[3/4] overflow-hidden cursor-pointer" onClick={() => onClick(product)}>
      <img 
        src={product.image} 
        alt={product.name} 
        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        referrerPolicy="no-referrer"
      />
      {product.originalPrice && (
        <Badge className="absolute top-4 left-4">Save ${product.originalPrice - product.price}</Badge>
      )}
      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
        <Button variant="primary" className="!px-4 !py-2 text-xs" onClick={(e: any) => { e.stopPropagation(); onAddToCart(product); }}>
          Quick Add
        </Button>
      </div>
    </div>
    <div className="p-6">
      <div className="flex justify-between items-start mb-2">
        <h3 className="text-lg font-bold group-hover:text-accent transition-colors cursor-pointer" onClick={() => onClick(product)}>{product.name}</h3>
        <div className="flex items-center gap-1 text-accent">
          <Star size={12} fill="currentColor" />
          <span className="text-xs font-bold">{product.rating}</span>
        </div>
      </div>
      <div className="flex items-center gap-3">
        <span className="text-xl font-bold text-white">${product.price}</span>
        {product.originalPrice && (
          <span className="text-sm text-white/40 line-through">${product.originalPrice}</span>
        )}
      </div>
    </div>
  </motion.div>
);

// --- Popups ---

const EmailPopup = ({ onClose }: { onClose: () => void }) => (
  <motion.div 
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4"
  >
    <motion.div 
      initial={{ scale: 0.9, y: 20 }}
      animate={{ scale: 1, y: 0 }}
      className="bg-surface max-w-2xl w-full relative flex flex-col md:flex-row overflow-hidden border border-white/10"
    >
      <button onClick={onClose} className="absolute top-4 right-4 text-white hover:text-accent z-10">
        <X size={24} />
      </button>
      <div className="md:w-1/2 h-64 md:h-auto">
        <img 
          src="https://images.unsplash.com/photo-1509248961158-e54f6934749c?auto=format&fit=crop&q=80&w=800" 
          className="w-full h-full object-cover"
          alt="Skull"
          referrerPolicy="no-referrer"
        />
      </div>
      <div className="md:w-1/2 p-8 md:p-12 flex flex-col justify-center">
        <h2 className="text-3xl mb-4">Join the Society</h2>
        <p className="text-white/60 mb-8">Get 10% OFF your first order and exclusive access to limited drops.</p>
        <div className="space-y-4">
          <input 
            type="email" 
            placeholder="Enter your email" 
            className="w-full bg-surface-muted border border-white/10 px-4 py-3 focus:border-accent outline-none transition-colors"
          />
          <Button className="w-full">Get My Discount</Button>
        </div>
        <p className="text-[10px] text-white/30 mt-4 text-center uppercase tracking-widest">No spam. Only darkness.</p>
      </div>
    </motion.div>
  </motion.div>
);

const LiveNotification = () => {
  const [visible, setVisible] = useState(false);
  const [data, setData] = useState({ name: 'John', location: 'Texas', product: 'Skull Ring' });

  useEffect(() => {
    const names = ['Alex', 'Sarah', 'Mike', 'Elena', 'Chris', 'Jordan'];
    const locations = ['New York', 'London', 'Berlin', 'Tokyo', 'Sydney', 'LA'];
    const products = ['Skull Ring', 'Reaper Hoodie', 'Spine Necklace', 'Obsidian Skull'];

    const interval = setInterval(() => {
      setData({
        name: names[Math.floor(Math.random() * names.length)],
        location: locations[Math.floor(Math.random() * locations.length)],
        product: products[Math.floor(Math.random() * products.length)]
      });
      setVisible(true);
      setTimeout(() => setVisible(false), 5000);
    }, 15000);

    return () => clearInterval(interval);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div 
          initial={{ x: -100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: -100, opacity: 0 }}
          className="fixed bottom-24 left-4 z-50 bg-surface-muted border border-white/10 p-4 flex items-center gap-4 shadow-2xl max-w-xs"
        >
          <div className="w-12 h-12 bg-accent/20 flex items-center justify-center text-accent">
            <ShoppingBag size={24} />
          </div>
          <div>
            <p className="text-xs text-white/60"><span className="text-white font-bold">{data.name}</span> from {data.location}</p>
            <p className="text-sm font-bold">Just bought {data.product}</p>
            <p className="text-[10px] text-accent font-bold uppercase mt-1">Verified Purchase</p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

// --- Main App ---

export default function App() {
  const [view, setView] = useState<'home' | 'shop' | 'product' | 'cart' | 'checkout'>('home');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showEmailPopup, setShowEmailPopup] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setShowEmailPopup(true), 5000);
    return () => clearTimeout(timer);
  }, []);

  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const removeFromCart = (id: string) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const updateQuantity = (id: string, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.id === id) {
        const newQty = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }));
  };

  const cartTotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const navigateToProduct = (product: Product) => {
    setSelectedProduct(product);
    setView('product');
    window.scrollTo(0, 0);
  };

  return (
    <div className="min-h-screen flex flex-col selection:bg-accent selection:text-black">
      {/* Header */}
      <header className="sticky top-0 z-[60] bg-black/80 backdrop-blur-md border-b border-white/10">
        <div className="container mx-auto px-4 h-20 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button onClick={() => setIsMenuOpen(true)} className="lg:hidden text-white hover:text-accent">
              <Menu size={24} />
            </button>
            <h1 
              className="text-2xl md:text-3xl font-display cursor-pointer tracking-tighter"
              onClick={() => setView('home')}
            >
              Skull<span className="text-accent">Dealz</span>
            </h1>
          </div>

          <nav className="hidden lg:flex items-center gap-8">
            {['Home', 'Shop', 'About', 'Contact'].map(item => (
              <button 
                key={item}
                onClick={() => setView(item.toLowerCase() as any)}
                className="text-sm font-bold uppercase tracking-widest hover:text-accent transition-colors"
              >
                {item}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-6">
            <button className="hidden md:block text-white hover:text-accent"><Search size={20} /></button>
            <button className="hidden md:block text-white hover:text-accent"><User size={20} /></button>
            <button 
              onClick={() => setIsCartOpen(true)}
              className="relative text-white hover:text-accent"
            >
              <ShoppingCart size={20} />
              {cart.length > 0 && (
                <span className="absolute -top-2 -right-2 bg-accent text-black text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                  {cart.reduce((s, i) => s + i.quantity, 0)}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            className="fixed inset-0 z-[100] bg-black p-8 flex flex-col"
          >
            <div className="flex justify-between items-center mb-12">
              <h1 className="text-2xl font-display">Skull<span className="text-accent">Dealz</span></h1>
              <button onClick={() => setIsMenuOpen(false)}><X size={32} /></button>
            </div>
            <div className="flex flex-col gap-8">
              {['Home', 'Shop', 'About', 'Contact', 'Track Order'].map(item => (
                <button 
                  key={item}
                  onClick={() => { setView(item.toLowerCase() as any); setIsMenuOpen(false); }}
                  className="text-3xl font-bold uppercase tracking-tighter text-left hover:text-accent"
                >
                  {item}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Cart Drawer */}
      <AnimatePresence>
        {isCartOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsCartOpen(false)}
              className="fixed inset-0 z-[70] bg-black/60 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              className="fixed right-0 top-0 bottom-0 z-[80] w-full max-w-md bg-surface border-l border-white/10 flex flex-col"
            >
              <div className="p-6 border-b border-white/10 flex justify-between items-center">
                <h2 className="text-xl font-bold uppercase tracking-widest">Your Cart</h2>
                <button onClick={() => setIsCartOpen(false)}><X size={24} /></button>
              </div>

              <div className="flex-1 overflow-y-auto p-6">
                {cart.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-center">
                    <ShoppingBag size={64} className="text-white/10 mb-4" />
                    <p className="text-white/40 uppercase tracking-widest mb-8">Your cart is empty</p>
                    <Button onClick={() => { setIsCartOpen(false); setView('shop'); }}>Start Shopping</Button>
                  </div>
                ) : (
                  <div className="space-y-6">
                    {cart.map(item => (
                      <div key={item.id} className="flex gap-4">
                        <div className="w-20 h-24 bg-surface-muted">
                          <img src={item.image} alt={item.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                        </div>
                        <div className="flex-1">
                          <div className="flex justify-between mb-1">
                            <h4 className="font-bold text-sm uppercase">{item.name}</h4>
                            <button onClick={() => removeFromCart(item.id)} className="text-white/40 hover:text-accent-red"><Trash2 size={16} /></button>
                          </div>
                          <p className="text-accent text-sm font-bold mb-4">${item.price}</p>
                          <div className="flex items-center gap-4">
                            <div className="flex items-center border border-white/10">
                              <button onClick={() => updateQuantity(item.id, -1)} className="p-1 hover:text-accent"><Minus size={14} /></button>
                              <span className="w-8 text-center text-xs">{item.quantity}</span>
                              <button onClick={() => updateQuantity(item.id, 1)} className="p-1 hover:text-accent"><Plus size={14} /></button>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {cart.length > 0 && (
                <div className="p-6 border-t border-white/10 bg-surface-muted">
                  <div className="flex justify-between mb-2">
                    <span className="text-white/60 uppercase text-xs tracking-widest">Subtotal</span>
                    <span className="font-bold">${cartTotal}</span>
                  </div>
                  <div className="flex justify-between mb-6">
                    <span className="text-white/60 uppercase text-xs tracking-widest">Shipping</span>
                    <span className="text-accent text-xs font-bold uppercase">Free</span>
                  </div>
                  <Button className="w-full" onClick={() => setView('checkout')}>Checkout Now</Button>
                  <p className="text-[10px] text-white/30 mt-4 text-center uppercase tracking-widest">Secure encrypted checkout</p>
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Content */}
      <main className="flex-1">
        {view === 'home' && (
          <>
            {/* Hero */}
            <section className="relative h-[90vh] flex items-center overflow-hidden">
              <div className="absolute inset-0 z-0">
                <img 
                  src="https://images.unsplash.com/photo-1509248961158-e54f6934749c?auto=format&fit=crop&q=80&w=1920" 
                  className="w-full h-full object-cover opacity-50"
                  alt="Hero Background"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent"></div>
              </div>
              <div className="container mx-auto px-4 relative z-10">
                <motion.div 
                  initial={{ opacity: 0, x: -50 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8 }}
                  className="max-w-3xl"
                >
                  <Badge className="mb-6 inline-block">New Collection Drop</Badge>
                  <h2 className="text-6xl md:text-8xl mb-6 leading-none">Unleash Your <span className="text-accent">Dark Style</span></h2>
                  <p className="text-xl text-white/60 mb-10 max-w-xl">Premium skull fashion and accessories for those who walk the alternative path. Bold designs. Unmatched quality.</p>
                  <div className="flex flex-col sm:flex-row gap-4">
                    <Button onClick={() => setView('shop')}>Shop Collection</Button>
                    <Button variant="secondary">View Lookbook</Button>
                  </div>
                </motion.div>
              </div>
            </section>

            {/* Best Sellers */}
            <section className="py-24 bg-surface">
              <div className="container mx-auto px-4">
                <SectionHeading title="Best Sellers" subtitle="The Darkest Picks" />
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                  {PRODUCTS.slice(0, 3).map(product => (
                    <ProductCard 
                      key={product.id} 
                      product={product} 
                      onAddToCart={addToCart} 
                      onClick={navigateToProduct}
                    />
                  ))}
                </div>
                <div className="mt-12 text-center">
                  <Button variant="outline" onClick={() => setView('shop')}>View All Products</Button>
                </div>
              </div>
            </section>

            {/* Why Choose Us */}
            <section className="py-24 bg-black border-y border-white/5">
              <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
                  {[
                    { icon: ShieldCheck, title: "Premium Quality", desc: "Crafted from the finest materials." },
                    { icon: Truck, title: "Fast Shipping", desc: "Worldwide delivery in 3-5 days." },
                    { icon: RotateCcw, title: "30-Day Returns", desc: "Not satisfied? Send it back." },
                    { icon: Mail, title: "24/7 Support", desc: "We're here for the society." }
                  ].map((item, i) => (
                    <div key={i} className="text-center group">
                      <div className="w-16 h-16 bg-surface-muted rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-accent group-hover:text-black transition-all">
                        <item.icon size={32} />
                      </div>
                      <h4 className="text-lg mb-2">{item.title}</h4>
                      <p className="text-sm text-white/40">{item.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* Limited Deals */}
            <section className="py-24 bg-accent text-black">
              <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-12">
                <div className="max-w-xl">
                  <h2 className="text-5xl mb-6">Midnight Flash Sale</h2>
                  <p className="text-lg font-medium mb-8">Get up to 40% OFF on all rings and necklaces. Offer ends in:</p>
                  <div className="flex gap-4">
                    {[
                      { l: 'Hrs', v: '08' },
                      { l: 'Min', v: '42' },
                      { l: 'Sec', v: '15' }
                    ].map((t, i) => (
                      <div key={i} className="bg-black text-white p-4 min-w-[80px] text-center">
                        <div className="text-3xl font-display">{t.v}</div>
                        <div className="text-[10px] uppercase tracking-widest opacity-50">{t.l}</div>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="relative">
                  <img 
                    src="https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&q=80&w=600" 
                    className="w-80 h-80 object-cover border-8 border-black shadow-2xl"
                    alt="Sale item"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute -bottom-6 -right-6 bg-accent-red text-white p-6 font-bold text-2xl rotate-12">
                    -40%
                  </div>
                </div>
              </div>
            </section>

            {/* Categories */}
            <section className="py-24 bg-surface">
              <div className="container mx-auto px-4">
                <SectionHeading title="Shop by Category" subtitle="Find Your Vibe" />
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  {[
                    { name: 'Rings', img: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&q=80&w=600' },
                    { name: 'Necklaces', img: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&q=80&w=600' },
                    { name: 'Clothing', img: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&q=80&w=600' },
                    { name: 'Accessories', img: 'https://images.unsplash.com/photo-1635767798638-3e25273a8236?auto=format&fit=crop&q=80&w=600' }
                  ].map((cat, i) => (
                    <div key={i} className="group relative h-80 overflow-hidden cursor-pointer" onClick={() => setView('shop')}>
                      <img src={cat.img} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt={cat.name} referrerPolicy="no-referrer" />
                      <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                        <h3 className="text-2xl group-hover:text-accent transition-colors">{cat.name}</h3>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* Social Proof */}
            <section className="py-24 bg-black">
              <div className="container mx-auto px-4">
                <SectionHeading title="Skull Society" subtitle="What They Say" />
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  {REVIEWS.map(review => (
                    <div key={review.id} className="bg-surface-muted p-8 border border-white/5">
                      <div className="flex gap-1 text-accent mb-4">
                        {[...Array(review.rating)].map((_, i) => <Star key={i} size={14} fill="currentColor" />)}
                      </div>
                      <p className="text-white/80 italic mb-6">"{review.comment}"</p>
                      <div className="flex items-center justify-between">
                        <span className="font-bold uppercase text-sm">{review.user}</span>
                        <span className="text-[10px] text-white/30 uppercase tracking-widest">{review.date}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* Final CTA */}
            <section className="py-24 bg-surface text-center">
              <div className="container mx-auto px-4">
                <h2 className="text-5xl md:text-7xl mb-8">Ready to Join the <span className="text-accent">Society</span>?</h2>
                <p className="text-xl text-white/60 mb-12 max-w-2xl mx-auto">Don't miss out on our limited drops. Once they're gone, they're gone forever.</p>
                <Button onClick={() => setView('shop')}>Shop the Collection Now</Button>
              </div>
            </section>
          </>
        )}

        {view === 'shop' && (
          <section className="py-24 bg-surface min-h-screen">
            <div className="container mx-auto px-4">
              <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-8">
                <div>
                  <SectionHeading title="The Collection" subtitle="All Products" />
                </div>
                <div className="flex items-center gap-4 w-full md:w-auto">
                  <div className="flex-1 md:w-64 relative">
                    <input 
                      type="text" 
                      placeholder="Search products..." 
                      className="w-full bg-surface-muted border border-white/10 px-4 py-3 outline-none focus:border-accent"
                    />
                    <Search className="absolute right-4 top-1/2 -translate-y-1/2 text-white/30" size={18} />
                  </div>
                  <Button variant="outline" className="!px-4"><Filter size={18} /></Button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {PRODUCTS.map(product => (
                  <ProductCard 
                    key={product.id} 
                    product={product} 
                    onAddToCart={addToCart} 
                    onClick={navigateToProduct}
                  />
                ))}
              </div>
            </div>
          </section>
        )}

        {view === 'product' && selectedProduct && (
          <section className="py-24 bg-surface">
            <div className="container mx-auto px-4">
              <button 
                onClick={() => setView('shop')}
                className="flex items-center gap-2 text-white/40 hover:text-accent mb-12 uppercase text-xs tracking-widest font-bold"
              >
                <ChevronRight className="rotate-180" size={16} /> Back to Shop
              </button>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                {/* Image Gallery */}
                <div className="space-y-4">
                  <div className="aspect-square bg-surface-muted overflow-hidden">
                    <img 
                      src={selectedProduct.image} 
                      alt={selectedProduct.name} 
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="grid grid-cols-4 gap-4">
                    {[1, 2, 3, 4].map(i => (
                      <div key={i} className="aspect-square bg-surface-muted cursor-pointer hover:opacity-70 transition-opacity">
                        <img src={selectedProduct.image} alt="Thumbnail" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                      </div>
                    ))}
                  </div>
                </div>

                {/* Details */}
                <div>
                  <div className="flex items-center gap-2 mb-4">
                    <div className="flex gap-1 text-accent">
                      {[...Array(5)].map((_, i) => <Star key={i} size={14} fill={i < Math.floor(selectedProduct.rating) ? "currentColor" : "none"} />)}
                    </div>
                    <span className="text-xs text-white/40 font-bold uppercase tracking-widest">{selectedProduct.reviews} Reviews</span>
                  </div>
                  <h2 className="text-4xl md:text-5xl mb-4">{selectedProduct.name}</h2>
                  <div className="flex items-center gap-4 mb-8">
                    <span className="text-3xl font-bold text-accent">${selectedProduct.price}</span>
                    {selectedProduct.originalPrice && (
                      <span className="text-xl text-white/30 line-through">${selectedProduct.originalPrice}</span>
                    )}
                    <Badge>In Stock</Badge>
                  </div>

                  <p className="text-white/60 mb-8 leading-relaxed">{selectedProduct.description}</p>

                  <ul className="space-y-3 mb-10">
                    {selectedProduct.features.map((f, i) => (
                      <li key={i} className="flex items-center gap-3 text-sm">
                        <div className="w-1.5 h-1.5 bg-accent rounded-full"></div>
                        {f}
                      </li>
                    ))}
                  </ul>

                  {/* Urgency */}
                  <div className="bg-accent-red/10 border border-accent-red/20 p-4 mb-8 flex items-center gap-4">
                    <div className="w-2 h-2 bg-accent-red rounded-full animate-pulse"></div>
                    <p className="text-accent-red text-sm font-bold uppercase tracking-widest">Only {selectedProduct.stock} left in stock - Order soon!</p>
                  </div>

                  <div className="flex flex-col gap-4 mb-12">
                    <Button className="w-full" onClick={() => addToCart(selectedProduct)}>Add to Cart</Button>
                    <Button variant="secondary" className="w-full">Buy It Now</Button>
                  </div>

                  {/* Trust Badges */}
                  <div className="grid grid-cols-3 gap-4 pt-8 border-t border-white/10">
                    <div className="text-center">
                      <ShieldCheck size={24} className="mx-auto mb-2 text-white/40" />
                      <p className="text-[10px] uppercase tracking-widest font-bold">Secure Checkout</p>
                    </div>
                    <div className="text-center">
                      <Truck size={24} className="mx-auto mb-2 text-white/40" />
                      <p className="text-[10px] uppercase tracking-widest font-bold">Fast Shipping</p>
                    </div>
                    <div className="text-center">
                      <RotateCcw size={24} className="mx-auto mb-2 text-white/40" />
                      <p className="text-[10px] uppercase tracking-widest font-bold">Easy Returns</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Related Products */}
              <div className="mt-24">
                <SectionHeading title="You May Also Like" subtitle="Complete the Look" />
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                  {PRODUCTS.filter(p => p.id !== selectedProduct.id).slice(0, 4).map(product => (
                    <ProductCard 
                      key={product.id} 
                      product={product} 
                      onAddToCart={addToCart} 
                      onClick={navigateToProduct}
                    />
                  ))}
                </div>
              </div>
            </div>
          </section>
        )}

        {(view === 'about' || view === 'contact') && (
          <section className="py-24 bg-surface min-h-screen flex items-center justify-center">
            <div className="container mx-auto px-4 text-center">
              <SectionHeading title={view} subtitle="Skull Dealz" />
              <p className="text-white/60 max-w-2xl mx-auto mb-12">This is a demo page for the Skull Dealz high-converting e-commerce template. All functionality is focused on the shopping experience.</p>
              <Button onClick={() => setView('home')}>Back to Home</Button>
            </div>
          </section>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-black pt-24 pb-12 border-t border-white/5">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
            <div>
              <h1 className="text-2xl font-display mb-6">Skull<span className="text-accent">Dealz</span></h1>
              <p className="text-white/40 text-sm mb-8 leading-relaxed">The ultimate destination for premium skull-themed fashion and accessories. Join the society and embrace the darkness.</p>
              <div className="flex gap-4">
                {[Facebook, Instagram, Twitter].map((Icon, i) => (
                  <button key={i} className="w-10 h-10 bg-surface-muted flex items-center justify-center hover:bg-accent hover:text-black transition-all">
                    <Icon size={18} />
                  </button>
                ))}
              </div>
            </div>

            <div>
              <h4 className="text-lg mb-6 uppercase tracking-widest font-bold">Quick Links</h4>
              <ul className="space-y-4">
                {['Shop All', 'New Arrivals', 'Best Sellers', 'Track Order', 'FAQ'].map(item => (
                  <li key={item}>
                    <button className="text-sm text-white/40 hover:text-accent transition-colors">{item}</button>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-lg mb-6 uppercase tracking-widest font-bold">Contact Us</h4>
              <ul className="space-y-4">
                <li className="flex items-center gap-3 text-sm text-white/40">
                  <Mail size={16} className="text-accent" /> support@skulldealz.com
                </li>
                <li className="flex items-center gap-3 text-sm text-white/40">
                  <Phone size={16} className="text-accent" /> +1 (888) DARK-STYLE
                </li>
                <li className="flex items-center gap-3 text-sm text-white/40">
                  <MapPin size={16} className="text-accent" /> 666 Shadow Ave, LA, CA
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-lg mb-6 uppercase tracking-widest font-bold">Newsletter</h4>
              <p className="text-sm text-white/40 mb-6">Join the society for exclusive drops and 10% off.</p>
              <div className="flex">
                <input 
                  type="email" 
                  placeholder="Email address" 
                  className="flex-1 bg-surface-muted border border-white/10 px-4 py-3 outline-none focus:border-accent"
                />
                <button className="bg-accent text-black px-4 hover:bg-white transition-colors">
                  <ArrowRight size={20} />
                </button>
              </div>
            </div>
          </div>

          <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-8">
            <p className="text-[10px] text-white/30 uppercase tracking-[0.2em]">© 2024 Skull Dealz. All rights reserved.</p>
            <div className="flex gap-6">
              {['Visa', 'Mastercard', 'Amex', 'PayPal', 'Apple Pay'].map(p => (
                <span key={p} className="text-[10px] text-white/30 font-bold uppercase tracking-widest">{p}</span>
              ))}
            </div>
          </div>
        </div>
      </footer>

      {/* Sticky Mobile Buy Button (Only on Product Page) */}
      {view === 'product' && selectedProduct && (
        <div className="lg:hidden fixed bottom-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-md p-4 border-t border-white/10">
          <div className="flex items-center gap-4">
            <div className="flex-1">
              <p className="text-[10px] text-white/40 uppercase font-bold tracking-widest">Price</p>
              <p className="text-lg font-bold text-accent">${selectedProduct.price}</p>
            </div>
            <Button className="flex-[2]" onClick={() => addToCart(selectedProduct)}>Add to Cart</Button>
          </div>
        </div>
      )}

      {/* Popups */}
      <AnimatePresence>
        {showEmailPopup && <EmailPopup onClose={() => setShowEmailPopup(false)} />}
      </AnimatePresence>
      <LiveNotification />
    </div>
  );
}
