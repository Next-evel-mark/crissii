import { useState } from 'react';
import { Sparkles } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { generateUniqueCode } from '../lib/messages';

interface LandingPageProps {
  onMessageCreated: (code: string) => void;
}

export default function LandingPage({ onMessageCreated }: LandingPageProps) {
  const [senderName, setSenderName] = useState('');
  const [recipientName, setRecipientName] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!senderName.trim() || !recipientName.trim()) {
      setError('Please fill in both names');
      return;
    }

    setIsSubmitting(true);

    try {
      const uniqueCode = generateUniqueCode();

      const { error: insertError } = await supabase
        .from('christmas_messages')
        .insert([
          {
            sender_name: senderName.trim(),
            recipient_name: recipientName.trim(),
            unique_code: uniqueCode
          }
        ]);

      if (insertError) throw insertError;

      onMessageCreated(uniqueCode);
    } catch (err) {
      console.error('Error creating message:', err);
      setError('Failed to create message. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-950 via-green-950 to-red-950 flex items-center justify-center p-4 overflow-hidden relative">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-10 left-10 w-32 h-32 bg-pink-500 rounded-full blur-3xl opacity-30 animate-pulse"></div>
        <div className="absolute bottom-10 right-10 w-40 h-40 bg-green-500 rounded-full blur-3xl opacity-30 animate-pulse delay-75"></div>
        <div className="absolute top-1/2 left-1/4 w-36 h-36 bg-orange-500 rounded-full blur-3xl opacity-30 animate-pulse delay-150"></div>
        <div className="absolute bottom-1/4 right-1/3 w-28 h-28 bg-purple-500 rounded-full blur-3xl opacity-30 animate-pulse"></div>
      </div>

      <div className="max-w-2xl w-full relative z-10">
        <div className="text-center mb-12">
          <h1 className="text-6xl md:text-8xl font-bold mb-4 animate-pulse">
            <span className="inline-block text-transparent bg-clip-text bg-gradient-to-r from-green-400 via-red-400 to-pink-400 drop-shadow-[0_0_30px_rgba(255,105,180,0.8)]">
              MARRY
            </span>
            <br />
            <span className="inline-block text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-purple-400 to-green-400 drop-shadow-[0_0_30px_rgba(124,252,0,0.8)]">
              CHRISTMAS
            </span>
          </h1>
          <div className="flex justify-center gap-4 mt-6">
            <Sparkles className="w-8 h-8 text-yellow-400 animate-bounce" />
            <Sparkles className="w-10 h-10 text-pink-400 animate-bounce delay-75" />
            <Sparkles className="w-8 h-8 text-green-400 animate-bounce delay-150" />
          </div>
        </div>

        <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 md:p-12 shadow-2xl border border-white/20">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="senderName" className="block text-white text-lg mb-2 font-medium">
                Your Name
              </label>
              <input
                type="text"
                id="senderName"
                value={senderName}
                onChange={(e) => setSenderName(e.target.value)}
                className="w-full px-6 py-4 bg-white/20 backdrop-blur-sm border-2 border-white/30 rounded-xl text-white placeholder-white/60 focus:outline-none focus:border-pink-400 focus:ring-4 focus:ring-pink-400/30 transition-all text-lg"
                placeholder="Enter your name"
                disabled={isSubmitting}
              />
            </div>

            <div>
              <label htmlFor="recipientName" className="block text-white text-lg mb-2 font-medium">
                Friend's Name
              </label>
              <input
                type="text"
                id="recipientName"
                value={recipientName}
                onChange={(e) => setRecipientName(e.target.value)}
                className="w-full px-6 py-4 bg-white/20 backdrop-blur-sm border-2 border-white/30 rounded-xl text-white placeholder-white/60 focus:outline-none focus:border-green-400 focus:ring-4 focus:ring-green-400/30 transition-all text-lg"
                placeholder="Enter friend's name"
                disabled={isSubmitting}
              />
            </div>

            {error && (
              <div className="text-red-300 bg-red-500/20 border border-red-400/30 rounded-lg p-4 text-center">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-5 bg-gradient-to-r from-green-500 via-red-500 to-pink-500 text-white text-xl font-bold rounded-xl shadow-lg hover:shadow-2xl hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 border-2 border-white/30"
              style={{
                boxShadow: '0 0 40px rgba(255,105,180,0.5), 0 0 60px rgba(124,252,0,0.3)'
              }}
            >
              {isSubmitting ? 'Creating...' : 'Generate Christmas Message'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
