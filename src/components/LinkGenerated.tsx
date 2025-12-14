import { useState } from 'react';
import { Copy, Check, Sparkles } from 'lucide-react';

interface LinkGeneratedProps {
  code: string;
  onCreateNew: () => void;
}

export default function LinkGenerated({ code, onCreateNew }: LinkGeneratedProps) {
  const [copied, setCopied] = useState(false);
  const link = `${window.location.origin}?message=${code}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(link);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-950 via-green-950 to-red-950 flex items-center justify-center p-4 overflow-hidden relative">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-10 left-10 w-32 h-32 bg-pink-500 rounded-full blur-3xl opacity-30 animate-pulse"></div>
        <div className="absolute bottom-10 right-10 w-40 h-40 bg-green-500 rounded-full blur-3xl opacity-30 animate-pulse delay-75"></div>
        <div className="absolute top-1/2 left-1/4 w-36 h-36 bg-orange-500 rounded-full blur-3xl opacity-30 animate-pulse delay-150"></div>
      </div>

      <div className="max-w-2xl w-full relative z-10">
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <Sparkles className="w-16 h-16 text-yellow-400 animate-bounce" />
          </div>
          <h1 className="text-4xl md:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-green-400 via-pink-400 to-orange-400 mb-4">
            Link Generated!
          </h1>
          <p className="text-white/80 text-lg">Share this magical Christmas message with your friend!</p>
        </div>

        <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 md:p-12 shadow-2xl border border-white/20 space-y-6">
          <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4 border border-white/30">
            <p className="text-white/60 text-sm mb-2">Your Christmas Message Link:</p>
            <p className="text-white break-all text-sm md:text-base">{link}</p>
          </div>

          <button
            onClick={handleCopy}
            className="w-full py-4 bg-gradient-to-r from-green-500 to-emerald-500 text-white text-lg font-bold rounded-xl shadow-lg hover:shadow-2xl hover:scale-105 transition-all duration-300 border-2 border-white/30 flex items-center justify-center gap-3"
            style={{
              boxShadow: '0 0 30px rgba(124,252,0,0.5)'
            }}
          >
            {copied ? (
              <>
                <Check className="w-5 h-5" />
                Copied!
              </>
            ) : (
              <>
                <Copy className="w-5 h-5" />
                Copy Link
              </>
            )}
          </button>

          <button
            onClick={onCreateNew}
            className="w-full py-4 bg-gradient-to-r from-orange-500 to-pink-500 text-white text-lg font-bold rounded-xl shadow-lg hover:shadow-2xl hover:scale-105 transition-all duration-300 border-2 border-white/30"
            style={{
              boxShadow: '0 0 30px rgba(255,105,180,0.5)'
            }}
          >
            Create Another Message
          </button>
        </div>
      </div>
    </div>
  );
}
