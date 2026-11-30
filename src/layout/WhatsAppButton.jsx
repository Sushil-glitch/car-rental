import { useState, useRef, useEffect } from 'react';
import { FaWhatsapp } from 'react-icons/fa';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Send } from 'lucide-react';
import { useData } from '../context/DataContext';

export default function WhatsAppButton() {
  const { businessInfo } = useData();
  const [open, setOpen] = useState(false);
  const containerRef = useRef(null);
  const message = encodeURIComponent(`Hi ${businessInfo.companyName}! I'd like to enquire about a car rental booking.`);

  useEffect(() => {
    function handleClickOutside(event) {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div ref={containerRef} className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 flex flex-col items-end max-w-[calc(100vw-2rem)]">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 15, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 15, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="mb-3 w-64 sm:w-72 rounded-2xl bg-white p-3.5 sm:p-4 shadow-2xl border border-slate-100 dark:bg-slate-900 dark:border-slate-800"
          >
            <div className="flex items-center justify-between border-b pb-2.5 dark:border-slate-800">
              <div className="flex items-center gap-2">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#25D366] text-white">
                  <FaWhatsapp size={16} />
                </span>
                <div>
                  <h4 className="text-xs font-bold text-darkText dark:text-white">Chat with MetroDrive</h4>
                  <p className="text-[10px] text-slate-500">24x7 Customer Support</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="text-slate-400 hover:text-darkText dark:hover:text-white"
                aria-label="Close"
              >
                <X size={16} />
              </button>
            </div>

            <div className="mt-3 space-y-2">
              <a
                href={`https://wa.me/${businessInfo.whatsapp}?text=${message}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-xl bg-slate-50 p-2.5 text-xs font-semibold text-slate-800 hover:bg-[#25D366] hover:text-white transition-all dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-[#25D366]"
              >
                <div className="flex items-center gap-2">
                  <FaWhatsapp size={16} className="text-[#25D366] group-hover:text-white" />
                  <span>{businessInfo.phone}</span>
                </div>
                <Send size={12} />
              </a>

              <a
                href={`https://wa.me/${businessInfo.whatsappSecondary}?text=${message}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-xl bg-slate-50 p-2.5 text-xs font-semibold text-slate-800 hover:bg-[#25D366] hover:text-white transition-all dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-[#25D366]"
              >
                <div className="flex items-center gap-2">
                  <FaWhatsapp size={16} className="text-[#25D366] group-hover:text-white" />
                  <span>{businessInfo.phoneSecondary}</span>
                </div>
                <Send size={12} />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-label="Chat with us on WhatsApp"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.8, type: 'spring', stiffness: 200, damping: 14 }}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        className="relative flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lift"
      >
        {open ? <X size={22} className="sm:w-6 sm:h-6" /> : <FaWhatsapp size={24} className="sm:w-7 sm:h-7" />}
        {!open && (
          <span className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-20" aria-hidden="true" />
        )}
      </motion.button>
    </div>
  );
}
