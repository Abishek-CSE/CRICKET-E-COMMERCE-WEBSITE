import { ShoppingCart, Star, Check, Heart, Eye } from "lucide-react";
import { useState } from "react";

function ProductCard({ product }) {
  const [isAdded, setIsAdded] = useState(false);
  const [isLiked, setIsLiked] = useState(false);

  const addToCart = () => {
    const cart = JSON.parse(localStorage.getItem("cartItems")) || [];
    cart.push(product);
    localStorage.setItem("cartItems", JSON.stringify(cart));
    
    // Dispatch event for Navbar update
    window.dispatchEvent(new Event("storage"));
    
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 2000);
  };
  
  // Helper to get a placeholder image based on name/category (Fallback if no image prop)
  const getImage = (prod) => {
    if (prod.image) return prod.image;
    // Fallbacks just in case
    const n = prod.name.toLowerCase();
    if (n.includes("bat")) return "https://images.unsplash.com/photo-1589801258579-18e091f43ede?auto=format&fit=crop&q=80&w=400";
    if (n.includes("ball")) return "https://images.unsplash.com/photo-1531415074984-61c3a760f27f?auto=format&fit=crop&q=80&w=400";
    return "https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?auto=format&fit=crop&q=80&w=400";
  };

  return (
    <div className="group relative bg-white rounded-3xl p-3 border border-gray-100 shadow-sm hover:shadow-2xl hover:shadow-emerald-500/10 transition-all duration-500 flex flex-col h-full overflow-hidden">
      
      {/* Discount Badge (Mock) */}
      <div className="absolute top-5 left-5 z-20">
        <span className="bg-red-500 text-white text-[10px] font-bold px-2 py-1 rounded-full shadow-lg shadow-red-500/20">
          BEST SELLER
        </span>
      </div>

      {/* Action Buttons (Appears on Hover) */}
      <div className="absolute top-5 right-5 z-20 flex flex-col gap-2 translate-x-10 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-300">
          <button 
            onClick={(e) => { e.preventDefault(); setIsLiked(!isLiked); }}
            className={`w-8 h-8 rounded-full flex items-center justify-center shadow-md transition-colors ${isLiked ? "bg-red-50 text-red-500" : "bg-white text-gray-400 hover:text-red-500 hover:bg-white"}`}
          >
            <Heart className={`w-4 h-4 ${isLiked ? "fill-red-500" : ""}`}/>
          </button>
          <button className="w-8 h-8 bg-white text-gray-400 hover:text-emerald-600 rounded-full flex items-center justify-center shadow-md transition-colors">
            <Eye className="w-4 h-4"/>
          </button>
      </div>

      {/* Image Container */}
      <div className="relative aspect-[4/3] mb-4 overflow-hidden rounded-2xl bg-gray-50 group-hover:bg-emerald-50/30 transition-colors duration-500">
        <img 
          src={getImage(product)} 
          alt={product.name}
          className="w-full h-full object-contain p-4 transform group-hover:scale-110 group-hover:rotate-2 transition-transform duration-700 ease-out mix-blend-multiply"
        />
        
        {/* Brand Pill */}
        <div className="absolute bottom-3 left-3 bg-white/60 backdrop-blur-md border border-white/50 px-3 py-1 rounded-lg">
           <p className="text-xs font-bold text-gray-900 uppercase tracking-wider">{product.brand}</p>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 flex flex-col px-2 pb-2">
        <div className="flex items-center gap-1 mb-2">
           <div className="flex text-yellow-400">
             {[1,2,3,4,5].map(i => <Star key={i} className="w-3 h-3 fill-yellow-400" />)}
           </div>
           <span className="text-xs font-bold text-gray-400 ml-1">({product.rating || "4.8"})</span>
        </div>
        
        <h3 className="text-lg font-black text-gray-900 mb-1 leading-tight group-hover:text-emerald-600 transition-colors line-clamp-1">
          {product.name}
        </h3>
        <p className="text-xs text-gray-500 font-medium mb-4 line-clamp-2 leading-relaxed">
            {product.description || "Professional grade equipment designed for maximum performance and durability on the field."}
        </p>
        
        <div className="mt-auto pt-4 border-t border-dashed border-gray-100 flex items-center justify-between gap-3">
          <div className="flex flex-col">
              <span className="text-xs text-gray-400 font-bold line-through">₹{(product.price * 1.2).toLocaleString()}</span>
              <span className="text-xl font-black text-gray-900">₹{product.price.toLocaleString()}</span>
          </div>
          
          <button 
            onClick={addToCart} 
            disabled={isAdded}
            className={`
              relative overflow-hidden flex-1 max-w-[120px] h-11 rounded-xl font-bold text-sm transition-all duration-300 group/btn
              ${isAdded 
                ? "bg-emerald-100 text-emerald-700 cursor-default" 
                : "bg-gray-900 text-white hover:bg-emerald-600 hover:shadow-lg hover:shadow-emerald-500/30 hover:-translate-y-1"
              }
            `}
          >
            <div className="absolute inset-0 flex items-center justify-center gap-2">
                {isAdded ? (
                    <>
                        <Check className="w-4 h-4 animate-bounce" /> 
                        <span>Added</span>
                    </>
                ) : (
                    <>
                        <ShoppingCart className="w-4 h-4 group-hover/btn:-translate-y-full group-hover/btn:opacity-0 transition-all duration-300" />
                        <span className="group-hover/btn:-translate-y-full group-hover/btn:opacity-0 transition-all duration-300">Add</span>
                        
                        <div className="absolute inset-0 flex items-center justify-center translate-y-full opacity-0 group-hover/btn:translate-y-0 group-hover/btn:opacity-100 transition-all duration-300">
                             <span className="mr-1">Buy Now</span> <ArrowRight className="w-3 h-3" />
                        </div>
                    </>
                )}
            </div>
          </button>
        </div>
      </div>
    </div>
  );
}

// Helper icon component since we can't import ArrowRight outside
const ArrowRight = ({className}) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
)

export default ProductCard;