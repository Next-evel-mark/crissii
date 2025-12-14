import { useState } from 'react';
import { Heart } from 'lucide-react';
import SocialModal from './SocialModal';

export default function Footer() {
  const [showModal, setShowModal] = useState(false);

  return (
    <>
      <footer className="relative z-10 py-6 text-center">
        <p className="text-white text-lg font-medium">
          Made with <Heart className="inline w-5 h-5 text-red-500 fill-red-500 animate-pulse" /> by{' '}
          <button
            onClick={() => setShowModal(true)}
            className="text-pink-400 hover:text-pink-300 underline font-bold transition-colors"
          >
            NLT
          </button>{' '}
          and{' '}
          <span className="text-green-400 font-bold">Sharlette</span>
        </p>
      </footer>

      <SocialModal isOpen={showModal} onClose={() => setShowModal(false)} />
    </>
  );
}
