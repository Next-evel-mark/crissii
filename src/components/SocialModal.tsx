import { X, Instagram, MessageCircle } from 'lucide-react';

interface SocialModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function SocialModal({ isOpen, onClose }: SocialModalProps) {
  if (!isOpen) return null;

  const handleInstagram = () => {
    window.open('https://instagram.com/next_level_mark', '_blank');
  };

  const handleWhatsApp = () => {
    window.open('https://wa.me/254110550356', '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
      <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-3xl p-8 max-w-md w-full shadow-2xl border-2 border-white/20 relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-white/60 hover:text-white transition-colors"
        >
          <X className="w-6 h-6" />
        </button>

        <h2 className="text-3xl font-bold text-white mb-2 text-center">Connect with NLT</h2>
        <p className="text-white/60 text-center mb-8">Choose your preferred platform</p>

        <div className="space-y-4">
          <button
            onClick={handleInstagram}
            className="w-full py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold rounded-xl hover:scale-105 transition-all shadow-lg flex items-center justify-center gap-3"
            style={{ boxShadow: '0 0 30px rgba(168,85,247,0.5)' }}
          >
            <Instagram className="w-6 h-6" />
            Instagram - @next_level_mark
          </button>

          <button
            onClick={handleWhatsApp}
            className="w-full py-4 bg-gradient-to-r from-green-600 to-emerald-600 text-white font-bold rounded-xl hover:scale-105 transition-all shadow-lg flex items-center justify-center gap-3"
            style={{ boxShadow: '0 0 30px rgba(34,197,94,0.5)' }}
          >
            <MessageCircle className="w-6 h-6" />
            WhatsApp - +254110550356
          </button>
        </div>

        <button
          onClick={onClose}
          className="mt-6 w-full py-3 bg-white/10 text-white font-medium rounded-xl hover:bg-white/20 transition-all border border-white/20"
        >
          Close
        </button>
      </div>
    </div>
  );
}
