import { useEffect } from 'react';

export default function ShimmerOverlay() {
  // Prevent body scrolling when overlay is active
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, []);

  return (
    <div className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-slate-900/60 backdrop-blur-sm transition-all duration-500">
      <div className="bg-white rounded-2xl shadow-2xl p-10 flex flex-col items-center max-w-sm w-full mx-4 animate-in zoom-in-95 duration-300">
        <div className="relative w-20 h-20 mb-8">
          {/* Outer spinning ring */}
          <div className="absolute inset-0 border-4 border-slate-100 rounded-full"></div>
          <div className="absolute inset-0 border-4 border-slate-900 rounded-full border-t-transparent animate-spin"></div>
          
          {/* Inner pulse */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-8 h-8 bg-slate-900 rounded-full animate-pulse"></div>
          </div>
        </div>
        
        <h3 className="text-xl font-bold text-slate-900 mb-2">
          Uploading Data
        </h3>
        <p className="text-slate-500 text-center text-sm">
          Please wait while we securely submit your registration details...
        </p>
      </div>
    </div>
  );
}
