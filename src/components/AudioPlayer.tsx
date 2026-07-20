import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Volume2, VolumeX } from 'lucide-react';

export function AudioPlayer({ autoPlay = false }: { autoPlay?: boolean }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const gainNodeRef = useRef<GainNode | null>(null);

  // PLACEHOLDER: Replace this URL with your custom song URL
  // Example: "/music/story_bg.mp3" or an external link
  const AUDIO_SOURCE = "https://assets.mixkit.co/music/preview/mixkit-beautiful-dream-493.mp3"; 

  const playPromiseRef = useRef<Promise<void> | null>(null);

  const initAudio = () => {
    if (audioRef.current) return;

    const audio = new Audio(AUDIO_SOURCE);
    audio.loop = true;
    audio.volume = 0; 
    audio.crossOrigin = "anonymous";
    audioRef.current = audio;

    const AudioContextClass = (window.AudioContext || (window as any).webkitAudioContext);
    const ctx = new AudioContextClass();
    audioContextRef.current = ctx;

    const source = ctx.createMediaElementSource(audio);
    const gainNode = ctx.createGain();
    gainNodeRef.current = gainNode;

    gainNode.gain.setValueAtTime(0, ctx.currentTime);
    
    source.connect(gainNode);
    gainNode.connect(ctx.destination);
  };

  const startAudio = async () => {
    initAudio();
    if (!audioRef.current || !audioContextRef.current || !gainNodeRef.current) return;

    try {
      if (audioContextRef.current.state === 'suspended') {
        await audioContextRef.current.resume();
      }

      // Store play promise to handle interruptions
      const playPromise = audioRef.current.play();
      playPromiseRef.current = playPromise;
      
      await playPromise;
      
      setIsPlaying(true);

      const ctx = audioContextRef.current;
      gainNodeRef.current.gain.cancelScheduledValues(ctx.currentTime);
      gainNodeRef.current.gain.setValueAtTime(gainNodeRef.current.gain.value, ctx.currentTime);
      gainNodeRef.current.gain.linearRampToValueAtTime(0.25, ctx.currentTime + 4);
    } catch (err: any) {
      if (err.name !== 'AbortError') {
        console.error("Audio playback failed:", err);
      }
    }
  };

  const stopAudio = async () => {
    if (!audioRef.current || !audioContextRef.current || !gainNodeRef.current) return;

    const ctx = audioContextRef.current;
    gainNodeRef.current.gain.cancelScheduledValues(ctx.currentTime);
    gainNodeRef.current.gain.setValueAtTime(gainNodeRef.current.gain.value, ctx.currentTime);
    gainNodeRef.current.gain.linearRampToValueAtTime(0, ctx.currentTime + 1.5);

    // Wait for fade out before pausing
    setTimeout(async () => {
      if (audioRef.current && isPlaying) {
        // Ensure play promise has resolved or at least try to pause safely
        if (playPromiseRef.current) {
          try {
            await playPromiseRef.current;
            audioRef.current.pause();
          } catch (e) {
            // play was aborted, which is fine
          }
        } else {
          audioRef.current.pause();
        }
        setIsPlaying(false);
      }
    }, 1500);
  };

  const togglePlay = () => {
    if (!audioRef.current) {
      startAudio();
      return;
    }

    if (isPlaying) {
      stopAudio();
    } else {
      startAudio();
    }
  };

  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!audioRef.current) return;
    
    const newMuted = !isMuted;
    setIsMuted(newMuted);
    audioRef.current.muted = newMuted;
  };

  useEffect(() => {
    const handlePlay = () => {
      if (!isPlaying) startAudio();
    };
    window.addEventListener('play-audio', handlePlay);

    // Also handle a 'stop-audio' event for transitions if needed
    const handleStop = () => {
      if (isPlaying) stopAudio();
    };
    window.addEventListener('stop-audio', handleStop);

    if (autoPlay) {
      startAudio();
    }

    return () => {
      window.removeEventListener('play-audio', handlePlay);
      window.removeEventListener('stop-audio', handleStop);
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
      if (audioContextRef.current) {
        audioContextRef.current.close();
      }
    };
  }, [isPlaying, autoPlay]);

  return (
    <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3">
      <AnimatePresence>
        {isPlaying && (
          <motion.button
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            onClick={toggleMute}
            className="glass-panel px-3 py-1 rounded-full text-[10px] tracking-widest uppercase text-white/40 hover:text-white/80 transition-colors"
          >
            {isMuted ? "Unmute" : "Mute"}
          </motion.button>
        )}
      </AnimatePresence>

      <motion.button
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1 }}
        onClick={togglePlay}
        className="p-3 rounded-full glass-panel text-white/50 hover:text-white/90 transition-colors flex items-center justify-center relative group"
        aria-label={isPlaying ? "Gaan bondho koro" : "Gaan chalu koro"}
      >
        {isPlaying ? (
          <motion.div 
            animate={{ scale: [1, 1.1, 1] }} 
            transition={{ repeat: Infinity, duration: 2 }}
          >
            <Volume2 size={20} />
          </motion.div>
        ) : (
          <VolumeX size={20} className="opacity-50" />
        )}
        
        {/* Tooltip */}
        <span className="absolute bottom-full right-0 mb-2 px-2 py-1 bg-black/80 text-[10px] text-white rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none uppercase tracking-widest">
          {isPlaying ? "Bondho koro" : "Chalu koro"}
        </span>
      </motion.button>
    </div>
  );
}
