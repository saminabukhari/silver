"use client";

import React, { useState, useEffect } from 'react';
import { 
  ShoppingBag, Monitor, Star, Clock, Menu, X, 
  Trash2, Plus, ArrowRight, Award, Users, ShieldCheck 
} from 'lucide-react';

// --- Types ---
type Product = {
  id: number;
  name: string;
  price: number;
  category: string;
  image: string;
};

export default function SaminaBukhariStore() {
  // --- State Management ---
  const [cart, setCart] = useState<Product[]>([]);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [products, setProducts] = useState<Product[]>([
    { id: 1, name: "MacBook Pro M3", price: 1999, category: "Laptops", image: "https://images.unsplash.com/photo-1517336712461-481146754013?auto=format&fit=crop&q=80&w=400" },
    { id: 2, name: "24K Gold Necklace", price: 2999, category: "Gold", image: "https://images.unsplash.com/photo-1515562141207-7a18b5ce7142?auto=format&fit=crop&q=80&w=400" },
    { id: 3, name: "Diamond Bracelet", price: 1599, category: "Jewelry", image: "https://images.unsplash.com/photo-1573408301185-9146fe634ad0?auto=format&fit=crop&q=80&w=400" },
    { id: 4, name: "Royal Skeleton Watch", price: 2499, category: "Watches", image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=400" },
  ]);

  // Admin Form State
  const [newP, setNewP] = useState({ name: '', price: '', category: '', image: '' });

  // --- Functions ---
  const addToCart = (product: Product) => setCart([...cart, product]);
  const removeFromCart = (id: number) => setCart(cart.filter(item => item.id !== id));
  const totalPrice = cart.reduce((acc, item) => acc + item.price, 0);

  const addProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newP.name || !newP.price) return;
    const product: Product = {
      id: Date.now(),
      name: newP.name,
      price: Number(newP.price),
      category: newP.category,
      image: newP.image || "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=400"
    };
    setProducts([...products, product]);
    setNewP({ name: '', price: '', category: '', image: '' });
  };

  return (
    <div className="min-h-screen bg-[#020617] text-white selection:bg-yellow-500/30 font-sans">
      {/* LUXURY GRADIENT BACKGROUNDS */}
      <div className="fixed inset-0 overflow-hidden -z-10">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-blue-900/20 blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-purple-900/20 blur-[120px]" />
      </div>

      {/* 🧭 NAVBAR */}
      <nav className="sticky top-0 z-50 backdrop-blur-md border-b border-white/10 bg-black/40">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <h1 className="text-2xl font-bold tracking-tighter text-transparent bg-clip-text .bg-gradient-to-r from-yellow-200 via-yellow-500 to-yellow-600">
            SAMINA BUKHARI
          </h1>

          <div className="hidden md:flex gap-8 items-center text-sm font-medium text-gray-300">
            {['Home', 'About', 'Products', 'Contact'].map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} className="hover:text-yellow-500 transition-colors cursor-pointer">{item}</a>
            ))}
            <div className="relative cursor-pointer group flex items-center gap-2 bg-white/5 px-4 py-2 rounded-full border border-white/10">
              <ShoppingBag size={18} className="group-hover:text-yellow-500 transition-colors" />
              <span>{cart.length}</span>
            </div>
          </div>

          <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-6">
        
        {/* 🏠 HERO SECTION */}
        <section id="home" className="py-24 text-center md:py-32">
          <div className="animate-in fade-in zoom-in duration-1000">
            <h1 className="text-5xl md:text-7xl font-extrabold mb-6 tracking-tight">
              Welcome to <span className="text-transparent bg-clip-text .bg-gradient-to-b  from-yellow-100 to-yellow-600">Samina Bukhari</span> <br /> Luxury Store
            </h1>
            <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto mb-10">
              Premium Laptops, Gold Jewelry & Luxury Watches crafted for those who define excellence.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="px-8 py-4 .bg-gradient-to-r from-yellow-600 to-yellow-400 rounded-full font-bold text-black hover:shadow-[0_0_30px_-5px_rgba(250,204,21,0.5)] transition-all transform hover:scale-105">
                Explore Collection
              </button>
              <button className="px-8 py-4 bg-white/5 border border-white/10 rounded-full font-bold hover:bg-white/10 transition-all">
                Admin Panel
              </button>
            </div>
          </div>
        </section>

        {/* 🛍 COLLECTION SECTION */}
        <section className="py-20 grid grid-cols-1 md:grid-cols-4 gap-6">
          {[
            { title: "Laptops", icon: <Monitor />, desc: "Premium & Gaming", color: "from-blue-600/20" },
            { title: "Gold", icon: <Star />, desc: "22K & 24K Pure", color: "from-yellow-600/20" },
            { title: "Jewelry", icon: <ShieldCheck />, desc: "Diamond & Platinum", color: "from-purple-600/20" },
            { title: "Watches", icon: <Clock />, desc: "Luxury Collection", color: "from-emerald-600/20" }
          ].map((cat, i) => (
            <div key={i} className={`p-8 rounded-3xl .bg-gradient-to-br ${cat.color} to-transparent border border-white/10 hover:scale-105 transition-transform cursor-pointer group`}>
              <div className="text-yellow-500 mb-4 group-hover:scale-110 transition-transform">{cat.icon}</div>
              <h3 className="text-xl font-bold mb-1">{cat.title}</h3>
              <p className="text-gray-400 text-sm">{cat.desc}</p>
            </div>
          ))}
        </section>

        {/* ⭐ FEATURED PRODUCTS */}
        <section id="products" className="py-20">
          <h2 className="text-3xl font-bold mb-12 text-center">Featured Masterpieces</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {products.map((p) => (
              <div key={p.id} className="group bg-white/5 border border-white/10 rounded-3xl overflow-hidden hover:border-yellow-500/50 transition-all shadow-2xl">
                <div className="h-64 overflow-hidden relative">
                  <span className="absolute top-4 left-4 z-10 bg-yellow-500 text-black text-[10px] font-bold px-3 py-1 rounded-full uppercase">
                    {p.category}
                  </span>
                  <img src={p.image} alt={p.name} className="w-full h-full object-cover group-hover:scale-110 transition-duration-500 transition-transform" />
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-bold mb-2">{p.name}</h3>
                  <p className="text-2xl font-bold text-yellow-500 mb-4">${p.price.toLocaleString()}</p>
                  <div className="flex gap-2">
                    <button onClick={() => addToCart(p)} className="flex-1 bg-white text-black py-2 rounded-xl font-bold text-sm hover:bg-yellow-500 transition-colors">
                      Add to Cart
                    </button>
                    <button className="p-2 border border-white/10 rounded-xl hover:bg-white/5 transition-colors">
                      <ArrowRight size={18} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 🛒 CART DRAWER (Simplified UI) */}
        {cart.length > 0 && (
          <section className="my-10 p-8 .bg-gradient-to-r from-yellow-600/10 to-transparent border border-yellow-500/20 rounded-3xl">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold">Your Selection ({cart.length})</h2>
              <span className="text-2xl font-bold text-yellow-500">Total: ${totalPrice.toLocaleString()}</span>
            </div>
            <div className="flex flex-wrap gap-4">
              {cart.map((item, idx) => (
                <div key={idx} className="bg-black/40 px-4 py-2 rounded-full border border-white/10 flex items-center gap-3">
                  <span className="text-sm">{item.name}</span>
                  <button onClick={() => removeFromCart(item.id)} className="text-red-400 hover:text-red-300">
                    <X size={14} />
                  </button>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* 👩 ABOUT SECTION */}
        <section id="about" className="py-20 border-t border-white/10">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className="relative group">
               <div className="absolute -inset-1 .bg-gradient-to-r from-yellow-500 to-purple-600 rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-1000"></div>
               <img 
                src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=600" 
                alt="Samina Bukhari" 
                className="relative rounded-2xl w-full h-[500px/] object-cover"
               />
            </div>
            <div>
              <h2 className="text-4xl font-bold mb-6">About Samina Bukhari</h2>
              <p className="text-gray-400 text-lg leading-relaxed mb-8">
                Samina Bukhari is a premium luxury brand delivering high-quality products with elegance, trust, and excellence. We curate only the finest artifacts for the modern connoisseur.
              </p>
              <div className="grid grid-cols-2 gap-8">
                {[
                  { label: "Experience", val: "25+", icon: <Award size={20}/> },
                  { label: "Happy Customers", val: "10k+", icon: <Users size={20}/> },
                  { label: "Premium Products", val: "500+", icon: <Star size={20}/> },
                  { label: "Awards", val: "50+", icon: <ShieldCheck size={20}/> }
                ].map((stat, i) => (
                  <div key={i}>
                    <div className="text-yellow-500 mb-2">{stat.icon}</div>
                    <div className="text-3xl font-bold">{stat.val}</div>
                    <div className="text-gray-500 text-sm uppercase tracking-widest">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ⚙️ ADMIN PANEL SECTION */}
        <section className="py-20 border-t border-white/10">
          <div className="max-w-4xl mx-auto bg-white/5 p-10 rounded-3xl border border-white/10">
            <h2 className="text-3xl font-bold mb-8 flex items-center gap-3">
              <Plus className="text-yellow-500" /> Inventory Control
            </h2>
            <form onSubmit={addProduct} className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <input 
                className="bg-black/50 border border-white/10 p-4 rounded-xl focus:outline-none focus:border-yellow-500 transition-all" 
                placeholder="Product Name" 
                value={newP.name} 
                onChange={(e) => setNewP({...newP, name: e.target.value})}
              />
              <input 
                className="bg-black/50 border border-white/10 p-4 rounded-xl focus:outline-none focus:border-yellow-500 transition-all" 
                placeholder="Price" 
                type="number"
                value={newP.price}
                onChange={(e) => setNewP({...newP, price: e.target.value})}
              />
              <select 
                className="bg-black/50 border border-white/10 p-4 rounded-xl focus:outline-none focus:border-yellow-500"
                value={newP.category}
                onChange={(e) => setNewP({...newP, category: e.target.value})}
              >
                <option value="">Select Category</option>
                <option value="Laptops">Laptops</option>
                <option value="Gold">Gold</option>
                <option value="Watches">Watches</option>
              </select>
              <button type="submit" className="bg-yellow-500 text-black font-bold rounded-xl hover:bg-yellow-400 transition-colors">
                Add New Masterpiece
              </button>
            </form>
          </div>
        </section>

        {/* 📞 CONTACT SECTION */}
        <section id="contact" className="py-20">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-4xl font-bold mb-4">Get In Touch</h2>
            <p className="text-gray-400 mb-10">Experience bespoke service tailored to your needs.</p>
            <form className="space-y-4">
              <input type="text" placeholder="Your Name" className="w-full bg-white/5 border border-white/10 p-4 rounded-xl focus:ring-2 focus:ring-yellow-500 outline-none" />
              <input type="email" placeholder="Email Address" className="w-full bg-white/5 border border-white/10 p-4 rounded-xl focus:ring-2 focus:ring-yellow-500 outline-none" />
              <textarea placeholder="Your Message" rows={4} className="w-full bg-white/5 border border-white/10 p-4 rounded-xl focus:ring-2 focus:ring-yellow-500 outline-none" />
              <button className="w-full py-4 bg-white text-black font-bold rounded-xl hover:bg-yellow-500 transition-all">Send Message</button>
            </form>
          </div>
        </section>

      </main>

      {/* FOOTER */}
      <footer className="py-10 border-t border-white/10 text-center text-gray-500 text-sm">
        <p>© 2026 Samina Bukhari Luxury. All rights reserved.</p>
      </footer>
    </div>
  );
}