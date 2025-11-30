import { useEffect, useState } from 'react';
import { Song } from '../App';

interface MusicPlayerProps {
  currentSong: Song | null;
  artistName: string;
  albumName: string;
  onEnded?: () => void;
}

export function MusicPlayer({ currentSong, artistName, albumName, onEnded }: MusicPlayerProps) {
  const [playerUrl, setPlayerUrl] = useState<string>('');

  useEffect(() => {
    if (currentSong) {
      // Create search query for YouTube
      const searchQuery = encodeURIComponent(`${artistName} ${currentSong.title} ${albumName}`);
      
      // Use YouTube's nocookie embed domain for better privacy
      // This approach opens a new window/tab to play the song
      const youtubeSearchUrl = `https://www.youtube.com/results?search_query=${searchQuery}`;
      
      // For actual playback, we'll create an iframe with autoplay
      // Note: Due to browser autoplay policies, this may require user interaction
      const embedUrl = `https://www.youtube.com/embed?listType=search&list=${searchQuery}&autoplay=1`;
      
      setPlayerUrl(embedUrl);
      
      // Alternative: Open in new tab (more reliable for playback)
      // window.open(youtubeSearchUrl, '_blank');
    }
  }, [currentSong, artistName, albumName]);

  if (!currentSong || !playerUrl) return null;

  return (
    <div className="fixed bottom-4 right-4 w-80 h-48 bg-black rounded-lg shadow-2xl overflow-hidden z-50">
      <div className="bg-neutral-800 px-3 py-2 text-white text-sm">
        正在播放: {currentSong.title}
      </div>
      <iframe
        width="100%"
        height="100%"
        src={playerUrl}
        title={`${artistName} - ${currentSong.title}`}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
        className="border-0"
      />
    </div>
  );
}
