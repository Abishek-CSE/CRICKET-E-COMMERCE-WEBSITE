import { Link, useNavigate, useLocation } from "react-router-dom";
import { ShoppingCart, LogOut, User, Home, Package, ChevronDown } from "lucide-react";
import { useState, useEffect } from "react";

function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const user = JSON.parse(localStorage.getItem("user"));
  const [cart, setCart] = useState(JSON.parse(localStorage.getItem("cartItems")) || []);

  // Listen for cart updates
  useEffect(() => {
    const handleStorageChange = () => {
      setCart(JSON.parse(localStorage.getItem("cartItems")) || []);
    };

    window.addEventListener("storage", handleStorageChange);
    return () => window.removeEventListener("storage", handleStorageChange);
  }, []);

  const logout = () => {
    localStorage.removeItem("user");
    navigate("/login");
  };

  const isActive = (path) => location.pathname === path;

  return (
    <>
      {/* =======================
          DESKTOP TOP BAR 
          ======================= */}
      <nav className="fixed top-0 z-50 w-full bg-gradient-to-r from-emerald-900 via-emerald-800 to-teal-900 shadow-xl border-b border-emerald-800 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo Section (Visible on all) */}
            <div className="flex-shrink-0 flex items-center justify-center w-full md:w-auto md:justify-start">
              <Link to="/" className="flex items-center gap-2 group">
                <span className="text-2xl transform group-hover:scale-110 transition-transform duration-300 text-white">Aby</span>
                <span className="font-outfit font-bold text-xl tracking-tight text-white group-hover:text-emerald-200 transition-colors">
                  Cricket Store
                </span>
              </Link>
            </div>

            {/* Desktop Navigation Links */}
            <div className="hidden md:block">
              <div className="ml-10 flex items-baseline space-x-8">
                
                <Link to="/" className={`hover:text-emerald-300 transition-colors duration-200 font-medium ${isActive("/") ? "text-emerald-400" : "text-white"}`}>
                  Home
                </Link>

                <Link to="/cart" className="relative group p-2 text-white hover:text-emerald-300 transition-colors duration-200">
                   <div className="flex items-center gap-1">
                      <ShoppingCart className="w-5 h-5" />
                      <span className="font-medium">Cart</span>
                   </div>
                   {cart.length > 0 && (
                    <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center animate-pulse">
                      {cart.length}
                    </span>
                   )}
                </Link>

                {user ? (
                  <div className="relative group">
                    {/* Creative Profile Trigger */}
                    <button className="flex items-center gap-3 py-1.5 px-2 rounded-full bg-emerald-800/40 border border-emerald-600/50 hover:bg-emerald-700/50 hover:border-emerald-400 transition-all duration-300 group-hover:shadow-[0_0_20px_rgba(52,211,153,0.4)] ring-2 ring-transparent group-hover:ring-emerald-500/30">
                      <div className="relative">
                        <div className="w-9 h-9 rounded-full bg-gradient-to-br from-emerald-300 via-teal-400 to-emerald-500 flex items-center justify-center text-emerald-950 font-extrabold text-lg shadow-lg group-hover:scale-105 transition-transform duration-300 ring-2 ring-emerald-900/20">
                           {user.name ? user.name.charAt(0).toUpperCase() : <User className="w-5 h-5" />}
                        </div>
                        {/* Status Dot */}
                        <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-400 border-2 border-emerald-900 rounded-full animate-pulse shadow-[0_0_8px_rgba(74,222,128,0.8)]"></div>
                      </div>
                      
                      <div className="flex flex-col items-start mr-2">
                         <span className="text-[10px] uppercase tracking-wider font-bold text-emerald-400/80 leading-none mb-0.5">Welcome</span>
                         <span className="text-sm font-bold text-white leading-none max-w-[100px] truncate drop-shadow-sm">{user.name?.split(' ')[0] || "User"}</span>
                      </div>
                      <ChevronDown className="w-4 h-4 text-emerald-300/70 transition-transform duration-500 group-hover:rotate-180 group-hover:text-emerald-200" />
                    </button>

                    {/* Creative Dropdown Menu */}
                    <div className="absolute right-0 mt-3 w-72 bg-white/95 backdrop-blur-xl rounded-2xl shadow-[0_20px_50px_-12px_rgba(0,0,0,0.5)] border border-white/20 overflow-hidden opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform group-hover:translate-y-0 translate-y-4 z-50 ring-1 ring-black/5 origin-top-right">
                        {/* Decorative Top Gradient */}
                        <div className="h-2 bg-gradient-to-r from-emerald-400 via-teal-400 to-emerald-500"></div>

                        {/* Dropdown Header */}
                        <div className="px-6 py-5 bg-gradient-to-b from-emerald-50/50 to-transparent">
                          <div className="flex items-center gap-3 mb-2">
                             <div className="p-1.5 bg-emerald-100 rounded-lg">
                                <User className="w-4 h-4 text-emerald-600" />
                             </div>
                             <p className="text-xs font-bold text-emerald-600 uppercase tracking-widest">Account</p>
                          </div>
                          <p className="text-sm font-semibold text-gray-900 truncate pl-1">{user.email}</p>
                          <div className="mt-2 h-1 w-12 bg-emerald-200 rounded-full"></div>
                        </div>

                        {/* Menu Items */}
                        <div className="p-2 space-y-1">
                           <Link to="/orders" className="flex items-center gap-4 px-4 py-3 rounded-xl text-sm font-medium text-gray-700 hover:bg-gradient-to-r hover:from-emerald-50 hover:to-transparent hover:text-emerald-800 transition-all group/item">
                              <div className="p-2 bg-gray-100 rounded-lg group-hover/item:bg-emerald-200 group-hover/item:text-emerald-800 transition-colors shadow-sm">
                                <Package className="w-4 h-4 text-gray-500 group-hover/item:text-emerald-800" />
                              </div>
                              <div className="flex flex-col">
                                 <span className="font-bold">My Orders</span>
                                 <span className="text-xs text-gray-400 font-normal group-hover/item:text-emerald-600/70">Track your purchases</span>
                              </div>
                           </Link>
                           
                           <div className="my-1 border-t border-gray-100/80 mx-4"></div>

                           <button onClick={logout} className="w-full flex items-center gap-4 px-4 py-3 rounded-xl text-sm font-medium text-red-600 hover:bg-red-50/80 transition-all group/item">
                              <div className="p-2 bg-red-50 rounded-lg group-hover/item:bg-red-200 group-hover/item:text-red-700 transition-colors shadow-sm">
                                <LogOut className="w-4 h-4 text-red-500 group-hover/item:text-red-700" />
                              </div>
                              <span className="font-bold">Sign Out</span>
                           </button>
                        </div>
                        
                        {/* Footer */}
                        <div className="px-4 py-2 bg-gray-50 text-[10px] text-center text-gray-400 font-medium">
                           Aby Cricket Store Member
                        </div>
                    </div>
                  </div>
                ) : (
                  <div className="flex items-center gap-4">
                    <Link
                      to="/login"
                       className="text-white hover:text-emerald-300 font-medium hover:underline decoration-emerald-300 decoration-2 underline-offset-4 transition-all"
                    >
                      Login
                    </Link>
                    <Link
                      to="/register"
                      className="px-5 py-2 rounded-full bg-white text-emerald-900 font-bold hover:bg-emerald-100 transform hover:-translate-y-0.5 transition-all duration-200 shadow-md hover:shadow-lg"
                    >
                      Register
                    </Link>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* =======================
          MOBILE BOTTOM BAR 
          ======================= */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-gray-200 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.1)] pb-safe-area">
         <div className="flex justify-around items-center h-16 px-2">
            
            {/* Home Tab */}
            <Link to="/" className={`flex flex-col items-center justify-center w-full h-full space-y-1 ${isActive("/") ? "text-emerald-600" : "text-gray-400 hover:text-gray-600"}`}>
               <Home className={`w-6 h-6 ${isActive("/") ? "fill-emerald-100" : ""}`} />
               <span className="text-xs font-medium">Home</span>
            </Link>

            {/* Cart Tab */}
            <Link to="/cart" className={`relative flex flex-col items-center justify-center w-full h-full space-y-1 ${isActive("/cart") ? "text-emerald-600" : "text-gray-400 hover:text-gray-600"}`}>
               <div className="relative">
                  <ShoppingCart className={`w-6 h-6 ${isActive("/cart") ? "fill-emerald-100" : ""}`} />
                  {cart.length > 0 && (
                     <span className="absolute -top-2 -right-2 bg-red-500 text-white text-[10px] font-bold rounded-full h-4 w-4 flex items-center justify-center">
                        {cart.length}
                     </span>
                  )}
               </div>
               <span className="text-xs font-medium">Cart</span>
            </Link>

             {/* Account Tab (Logic: If logged in -> Logout/User, Else -> Login) */}
             {user ? (
                <button 
                  onClick={logout}
                  className="flex flex-col items-center justify-center w-full h-full space-y-1 text-gray-400 hover:text-red-500"
                >
                   <LogOut className="w-6 h-6" />
                   <span className="text-xs font-medium">Logout</span>
                </button>
             ) : (
                <Link to="/login" className={`flex flex-col items-center justify-center w-full h-full space-y-1 ${isActive("/login") ? "text-emerald-600" : "text-gray-400 hover:text-gray-600"}`}>
                   <User className={`w-6 h-6 ${isActive("/login") ? "fill-emerald-100" : ""}`} />
                   <span className="text-xs font-medium">Login</span>
                </Link>
             )}
         </div>
      </div>
      
      {/* Spacer for bottom nav content */}
      <div className="md:hidden h-16"></div>
    </>
  );
}

export default Navbar;
