import { useEffect, useRef, useState } from 'react';
import { Song } from '../App';

interface YouTubeMusicPlayerProps {
  currentSong: Song | null;
  artistName: string;
  onEnded?: () => void;
}

// YouTube IFrame API
declare global {
  interface Window {
    YT: any;
    onYouTubeIframeAPIReady: () => void;
  }
}

export function YouTubeMusicPlayer({ currentSong, artistName, onEnded }: YouTubeMusicPlayerProps) {
  const playerRef = useRef<any>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    // Load YouTube IFrame API
    if (!window.YT) {
      const tag = document.createElement('script');
      tag.src = 'https://www.youtube.com/iframe_api';
      const firstScriptTag = document.getElementsByTagName('script')[0];
      firstScriptTag.parentNode?.insertBefore(tag, firstScriptTag);

      window.onYouTubeIframeAPIReady = () => {
        setIsReady(true);
      };
    } else {
      setIsReady(true);
    }
  }, []);

  useEffect(() => {
    if (isReady && containerRef.current && !playerRef.current) {
      playerRef.current = new window.YT.Player('youtube-player', {
        height: '0',
        width: '0',
        playerVars: {
          autoplay: 0,
          controls: 0,
        },
        events: {
          onStateChange: (event: any) => {
            if (event.data === window.YT.PlayerState.ENDED && onEnded) {
              onEnded();
            }
          },
        },
      });
    }
  }, [isReady, onEnded]);

  useEffect(() => {
    if (playerRef.current && currentSong && isReady) {
      // Search for the song on YouTube
      const searchQuery = `${artistName} ${currentSong.title} official audio`;
      
      // Use YouTube search to find the video
      fetch(`https://www.youtube.com/results?search_query=${encodeURIComponent(searchQuery)}`)
        .then(response => response.text())
        .then(html => {
          // Extract video ID from search results
          const match = html.match(/"videoId":"([^"]+)"/);
          if (match && match[1]) {
            const videoId = match[1];
            if (playerRef.current.loadVideoById) {
              playerRef.current.loadVideoById(videoId);
              playerRef.current.playVideo();
            }
          }
        })
        .catch(err => {
          console.error('Error loading YouTube video:', err);
        });
    }
  }, [currentSong, artistName, isReady]);

  return (
    <div ref={containerRef} className="hidden">
      <div id="youtube-player"></div>
    </div>
  );
}
