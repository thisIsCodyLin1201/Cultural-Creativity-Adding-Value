import { Play, Pause } from 'lucide-react';
import { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from './ui/dialog';
import { Album, Song } from '../App';
import { SpotifyPlayer } from './SpotifyPlayer';

interface AlbumPageProps {
  album: Album;
  onStartGame: () => void;
  onAlbumChange: (album: Album) => void;
  albums: Album[];
}

export function AlbumPage({ album, onStartGame, onAlbumChange, albums }: AlbumPageProps) {
  const [showFullConcept, setShowFullConcept] = useState(false);
  const [currentSong, setCurrentSong] = useState<Song | null>(null);

  // 當專輯切換時停止音樂
  useEffect(() => {
    setCurrentSong(null);
  }, [album.id]);

  const handlePlaySong = (song: Song) => {
    setCurrentSong(song);
  };

  const handleClosePlayer = () => {
    setCurrentSong(null);
  };

  return (
    <div className="max-w-7xl mx-auto p-8">
      <SpotifyPlayer 
        currentSong={currentSong}
        onClose={handleClosePlayer}
      />
      
      {/* Header */}
      <div className="mb-8">
        <Select
          value={album.id}
          onValueChange={(value: string) => {
            const newAlbum = albums.find((a) => a.id === value);
            if (newAlbum) onAlbumChange(newAlbum);
          }}
        >
          <SelectTrigger className="w-64 bg-neutral-200">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {albums.map((a) => (
              <SelectItem key={a.id} value={a.id}>
                {a.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Left side - Album Info */}
        <div>
          <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
            <img
              src={album.coverImage}
              alt={album.name}
              className="w-full aspect-square object-cover rounded-lg mb-4"
            />
            <div className="text-sm space-y-2">
              <p className="text-neutral-700">
                {album.concept.split('... read more').map((part, index) => (
                  <span key={index}>
                    {part}
                    {index < album.concept.split('... read more').length - 1 && (
                      <button
                        onClick={() => setShowFullConcept(true)}
                        className="text-blue-600 hover:text-blue-800 underline"
                      >
                        ... read more
                      </button>
                    )}
                  </span>
                ))}
              </p>
              <p className="text-neutral-600">{album.releaseDate}</p>
              <p className="text-neutral-600">{album.label}</p>
              <p className="text-neutral-600 whitespace-pre-line">{album.copyright}</p>
            </div>
          </div>
          
          <Button
            onClick={() => onStartGame()}
            className="w-full bg-neutral-800 hover:bg-neutral-700"
          >
            開始遊戲
          </Button>
        </div>

        {/* Right side - Song List */}
        <div className="bg-neutral-200 rounded-lg p-6">
          <h2 className="mb-4 text-lg font-semibold">專輯歌曲供使用者自由播放</h2>
          <div className="space-y-2">
            {album.songs.map((song, index) => (
              <div
                key={song.id}
                className="bg-neutral-300 rounded px-4 py-3 flex items-center justify-between hover:bg-neutral-400 transition-colors"
              >
                <div className="flex items-center gap-3 flex-1">
                  <span className="text-neutral-700">{index + 1}.</span>
                  <span>{song.title}</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-neutral-700">{song.duration}</span>
                  <button 
                    className="hover:opacity-70 transition-opacity" 
                    onClick={() => currentSong?.id === song.id ? handleClosePlayer() : handlePlaySong(song)}
                    aria-label={currentSong?.id === song.id ? "暫停" : "播放"}
                  >
                    {currentSong?.id === song.id ? (
                      <Pause className="w-4 h-4 fill-current text-green-600" />
                    ) : (
                      <Play className="w-4 h-4 fill-current" />
                    )}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Full Concept Dialog */}
      <Dialog open={showFullConcept} onOpenChange={setShowFullConcept}>
        <DialogContent className="sm:max-w-2xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{album.name}</DialogTitle>
            <DialogDescription className="text-base leading-relaxed whitespace-pre-line">
              {album.fullConcept}
            </DialogDescription>
          </DialogHeader>
        </DialogContent>
      </Dialog>
    </div>
  );
}