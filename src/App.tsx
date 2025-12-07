import image_1 from './assets/image_1.png';
import image_2 from './assets/image_2.png';
import image_3 from './assets/image_3.png';
import { useState } from 'react';
import { AlbumPage } from './components/AlbumPage';
import { GamePage } from './components/GamePage';

export interface Song {
  id: string;
  title: string;
  duration: string;
  description: string;
  questionText?: string;
  spotifyUri?: string;
  youtubeId?: string;
}

export interface Album {
  id: string;
  name: string;
  coverImage: string;
  concept: string;
  fullConcept: string;
  releaseDate: string;
  label: string;
  copyright: string;
  songs: Song[];
}

// Mock album data
export const albums: Album[] = [
  {
    id: 'prema',
    name: 'PREMA',
    coverImage: image_1,
    concept: '「在構思第三張專輯之前，我必須先問自己幾個問題。」談到《Prema》時，藤井風告訴 Apple Music：「這會不會是我最後一張專輯呢？我希望它是什麼樣子？若少做哪些事會讓我感到後悔？」自前作《LOVE ALL SERVE ALL》發行後的三年半... read more',
    fullConcept: '「在構思第三張專輯之前，我必須先問自己幾個問題。」談到《Prema》時，藤井風告訴 Apple Music：「這會不會是我最後一張專輯呢？我希望它是什麼樣子？若少做哪些事會讓我感到後悔？」自前作《LOVE ALL SERVE ALL》發行後的三年半裡，他取得無數成就，不僅在日本舉辦體育場演唱會，也多次展開海外巡演，而且每當推出新單曲，總能觸動人心、引發強烈共鳴。雖然聲望日益高漲，但他也坦言自己在製作專輯時曾深陷困境：「我已經燃燒殆盡，沒有任何積蓄；音樂生涯隨時可能終止。」他在無盡的空虛裡徘徊，不斷向自己發問，直到尋見清晰的聲音：「我的答案是，我想做一張全英文專輯，把那些在我心中沉甸甸、最喜愛的歌曲都收錄其中。」\n立志進軍國際樂壇的藤井風，2024 年與美國唱片單曲 (Republic Records) 簽約，並於洛杉磯製作此輯。主要製作人是以打造 NewJeans 闖名的 250°。全篇皆為英語歌詞，承載他歷經掙扎後的體悟，這份心境也體現在作品標題上。他解釋道：「『Prema』在梵文中意指無私的『靈性之愛』。至高的愛，這個詞一直在我心中，我覺得對我非常意義深刻。」因為這份深刻、堅定的愛，神入一首歌時我完成這部作品。在生命某個階段，我每天都祈禱神能完成它，因為我自己並不想做。神完成了祂應做的事。」最後總結的主打歌曲，凝聚了他對世界的愛與祈禱。',
    releaseDate: '2025 年 9 月 5 日',
    label: 'A Disputatio Records / UNIVERSAL SIGMA / HENN RECORDS release',
    copyright: '© 2025 UNIVERSAL MUSIC LLC\n℗ 2025 UNIVERSAL MUSIC LLC',
    songs: [
      {
        id: 'casket-girl',
        title: 'Casket Girl',
        duration: '4:05',
        description: '這首歌原本叫〈Basket Boys〉，是為 FIBA 世界盃籃球賽電視轉播創作時寫的。寫在洛杉磯的錄音室裡，不知為何給了我繼續以音樂人身份前進的充足能量。雖然歷經挫折，但最後我還是找到某種希望，這份感受也如實反映在歌曲中。',
        spotifyUri: 'spotify:track:46LSraL1efyLHbM5DehGtN',
        youtubeId: 'gFOu5r-OuQ4'
      },
      {
        id: 'i-need-u-back',
        title: 'I Need U Back',
        duration: '3:06',
        description: '這首歌直接表達了我精疲力竭的狀態，以及對人生新方向的渴望。Jam & Lewis 在 80 年代 末到 90 年代初的製作風格深深啟發了我。宏大的節拍與熱情的旋律，給了我推動這張新專輯必須重拾的能量。它可以說是其中最具個人色彩的一首歌。',
        spotifyUri: 'spotify:track:2D7Bqzfa2pJqa0LUftrVgx',
        youtubeId: 'ud0lMojStCs'
      },
      {
        id: 'hachiko',
        title: 'Hachikō',
        duration: '4:30',
        description: '這首歌展現了我玩心與挑戰新事物的意願。我從沒試過從電影拍攝開始創作，但製作團隊讓我嘗試，結果成品又酷又有型。『八公』(Hachiko) 就是那隻在主人去世後，仍等候超過九年的忠犬。',
        spotifyUri: 'spotify:track:3Aj0zsny1zlTLevRxfEEKc',
        youtubeId: 'OodEsjZ88TQ'
      },
      {
        id: 'love-like-this',
        title: 'Love Like This',
        duration: '4:20',
        description: '這首歌受到 Gwen Stefani〈Cool〉的啟發，在我腦海裡存在超過七年，是整張專輯裡駔早誕生的作品。我希望在這瘋狂的世界裡，它能讓人感受到想像中的烏托邦氛圍。所謂的『Love Like This』，並非來自身外，而是在我們的內心深處。',
        spotifyUri: 'spotify:track:45uzEq3hAOy8uayrvDLY2C',
        youtubeId: 'RoY_ZoWe-eI'
      },
      {
        id: 'prema',
        title: 'Prema',
        duration: '4:22',
        description: '我需要一首名為『Prema』的歌，而當我祈求時，神將它賜予我。無論是曲還是詞，彷彿都是由他自己寫出來的。我順從了，作品也就自然成型。在這裡，我與我的『高我』正在自我介紹。',
        spotifyUri: 'spotify:track:0IByNT868RxZwmcj1rQgno',
        youtubeId: 'UJgPpzZcxGU'
      },
      {
        id: 'it-aint-over',
        title: "It Ain't Over",
        duration: '4:59',
        description: '我從未在自己的作品裡吹奏過薩克斯風，但製作人 250 提出這個想法，也讓這首歌變得更親密、更溫暖。若我最重要的人或事物永遠消失了呢？我想，我很可能會在空蕩的房間裡，再次唱起這首歌。',
        spotifyUri: 'spotify:track:7xWKGIFGLxBJAyGSus7BOJ',
        youtubeId: 'a2iohBRFrlc'
      },
      {
        id: 'you',
        title: 'You',
        duration: '4:41',
        description: '和 Shy Carter 一起寫詞是非常美好的回憶。他讓我有勇氣保持純粹的自己，並唱出自己真正想聽到的聲音，這首歌就是成果。在 R&B 律動裡，充滿了正向、令人振奮的訊息，這正是我渴望從音樂中聽見的。',
        spotifyUri: 'spotify:track:2vQhYhGSBBamRhhJeWprr1',
        youtubeId: 'Pxv7cfxyE7k'
      },
      {
        id: 'forever-young',
        title: 'Forever Young',
        duration: '3:55',
        description: '在里島時，這段旋律就這樣流入我的體內，我終於相信自己能完成這張專輯。它就像缺失的最後一塊拼圖。如同〈Prema〉，它幾乎是自己成的，我則在其中唱著這段神聖的體驗。不必再憂慮了，這是值得慶祝的一刻。',
        spotifyUri: 'spotify:track:3K0Xr4N0ccBKqBBHDARIFy',
        youtubeId: 'tU953HcYdxU'
      },
      {
        id: 'okay-goodbye',
        title: 'Okay, Goodbye',
        duration: '5:12',
        description: '這同樣是我想聽的音樂。我總是唱著放手的重要性，而這是我目前最愛的一首。我們終將與世上的一切道別，我希望這首音樂拳半的歌，能以輕鬆的感覺陪伴我們渡過這個課題。',
        spotifyUri: 'spotify:track:1Vw0JiY6Jk8vCypHzb3fo4',
        youtubeId: 'EAtRDZQLsgk'
      }
    ]
  },
  {
    id: 'love-all-serve-all',
    name: 'LOVE ALL SERVE ALL',
    coverImage: image_2,
    concept: '以首張專輯《HELP EVER HURT NEVER》驚豔 J-Pop 樂壇的兩年後，日本天才創作歌手藤井風發布了第二張專輯《LOVE ALL SERVE ALL》，他引用印度教心靈導師賽巴巴的話語作為專輯名稱，亦與前作... read more',
    fullConcept: '以首張專輯《HELP EVER HURT NEVER》驚豔 J-Pop 樂壇的兩年後，日本天才創作歌手藤井風發布了第二張專輯《LOVE ALL SERVE ALL》，他引用印度教心靈導師賽巴巴的話語作為專輯名稱，亦與前作的專輯名互相呼應。在「愛一切，服務一切」的主題之下，專輯在無拘無束的曲風與歌詞裡，透露出對世間萬物充滿愛的樂天氣息。\n',
    releaseDate: '2022 年 3 月 23 日',
    label: 'HEHN Records / Universal Sigma',
    copyright: '© 2022 UNIVERSAL MUSIC LLC\n℗ 2022 UNIVERSAL MUSIC LLC',
    songs: [
      {
        id: 'kirari',
        title: 'きらり',
        duration: '3:47',
        description: '專輯開場曲，展現恩典與寬容的主題。',
        spotifyUri: 'spotify:track:',
        youtubeId: 'TcLLpZBWsck'
      },
      {
        id: 'matsuri',
        title: 'まつり',
        duration: '3:45',
        description: '一首充滿能量的歌曲，表達內心的掙扎與突破。',
        spotifyUri: 'spotify:track:',
        youtubeId: 'NwOvu-j_WjY'
      },
      {
        id: 'hedemo-ne-yo',
        title: 'へでもねーよ',
        duration: '3:08',
        description: '輕快的旋律傳達不在乎他人眼光的態度。',
        spotifyUri: 'spotify:track:',
        youtubeId: '51jx8ilwM5Q'
      },
      {
        id: 'yaba',
        title: 'やば',
        duration: '4:18',
        description: '探討回歸自我與尋找歸屬的主題。',
        spotifyUri: 'spotify:track:',
        youtubeId: '7xbokCesviM'
      },
      {
        id: 'moeyo',
        title: "燃えよ",
        duration: '4:37',
        description: '致敬努力工作的人們，充滿正能量。',
        spotifyUri: 'spotify:track:',
        youtubeId: 'rZxR9bpsYLU'
      },
      {
        id: 'garden',
        title: "ガーデン",
        duration: '3:49',
        description: '致敬努力工作的人們，充滿正能量。',
        spotifyUri: 'spotify:track:',
        youtubeId: 'vkPfKnUaq5k'
      },
      {
        id: 'damn',
        title: "damn",
        duration: '4:19',
        description: '致敬努力工作的人們，充滿正能量。',
        spotifyUri: 'spotify:track:',
        youtubeId: 'yP7K2lXr6GA'
      },
      {
        id: 'lonely-rhapsody',
        title: "ロンリーラプソディ",
        duration: '4:46',
        description: '致敬努力工作的人們，充滿正能量。',
        spotifyUri: 'spotify:track:',
        youtubeId: 'I3oUsW9bXvQ'
      },
      {
        id: 'soredeha',
        title: "それでは、",
        duration: '3:50',
        description: '致敬努力工作的人們，充滿正能量。',
        spotifyUri: 'spotify:track:',
        youtubeId: '1cXlo7vkxhE'
      },
      {
        id: 'seishin-sick',
        title: "青春病",
        duration: '5:24',
        description: '致敬努力工作的人們，充滿正能量。',
        spotifyUri: 'spotify:track:',
        youtubeId: 'kQvT37OzkP8'
      },
      {
        id: 'tabiji',
        title: "旅路",
        duration: '4:37',
        description: '致敬努力工作的人們，充滿正能量。',
        spotifyUri: 'spotify:track:',
        youtubeId: '29p8FvT_puU'
      }
    ]
  },
  {
    id: 'help-ever-hurt-never',
    name: 'HELP EVER HURT NEVER',
    coverImage: image_3,
    concept: '藤井風的首張專輯，以「永遠幫助、永不傷害」為核心理念，展現了他獨特的音樂風格與人生哲學。這張專輯奠定了他在日本音樂界的地位... read more',
    fullConcept: '《HELP EVER HURT NEVER》是藤井風於2020年發行的首張錄音室專輯。專輯標題來自他父親的座右銘，意為「永遠幫助他人，永不傷害他人」。這張專輯充分展現了藤井風多元的音樂才華，融合了R&B、靈魂樂、爵士和流行音樂等多種風格。專輯中的歌曲既有深刻的人生思考，也有輕鬆愉快的旋律，完美體現了他獨特的音樂個性。這張專輯不僅在商業上取得了巨大成功，也確立了藤井風作為新生代音樂人的重要地位。',
    releaseDate: '2020 年 5 月 20 日',
    label: 'HEHN Records / Universal Sigma',
    copyright: '© 2020 UNIVERSAL MUSIC LLC\n℗ 2020 UNIVERSAL MUSIC LLC',
    songs: [
      {
        id: 'nan-nan',
        title: '何なんw',
        duration: '5:20',
        description: '專輯開場曲，充滿能量與節奏感。',
        spotifyUri: 'spotify:track:',
        youtubeId: 'Nt6ZwuVzOS4'
      },
      {
        id: 'mo-eh-wa',
        title: 'もうええわ',
        duration: '5:01',
        description: '表達放下執念，接受現實的豁達心境。',
        spotifyUri: 'spotify:track:',
        youtubeId: 'y4FYCJRjHBg'
      },
      {
        id: 'yasashisa',
        title: '優しさ',
        duration: '4:00',
        description: '溫柔動人的抒情歌曲，探討溫柔的力量。',
        spotifyUri: 'spotify:track:',
        youtubeId: 'vzhTpIIQR5I'
      },
      {
        id: 'kiriganaikara',
        title: 'キリがないから',
        duration: '3:37',
        description: '充滿希望與光明的歌曲，鼓勵人們發光發熱。',
        spotifyUri: 'spotify:track:',
        youtubeId: '9f-tksBZ1Wk'
      },
      {
        id: 'tsumi-no-kaori',
        title: '罪の香り',
        duration: '3:34',
        description: '慶祝生命與喜悅的節慶風格歌曲。',
        spotifyUri: 'spotify:track:',
        youtubeId: 'Ppf9IQgVarU'
      },
      {
        id: 'cho-si-noccha-te',
        title: '調子のってすちゃって',
        duration: '4:42',
        description: '慶祝生命與喜悅的節慶風格歌曲。',
        spotifyUri: 'spotify:track:',
        youtubeId: 'ihdYF6enCsU'
      },
      {
        id: 'tokuninai',
        title: '特にない',
        duration: '3:25',
        description: '慶祝生命與喜悅的節慶風格歌曲。',
        spotifyUri: 'spotify:track:',
        youtubeId: 'VsmToj4IyPw'
      },
      {
        id: 'shinunogaiiwa',
        title: '死ぬのがいいわ',
        duration: '3:05',
        description: '慶祝生命與喜悅的節慶風格歌曲。',
        spotifyUri: 'spotify:track:',
        youtubeId: 'dawrQnvwMTY'
      },
      {
        id: 'kazeyo',
        title: '風よ',
        duration: '4:44',
        description: '慶祝生命與喜悅的節慶風格歌曲。',
        spotifyUri: 'spotify:track:',
        youtubeId: 'AmF0xNMRaP0'
      },
      {
        id: 'sayonara-baby',
        title: 'さよならベいベ',
        duration: '4:20',
        description: '慶祝生命與喜悅的節慶風格歌曲。',
        spotifyUri: 'spotify:track:',
        youtubeId: 'zXeusg_KEXY'
      },
      {
        id: 'kaerou',
        title: '帰ろう',
        duration: '4:44',
        description: '慶祝生命與喜悅的節慶風格歌曲。',
        spotifyUri: 'spotify:track:',
        youtubeId: 'goU1Ei8I8uk'
      }
    ]
  }
];

export default function App() {
  const [currentPage, setCurrentPage] = useState<'album' | 'game'>('album');
  const [selectedAlbum, setSelectedAlbum] = useState<Album>(albums[0]);

  const handleStartGame = () => {
    setCurrentPage('game');
  };

  const handleBackToAlbum = () => {
    setCurrentPage('album');
  };

  return (
    <div className="min-h-screen bg-neutral-100">
      {currentPage === 'album' ? (
        <AlbumPage
          album={selectedAlbum}
          onStartGame={handleStartGame}
          onAlbumChange={setSelectedAlbum}
          albums={albums}
        />
      ) : (
        <GamePage
          album={selectedAlbum}
          onBack={handleBackToAlbum}
        />
      )}
    </div>
  );
}