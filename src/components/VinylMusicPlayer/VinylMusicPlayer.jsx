import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Volume2, VolumeX, Volume1, Play, Pause, RotateCcw, ExternalLink } from 'lucide-react';

export default function VinylMusicPlayer({
  customDiskImage = '/vinyl-disk.png',
  customTitle = 'HARUKI',
  customArtist = 'Ashish Sunil · Soundscapes',
  customVideoId = 'wlEIQVYyn3o',
}) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [currentTime, setCurrentTime] = useState('0:00');
  const [duration, setDuration] = useState('3:20');
  const [volume, setVolume] = useState(80);
  const [isMuted, setIsMuted] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);

  const playerRef = useRef(null);
  const intervalRef = useRef(null);
  const youtubeUrl = `https://youtu.be/${customVideoId}`;

  useEffect(() => {
    if (!window.YT) {
      const tag = document.createElement('script');
      tag.src = 'https://www.youtube.com/iframe_api';
      const firstScriptTag = document.getElementsByTagName('script')[0];
      firstScriptTag.parentNode.insertBefore(tag, firstScriptTag);
    }

    const initPlayer = () => {
      if (window.YT && window.YT.Player) {
        playerRef.current = new window.YT.Player('yt-vinyl-audio-player', {
          height: '0',
          width: '0',
          videoId: customVideoId,
          playerVars: {
            autoplay: 0,
            controls: 0,
            loop: 1,
            playlist: customVideoId,
            playsinline: 1,
          },
          events: {
            onReady: (event) => {
              event.target.setVolume(volume);
              const totalSec = event.target.getDuration();
              if (totalSec) {
                const mins = Math.floor(totalSec / 60);
                const secs = Math.floor(totalSec % 60);
                setDuration(`${mins}:${secs < 10 ? '0' : ''}${secs}`);
              }
            },
            onStateChange: (event) => {
              if (event.data === window.YT.PlayerState.PLAYING) {
                setIsPlaying(true);
              } else if (
                event.data === window.YT.PlayerState.PAUSED ||
                event.data === window.YT.PlayerState.ENDED
              ) {
                setIsPlaying(false);
              }
            },
          },
        });
      }
    };

    if (window.YT && window.YT.Player) {
      initPlayer();
    } else {
      window.onYouTubeIframeAPIReady = initPlayer;
    }

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
      if (playerRef.current && playerRef.current.destroy) {
        try {
          playerRef.current.destroy();
        } catch {
          // Ignore teardown errors
        }
      }
    };
  }, [customVideoId]);

  useEffect(() => {
    if (isPlaying) {
      intervalRef.current = setInterval(() => {
        if (playerRef.current?.getCurrentTime && playerRef.current?.getDuration) {
          const cur = playerRef.current.getCurrentTime() || 0;
          const dur = playerRef.current.getDuration() || 1;
          setProgress((cur / dur) * 100);
          const mins = Math.floor(cur / 60);
          const secs = Math.floor(cur % 60);
          setCurrentTime(`${mins}:${secs < 10 ? '0' : ''}${secs}`);
        }
      }, 500);
    } else if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isPlaying]);

  const togglePlay = (e) => {
    e?.stopPropagation();
    if (!playerRef.current) return;
    try {
      if (isPlaying) {
        playerRef.current.pauseVideo();
        setIsPlaying(false);
      } else {
        playerRef.current.playVideo();
        setIsPlaying(true);
      }
    } catch {
      // Ignore toggle errors
    }
  };

  const handleVolumeChange = (e) => {
    const newVol = Number(e.target.value);
    setVolume(newVol);
    setIsMuted(newVol === 0);
    if (playerRef.current?.setVolume) {
      playerRef.current.setVolume(newVol);
      if (newVol > 0 && playerRef.current.isMuted?.()) {
        playerRef.current.unMute();
      }
    }
  };

  const toggleMute = (e) => {
    e?.stopPropagation();
    if (!playerRef.current) return;
    if (isMuted) {
      playerRef.current.unMute();
      playerRef.current.setVolume(volume || 75);
      setIsMuted(false);
    } else {
      playerRef.current.mute();
      setIsMuted(true);
    }
  };

  const handleSeek = (e) => {
    const newPercent = Number(e.target.value);
    setProgress(newPercent);
    if (playerRef.current?.getDuration && playerRef.current?.seekTo) {
      const targetSec = (newPercent / 100) * playerRef.current.getDuration();
      playerRef.current.seekTo(targetSec, true);
    }
  };

  const handleRestart = (e) => {
    e?.stopPropagation();
    if (playerRef.current?.seekTo) {
      playerRef.current.seekTo(0, true);
      playerRef.current.playVideo();
      setIsPlaying(true);
    }
  };

  return (
    <div
      className="relative select-none"
      onMouseEnter={() => setIsExpanded(true)}
      onMouseLeave={() => setIsExpanded(false)}
    >
      <div id="yt-vinyl-audio-player" className="hidden pointer-events-none" />

      <motion.div
        layout
        transition={{ type: 'spring', stiffness: 320, damping: 28 }}
        className={`sig-surface p-3.5 transition-colors ${
          isExpanded ? 'w-72 sm:w-96' : 'w-72 sm:w-80'
        }`}
      >
        <div className="flex items-center justify-between gap-3">
          {/* Vinyl Disc */}
          <div className="relative shrink-0">
            <div
              className={`w-11 h-11 rounded-full border border-[var(--sig-border)] overflow-hidden relative ${
                isPlaying ? 'animate-[spin_4s_linear_infinite]' : ''
              }`}
            >
              <img
                src={customDiskImage}
                alt="Vinyl Record"
                className="w-full h-full object-cover scale-105 grayscale-[40%]"
              />
            </div>
            <div className="absolute inset-0 m-auto w-2 h-2 rounded-full bg-[var(--sig-bg)] border border-[var(--sig-accent)] pointer-events-none" />
          </div>

          {/* Track Meta */}
          <div className="min-w-0 flex-1">
            <div className="text-xs font-bold tracking-[0.08em] text-[var(--sig-text)] truncate">
              {customTitle}
            </div>
            <div className="text-[11px] text-[var(--sig-muted)] truncate">
              {customArtist}
            </div>
          </div>

          {/* Lavender Signal Equalizer */}
          <div className="flex items-center gap-[3px] h-5 shrink-0" aria-hidden="true">
            {[1, 2, 3, 4].map((bar) => (
              <span
                key={bar}
                className={`w-[3px] rounded-full ${isPlaying ? 'sig-wave' : 'opacity-40'}`}
                style={{
                  backgroundColor: 'var(--sig-accent)',
                  height: isPlaying ? `${8 + (bar % 3) * 5}px` : '5px',
                  animationDelay: `${bar * 0.14}s`,
                }}
              />
            ))}
          </div>

          {/* Play / Pause */}
          <button
            type="button"
            onClick={togglePlay}
            className="sig-btn-primary w-9 h-9 p-0 shrink-0 cursor-pointer"
            title={isPlaying ? 'Pause Track' : 'Play Track'}
          >
            {isPlaying ? (
              <Pause className="w-3.5 h-3.5 fill-current" />
            ) : (
              <Play className="w-3.5 h-3.5 ml-0.5 fill-current" />
            )}
          </button>
        </div>

        {/* Expandable Controls */}
        <AnimatePresence>
          {isExpanded && (
            <motion.div
              initial={{ opacity: 0, height: 0, marginTop: 0 }}
              animate={{ opacity: 1, height: 'auto', marginTop: 12 }}
              exit={{ opacity: 0, height: 0, marginTop: 0 }}
              transition={{ duration: 0.22 }}
              className="space-y-3 pt-3 border-t border-[var(--sig-divider)] overflow-hidden"
            >
              <div className="flex items-center gap-2">
                <span className="text-[10px] text-[var(--sig-muted)] tabular-nums w-8">
                  {currentTime}
                </span>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={progress}
                  onChange={handleSeek}
                  className="sig-range flex-1 h-1"
                  aria-label="Seek track"
                />
                <span className="text-[10px] text-[var(--sig-muted)] tabular-nums w-8 text-right">
                  {duration}
                </span>
              </div>

              <div className="flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={handleRestart}
                  className="sig-chip px-2 py-1 text-[10px] cursor-pointer hover:border-[var(--sig-accent)]"
                  title="Restart Track"
                >
                  <RotateCcw className="w-3 h-3" />
                  <span>Restart</span>
                </button>

                <div className="flex items-center gap-1.5 px-2 py-1 rounded-[7px] bg-[var(--sig-bg)] border border-[var(--sig-border)]">
                  <button
                    type="button"
                    onClick={toggleMute}
                    className="text-[var(--sig-muted)] hover:text-[var(--sig-accent)] transition-colors cursor-pointer"
                    title={isMuted ? 'Unmute' : 'Mute'}
                  >
                    {isMuted || volume === 0 ? (
                      <VolumeX className="w-3.5 h-3.5" />
                    ) : volume < 50 ? (
                      <Volume1 className="w-3.5 h-3.5" />
                    ) : (
                      <Volume2 className="w-3.5 h-3.5" />
                    )}
                  </button>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={isMuted ? 0 : volume}
                    onChange={handleVolumeChange}
                    className="sig-range w-14 h-1"
                    aria-label="Volume"
                  />
                </div>

                <a
                  href={youtubeUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="p-1.5 rounded-[7px] border border-[var(--sig-border)] text-[var(--sig-muted)] hover:text-[var(--sig-accent)] hover:border-[var(--sig-accent)] transition-colors"
                  title="Open on YouTube"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
