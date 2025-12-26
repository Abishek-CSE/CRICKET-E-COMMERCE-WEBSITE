import { Link, useNavigate } from "react-router-dom";
import { Trash2, ShoppingBag, ArrowRight, ShieldCheck, CreditCard, ChevronLeft } from "lucide-react";
import React, { useState } from "react";

function Cart() {
  const navigate = useNavigate();
  const [cartItems, setCartItems] = useState(
    JSON.parse(localStorage.getItem("cartItems")) || []
  );

  const total = cartItems.reduce((sum, item) => sum + (item.price * (item.quantity || 1)), 0);

  const updateQuantity = (index, change) => {
    const newCart = [...cartItems];
    const currentQty = newCart[index].quantity || 1;
    const newQty = Math.max(1, Math.min(10, currentQty + change)); // Min 1, Max 10
    newCart[index].quantity = newQty;
    setCartItems(newCart);
    localStorage.setItem("cartItems", JSON.stringify(newCart));
    window.dispatchEvent(new Event("storage"));
  };

  const removeFromCart = (indexToRemove) => {
    const newCart = cartItems.filter((_, index) => index !== indexToRemove);
    setCartItems(newCart);
    localStorage.setItem("cartItems", JSON.stringify(newCart));
    window.dispatchEvent(new Event("storage")); 
  };
  
  const getImageForProduct = (name) => {
    const n = name.toLowerCase();
    if (n.includes("bat")) return "https://images.unsplash.com/photo-1589801258579-18e091f43ede?auto=format&fit=crop&q=80&w=300";
    if (n.includes("ball")) return "https://images.unsplash.com/photo-1531415074984-61c3a760f27f?auto=format&fit=crop&q=80&w=300";
    if (n.includes("glove")) return "https://images.unsplash.com/photo-1627627692349-3a369931ad6b?auto=format&fit=crop&q=80&w=300";
    if (n.includes("helmet")) return "https://images.unsplash.com/photo-1593786481097-cf281dd12e9e?auto=format&fit=crop&q=80&w=300";
    return "https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?auto=format&fit=crop&q=80&w=300";
  };

  if (cartItems.length === 0) {
    return (
      <div className="min-h-[80vh] flex flex-col items-center justify-center p-4 text-center font-outfit bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]">
        <div className="bg-white p-8 rounded-full mb-6 shadow-[0_0_40px_rgba(16,185,129,0.2)] animate-float border border-emerald-100 relative">
           <div className="absolute inset-0 bg-emerald-100 rounded-full animate-ping opacity-20"></div>
           <ShoppingBag className="w-16 h-16 text-emerald-600 relative z-10" />
        </div>
        <h2 className="text-4xl font-extrabold text-gray-900 mb-3 tracking-tight">Your Kit Bag is Light</h2>
        <p className="text-gray-500 mb-8 max-w-md text-lg leading-relaxed">The stadium is calling! Fill up your locker with premium gear and dominate the pitch.</p>
        <Link 
          to="/" 
          className="group relative inline-flex items-center justify-center gap-2 bg-gradient-to-r from-emerald-600 to-teal-600 text-white px-10 py-4 rounded-full font-bold text-lg hover:from-emerald-700 hover:to-teal-700 transition-all duration-300 shadow-xl hover:shadow-emerald-500/30 transform hover:-translate-y-1 overflow-hidden"
        >
          <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
          <ChevronLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform relative z-10" /> 
          <span className="relative z-10">Return to Pavilion</span>
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8 font-outfit pt-24 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center gap-4 mb-10 animate-fade-in-down">
           <button onClick={() => navigate(-1)} className="p-3 bg-white hover:bg-emerald-50 rounded-full transition-colors shadow-sm border border-gray-100 group">
              <ChevronLeft className="w-6 h-6 text-gray-600 group-hover:text-emerald-600 transition-colors" />
           </button>
           <div>
             <h2 className="text-3xl font-extrabold text-gray-900 flex items-center gap-3">
               Your Gear Locker
             </h2>
             <p className="text-gray-500 text-sm mt-1">Ready for dispatch</p>
           </div>
           
           <span className="ml-auto text-emerald-700 text-sm font-bold bg-emerald-100 px-4 py-2 rounded-full border border-emerald-200 shadow-sm animate-pulse-slow">
              {cartItems.length} Products
           </span>
        </div>

        <div className="lg:grid lg:grid-cols-12 lg:gap-x-12 lg:items-start">
          {/* Cart Items List */}
          <section className="col-span-12 lg:col-span-8 space-y-6">
              {cartItems.map((item, i) => (
                <div 
                  key={i} 
                  className="group bg-white rounded-3xl p-5 shadow-sm border border-gray-100 hover:shadow-[0_20px_40px_-15px_rgba(0,0,0,0.1)] hover:border-emerald-200 transition-all duration-300 flex flex-col sm:flex-row items-center gap-6 relative overflow-hidden animate-fade-in-up"
                  style={{ animationDelay: `${i * 100}ms` }}
                >
                  {/* Decorative Elements */}
                  <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-50 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                  {/* Image Container */}
                  <div className="w-full sm:w-48 h-48 flex-shrink-0 bg-gray-50 rounded-2xl p-4 relative group-hover:bg-emerald-50/50 transition-colors duration-300">
                    <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-32 h-32 rounded-full bg-white/50 blur-xl"></div>
                    </div>
                    <img 
                      src={getImageForProduct(item.name)} 
                      alt={item.name}
                      className="w-full h-full object-contain relative z-10 transform group-hover:scale-110 group-hover:rotate-3 transition-transform duration-500 drop-shadow-lg"
                    />
                  </div>

                  {/* Content */}
                  <div className="flex-1 flex flex-col justify-between h-40 w-full">
                     <div className="text-center sm:text-left">
                        <div className="flex justify-between items-start">
                           <div>
                              <p className="text-emerald-600 text-xs font-bold tracking-widest uppercase mb-1">{item.brand || "Premium Brand"}</p>
                              <Link to={`/`} className="text-xl font-black text-gray-900 hover:text-emerald-700 transition-colors line-clamp-1">{item.name}</Link>
                           </div>
                           <p className="hidden sm:block text-2xl font-black text-gray-900 tracking-tight">₹{((item.price * (item.quantity || 1))).toLocaleString()}</p>
                        </div>
                        <p className="text-gray-500 text-sm mt-2 line-clamp-2">Premium quality cricket equipment selected for top-tier performance.</p>
                     </div>
                     
                     <div className="flex items-center justify-between mt-auto pt-4 border-t border-gray-100/50">
                        <div className="flex items-center gap-2 bg-gray-50 rounded-lg p-1">
                           <button 
                             onClick={() => updateQuantity(i, -1)}
                             disabled={(item.quantity || 1) <= 1}
                             className="w-8 h-8 rounded-md bg-white text-gray-600 flex items-center justify-center shadow-sm hover:text-emerald-600 hover:bg-emerald-50 font-bold transition-all disabled:opacity-30 disabled:cursor-not-allowed"
                           >-</button>
                           <span className="w-8 text-center font-bold text-gray-700">{item.quantity || 1}</span>
                           <button 
                             onClick={() => updateQuantity(i, 1)}
                             disabled={(item.quantity || 1) >= 10}
                             className="w-8 h-8 rounded-md bg-white text-gray-600 flex items-center justify-center shadow-sm hover:text-emerald-600 hover:bg-emerald-50 font-bold transition-all disabled:opacity-30 disabled:cursor-not-allowed"
                           >+</button>
                        </div>

                        <div className="flex items-center gap-4">
                            <p className="sm:hidden text-xl font-bold text-gray-900">₹{((item.price * (item.quantity || 1))).toLocaleString()}</p>
                            <button 
                                onClick={() => removeFromCart(i)}
                                className="group/btn flex items-center gap-2 text-sm text-gray-400 hover:text-red-500 transition-colors font-medium px-3 py-2 rounded-lg hover:bg-red-50"
                            >
                               <Trash2 className="w-4 h-4 group-hover/btn:scale-110 transition-transform" />
                               <span className="hidden sm:inline">Remove</span>
                            </button>
                        </div>
                     </div>
                  </div>
                </div>
              ))}
          </section>

          {/* Order Summary */}
          <section className="col-span-12 lg:col-span-4 mt-8 lg:mt-0 animate-fade-in-left delay-300">
            <div className="bg-white rounded-3xl shadow-[0_20px_50px_-12px_rgba(0,0,0,0.1)] border border-gray-100 p-8 sticky top-24 overflow-hidden relative">
              {/* Decorative Header Gradient */}
              <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-emerald-400 via-teal-500 to-emerald-600"></div>
              
              <h2 className="text-2xl font-black text-gray-900 mb-8 flex items-center gap-2">
                 Order Summary
                 <ShieldCheck className="w-5 h-5 text-emerald-500" />
              </h2>
              
              <div className="space-y-4 mb-8">
                <div className="flex justify-between text-gray-600 font-medium">
                  <span>Subtotal</span>
                  <span className="text-gray-900">₹{total.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-gray-600 font-medium">
                  <span>Estimated Tax</span>
                  <span className="text-gray-900">₹0</span>
                </div>
                <div className="flex justify-between items-center text-gray-600 font-medium">
                  <span>Shipping</span>
                  <span className="text-xs font-bold bg-emerald-100 text-emerald-700 px-2 py-1 rounded">FREE</span>
                </div>
                
                <div className="border-t-2 border-dashed border-gray-100 my-6"></div>
                
                <div className="flex justify-between items-end">
                  <span className="text-lg font-bold text-gray-900">Total</span>
                  <div className="text-right">
                     <span className="block text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-teal-600">
                       ₹{total.toLocaleString()}
                     </span>
                     <p className="text-xs text-gray-400 mt-1">Including all taxes</p>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                 <Link 
                    to="/checkout" 
                    className="group w-full flex items-center justify-center gap-3 bg-gray-900 text-white py-5 rounded-2xl font-bold text-lg hover:bg-black transition-all shadow-xl hover:shadow-2xl hover:-translate-y-1 relative overflow-hidden"
                  >
                    <div className="absolute inset-0 bg-white/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
                    <span className="relative z-10">Checkout Securely</span>
                    <ArrowRight className="w-5 h-5 relative z-10 group-hover:translate-x-1 transition-transform" />
                 </Link>
                 
                 <div className="grid grid-cols-3 gap-3">
                    <div className="bg-gray-50 rounded-lg p-2 flex justify-center opacity-50 grayscale hover:grayscale-0 transition-all">
                       <CreditCard className="w-6 h-6" />
                    </div>
                    <div className="bg-gray-50 rounded-lg p-2 flex justify-center opacity-50 grayscale hover:grayscale-0 transition-all font-bold text-xs items-center">
                       UPI
                    </div>
                     <div className="bg-gray-50 rounded-lg p-2 flex justify-center opacity-50 grayscale hover:grayscale-0 transition-all font-bold text-xs items-center">
                       COD
                    </div>
                 </div>

                 <p className="text-xs text-center text-gray-400 flex items-center justify-center gap-1 mt-4">
                    <ShieldCheck className="w-3 h-3" /> 100% Secure Transaction
                 </p>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
export default Cart;