import { useEffect, useState, useRef } from 'react';
import { Download, Share2, Sparkles, Music, VolumeX, Home } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { getRandomMessage } from '../lib/messages';
import html2canvas from 'html2canvas';
import Footer from './Footer';

interface MessageDisplayProps {
  code: string;
  onCreateNew: () => void;
}

export default function MessageDisplay({ code, onCreateNew }: MessageDisplayProps) {
  const [message, setMessage] = useState<{
    sender: string;
    recipient: string;
    text: string;
  } | null>(null);
  const [loading, setLoading] = useState(true);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentSongIndex, setCurrentSongIndex] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const messageRef = useRef<HTMLDivElement>(null);

  const songs = [
    'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
    'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
    'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3'
  ];

  useEffect(() => {
    loadMessage();
  }, [code]);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.addEventListener('ended', handleSongEnd);
      return () => {
        audioRef.current?.removeEventListener('ended', handleSongEnd);
      };
    }
  }, [currentSongIndex]);

  const handleSongEnd = () => {
    setCurrentSongIndex((prev) => (prev + 1) % songs.length);
  };

  const loadMessage = async () => {
    try {
      const { data, error } = await supabase
        .from('christmas_messages')
        .select('*')
        .eq('unique_code', code)
        .maybeSingle();

      if (error) throw error;

      if (data) {
        setMessage({
          sender: data.sender_name,
          recipient: data.recipient_name,
          text: getRandomMessage()
        });
      }
    } catch (err) {
      console.error('Error loading message:', err);
    } finally {
      setLoading(false);
    }
  };

  const toggleMusic = () => {
    if (!audioRef.current) {
      audioRef.current = new Audio(songs[currentSongIndex]);
    }

    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play().catch(console.error);
    }
    setIsPlaying(!isPlaying);
  };

  const handleDownloadImage = async () => {
    if (!messageRef.current) return;

    try {
      const canvas = await html2canvas(messageRef.current, {
        backgroundColor: '#0f172a',
        scale: 2
      });

      const link = document.createElement('a');
      link.download = 'christmas-message.png';
      link.href = canvas.toDataURL();
      link.click();
    } catch (err) {
      console.error('Error downloading image:', err);
    }
  };

  const handleShareInstagram = async () => {
    if (!messageRef.current) return;

    try {
      const canvas = await html2canvas(messageRef.current, {
        backgroundColor: '#0f172a',
        scale: 2
      });

      canvas.toBlob((blob) => {
        if (blob) {
          const file = new File([blob], 'christmas-message.png', { type: 'image/png' });

          if (navigator.share) {
            navigator.share({
              files: [file],
              text: 'Created with ❣️ by @next_level_mark\n\nCreate your own at: ' + window.location.origin
            }).catch(console.error);
          } else {
            alert('Sharing not supported on this device. Please use the download button instead.');
          }
        }
      });
    } catch (err) {
      console.error('Error sharing to Instagram:', err);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-green-900 to-red-900 flex items-center justify-center">
        <div className="text-white text-2xl animate-pulse">Loading your Christmas message...</div>
      </div>
    );
  }

  if (!message) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-green-900 to-red-900 flex items-center justify-center p-4">
        <div className="text-center">
          <p className="text-white text-2xl mb-8">Message not found</p>
          <button
            onClick={onCreateNew}
            className="px-8 py-4 bg-gradient-to-r from-green-500 to-red-500 text-white font-bold rounded-xl hover:scale-105 transition-all"
          >
            Create Your Own Message
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-green-900 to-red-900 relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-2 h-2 rounded-full animate-pulse"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              backgroundColor: ['#60a5fa', '#ef4444', '#a855f7', '#22c55e', '#eab308', '#8b5cf6', '#ffffff'][i % 7],
              boxShadow: `0 0 20px currentColor`,
              animationDelay: `${Math.random() * 2}s`,
              animationDuration: `${2 + Math.random() * 2}s`
            }}
          />
        ))}

        <ChristmasTree position="left-10 bottom-0" delay={0} />
        <ChristmasTree position="right-10 bottom-0" delay={1} />
        <ChristmasTree position="left-1/4 bottom-0 hidden md:block" delay={0.5} />
        <ChristmasTree position="right-1/4 bottom-0 hidden md:block" delay={1.5} />
      </div>

      <div className="relative z-10 min-h-screen flex flex-col">
        <div className="flex-1 flex items-center justify-center p-4 py-20">
          <div className="max-w-3xl w-full">
            <div ref={messageRef} className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 md:p-16 shadow-2xl border-4 border-white/30 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-red-500/10 via-green-500/10 to-purple-500/10"></div>

              <div className="relative z-10">
                <div className="text-center mb-8">
                  <h1 className="text-4xl md:text-6xl font-bold mb-4 animate-pulse">
                    <span className="inline-block text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-red-400 to-pink-400" style={{ textShadow: '0 0 30px rgba(255,215,0,0.8)' }}>
                      Merry Christmas
                    </span>
                  </h1>
                  <div className="flex justify-center gap-3 mb-6">
                    <Sparkles className="w-8 h-8 text-yellow-400 animate-bounce" />
                    <Sparkles className="w-10 h-10 text-pink-400 animate-bounce delay-75" />
                    <Sparkles className="w-8 h-8 text-green-400 animate-bounce delay-150" />
                  </div>
                  <p className="text-2xl md:text-3xl text-white font-semibold mb-2">
                    Dear <span className="text-green-400">{message.recipient}</span>,
                  </p>
                </div>

                <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-6 md:p-8 mb-8 border-2 border-white/30">
                  <p className="text-white text-lg md:text-xl leading-relaxed text-center font-medium">
                    {message.text}
                  </p>
                </div>

                <div className="text-center">
                  <p className="text-xl md:text-2xl text-white font-semibold">
                    From: <span className="text-pink-400">{message.sender}</span>
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-4 justify-center">
              <button
                onClick={toggleMusic}
                className="px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-bold rounded-xl hover:scale-105 transition-all shadow-lg flex items-center gap-2"
                style={{ boxShadow: '0 0 20px rgba(168,85,247,0.5)' }}
              >
                {isPlaying ? <VolumeX className="w-5 h-5" /> : <Music className="w-5 h-5" />}
                {isPlaying ? 'Pause Music' : 'Play Music'}
              </button>

              <button
                onClick={handleDownloadImage}
                className="px-6 py-3 bg-gradient-to-r from-blue-500 to-cyan-500 text-white font-bold rounded-xl hover:scale-105 transition-all shadow-lg flex items-center gap-2"
                style={{ boxShadow: '0 0 20px rgba(59,130,246,0.5)' }}
              >
                <Download className="w-5 h-5" />
                Save Image
              </button>

              <button
                onClick={handleShareInstagram}
                className="px-6 py-3 bg-gradient-to-r from-orange-500 to-red-500 text-white font-bold rounded-xl hover:scale-105 transition-all shadow-lg flex items-center gap-2"
                style={{ boxShadow: '0 0 20px rgba(249,115,22,0.5)' }}
              >
                <Share2 className="w-5 h-5" />
                Share to Story
              </button>

              <button
                onClick={onCreateNew}
                className="px-6 py-3 bg-gradient-to-r from-green-500 to-emerald-500 text-white font-bold rounded-xl hover:scale-105 transition-all shadow-lg flex items-center gap-2"
                style={{ boxShadow: '0 0 20px rgba(34,197,94,0.5)' }}
              >
                <Home className="w-5 h-5" />
                Create Your Own
              </button>
            </div>
          </div>
        </div>

        <Footer />
      </div>
    </div>
  );
}

function ChristmasTree({ position, delay }: { position: string; delay: number }) {
  const lights = [
    { color: '#60a5fa', top: '20%', left: '30%' },
    { color: '#ef4444', top: '30%', left: '60%' },
    { color: '#a855f7', top: '40%', left: '25%' },
    { color: '#22c55e', top: '50%', left: '70%' },
    { color: '#eab308', top: '60%', left: '35%' },
    { color: '#8b5cf6', top: '70%', left: '55%' },
    { color: '#ffffff', top: '80%', left: '40%' },
  ];

  return (
    <div className={`absolute ${position} w-32 h-48 md:w-48 md:h-64`}>
      <div className="relative w-full h-full">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-0 h-0 border-l-[40px] border-r-[40px] md:border-l-[60px] md:border-r-[60px] border-b-[80px] md:border-b-[120px] border-l-transparent border-r-transparent border-b-green-700"></div>
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-8 h-12 md:w-12 md:h-16 bg-amber-800"></div>

        {lights.map((light, i) => (
          <div
            key={i}
            className="absolute w-3 h-3 rounded-full animate-pulse"
            style={{
              backgroundColor: light.color,
              top: light.top,
              left: light.left,
              boxShadow: `0 0 15px ${light.color}`,
              animationDelay: `${delay + i * 0.2}s`
            }}
          />
        ))}
      </div>
    </div>
  );
}
