import { useEffect, useState } from 'react';
import { Song } from '../App';

interface SpotifyPlayerProps {
  currentSong: Song | null;
  onClose?: () => void;
}

export function SpotifyPlayer({ currentSong }: SpotifyPlayerProps) {
  const [iframeKey, setIframeKey] = useState(0);

  useEffect(() => {
    if (currentSong?.spotifyUri) {
      // Reset iframe when song changes to restart playback
      setIframeKey(prev => prev + 1);
    } else {
      // Clean up when no song is playing
      setIframeKey(0);
    }
  }, [currentSong]);

  if (!currentSong || !currentSong.spotifyUri) return null;

  // Convert spotify:track:ID to embed URL
  const trackId = currentSong.spotifyUri.split(':')[2];
  const embedUrl = `https://open.spotify.com/embed/track/${trackId}?utm_source=generator&theme=0`;

  return (
    <div className="fixed bottom-4 right-4 z-50">
      <iframe
        key={iframeKey}
        src={embedUrl}
        width="300"
        height="80"
        frameBorder="0"
        allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
        loading="lazy"
        title={`Spotify Player - ${currentSong.title}`}
        className="rounded-lg shadow-lg"
      />
    </div>
  );
}
