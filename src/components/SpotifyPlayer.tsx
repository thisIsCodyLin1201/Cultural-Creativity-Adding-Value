import { useEffect, useState } from 'react';
import { X, Play, Pause } from 'lucide-react';
import { Song } from '../App';

interface SpotifyPlayerProps {
  currentSong: Song | null;
  onClose: () => void;
}

export function SpotifyPlayer({ currentSong, onClose }: SpotifyPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [iframeKey, setIframeKey] = useState(0);

  useEffect(() => {
    if (currentSong?.spotifyUri) {
      // Reset iframe when song changes
      setIframeKey(prev => prev + 1);
      setIsPlaying(true);
    }
  }, [currentSong]);

  const handleStop = () => {
    setIsPlaying(false);
    // Force reload iframe to stop playback
    setIframeKey(prev => prev + 1);
  };

  const handlePlay = () => {
    setIsPlaying(true);
  };

  if (!currentSong || !currentSong.spotifyUri) return null;

  // Convert spotify:track:ID to embed URL
  const trackId = currentSong.spotifyUri.split(':')[2];
  const embedUrl = `https://open.spotify.com/embed/track/${trackId}?utm_source=generator`;

  return (
    <div className="fixed bottom-6 right-6 w-[320px] bg-white rounded-lg shadow-2xl overflow-hidden z-50 border border-neutral-200">
      {/* Header */}
      <div className="bg-gradient-to-r from-green-500 to-green-600 px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 bg-white rounded-full animate-pulse" />
          <span className="text-white font-medium text-sm">正在播放</span>
        </div>
        <button
          onClick={onClose}
          className="text-white hover:bg-white/20 rounded-full p-1 transition-colors"
          aria-label="關閉播放器"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Song Info */}
      <div className="px-4 py-3 bg-neutral-50 border-b border-neutral-200">
        <h3 className="font-semibold text-neutral-900 truncate">{currentSong.title}</h3>
        <p className="text-sm text-neutral-600 truncate">藤井風</p>
      </div>

      {/* Spotify Embed */}
      {isPlaying ? (
        <div className="relative">
          <iframe
            key={iframeKey}
            src={embedUrl}
            width="100%"
            height="152"
            frameBorder="0"
            allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
            loading="lazy"
            title={`Spotify Player - ${currentSong.title}`}
            className="rounded-b-lg"
          />
        </div>
      ) : (
        <div className="h-[152px] bg-neutral-100 flex flex-col items-center justify-center gap-3">
          <div className="text-neutral-500 text-sm">播放已停止</div>
          <button
            onClick={handlePlay}
            className="flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white px-6 py-2 rounded-full transition-colors"
          >
            <Play className="w-4 h-4 fill-current" />
            <span className="font-medium">繼續播放</span>
          </button>
        </div>
      )}

      {/* Control Bar */}
      <div className="px-4 py-3 bg-white border-t border-neutral-200 flex items-center justify-between">
        <div className="text-xs text-neutral-500">
          {isPlaying ? '30 秒預覽' : '已停止'}
        </div>
        <button
          onClick={isPlaying ? handleStop : handlePlay}
          className={`flex items-center gap-2 px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
            isPlaying
              ? 'bg-neutral-200 hover:bg-neutral-300 text-neutral-700'
              : 'bg-green-500 hover:bg-green-600 text-white'
          }`}
        >
          {isPlaying ? (
            <>
              <Pause className="w-3 h-3" />
              停止
            </>
          ) : (
            <>
              <Play className="w-3 h-3 fill-current" />
              播放
            </>
          )}
        </button>
      </div>

      {/* Spotify Attribution */}
      <div className="px-4 py-2 bg-neutral-50 border-t border-neutral-200 text-center">
        <a
          href={`https://open.spotify.com/track/${trackId}`}
          target="_blank"
          rel="noopener noreferrer"
          className="text-xs text-neutral-600 hover:text-green-600 transition-colors inline-flex items-center gap-1"
        >
          在 Spotify 完整播放
          <svg className="w-3 h-3" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z"/>
          </svg>
        </a>
      </div>
    </div>
  );
}
