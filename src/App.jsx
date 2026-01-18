import React, { useState, useEffect } from 'react';
import { ShoppingBag, Search, User, Menu, X, ArrowRight, Heart, Instagram, Facebook, Twitter, Feather, Globe, Shield } from 'lucide-react';

const VaastraHomepage = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Handle scroll for navbar transparency effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Mock Data
  const categories = [
    { name: "The Muga Edit", image: "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?q=80&w=1000&auto=format&fit=crop", desc: "The Golden Yarn of Assam" },
    { name: "Heirloom Mekhela", image: "https://images.unsplash.com/photo-1583391726247-1d89f7833075?q=80&w=1000&auto=format&fit=crop", desc: "Traditional Drapes" },
    { name: "Ahimsa Silk", image: "https://images.unsplash.com/photo-1605218427306-63548112d470?q=80&w=1000&auto=format&fit=crop", desc: "Ethical Luxury" },
  ];

  const bestsellers = [
    { id: 101, name: "Golden Muga Saree", price: "₹32,000", image: "https://i.ibb.co/x8mRt972/FB-8.png", tag: "Iconic" },
    { id: 102, name: "Classic Eri Stole", price: "₹4,500", image: "https://i.ibb.co/j9TRsR4q/FB-5.png", tag: "Essential" },
    { id: 103, name: "Red Paat Mekhela", price: "₹15,000", image: "https://i.ibb.co/Vcwt1qp2/FB-1.png", tag: "Wedding" },
  ];

  const mensCollection = [
     { id: 201, name: "Muga Silk Kurta", price: "₹12,500", image: "https://images.unsplash.com/photo-1597983073493-88cd35cf93b0?q=80&w=800&auto=format&fit=crop", tag: "Handwoven" },
     { id: 202, name: "Eri Silk Jacket", price: "₹8,900", image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=800&auto=format&fit=crop", tag: "Winter" },
     { id: 203, name: "Traditional Gamosa Set", price: "₹2,500", image: "https://images.unsplash.com/photo-1629196914375-f7e48f477b6d?q=80&w=800&auto=format&fit=crop", tag: "Heritage" },
     { id: 204, name: "Beige Silk Sadri", price: "₹5,500", image: "https://images.unsplash.com/photo-1517448869399-6d8091ae19f9?q=80&w=800&auto=format&fit=crop", tag: "Classic" },
  ];

  const seasonalFav = [
    { id: 301, name: "Warm Eri Shawl", price: "₹6,200", image: "https://images.unsplash.com/photo-1520975661595-6453be3f7070?q=80&w=800&auto=format&fit=crop", tag: "Winter" },
    { id: 302, name: "Indigo Dyed Scarf", price: "₹3,800", image: "https://images.unsplash.com/photo-1457545195570-67f207084966?q=80&w=800&auto=format&fit=crop", tag: "Natural" },
    { id: 303, name: "Cocoa Brown Mekhela", price: "₹11,200", image: "https://images.unsplash.com/photo-1589810635657-232948472d98?q=80&w=800&auto=format&fit=crop", tag: "Earthy" },
    { id: 304, name: "Forest Green Paat", price: "₹19,500", image: "https://images.unsplash.com/photo-1574656094269-6512df8ae8e4?q=80&w=800&auto=format&fit=crop", tag: "Festive" },
  ];

  // Reusable Product Card Component
  const ProductCard = ({ product }) => (
    <div className="group cursor-pointer">
      <div className="relative overflow-hidden aspect-[3/4] mb-6">
        {product.tag && (
          <span className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 text-[10px] uppercase tracking-[0.2em] font-medium z-20 text-stone-800">
            {product.tag}
          </span>
        )}
        <img 
          src={product.image} 
          alt={product.name} 
          className="w-full h-full object-cover transition-all duration-1000 ease-out group-hover:scale-105"
        />
        {/* Quick Actions */}
        <div className="absolute bottom-0 left-0 w-full p-4 transform translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out flex gap-2">
           <button className="flex-1 bg-white text-stone-900 py-3 text-xs uppercase tracking-widest hover:bg-[#9F8C5E] hover:text-white transition-colors">
             Add to Bag
           </button>
           <button className="bg-white px-3 text-stone-900 hover:text-red-500 transition-colors">
             <Heart size={16} />
           </button>
        </div>
      </div>
      <div className="text-center">
        <h3 className="font-serif text-lg text-stone-900 mb-1 tracking-wide group-hover:text-[#9F8C5E] transition-colors duration-300">{product.name}</h3>
        <p className="text-stone-500 text-xs font-light tracking-widest">{product.price}</p>
      </div>
    </div>
  );

  return (
    <div className="font-sans text-stone-900 bg-[#FFFEFA]">
      {/* Inject Fonts and Custom CSS */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400&family=Montserrat:wght@200;300;400;500&display=swap');
        
        .font-serif { font-family: 'Cormorant Garamond', serif; }
        .font-sans { font-family: 'Montserrat', sans-serif; }
        
        /* Animation Definitions */
        @keyframes fadeInUp {
            from { opacity: 0; transform: translateY(20px); }
            to { opacity: 1; transform: translateY(0); }
        }
        
        .animate-fade-in-up {
            animation: fadeInUp 1s ease-out forwards;
        }
      `}</style>

      {/* Navigation */}
      <nav 
        className={`fixed w-full z-50 transition-all duration-700 ease-in-out ${
          isScrolled ? 'bg-white/95 backdrop-blur-md py-4 shadow-sm' : 'bg-transparent py-8 text-white'
        }`}
      >
        <div className="container mx-auto px-8 flex justify-between items-center">
          {/* Mobile Menu */}
          <button onClick={() => setMobileMenuOpen(true)} className="lg:hidden group">
            <Menu size={24} className={`transition-colors ${isScrolled ? 'text-stone-800' : 'text-white'}`} />
          </button>

          {/* Desktop Left Links */}
          <div className={`hidden lg:flex space-x-12 text-xs uppercase tracking-[0.2em] font-medium ${isScrolled ? 'text-stone-800' : 'text-white/90'}`}>
            <a href="#" className="hover:text-[#9F8C5E] transition-colors">Shop</a>
            <a href="#" className="hover:text-[#9F8C5E] transition-colors">Mekhela Sador</a>
          </div>

          {/* Logo - Fixed Visibility */}
          <div className="flex-shrink-0">
             <img 
               src="https://i.ibb.co/WvWn6v1d/Untitled-design-4.png" 
               alt="VAASTRA" 
               className="h-16 object-contain transition-all duration-500"
             />
          </div>

          {/* Desktop Right Links & Icons */}
          <div className={`flex items-center space-x-8 ${isScrolled ? 'text-stone-800' : 'text-white'}`}>
             <div className={`hidden lg:flex space-x-12 text-xs uppercase tracking-[0.2em] font-medium ${isScrolled ? 'text-stone-800' : 'text-white/90'} mr-4`}>
              <a href="#" className="hover:text-[#9F8C5E] transition-colors">Heritage</a>
            </div>
            <Search size={18} className="cursor-pointer hover:text-[#9F8C5E] transition-colors" />
            <div className="relative group cursor-pointer">
              <ShoppingBag size={18} className="group-hover:text-[#9F8C5E] transition-colors" />
              <span className="absolute -top-1.5 -right-1.5 bg-[#9F8C5E] text-white text-[9px] w-3.5 h-3.5 rounded-full flex items-center justify-center">0</span>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section - VIDEO BACKGROUND */}
      <header className="relative h-[100vh] w-full bg-stone-900 overflow-hidden flex flex-col justify-center items-center text-center">
        {/* Background Video */}
        <div className="absolute inset-0">
          <video 
            autoPlay 
            loop 
            muted 
            playsInline
            className="w-full h-full object-cover opacity-80"
          >
            {/* Mock Data: Luxurious Fabric/Nature Video Placeholder */}
            <source src="https://videos.pexels.com/video-files/3753549/3753549-uhd_2560_1440_25fps.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video>
          {/* Gradient Overlay - darkened to bg-black/50 to ensure WHITE LOGO pops */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/20 to-black/50"></div>
        </div>

        {/* Hero Content */}
        <div className="relative z-10 px-4 max-w-4xl mx-auto">
          <span className="inline-block text-xs md:text-sm uppercase tracking-[0.4em] text-[#E5D3B3] mb-6 animate-fade-in-up">
            Est. 2026 • Assam
          </span>
          <h1 className="font-serif text-6xl md:text-8xl lg:text-9xl mb-8 leading-none tracking-tight text-white animate-fade-in-up" style={{animationDelay: '0.2s'}}>
            VAASTRA
          </h1>
          <p className="text-[#E5D3B3] text-sm md:text-lg mb-12 leading-loose font-light tracking-wide italic animate-fade-in-up" style={{animationDelay: '0.4s'}}>
            "Where the golden threads of Muga weave stories of eternity."
          </p>
          <a href="#shop" className="inline-flex flex-col items-center gap-2 text-white text-xs uppercase tracking-[0.3em] hover:text-[#E5D3B3] transition-colors animate-fade-in-up" style={{animationDelay: '0.6s'}}>
            Discover Collection
            <div className="h-12 w-[1px] bg-white/50 mt-2"></div>
          </a>
        </div>
      </header>

      {/* Craftsmanship Banner */}
      <section className="bg-[#FFFEFA] py-16 border-b border-stone-100">
        <div className="container mx-auto flex flex-wrap justify-center gap-12 md:gap-24 text-stone-400">
          <div className="flex flex-col items-center gap-3 group">
            <Feather strokeWidth={1} size={28} className="text-[#9F8C5E]" />
            <span className="text-[10px] uppercase tracking-[0.2em] text-stone-600">Purest Muga Silk</span>
          </div>
          <div className="flex flex-col items-center gap-3 group">
            <Globe strokeWidth={1} size={28} className="text-[#9F8C5E]" />
            <span className="text-[10px] uppercase tracking-[0.2em] text-stone-600">GI Tagged Authenticity</span>
          </div>
          <div className="flex flex-col items-center gap-3 group">
            <Shield strokeWidth={1} size={28} className="text-[#9F8C5E]" />
            <span className="text-[10px] uppercase tracking-[0.2em] text-stone-600">Heirloom Quality</span>
          </div>
        </div>
      </section>

      {/* Editorial Categories */}
      <section className="py-32 px-6 md:px-12 max-w-[1600px] mx-auto">
        <div className="text-center mb-24">
          <span className="font-serif italic text-2xl text-stone-400 mb-2 block">Curated</span>
          <h2 className="text-3xl md:text-5xl text-stone-900 uppercase tracking-[0.15em] font-light">The Collections</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8">
          {categories.map((cat, idx) => (
            <div key={idx} className={`group relative overflow-hidden cursor-pointer ${idx === 0 ? 'md:row-span-2 h-[80vh]' : 'h-[38vh]'}`}>
              <img 
                src={cat.image} 
                alt={cat.name} 
                className="w-full h-full object-cover transition-transform duration-[1.5s] ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500"></div>
              
              <div className="absolute inset-0 flex flex-col justify-center items-center text-white">
                <div className="border border-white/30 p-8 md:p-12 backdrop-blur-[2px] bg-black/10 text-center">
                  <h3 className="font-serif text-3xl md:text-5xl mb-4 italic">{cat.name}</h3>
                  <p className="text-xs uppercase tracking-[0.3em] mb-6">{cat.desc}</p>
                  <span className="inline-block border-b border-white pb-1 text-[10px] uppercase tracking-widest hover:text-[#E5D3B3] hover:border-[#E5D3B3] transition-colors">Shop Now</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Bestsellers */}
      <section id="shop" className="bg-white py-32 px-6 md:px-12">
        <div className="max-w-[1400px] mx-auto">
          <div className="flex justify-between items-end mb-16 border-b border-stone-100 pb-6">
            <h2 className="font-serif text-4xl text-stone-900 italic">Icons of Vaastra</h2>
            <a href="#" className="hidden md:flex items-center text-xs uppercase tracking-[0.2em] text-stone-500 hover:text-[#9F8C5E] transition-colors">
              View All <ArrowRight size={14} className="ml-2" />
            </a>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {bestsellers.map((product) => (
               <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Men's Heritage Section */}
      <section className="py-24 px-6 md:px-12 bg-[#F5F5F0]">
        <div className="max-w-[1400px] mx-auto">
           <div className="flex flex-col md:flex-row justify-between items-end mb-16 border-b border-stone-200 pb-6">
            <div>
              <span className="text-[#9F8C5E] uppercase tracking-[0.2em] text-xs mb-2 block">Gentlemen's Edit</span>
              <h2 className="font-serif text-4xl text-stone-900 italic">Men's Heritage</h2>
            </div>
            <a href="#" className="hidden md:flex items-center text-xs uppercase tracking-[0.2em] text-stone-500 hover:text-[#9F8C5E] transition-colors mt-4 md:mt-0">
              View Collection <ArrowRight size={14} className="ml-2" />
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
             {mensCollection.map(product => (
               <ProductCard key={product.id} product={product} />
             ))}
          </div>
        </div>
      </section>

      {/* Parallax Brand Story */}
      <section className="relative py-40 bg-stone-900 text-center text-white">
        {/* Background fallback if image fails */}
        <div className="absolute inset-0 opacity-60">
            <img 
                src="https://upload.wikimedia.org/wikipedia/commons/thumb/c/c0/Assamese_Muga_With_Japi.jpg/1280px-Assamese_Muga_With_Japi.jpg" 
                alt="Weaving"
                className="w-full h-full object-cover"
            />
        </div>
        <div className="relative z-10 container mx-auto px-6">
          <span className="block text-[#E5D3B3] uppercase tracking-[0.4em] text-xs mb-8">The Atelier</span>
          <h2 className="font-serif text-5xl md:text-7xl mb-12 leading-tight">
            Handwoven <br/> <span className="italic font-light">Excellence</span>
          </h2>
          <p className="max-w-2xl mx-auto text-stone-200 font-light leading-relaxed mb-12 text-lg">
            Sourced directly from the artisanal heart of Sualkuchi, every Vaastra piece is a labor of love. We preserve the ancient rhythm of the handloom, ensuring that the legacy of Assamese silk continues to drape the world in elegance.
          </p>
          <button className="bg-[#E5D3B3] text-stone-900 px-10 py-4 uppercase text-xs tracking-[0.25em] hover:bg-white transition-colors duration-300">
            Discover Our Story
          </button>
        </div>
      </section>

      {/* Seasonal Edit */}
      <section className="py-32 px-6 md:px-12 bg-[#F9F8F6]">
        <div className="max-w-[1400px] mx-auto">
          <div className="text-center mb-20">
             <span className="text-stone-400 uppercase tracking-[0.3em] text-[10px] mb-4 block">Winter 2026</span>
             <h2 className="font-serif text-4xl md:text-5xl text-stone-900">Seasonal Splendor</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-16">
            {seasonalFav.map((product) => (
               <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter - Premium */}
      <section className="py-24 px-6 border-t border-stone-200 bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <Feather size={32} className="mx-auto text-[#9F8C5E] mb-6 opacity-80" />
          <h2 className="font-serif text-3xl md:text-4xl text-stone-900 mb-6 italic">Join the Vaastra Circle</h2>
          <p className="text-stone-500 font-light mb-10 text-sm md:text-base leading-relaxed max-w-lg mx-auto">
            Become a part of our heritage. Receive early access to limited edition Muga collections, invitations to private trunk shows, and stories from the looms of Sualkuchi.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto relative">
             <input 
              type="email" 
              placeholder="Your Email Address" 
              className="w-full bg-transparent border-b border-stone-300 py-3 px-2 text-stone-800 placeholder-stone-400 font-light focus:outline-none focus:border-[#9F8C5E] transition-colors"
            />
            <button className="absolute right-0 top-0 bottom-0 text-[#9F8C5E] uppercase text-[10px] tracking-[0.2em] hover:text-stone-900 transition-colors hidden sm:block">
              Subscribe
            </button>
            <button className="sm:hidden bg-[#1C1C1C] text-white py-3 uppercase text-xs tracking-widest mt-2">
              Subscribe
            </button>
          </div>
          <p className="text-[10px] text-stone-400 mt-6 tracking-wide uppercase">Complimentary shipping on your first order</p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#1C1C1C] text-stone-400 pt-24 pb-12">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-start mb-20 gap-12">
             <div className="max-w-xs">
                <h2 className="font-serif text-3xl text-white mb-4">VAASTRA</h2>
                <p className="text-xs uppercase tracking-widest mb-6">Heritage Handloom</p>
             </div>
             
             <div className="grid grid-cols-2 md:grid-cols-3 gap-16 md:gap-24">
               <div>
                  <h4 className="text-white text-xs uppercase tracking-[0.2em] mb-8">Collections</h4>
                  <ul className="space-y-4 text-xs tracking-widest font-light">
                    <li><a href="#" className="hover:text-[#9F8C5E] transition-colors">New Arrivals</a></li>
                    <li><a href="#" className="hover:text-[#9F8C5E] transition-colors">Muga Silk</a></li>
                    <li><a href="#" className="hover:text-[#9F8C5E] transition-colors">Bridal</a></li>
                  </ul>
               </div>
               <div>
                  <h4 className="text-white text-xs uppercase tracking-[0.2em] mb-8">Social</h4>
                  <div className="flex space-x-6">
                    <Instagram size={18} className="hover:text-[#9F8C5E] transition-colors cursor-pointer" />
                    <Facebook size={18} className="hover:text-[#9F8C5E] transition-colors cursor-pointer" />
                    <Twitter size={18} className="hover:text-[#9F8C5E] transition-colors cursor-pointer" />
                  </div>
               </div>
             </div>
          </div>
          
          <div className="border-t border-white/10 pt-10 flex flex-col md:flex-row justify-between items-center text-[10px] uppercase tracking-[0.2em] font-light">
            <p>&copy; 2026 Vaastra. All Rights Reserved.</p>
            <p className="mt-4 md:mt-0">Made in Assam, India</p>
          </div>
        </div>
      </footer>
      
      {/* Mobile Drawer */}
      <div className={`fixed inset-0 bg-black/60 z-[70] transition-opacity duration-500 ${mobileMenuOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`} onClick={() => setMobileMenuOpen(false)}>
        <div className={`fixed inset-y-0 right-0 w-[85%] max-w-sm bg-[#FFFEFA] shadow-2xl transform transition-transform duration-500 ease-out ${mobileMenuOpen ? 'translate-x-0' : 'translate-x-full'}`} onClick={e => e.stopPropagation()}>
          <div className="p-8 flex justify-end">
            <button onClick={() => setMobileMenuOpen(false)}>
              <X size={24} className="text-stone-400 hover:text-stone-900 transition-colors" />
            </button>
          </div>
          <div className="flex flex-col px-10 space-y-8 text-stone-900 font-serif text-3xl italic">
            <a href="#" className="hover:text-[#9F8C5E] transition-colors">Home</a>
            <a href="#" className="hover:text-[#9F8C5E] transition-colors">Shop</a>
            <a href="#" className="hover:text-[#9F8C5E] transition-colors">Collections</a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VaastraHomepage;