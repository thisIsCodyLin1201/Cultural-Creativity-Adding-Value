import { useEffect, useState } from 'react';
import { Song } from '../App';

interface YouTubePlayerProps {
  currentSong: Song | null;
  onClose?: () => void;
}

export function SpotifyPlayer({ currentSong }: YouTubePlayerProps) {
  const [iframeKey, setIframeKey] = useState(0);

  useEffect(() => {
    if (currentSong?.youtubeId) {
      // Reset iframe when song changes to restart playback
      setIframeKey(prev => prev + 1);
    } else {
      // Clean up when no song is playing
      setIframeKey(0);
    }
  }, [currentSong]);

  if (!currentSong || !currentSong.youtubeId) return null;

  // YouTube embed URL with autoplay and no controls for background playback
  const embedUrl = `https://www.youtube.com/embed/${currentSong.youtubeId}?autoplay=1&controls=0&modestbranding=1&rel=0&showinfo=0`;

  return (
    <iframe
      key={iframeKey}
      src={embedUrl}
      width="1"
      height="1"
      frameBorder="0"
      allow="autoplay; encrypted-media"
      title={`YouTube Player - ${currentSong.title}`}
      className="fixed"
      style={{ 
        position: 'fixed', 
        left: '-9999px',
        top: '-9999px',
        opacity: 0,
        pointerEvents: 'none'
      }}
    />
  );
}
