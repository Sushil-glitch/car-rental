import { useState, useRef, useEffect } from 'react';
import { FaWhatsapp } from 'react-icons/fa';
import { X, Send } from 'lucide-react';
import { useData } from '../context/DataContext';

export default function WhatsAppButton() {
  const { businessInfo } = useData();
  const [open, setOpen] = useState(false);
  const containerRef = useRef(null);
  const message = encodeURIComponent(`Hi ${businessInfo.companyName}! I'd like to enquire about a taxi booking.`);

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
    <div ref={containerRef} className="hidden md:flex fixed bottom-6 right-6 z-40 flex-col items-end">
      {open && (
        <div className="mb-3 w-72 rounded-2xl bg-white p-4 shadow-2xl border border-borderClr dark:bg-[#1A1C20] dark:border-slate-800">
          <div className="flex items-center justify-between border-b border-borderClr dark:border-slate-800 pb-2.5">
            <div className="flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#25D366] text-white">
                <FaWhatsapp size={16} />
              </span>
              <div>
                <h4 className="text-xs font-bold text-darkText dark:text-white">WhatsApp {businessInfo.companyName}</h4>
                <p className="text-[11px] text-gray">Quick cab dispatch</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="text-gray hover:text-darkText dark:hover:text-white"
              aria-label="Close WhatsApp menu"
            >
              <X size={16} />
            </button>
          </div>

          <div className="mt-3 space-y-2">
            <a
              href={`https://wa.me/${businessInfo.whatsapp}?text=${message}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between rounded-xl bg-bgLight p-2.5 text-xs font-semibold text-darkText hover:bg-primary transition-colors dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-primary dark:hover:text-darkText"
            >
              <span className="flex items-center gap-2">
                <FaWhatsapp size={15} className="text-[#1E8E3E]" />
                {businessInfo.phone}
              </span>
              <Send size={12} />
            </a>

            <a
              href={`https://wa.me/${businessInfo.whatsappSecondary}?text=${message}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between rounded-xl bg-bgLight p-2.5 text-xs font-semibold text-darkText hover:bg-primary transition-colors dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-primary dark:hover:text-darkText"
            >
              <span className="flex items-center gap-2">
                <FaWhatsapp size={15} className="text-[#1E8E3E]" />
                {businessInfo.phoneSecondary}
              </span>
              <Send size={12} />
            </a>
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-label="Chat with us on WhatsApp"
        className="flex h-13 w-13 p-3.5 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lift hover:scale-105 transition-transform"
      >
        {open ? <X size={22} /> : <FaWhatsapp size={24} />}
      </button>
    </div>
  );
}
