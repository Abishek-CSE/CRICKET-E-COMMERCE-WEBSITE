import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Package, Calendar, ChevronRight, ShoppingBag, Truck, AlertCircle, Clock, MapPin, CheckCircle, XCircle } from "lucide-react";

function Orders() {
  const [orders, setOrders] = useState([]);
  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    const allOrders = JSON.parse(localStorage.getItem("user_orders") || "[]");
    
    if (user) {
        // Filter orders for the logged-in user
        const userOrders = allOrders.filter(order => order.userEmail === user.email);
        // Sort by date descending (newest first)
        setOrders(userOrders.sort((a, b) => new Date(b.date) - new Date(a.date)));
    }
  }, []);

  if (!user) {
     return (
        <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4 font-outfit bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]">
            <div className="bg-white p-12 rounded-3xl shadow-xl text-center max-w-md w-full animate-fade-in-up border border-emerald-100">
                <div className="bg-emerald-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 animate-bounce-slow">
                    <UserCircle className="w-10 h-10 text-emerald-600" />
                </div>
                <h2 className="text-3xl font-extrabold text-gray-900 mb-2">Member Access</h2>
                <p className="text-gray-500 mb-8 leading-relaxed">
                    Please log in to view your order history and track your shipments.
                </p>
                <Link to="/login" className="block w-full bg-emerald-600 text-white px-6 py-4 rounded-xl font-bold text-lg hover:bg-emerald-700 transition-all shadow-lg hover:shadow-emerald-500/30 hover:-translate-y-1">
                    Login to Account
                </Link>
            </div>
        </div>
     );
  }

  const cancelOrder = (orderId) => {
    // Update local state
    const updatedOrders = orders.map(order => 
      order.id === orderId ? { ...order, status: "Cancelled" } : order
    );
    setOrders(updatedOrders);

    // Update localStorage
    const allOrders = JSON.parse(localStorage.getItem("user_orders") || "[]");
    const updatedAllOrders = allOrders.map(order => 
       order.id === orderId ? { ...order, status: "Cancelled" } : order
    );
    localStorage.setItem("user_orders", JSON.stringify(updatedAllOrders));
    window.dispatchEvent(new Event("storage")); // Notify other components if needed
  };

  const getStatusColor = (status) => {
    switch(status) {
        case "Delivered": return "bg-green-100 text-green-700 border-green-200";
        case "Processing": return "bg-blue-50 text-blue-700 border-blue-100";
        case "Cancelled": return "bg-red-50 text-red-700 border-red-100";
        default: return "bg-yellow-50 text-yellow-700 border-yellow-100";
    }
  };

  const getStatusIcon = (status) => {
    switch(status) {
        case "Delivered": return <CheckCircle className="w-4 h-4" />;
        case "Processing": return <Clock className="w-4 h-4" />;
        case "Cancelled": return <XCircle className="w-4 h-4" />;
        default: return <Package className="w-4 h-4" />;
    }
  };

  function UserCircle({className}) {
      return (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><circle cx="12" cy="12" r="10"/><circle cx="12" cy="10" r="3"/><path d="M7 20.662V19a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v1.662"/></svg>
      )
  }

  return (
    <div className="min-h-screen bg-gray-50/50 py-12 px-4 sm:px-6 lg:px-8 font-outfit pt-24 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]">
      <div className="max-w-5xl mx-auto">
        <div className="flex items-center justify-between mb-8 animate-fade-in-down">
            <div>
                <h1 className="text-4xl font-black text-gray-900 flex items-center gap-3">
                    Your Orders
                </h1>
                <p className="text-gray-500 mt-2">Track, return, or buy items again</p>
            </div>
            <div className="hidden sm:block">
                <span className="bg-white text-gray-600 px-4 py-2 rounded-lg border border-gray-200 text-sm font-bold shadow-sm">
                    Total Orders: {orders.length}
                </span>
            </div>
        </div>

        {orders.length === 0 ? (
            <div className="bg-white rounded-3xl shadow-xl shadow-gray-200/50 border border-gray-100 p-16 text-center animate-fade-in relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-gray-100 via-gray-200 to-gray-100"></div>
                <div className="bg-gray-50 w-28 h-28 rounded-full flex items-center justify-center mx-auto mb-6 animate-float">
                    <ShoppingBag className="w-12 h-12 text-gray-300" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">No orders placed yet</h3>
                <p className="text-gray-500 mb-8 max-w-md mx-auto leading-relaxed">It looks like the pitch is empty! Explore our premium verified collection and gear up for your next match.</p>
                <Link to="/" className="group inline-flex items-center gap-2 bg-emerald-600 text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-emerald-700 transition-all shadow-xl hover:shadow-emerald-500/30 hover:-translate-y-1">
                    Start Shopping <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
            </div>
        ) : (
            <div className="space-y-8">
                {orders.map((order, idx) => (
                    <div 
                        key={order.id} 
                        className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-[0_20px_50px_-12px_rgba(0,0,0,0.1)] hover:border-emerald-100 transition-all duration-300 animate-fade-in-up"
                        style={{ animationDelay: `${idx * 100}ms` }}
                    >
                        {/* Order Header */}
                        <div className="bg-gray-50/80 backdrop-blur-sm p-6 sm:px-8 border-b border-gray-100 flex flex-wrap gap-6 justify-between items-center">
                            <div className="flex flex-wrap gap-8 text-sm">
                                <div>
                                    <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Order Placed</p>
                                    <p className="font-bold text-gray-900 flex items-center gap-1.5 text-base">
                                        <Calendar className="w-4 h-4 text-emerald-500" />
                                        {new Date(order.date).toLocaleDateString("en-US", { year: 'numeric', month: 'long', day: 'numeric' })}
                                    </p>
                                </div>
                                <div>
                                    <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Total</p>
                                    <p className="font-extrabold text-gray-900 text-base">₹{order.total.toLocaleString()}</p>
                                </div>
                                <div className="hidden sm:block">
                                    <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Order ID</p>
                                    <p className="font-mono text-gray-500 text-base">#{order.id}</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-4">
                                <span className={`flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-bold border uppercase tracking-wide ${getStatusColor(order.status)}`}>
                                    {getStatusIcon(order.status)}
                                    {order.status}
                                </span>
                                {order.status === "Processing" && (
                                    <button 
                                        onClick={() => cancelOrder(order.id)}
                                        className="text-red-500 hover:text-red-700 text-xs font-bold hover:underline transition-colors uppercase tracking-wide border border-transparent hover:border-red-100 hover:bg-red-50 px-3 py-1.5 rounded-lg"
                                    >
                                        Cancel Order
                                    </button>
                                )}
                            </div>
                        </div>

                        {/* Order Items */}
                        <div className="p-6 sm:p-8">
                            <div className="space-y-6">
                                {order.items.map((item, index) => (
                                    <div key={index} className="flex gap-5 items-center group">
                                        <div className="w-20 h-20 bg-gray-50 rounded-xl overflow-hidden flex-shrink-0 border border-gray-100 relative">
                                            <img src={item.image} alt={item.name} className="w-full h-full object-contain p-2 mix-blend-multiply group-hover:scale-110 transition-transform duration-500" />
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <h4 className="font-bold text-gray-900 text-lg line-clamp-1 group-hover:text-emerald-700 transition-colors">{item.name}</h4>
                                            <p className="text-sm text-gray-500 mb-1 font-medium">{item.brand} • {item.category}</p>
                                            <p className="text-sm font-bold text-emerald-600">₹{item.price.toLocaleString()}</p>
                                        </div>
                                        <Link to="/" className="hidden sm:flex text-sm font-bold text-gray-400 hover:text-emerald-600 items-center gap-1 transition-colors">
                                            Buy Again <ChevronRight className="w-4 h-4" />
                                        </Link>
                                    </div>
                                ))}
                            </div>

                            {/* Tracking Timeline Mock */}
                            {order.status !== "Cancelled" && (
                                <div className="mt-8 pt-8 border-t border-gray-100">
                                    <div className="flex items-center justify-between mb-4">
                                        <div className="flex items-center gap-2 text-sm text-gray-600 font-bold">
                                            <Truck className="w-5 h-5 text-emerald-600" />
                                            Order Update
                                        </div>
                                        <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full">
                                            Arriving {new Date(new Date(order.date).setDate(new Date(order.date).getDate() + 5)).toLocaleDateString()}
                                        </span>
                                    </div>
                                    <div className="relative h-2 bg-gray-100 rounded-full overflow-hidden">
                                        <div className="absolute top-0 left-0 h-full bg-emerald-500 w-1/3 rounded-full animate-pulse"></div>
                                    </div>
                                    <div className="flex justify-between mt-2 text-xs font-bold text-gray-400 uppercase tracking-wider">
                                        <span className="text-emerald-600">Ordered</span>
                                        <span className={order.status !== "Processing" ? "text-emerald-600" : ""}>Shipped</span>
                                        <span className={order.status === "Delivered" ? "text-emerald-600" : ""}>Delivered</span>
                                    </div>
                                </div>
                            )}
                            
                            {order.status === "Cancelled" && (
                                <div className="mt-8 pt-6 border-t border-gray-100 flex items-center gap-3 text-red-600 bg-red-50/50 p-4 rounded-xl">
                                    <XCircle className="w-5 h-5" />
                                    <div>
                                        <p className="font-bold text-sm">Order Cancelled</p>
                                        <p className="text-xs text-red-500 mt-0.5">Refund has been initiated to your original payment method.</p>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                ))}
            </div>
        )}
      </div>
    </div>
  );
}

export default Orders;
