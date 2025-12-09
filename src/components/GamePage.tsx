import { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from './ui/dialog';
import { Album, Song } from '../App';
import { SpotifyPlayer } from './SpotifyPlayer';

interface GamePageProps {
  album: Album;
  onBack: () => void;
}

export function GamePage({ album, onBack }: GamePageProps) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [gameQuestions, setGameQuestions] = useState<Array<{
    correctSong: Song;
    options: Song[];
  }>>([]);
  const [showLearnMore, setShowLearnMore] = useState<string | null>(null);
  const [currentPlayingSong, setCurrentPlayingSong] = useState<Song | null>(null);

  // Generate game questions on mount
  useEffect(() => {
    const questions = generateQuestions(album);
    setGameQuestions(questions);
  }, [album]);

  // Auto-play current question's song
  useEffect(() => {
    if (gameQuestions.length > 0 && currentQuestion < gameQuestions.length) {
      setCurrentPlayingSong(gameQuestions[currentQuestion].correctSong);
    }
  }, [currentQuestion, gameQuestions]);

  const generateQuestions = (album: Album) => {
    const questions = [];
    const shuffledSongs = [...album.songs].sort(() => Math.random() - 0.5);

    for (let i = 0; i < album.songs.length; i++) {
      const correctSong = shuffledSongs[i];
      const otherSongs = album.songs.filter(s => s.id !== correctSong.id);
      const wrongAnswers = otherSongs.sort(() => Math.random() - 0.5).slice(0, 3);
      const options = [correctSong, ...wrongAnswers].sort(() => Math.random() - 0.5);
      
      questions.push({ correctSong, options });
    }

    return questions;
  };

  const handleAnswer = (songId: string) => {
    if (selectedAnswer) return;

    setSelectedAnswer(songId);
    setShowResult(true);

    const isCorrect = songId === gameQuestions[currentQuestion].correctSong.id;
    if (isCorrect) {
      setScore(score + 1);
    }

    setTimeout(() => {
      if (currentQuestion < gameQuestions.length - 1) {
        setCurrentQuestion(currentQuestion + 1);
        setSelectedAnswer(null);
        setShowResult(false);
      } else {
        // 遊戲結束，停止音樂
        setCurrentPlayingSong(null);
      }
    }, 2000);
  };

  if (gameQuestions.length === 0) {
    return <div className="min-h-screen flex items-center justify-center">載入中...</div>;
  }

  const currentQ = gameQuestions[currentQuestion];
  const progress = ((currentQuestion + 1) / gameQuestions.length) * 100;

  return (
    <div className="min-h-screen bg-neutral-100 p-8">
      <SpotifyPlayer 
        currentSong={currentPlayingSong}
        onClose={() => setCurrentPlayingSong(null)}
      />
      
      <div className="max-w-7xl mx-auto">
        <div className="mb-6 flex items-center justify-between">
          <Button variant="outline" onClick={onBack}>
            返回專輯
          </Button>
          <div className="flex items-center gap-4">
            <span>
              {currentQuestion + 1}/{gameQuestions.length}
            </span>
            <span>分數: {score}</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left side - Game */}
          <div className="bg-white rounded-lg shadow-sm p-8">
            {/* Album Cover */}
            <div className="mb-6">
              <img
                src={album.coverImage}
                alt={album.name}
                className="w-full h-auto object-cover rounded-lg"
                style={{ opacity: 0.4 }}
              />
            </div>
            
            <div className="bg-neutral-200 rounded-lg p-6 mb-6">
              <p className="text-sm text-neutral-700 mb-4">
                {currentQ.correctSong.questionText || currentQ.correctSong.description}
              </p>

              {/* Answer Options */}
              <div className="grid grid-cols-2 gap-3">
                {currentQ.options.map((song) => {
                  const isCorrect = song.id === currentQ.correctSong.id;
                  const isSelected = selectedAnswer === song.id;
                  
                  let bgColor = 'bg-neutral-100 hover:bg-neutral-200';
                  if (showResult && isSelected) {
                    bgColor = isCorrect ? 'bg-green-200' : 'bg-red-200';
                  } else if (showResult && isCorrect) {
                    bgColor = 'bg-green-200';
                  }

                  return (
                    <button
                      key={song.id}
                      onClick={() => handleAnswer(song.id)}
                      disabled={!!selectedAnswer}
                      className={`p-4 rounded-lg transition-colors ${bgColor} disabled:cursor-not-allowed`}
                    >
                      {song.title}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Progress Bar */}
            <div className="w-full bg-neutral-200 rounded-full h-2 overflow-hidden">
              <div
                className="h-full bg-neutral-800 transition-all duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          {/* Right side - Song List with Learn More */}
          <div className="bg-neutral-200 rounded-lg p-6">
            <h2 className="mb-4">題示歌曲主題、創作背景與探索歷程</h2>
            <div className="space-y-2">
              {album.songs.map((song, index) => (
                <div
                  key={song.id}
                  className="bg-white rounded px-4 py-3 flex items-center justify-between"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-neutral-700">{index + 1}.</span>
                    <span>{song.title}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setShowLearnMore(song.id)}
                    >
                      Learn More
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Learn More Dialog */}
      <Dialog open={!!showLearnMore} onOpenChange={() => setShowLearnMore(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              {album.songs.find(s => s.id === showLearnMore)?.title}
            </DialogTitle>
            <DialogDescription>
              {album.songs.find(s => s.id === showLearnMore)?.description}
            </DialogDescription>
          </DialogHeader>
        </DialogContent>
      </Dialog>
    </div>
  );
}