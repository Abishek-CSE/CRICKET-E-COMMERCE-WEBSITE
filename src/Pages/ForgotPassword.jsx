import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Mail, Lock, ArrowRight, Loader2, KeyRound, ChevronLeft, CheckCircle, AlertCircle, ShieldCheck } from "lucide-react";

function ForgotPassword() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1); // 1: Email, 2: New Password
  const [email, setEmail] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleVerifyEmail = (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    setTimeout(() => {
        const users = JSON.parse(localStorage.getItem("user_db") || "[]");
        const userExists = users.some(u => u.email === email);

        if (userExists) {
            setStep(2);
        } else {
            setError("No account found with this email address.");
        }
        setIsLoading(false);
    }, 1200);
  };

  const handleResetPassword = (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    setTimeout(() => {
        const users = JSON.parse(localStorage.getItem("user_db") || "[]");
        const userIndex = users.findIndex(u => u.email === email);

        if (userIndex !== -1) {
            // Update password
            users[userIndex].password = newPassword;
            localStorage.setItem("user_db", JSON.stringify(users));
            
            setSuccess("Password reset successfully! Redirecting...");
            setTimeout(() => {
                navigate("/login");
            }, 2500);
        } else {
            setError("Something went wrong. Please try again.");
            setIsLoading(false);
        }
    }, 1500);
  };

  // Custom Input Component
  const InputGroup = ({ icon: Icon, type, placeholder, value, onChange, disabled }) => (
    <div className="relative group">
        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <Icon className="h-5 w-5 text-gray-400 group-focus-within:text-emerald-500 transition-colors duration-300" />
        </div>
        <input 
            type={type} 
            value={value}
            onChange={onChange}
            placeholder={placeholder}
            className="w-full bg-gray-50 border border-gray-200 rounded-xl pl-12 pr-4 py-4 focus:bg-white focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 outline-none transition-all duration-300 font-medium text-gray-900 placeholder:text-gray-400 disabled:opacity-60 disabled:cursor-not-allowed"
            required
            disabled={disabled}
        />
    </div>
  );

  return (
    <div className="min-h-screen flex font-outfit">
      {/* Left Side - Image Section (Hidden on Mobile) */}
      <div className="hidden lg:flex lg:w-1/2 relative bg-gray-900 overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center transition-transform duration-[10s] hover:scale-105"
          style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?auto=format&fit=crop&q=80")' }}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-emerald-900/90 via-emerald-800/80 to-gray-900/90 mix-blend-multiply"></div>
        </div>
        
        {/* Decorative Circles */}
        <div className="absolute top-20 left-20 w-32 h-32 bg-emerald-400/20 rounded-full blur-3xl animate-pulse-slow"></div>
        <div className="absolute bottom-20 right-20 w-40 h-40 bg-teal-400/20 rounded-full blur-3xl animate-pulse-slow delay-700"></div>

        <div className="relative z-10 p-16 flex flex-col justify-between h-full text-white">
          <div className="flex items-center gap-2">
             <div className="h-8 w-1 bg-emerald-400 rounded-full"></div>
             <span className="text-2xl font-bold tracking-tight">Aby Cricket Store</span>
          </div>
          
          <div>
            <h1 className="text-5xl font-black mb-6 leading-tight drop-shadow-lg">
              Secure Your <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-300">Legacy</span>
            </h1>
            <p className="text-xl text-emerald-100/80 max-w-lg leading-relaxed">
              Don't let a forgotten password keep you from the pitch. Recover your account and get back in the game.
            </p>
          </div>

          <div className="flex items-center gap-4 text-emerald-200/60 text-sm font-medium">
             <span className="flex items-center gap-2"><ShieldCheck className="w-4 h-4" /> Secure Recovery</span>
             <span>•</span>
             <span>Instant Access</span>
          </div>
        </div>
      </div>

      {/* Right Side - Form Section */}
      <div className="w-full lg:w-1/2 bg-white flex items-center justify-center p-8 relative">
        {/* Background Pattern */}
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-30"></div>
        
        <div className="max-w-md w-full relative z-10">
            <button 
                onClick={() => navigate("/login")} 
                className="group mb-8 flex items-center text-gray-500 hover:text-emerald-700 transition-colors text-sm font-bold bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full border border-gray-100 hover:border-emerald-200 shadow-sm w-fit"
            >
                <ChevronLeft className="w-4 h-4 mr-1 group-hover:-translate-x-1 transition-transform" /> Back to Login
            </button>

           <div className="mb-10 text-center lg:text-left animate-fade-in-up">
              <div className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl mb-6 shadow-lg shadow-emerald-900/10 transform rotate-3 transition-all duration-500 ${success ? "bg-green-100 text-green-600 scale-110 rotate-0" : "bg-emerald-50 text-emerald-600"}`}>
                 {success ? <CheckCircle className="w-8 h-8" /> : <KeyRound className="w-8 h-8" />}
              </div>
              <h2 className="text-3xl font-extrabold text-gray-900 mb-2 tracking-tight">
                {success ? "All Set!" : (step === 1 ? "Forgot Password?" : "Reset Password")}
              </h2>
              <p className="text-gray-500 text-lg">
                {success 
                    ? "Your password has been securely updated." 
                    : (step === 1 ? "Enter your email to verify your identity" : "Create a strong new password")}
              </p>
           </div>

           <div className={`transition-all duration-300 ${error ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4 pointer-events-none absolute'}`}>
             {error && (
                <div className="mb-6 p-4 bg-red-50 border border-red-100 rounded-xl flex items-start gap-3 text-red-700">
                    <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
                    <p className="text-sm font-medium">{error}</p>
                </div>
             )}
           </div>

           {/* Progress Bar (Hidden on Success) */}
           {!success && (
             <div className="flex gap-2 mb-8">
                <div className={`h-1.5 flex-1 rounded-full transition-all duration-500 ${step >= 1 ? "bg-emerald-500" : "bg-gray-100"}`}></div>
                <div className={`h-1.5 flex-1 rounded-full transition-all duration-500 ${step >= 2 ? "bg-emerald-500" : "bg-gray-100"}`}></div>
             </div>
           )}

            {step === 1 ? (
                <form onSubmit={handleVerifyEmail} className="space-y-6 animate-fade-in">
                    <div className="space-y-2">
                        <label className="text-xs font-bold text-gray-500 uppercase tracking-wider ml-1">Email Address</label>
                        <InputGroup 
                            icon={Mail}
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="name@example.com"
                            disabled={isLoading}
                        />
                    </div>

                    <button 
                        type="submit" 
                        disabled={isLoading}
                        className="w-full bg-emerald-600 hover:bg-emerald-700 disabled:bg-emerald-400 text-white font-bold py-4 px-6 rounded-xl transition-all duration-200 flex items-center justify-center gap-2 shadow-xl hover:shadow-2xl hover:-translate-y-1"
                    >
                        {isLoading ? (
                            <>
                                <Loader2 className="w-5 h-5 animate-spin" />
                                Verifying...
                            </>
                        ) : (
                            <>
                                Verify Email <ArrowRight className="w-5 h-5" />
                            </>
                        )}
                    </button>
                </form>
            ) : !success && (
                <form onSubmit={handleResetPassword} className="space-y-6 animate-fade-in-right">
                    <div className="space-y-4">
                         <div className="p-4 bg-emerald-50/50 rounded-xl border border-emerald-100/50 flex items-center gap-3">
                            <div className="w-8 h-8 rounded-full bg-emerald-100 flex items-center justify-center flex-shrink-0">
                                <Mail className="w-4 h-4 text-emerald-600" />
                            </div>
                            <div className="overflow-hidden">
                                <p className="text-xs text-gray-500 uppercase tracking-wide font-bold">Reseting for</p>
                                <p className="text-gray-900 font-bold truncate">{email}</p>
                            </div>
                            <button type="button" onClick={() => setStep(1)} className="ml-auto text-xs font-bold text-emerald-600 hover:text-emerald-800">Change</button>
                        </div>

                        <div className="space-y-2">
                             <label className="text-xs font-bold text-gray-500 uppercase tracking-wider ml-1">New Password</label>
                             <InputGroup 
                                icon={Lock}
                                type="password"
                                value={newPassword}
                                onChange={(e) => setNewPassword(e.target.value)}
                                placeholder="••••••••"
                                disabled={isLoading}
                             />
                        </div>
                    </div>

                    <button 
                        type="submit" 
                        disabled={isLoading}
                        className="w-full bg-emerald-600 hover:bg-emerald-700 disabled:bg-emerald-400 text-white font-bold py-4 px-6 rounded-xl transition-all duration-200 flex items-center justify-center gap-2 shadow-xl hover:shadow-2xl hover:-translate-y-1"
                    >
                        {isLoading ? (
                            <>
                                <Loader2 className="w-5 h-5 animate-spin" />
                                Updating...
                            </>
                        ) : (
                            <>
                                Reset Password <ArrowRight className="w-5 h-5" />
                            </>
                        )}
                    </button>
                </form>
            )}

            {success && (
                <div className="space-y-6 animate-fade-in-up">
                    <div className="p-4 bg-green-50 rounded-xl border border-green-100 text-green-800 text-center font-medium">
                        Your password has been reset successfully. You will be redirected to the login page momentarily.
                    </div>
                </div>
            )}
        </div>
      </div>
    </div>
  );
}

export default ForgotPassword;
