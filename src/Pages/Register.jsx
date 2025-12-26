import { useNavigate, Link } from "react-router-dom";
import { User, Mail, Lock, UserPlus, ArrowRight, Trophy, Star, Shield, Zap } from "lucide-react";
import { useState } from "react";

function Register() {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: ""
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleRegister = (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");
    
    const { name, email, password } = formData;

    setTimeout(() => {
      const users = JSON.parse(localStorage.getItem("user_db") || "[]");
      
      if (users.find(u => u.email === email)) {
        setError("User already exists with this email!");
        setIsLoading(false);
        return;
      }

      users.push({ name, email, password });
      localStorage.setItem("user_db", JSON.stringify(users));
      
      setIsLoading(false);
      navigate("/login");
    }, 1000);
  };

  return (
    <div className="min-h-screen flex font-outfit relative overflow-hidden">
      {/* Left Side - Hero Section */}
      <div className="hidden lg:flex lg:w-1/2 relative bg-[#022c22] overflow-hidden">
        {/* Animated Background Mesh */}
        <div className="absolute inset-0 z-0 opacity-20">
          <div className="absolute top-[-20%] right-[-10%] w-[800px] h-[800px] bg-emerald-500 rounded-full blur-[120px] animate-pulse-slow"></div>
          <div className="absolute bottom-[-20%] left-[-10%] w-[600px] h-[600px] bg-teal-500 rounded-full blur-[100px] animate-pulse-slow delay-1000"></div>
          <div className="absolute top-[40%] left-[20%] w-[300px] h-[300px] bg-emerald-300 rounded-full blur-[80px] opacity-50 animate-bounce-slow"></div>
        </div>

        {/* Texture Overlay */}
        <div className="absolute inset-0 z-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] mix-blend-overlay"></div>

        <div className="relative z-10 p-16 flex flex-col justify-center text-white">
          <div className="space-y-8">
            {/* Logo */}
            <div className="flex items-center gap-3">
              <div className="p-3 bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl shadow-xl">
                <Trophy className="w-8 h-8 text-emerald-400" />
              </div>
              <div>
                <h1 className="text-2xl font-black">Join the Elite</h1>
                <p className="text-sm text-emerald-300">Cricket Store</p>
              </div>
            </div>

            {/* Main Heading */}
            <div>
              <h2 className="text-6xl font-black leading-tight mb-6">
                Start Your<br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-200 to-emerald-400 bg-300% animate-gradient-x">
                  Cricket Legacy
                </span>
              </h2>
              <p className="text-xl text-gray-300 leading-relaxed max-w-lg border-l-4 border-emerald-500 pl-6">
                Join <span className="font-black text-emerald-300">10,000+</span> cricketers finding their perfect gear. Unlock exclusive deals and premium brands.
              </p>
            </div>

            {/* Feature Badges */}
            <div className="flex flex-wrap gap-3">
              <div className="flex items-center gap-2 px-4 py-2 bg-white/5 backdrop-blur-md border border-white/10 rounded-full shadow-xl">
                <Shield className="w-5 h-5 text-emerald-400" />
                <span className="font-semibold">Official Retailer</span>
              </div>
              <div className="flex items-center gap-2 px-4 py-2 bg-white/5 backdrop-blur-md border border-white/10 rounded-full shadow-xl">
                <Star className="w-5 h-5 text-yellow-400" />
                <span className="font-semibold">Trusted by Pros</span>
              </div>
              <div className="flex items-center gap-2 px-4 py-2 bg-white/5 backdrop-blur-md border border-white/10 rounded-full shadow-xl">
                <Zap className="w-5 h-5 text-emerald-400" />
                <span className="font-semibold">Fast Delivery</span>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 pt-6 border-t border-white/20">
              <div>
                <div className="text-3xl font-black text-emerald-300">500+</div>
                <div className="text-sm text-emerald-100">Products</div>
              </div>
              <div>
                <div className="text-3xl font-black text-teal-300">10K+</div>
                <div className="text-sm text-teal-100">Members</div>
              </div>
              <div>
                <div className="text-3xl font-black text-emerald-300">4.9★</div>
                <div className="text-sm text-emerald-100">Rating</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Right Side - Form Section */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 bg-gray-50 relative">
        {/* Decorative Elements */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-100/50 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-teal-100/50 rounded-full blur-3xl"></div>

        <div className="w-full max-w-md relative z-10">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-500 text-white mb-4 shadow-xl shadow-emerald-500/30">
              <UserPlus className="w-8 h-8" />
            </div>
            <h2 className="text-4xl font-black text-gray-900 mb-2">Create Account</h2>
            <p className="text-gray-600">Join us to access premium cricket gear</p>
          </div>

          {/* Error Message */}
          {error && (
            <div className="mb-6 p-4 rounded-xl bg-red-50 border-2 border-red-200 text-red-700 text-sm font-semibold animate-shake">
              {error}
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleRegister} className="space-y-5">
            {/* Name Field */}
            <div className="space-y-2">
              <label htmlFor="name" className="block text-sm font-bold text-gray-700 ml-1">
                Full Name
              </label>
              <div className="relative group">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-emerald-500 transition-colors z-10" />
                <input
                  id="name"
                  name="name"
                  type="text"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Virat Kholi"
                  className="w-full pl-12 pr-4 py-4 bg-white border-2 border-gray-200 rounded-xl focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/20 outline-none transition-all font-medium text-gray-900 placeholder:text-gray-400"
                  required
                  disabled={isLoading}
                />
              </div>
            </div>

            {/* Email Field */}
            <div className="space-y-2">
              <label htmlFor="email" className="block text-sm font-bold text-gray-700 ml-1">
                Email Address
              </label>
              <div className="relative group">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-emerald-500 transition-colors z-10" />
                <input
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="viratkholi@email.com"
                  className="w-full pl-12 pr-4 py-4 bg-white border-2 border-gray-200 rounded-xl focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/20 outline-none transition-all font-medium text-gray-900 placeholder:text-gray-400"
                  required
                  disabled={isLoading}
                />
              </div>
            </div>

            {/* Password Field */}
            <div className="space-y-2">
              <label htmlFor="password" className="block text-sm font-bold text-gray-700 ml-1">
                Password
              </label>
              <div className="relative group">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-emerald-500 transition-colors z-10" />
                <input
                  id="password"
                  name="password"
                  type="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Create a strong password"
                  className="w-full pl-12 pr-4 py-4 bg-white border-2 border-gray-200 rounded-xl focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/20 outline-none transition-all font-medium text-gray-900 placeholder:text-gray-400"
                  required
                  disabled={isLoading}
                />
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 disabled:from-emerald-400 disabled:to-teal-400 text-white font-bold py-4 px-6 rounded-xl transition-all duration-300 flex items-center justify-center gap-2 shadow-xl shadow-emerald-500/30 hover:shadow-2xl hover:shadow-emerald-500/40 hover:-translate-y-0.5 mt-6 group"
            >
              {isLoading ? (
                <>
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                  <span>Creating Account...</span>
                </>
              ) : (
                <>
                  <span>Join the Team</span>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </button>
          </form>

          {/* Login Link */}
          <div className="mt-8 text-center">
            <p className="text-gray-600 font-medium">
              Already have an account?{" "}
              <Link to="/login" className="text-emerald-600 font-bold hover:text-emerald-700 hover:underline">
                Sign in here
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Register;