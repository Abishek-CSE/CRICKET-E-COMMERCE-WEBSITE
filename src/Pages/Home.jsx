import ProductCard from "../Components/ProductCart";
import { ArrowRight, Trophy, Shield, Zap, Filter, Star, TrendingUp, Activity, Smartphone, Mail, Instagram, Twitter, Facebook } from "lucide-react";
import { useState } from "react";

const products = [
   // Bats - MRF
   { id: 1, name: "MRF Genius Grand Edition", brand: "MRF", category: "Bats", price: 95000, rating: 4.9, image: "/fullkit.jpeg", description: "Used by Virat Kohli. Grade 1 English Willow." },
   { id: 10, name: "MRF Legend", brand: "MRF", category: "Bats", price: 15000, rating: 4.5, image: "/mrflegend.jpeg", description: "Power packed profile for aggressive play." },

   // Bats - SG
   { id: 2, name: "SG Players Edition", brand: "SG", category: "Bats", price: 32000, rating: 4.8, image: "/SG_player.jpeg", description: "Legendary willow used by top Indian openers." },
   { id: 11, name: "SG Sunny Tonny", brand: "SG", category: "Bats", price: 22000, rating: 4.7, image: "/Sunny.jpeg", description: "Classic profile favored by technicians." },

   // Bats - Kookaburra
   { id: 3, name: "Kookaburra Kahuna", brand: "Kookaburra", category: "Bats", price: 38000, rating: 4.7, image: "/kahana.jpeg", description: "Dominating power profile for aggressive stroke play." },
   { id: 12, name: "Kookaburra Ghost", brand: "Kookaburra", category: "Bats", price: 35000, rating: 4.8, image: "/koo.jpeg", description: "Clean aesthetics for the stylish player." },

   // Bats - SS
   { id: 4, name: "SS Ton Retro Classic", brand: "SS", category: "protection", price: 28000, rating: 4.6, image: "/Retro_SS.png", description: "Classic profile with modern performance." },

   // Bats - New Balance
   { id: 13, name: "New Balance DC 1080", brand: "New Balance", category: "Bats", price: 34000, rating: 4.9, image: "/DC_1080.png", description: "Used by Steve Smith. Low swell for front foot play." },

   // Bats - DSC
   { id: 14, name: "DSC Pearla X", brand: "DSC", category: "Bats", price: 29000, rating: 4.7, image: "/DSC_perala.png", description: "Exquisite pickup and balance." },

   // Bats - Gray-Nicolls
   { id: 15, name: "Gray-Nicolls Hypernova", brand: "Gray-Nicolls", category: "Bats", price: 36000, rating: 4.8, image: "/Hypernova.png", description: "Mid-to-low sweet spot for all-round play." },

   // Balls
   { id: 5, name: "SG Test White Ball", brand: "SG", category: "Balls", price: 2100, rating: 4.9, image: "/SG_ball.jpeg", description: "Official BCCI match ball for multi-day cricket." },
   { id: 6, name: "Kookaburra Turf White", brand: "Kookaburra", category: "Balls", price: 8500, rating: 5.0, image: "/Koo_ballTurf.png", description: "The standard for ODI and T20 International cricket." },

   // Protection
   { id: 7, name: "Masuri Test Helmet", brand: "Masuri", category: "Protection", price: 12000, rating: 4.8, image: "/Masuri.png", description: "Titanium grille for maximum safety and visibility." },
   { id: 8, name: "SS Limited Edition Pads", brand: "SS", category: "Protection", price: 45000, rating: 4.7, image: "/SS_limited.png", description: "Ultra-lightweight protection for free movement." },
   { id: 9, name: "GM Original Gloves", brand: "GM", category: "Protection", price: 3200, rating: 4.6, image: "/GM_gloves.jpeg", description: "Professional quality gloves with Pittards leather palms." },

   { id: 17, name: "SS Aero Thigh Guard", brand: "SS", category: "Protection", price: 1500, rating: 4.5, image: "/Aero.jpeg", description: "Traditional dual-pad protection system." },
];

function Home() {
   const [selectedBrand, setSelectedBrand] = useState("All");
   const [newsletterEmail, setNewsletterEmail] = useState("");
   const [newsletterStatus, setNewsletterStatus] = useState(""); // "success" or "error"

   const brands = ["All", ...new Set(products.map(p => p.brand))];

   const filteredProducts = selectedBrand === "All"
      ? products
      : products.filter(p => p.brand === selectedBrand);

   const scrollToProducts = () => {
      document.getElementById("products-section")?.scrollIntoView({ behavior: "smooth" });
   };

   const handleNewsletterSubmit = (e) => {
      e.preventDefault();
      if (!newsletterEmail || !newsletterEmail.includes("@")) {
         setNewsletterStatus("error");
         setTimeout(() => setNewsletterStatus(""), 3000);
         return;
      }
      // Save to localStorage
      const subscribers = JSON.parse(localStorage.getItem("newsletter_subscribers") || "[]");
      if (!subscribers.includes(newsletterEmail)) {
         subscribers.push(newsletterEmail);
         localStorage.setItem("newsletter_subscribers", JSON.stringify(subscribers));
      }
      setNewsletterStatus("success");
      setNewsletterEmail("");
      setTimeout(() => setNewsletterStatus(""), 5000);
   };

   return (
      <div className="font-outfit bg-gray-50 min-h-screen pt-16 selection:bg-emerald-500 selection:text-white overflow-x-hidden">

         {/* 1. Immersive Hero Section */}
         <div className="relative bg-[#022c22] min-h-[90vh] flex items-center overflow-hidden">
            {/* Animated Background Mesh */}
            <div className="absolute inset-0 z-0 opacity-20">
               <div className="absolute top-[-20%] right-[-10%] w-[800px] h-[800px] bg-emerald-500 rounded-full blur-[120px] animate-pulse-slow"></div>
               <div className="absolute bottom-[-20%] left-[-10%] w-[600px] h-[600px] bg-teal-500 rounded-full blur-[100px] animate-pulse-slow delay-1000"></div>
               <div className="absolute top-[40%] left-[20%] w-[300px] h-[300px] bg-emerald-300 rounded-full blur-[80px] opacity-50 animate-bounce-slow"></div>
            </div>

            {/* Texture Overlay */}
            <div className="absolute inset-0 z-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] mix-blend-overlay"></div>

            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

               {/* Text Content */}
               <div className="space-y-8 animate-fade-in-left">
                  <div className="inline-flex items-center gap-2 bg-white/5 backdrop-blur-md border border-white/10 px-4 py-2 rounded-full text-emerald-300 font-bold text-xs uppercase tracking-widest shadow-xl">
                     <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                     New Collection 2024
                  </div>

                  <h1 className="text-6xl md:text-8xl font-black text-white leading-[0.9] tracking-tight drop-shadow-2xl">
                     FOR THE <br />
                     <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-200 to-emerald-400 bg-300% animate-gradient-x">
                        MODERN
                     </span> <br />
                     LEGEND.
                  </h1>

                  <p className="text-xl text-gray-300 max-w-lg leading-relaxed font-light border-l-4 border-emerald-500 pl-6">
                     Precision engineering meets artistic mastery. The finest English Willow and protective gear used by global icons.
                  </p>

                  <div className="flex flex-wrap gap-4 pt-4">
                     <button
                        onClick={scrollToProducts}
                        className="group relative px-10 py-5 bg-white text-emerald-950 font-black text-lg rounded-full overflow-hidden shadow-[0_0_40px_rgba(255,255,255,0.3)] hover:shadow-[0_0_60px_rgba(255,255,255,0.4)] transition-all duration-300 transform hover:-translate-y-1"
                     >
                        <span className="relative z-10 flex items-center gap-2">
                           SHOP NOW <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                        </span>
                        <div className="absolute inset-0 bg-emerald-300 transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300 ease-out"></div>
                     </button>

                     <div className="flex items-center gap-4 px-6 py-4 rounded-full bg-white/5 backdrop-blur-sm border border-white/10">
                        <div className="flex -space-x-3">
                           {[1, 2, 3].map(i => (
                              <div key={i} className="w-10 h-10 rounded-full border-2 border-emerald-900 bg-gray-800 flex items-center justify-center text-xs text-white bg-[url('https://i.pravatar.cc/100')] bg-cover"></div>
                           ))}
                        </div>
                        <div className="text-left">
                           <p className="text-white font-bold text-sm">12K+ Players</p>
                           <div className="flex text-yellow-400 text-xs gap-0.5">
                              <Star className="w-3 h-3 fill-current" /><Star className="w-3 h-3 fill-current" /><Star className="w-3 h-3 fill-current" /><Star className="w-3 h-3 fill-current" /><Star className="w-3 h-3 fill-current" />
                           </div>
                        </div>
                     </div>
                  </div>
               </div>

               {/* Hero Image / Visual */}
               <div className="relative hidden lg:block h-[800px] w-full animate-float-slow">
                  {/* This would be a transparent PNG of a bat or player in real life */}
                  <div className="absolute inset-0 bg-gradient-to-tr from-emerald-500/20 to-transparent rounded-full blur-3xl transform rotate-12"></div>
                  {/* Abstract Card Visual */}
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[450px] h-[600px] bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl border border-white/20 rounded-[3rem] p-8 shadow-2xl skew-y-3 hover:skew-y-0 transition-transform duration-700 group cursor-pointer">
                     <div className="w-full h-[60%] bg-gradient-to-b from-gray-900 to-black rounded-3xl mb-6 relative overflow-hidden group-hover:scale-[1.02] transition-transform duration-500">
                        <div className="absolute inset-0 bg-[url('/fullkit.jpeg')] bg-cover bg-center opacity-80 mix-blend-luminosity hover:mix-blend-normal transition-all duration-700"></div>
                        <div className="absolute top-4 right-4 bg-white/20 backdrop-blur-md px-3 py-1 rounded-full text-white text-xs font-bold border border-white/10">
                           PREMIUM
                        </div>
                     </div>
                     <h3 className="text-3xl font-black text-white mb-2">MRF Genius</h3>
                     <p className="text-gray-400 text-sm mb-6">Master Class Edition</p>
                     <div className="flex justify-between items-end border-t border-white/10 pt-6">
                        <div>
                           <p className="text-xs text-emerald-300 font-bold uppercase tracking-wider mb-1">Current Bid</p>
                           <p className="text-2xl font-bold text-white">₹95,000</p>
                        </div>
                        <div className="w-12 h-12 rounded-full bg-emerald-500 flex items-center justify-center text-black group-hover:rotate-45 transition-transform duration-300">
                           <ArrowRight className="w-6 h-6" />
                        </div>
                     </div>
                  </div>
               </div>

            </div>
         </div>

         {/* 2. Brand Ticker (Marquee) */}
         <div className="bg-black py-4 border-y border-gray-800 overflow-hidden relative z-20">
            <div className="flex animate-marquee whitespace-nowrap gap-16 items-center">
               {[...brands, ...brands, ...brands].filter(b => b !== 'All').map((brand, i) => (
                  <span key={i} onClick={() => { setSelectedBrand(brand); scrollToProducts(); }} className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-b from-gray-500 to-gray-800 uppercase tracking-tighter hover:from-white hover:to-gray-400 transition-all duration-300 cursor-pointer">
                     {brand}
                  </span>
               ))}
            </div>
         </div>

         {/* 3. Bento Grid Categories */}
         <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
            <div className="flex flex-col md:flex-row justify-between items-end mb-12">
               <div>
                  <h2 className="text-4xl md:text-5xl font-black text-gray-900 mb-4 tracking-tight">Gear Up.</h2>
                  <p className="text-gray-500 text-lg max-w-md">Explore our curated categories designed for every aspect of the gentleman's game.</p>
               </div>
               <button onClick={scrollToProducts} className="hidden md:flex items-center gap-2 text-emerald-700 font-bold hover:gap-4 transition-all">
                  View Full Catalog <ArrowRight className="w-5 h-5" />
               </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 md:grid-rows-2 gap-4 h-[600px]">
               {/* Main Featured Category */}
               <div className="col-span-1 md:col-span-2 md:row-span-2 relative group overflow-hidden rounded-[2rem] bg-gray-100 cursor-pointer" onClick={() => { setSelectedBrand('All'); scrollToProducts(); }}>
                  <div className="absolute inset-0 bg-[url('/register_image.jpg')] bg-cover bg-center transition-transform duration-700 group-hover:scale-110"></div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                  <div className="absolute bottom-0 left-0 p-8 w-full">
                     <span className="text-emerald-400 font-bold tracking-wider text-sm uppercase mb-2 block">Top Tier</span>
                     <h3 className="text-4xl font-black text-white mb-2">English Willow Bats</h3>
                     <div className="flex justify-between items-center">
                        <p className="text-gray-300 line-clamp-2 max-w-[80%]">Hand-pressed, Grade 1+ willow for supreme ping and balance.</p>
                        <div className="w-10 h-10 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                           <ArrowRight className="w-5 h-5" />
                        </div>
                     </div>
                  </div>
               </div>

               {/* Secondary Category 1 */}
               <div className="col-span-1 md:col-span-2 relative group overflow-hidden rounded-[2rem] bg-gray-900 cursor-pointer" onClick={() => { setSelectedBrand('All'); scrollToProducts(); }}>
                  <div className="absolute inset-0 bg-[url('/login_page.webp')] bg-cover bg-center transition-transform duration-700 group-hover:scale-110 opacity-60 group-hover:opacity-40"></div>
                  <div className="absolute inset-0 flex flex-col justify-center p-8">
                     <Trophy className="w-10 h-10 text-yellow-500 mb-4" />
                     <h3 className="text-3xl font-black text-white">Pro Protection</h3>
                     <p className="text-gray-400">Lightweight. High Impact.</p>
                  </div>
               </div>

               {/* Secondary Category 2 */}
               <div className="col-span-1 relative group overflow-hidden rounded-[2rem] bg-emerald-900 cursor-pointer" onClick={() => { setSelectedBrand('All'); scrollToProducts(); }}>
                  <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]">
                     <Zap className="w-12 h-12 text-emerald-400 mb-4 group-hover:scale-110 transition-transform" />
                     <h3 className="text-2xl font-black text-white">Match Balls</h3>
                  </div>
               </div>

               {/* Secondary Category 3 */}
               <div className="col-span-1 relative group overflow-hidden rounded-[2rem] bg-black cursor-pointer" onClick={() => { setSelectedBrand('All'); scrollToProducts(); }}>
                  <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
                     <Activity className="w-12 h-12 text-purple-400 mb-4 group-hover:scale-110 transition-transform" />
                     <h3 className="text-2xl font-black text-white">Training</h3>
                  </div>
               </div>
            </div>
         </section>

         {/* 4. Products Grid */}
         <main id="products-section" className="bg-white rounded-t-[3rem] shadow-[0_-20px_40px_rgba(0,0,0,0.05)] pt-20 pb-20 mt-10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

               <div className="flex flex-col md:flex-row justify-between items-center mb-16 gap-8 sticky top-20 z-30 bg-white/80 backdrop-blur-xl p-4 rounded-2xl border border-gray-100 shadow-sm">
                  <div className="flex items-center gap-4">
                     <h2 className="text-3xl font-black text-gray-900">The Collection</h2>
                     <span className="bg-gray-100 text-gray-600 px-3 py-1 rounded-lg text-sm font-bold border border-gray-200">{filteredProducts.length}</span>
                  </div>

                  {/* Brand Filter Pill */}
                  <div className="flex overflow-x-auto pb-2 md:pb-0 gap-2 no-scrollbar w-full md:w-auto">
                     {brands.map(brand => (
                        <button
                           key={brand}
                           onClick={() => setSelectedBrand(brand)}
                           className={`
                       px-5 py-2.5 rounded-xl text-sm font-bold whitespace-nowrap transition-all duration-300 border
                       ${brand === selectedBrand
                                 ? "bg-black text-white border-black shadow-lg shadow-gray-200 transform scale-105"
                                 : "bg-white text-gray-500 border-gray-200 hover:border-black hover:text-black"
                              }
                    `}
                        >
                           {brand}
                        </button>
                     ))}
                  </div>
               </div>

               {filteredProducts.length > 0 ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-8 gap-y-12">
                     {filteredProducts.map(product => (
                        <ProductCard key={product.id} product={product} />
                     ))}
                  </div>
               ) : (
                  <div className="text-center py-32 bg-gray-50 rounded-[2rem] border-2 border-dashed border-gray-200 flex flex-col items-center justify-center">
                     <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center mb-4 text-gray-400">
                        <Filter className="w-8 h-8" />
                     </div>
                     <p className="text-gray-900 font-bold text-xl mb-2">No Equipment Found</p>
                     <p className="text-gray-500 max-w-xs mx-auto mb-6">We currently don't have stock for this specific brand filter.</p>
                     <button onClick={() => setSelectedBrand("All")} className="px-6 py-3 bg-black text-white rounded-xl font-bold hover:bg-gray-800 transition-colors">Clear Filters</button>
                  </div>
               )}
            </div>
         </main>

         {/* 5. The Locker Room (Newsletter) */}
         <div className="bg-[#050505] py-24 border-t border-gray-900">
            <div className="max-w-4xl mx-auto px-4 text-center">
               <Mail className="w-12 h-12 text-emerald-500 mx-auto mb-6" />
               <h2 className="text-4xl md:text-5xl font-black text-white mb-6">Join The Locker Room</h2>
               <p className="text-gray-400 text-lg mb-10 max-w-xl mx-auto">Get early access to Limited Edition bat drops, signed merchandise, and pro-tips from international coaches.</p>

               <form onSubmit={handleNewsletterSubmit} className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto">
                  <input 
                     type="email" 
                     value={newsletterEmail}
                     onChange={(e) => setNewsletterEmail(e.target.value)}
                     placeholder="Enter your email" 
                     className="flex-1 bg-white/10 border border-white/10 rounded-2xl px-6 py-4 text-white placeholder:text-gray-500 focus:outline-none focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/20 transition-all" 
                  />
                  <button 
                     type="submit"
                     className="bg-emerald-500 text-black font-bold px-8 py-4 rounded-2xl hover:bg-emerald-400 transition-all hover:shadow-lg hover:shadow-emerald-500/30 hover:-translate-y-0.5"
                  >Subscribe</button>
               </form>

               {newsletterStatus === "success" && (
                  <div className="mt-4 text-emerald-400 font-semibold animate-fade-in flex items-center justify-center gap-2">
                     <Star className="w-5 h-5 fill-current" />
                     Thanks for subscribing! Check your inbox.
                  </div>
               )}
               {newsletterStatus === "error" && (
                  <div className="mt-4 text-red-400 font-semibold animate-fade-in">
                     Please enter a valid email address.
                  </div>
               )}

               <div className="flex justify-center gap-8 mt-16 opacity-50">
                  <Instagram className="w-6 h-6 text-white hover:text-emerald-400 transition-colors cursor-pointer" />
                  <Twitter className="w-6 h-6 text-white hover:text-emerald-400 transition-colors cursor-pointer" />
                  <Facebook className="w-6 h-6 text-white hover:text-emerald-400 transition-colors cursor-pointer" />
               </div>

               <p className="text-gray-700 text-sm mt-12 font-bold tracking-widest uppercase">
                  © 2024 Cricket Store. Designed for Excellence.
               </p>
            </div>
         </div>
      </div>
   );
}
export default Home;