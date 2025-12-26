import { Navigate, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import { ShieldAlert, Lock, Loader2 } from "lucide-react";

function ProtectedRoute({ children }) {
  const user = JSON.parse(localStorage.getItem("user"));
  const location = useLocation();
  const [shouldRedirect, setShouldRedirect] = useState(false);

  useEffect(() => {
    if (!user) {
      // Show the "Access Restricted" animation for a brief moment before redirecting
      const timer = setTimeout(() => {
        setShouldRedirect(true);
      }, 1500);
      return () => clearTimeout(timer);
    }
  }, [user]);

  // Case 1: User is logged in -> Render content
  if (user) {
    return children;
  }

  // Case 2: Timeout finished -> Perform Redirect with "from" state
  if (shouldRedirect) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  // Case 3: User NOT logged in, waiting for redirect -> Show Premium "Access Denied" Screen
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute inset-0 z-0">
          <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-emerald-500/20 rounded-full blur-3xl animate-pulse-slow"></div>
          <div className="absolute bottom-[-10%] right-[-10%] w-96 h-96 bg-gray-900/10 rounded-full blur-3xl animate-pulse-slow animation-delay-2000"></div>
      </div>

      <div className="relative z-10 bg-white/80 backdrop-blur-md border border-white/50 p-8 rounded-3xl shadow-2xl max-w-sm w-full text-center">
         <div className="relative w-20 h-20 mx-auto mb-6 flex items-center justify-center bg-red-50 rounded-full">
            <ShieldAlert className="w-10 h-10 text-red-500 absolute animate-pulse" />
            <Lock className="w-5 h-5 text-red-500/50 absolute bottom-5 right-5" />
         </div>
         
         <h2 className="text-2xl font-black text-gray-900 mb-2 uppercase tracking-tight">Access Restricted</h2>
         <p className="text-gray-500 font-medium mb-6">
           This page is reserved for members only.
           <br/>Redirecting you to login...
         </p>

         <div className="flex justify-center">
            <Loader2 className="w-6 h-6 text-emerald-600 animate-spin" />
         </div>
      </div>
    </div>
  );
}

export default ProtectedRoute;