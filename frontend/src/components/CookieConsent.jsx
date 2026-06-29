import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShieldAlert, Check, X, Settings } from 'lucide-react';

export default function CookieConsent() {
  const [showBanner, setShowBanner] = useState(false);
  const [showModal, setShowModal] = useState(false);
  
  const [preferences, setPreferences] = useState({
    essential: true,
    analytics: false,
    marketing: false,
  });

  useEffect(() => {
    // Check if user has already saved preferences
    const saved = localStorage.getItem('cookie-preferences');
    if (!saved) {
      // Delay banner entry slightly for premium feel
      const timer = setTimeout(() => setShowBanner(true), 1500);
      return () => clearTimeout(timer);
    } else {
      try {
        setPreferences(JSON.parse(saved));
      } catch (e) {
        console.error("Failed parsing cookie preferences", e);
      }
    }
  }, []);

  useEffect(() => {
    const handleOpen = () => setShowModal(true);
    window.addEventListener('open-cookie-settings', handleOpen);
    return () => window.removeEventListener('open-cookie-settings', handleOpen);
  }, []);

  const handleAcceptAll = () => {
    const allAccepted = { essential: true, analytics: true, marketing: true };
    localStorage.setItem('cookie-preferences', JSON.stringify(allAccepted));
    setPreferences(allAccepted);
    setShowBanner(false);
    setShowModal(false);
  };

  const handleSavePreferences = () => {
    localStorage.setItem('cookie-preferences', JSON.stringify(preferences));
    setShowBanner(false);
    setShowModal(false);
  };

  return (
    <>
      {/* 1. Bottom Slide-Up Consent Banner */}
      <AnimatePresence>
        {showBanner && !showModal && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed bottom-6 left-6 right-6 md:left-auto md:max-w-md z-45 bg-white border border-slate-200 rounded-xl p-5 shadow-xl flex flex-col gap-4 text-left"
          >
            <div className="flex gap-3">
              <div className="h-10 w-10 shrink-0 bg-blue-50 text-blue-600 rounded-lg flex items-center justify-center">
                <ShieldAlert className="h-5 w-5" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-slate-900">We respect your privacy</h4>
                <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                  We use cookies to enhance your experience, analyze web traffic, and support marketing. Select "Accept All" or customize settings.
                </p>
              </div>
            </div>
            
            <div className="flex gap-2 justify-end text-xs">
              <button
                onClick={() => setShowModal(true)}
                className="px-3.5 py-2 text-slate-700 hover:text-slate-950 border border-slate-200 rounded-sm hover:bg-slate-50 font-medium transition-colors cursor-pointer flex items-center gap-1.5"
              >
                <Settings className="h-3.5 w-3.5" />
                Customize
              </button>
              <button
                onClick={handleAcceptAll}
                className="px-3.5 py-2 text-white bg-slate-900 hover:bg-slate-800 rounded-sm font-semibold transition-colors cursor-pointer"
              >
                Accept All
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 2. Preferences Detailed Settings Modal Overlay */}
      <AnimatePresence>
        {showModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/40 backdrop-blur-xs">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="bg-white border border-slate-200 rounded-2xl p-6 lg:p-8 max-w-lg w-full shadow-2xl relative text-left"
            >
              {/* Close Button */}
              <button
                onClick={() => setShowModal(false)}
                className="absolute top-4 right-4 p-1.5 text-slate-400 hover:text-slate-600 rounded-sm hover:bg-slate-50 transition-colors cursor-pointer"
                aria-label="Close modal"
              >
                <X className="h-5 w-5" />
              </button>

              <h3 className="text-xl font-bold text-slate-900 mb-2">Cookie Preferences</h3>
              <p className="text-sm text-slate-500 mb-6 leading-relaxed">
                Choose which cookies you are willing to allow. Certain features may be restricted if preference levels are disabled.
              </p>

              {/* Preference Categories */}
              <div className="space-y-4 mb-8">
                
                {/* Essential Cookies */}
                <div className="flex items-start justify-between p-4 bg-slate-50 rounded-xl border border-slate-100">
                  <div className="pr-4">
                    <h4 className="text-sm font-bold text-slate-800 flex items-center gap-1.5">
                      Strictly Necessary Cookies
                      <span className="text-[10px] bg-slate-200 text-slate-600 px-1.5 py-0.5 rounded font-normal uppercase tracking-wider">Required</span>
                    </h4>
                    <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                      Essential for accessing main page structures, secure form transmissions, and session persistence.
                    </p>
                  </div>
                  <div className="h-5 w-9 shrink-0 bg-blue-600 rounded-full p-0.5 flex items-center justify-end opacity-60">
                    <div className="h-4 w-4 bg-white rounded-full"></div>
                  </div>
                </div>

                {/* Analytics Cookies */}
                <div className="flex items-start justify-between p-4 bg-slate-50 rounded-xl border border-slate-100">
                  <div className="pr-4">
                    <h4 className="text-sm font-bold text-slate-800">Analytics & Performance</h4>
                    <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                      Helps us count page visits and analyze bounce rates to optimize design load times and user search routes.
                    </p>
                  </div>
                  <button
                    onClick={() => setPreferences({ ...preferences, analytics: !preferences.analytics })}
                    className={`h-5 w-9 shrink-0 rounded-full p-0.5 flex items-center transition-colors duration-250 cursor-pointer ${
                      preferences.analytics ? 'bg-blue-600 justify-end' : 'bg-slate-300 justify-start'
                    }`}
                  >
                    <div className="h-4 w-4 bg-white rounded-full shadow-xs"></div>
                  </button>
                </div>

                {/* Marketing Cookies */}
                <div className="flex items-start justify-between p-4 bg-slate-50 rounded-xl border border-slate-100">
                  <div className="pr-4">
                    <h4 className="text-sm font-bold text-slate-800">Marketing & Targeting</h4>
                    <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                      Allows us to deliver relevant consulting materials, target vacancy updates, and track lead referral channels.
                    </p>
                  </div>
                  <button
                    onClick={() => setPreferences({ ...preferences, marketing: !preferences.marketing })}
                    className={`h-5 w-9 shrink-0 rounded-full p-0.5 flex items-center transition-colors duration-250 cursor-pointer ${
                      preferences.marketing ? 'bg-blue-600 justify-end' : 'bg-slate-300 justify-start'
                    }`}
                  >
                    <div className="h-4 w-4 bg-white rounded-full shadow-xs"></div>
                  </button>
                </div>

              </div>

              {/* Action Buttons */}
              <div className="flex justify-end gap-3 text-sm">
                <button
                  onClick={handleAcceptAll}
                  className="px-4 py-2.5 text-slate-700 hover:text-slate-900 border border-slate-200 hover:bg-slate-50 rounded-sm font-semibold transition-colors cursor-pointer"
                >
                  Accept All
                </button>
                <button
                  onClick={handleSavePreferences}
                  className="px-4 py-2.5 text-white bg-blue-600 hover:bg-blue-700 rounded-sm font-semibold transition-colors cursor-pointer flex items-center gap-1.5"
                >
                  <Check className="h-4 w-4" />
                  Save Settings
                </button>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
