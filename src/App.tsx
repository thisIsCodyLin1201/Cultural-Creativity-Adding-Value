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
    fullConcept: '「在構思第三張專輯之前，我必須先問自己幾個問題。」談到《Prema》時，藤井風告訴 Apple Music：「這會不會是我最後一張專輯呢？我希望它是什麼樣子？若少做哪些事會讓我感到後悔？」自前作《LOVE ALL SERVE ALL》發行後的三年半裡，他取得無數成就，不僅在日本舉辦體育場演唱會，也多次展開海外巡演，而且每當推出新單曲，總能觸動人心、引發強烈共鳴。雖然聲望日益高漲，但他也坦言自己在製作專輯時曾深陷困境：「我已經燃燒殆盡，沒有任何積蓄；音樂生涯隨時可能終止。」他在無盡的空虛裡徘徊，不斷向自己發問，直到尋見清晰的聲音：「我的答案是，我想做一張全英文專輯，把那些在我心中沉甸甸、最喜愛的歌曲都收錄其中。」\n\n立志進軍國際樂壇的藤井風，2024 年與美國唱片單曲 (Republic Records) 簽約，並於洛杉磯製作此輯。主要製作人是以打造 NewJeans 闖名的 250°。全篇皆為英語歌詞，承載他歷經掙扎後的體悟，這份心境也體現在作品標題上。他解釋道：「『Prema』在梵文中意指無私的『靈性之愛』。至高的愛，這個詞一直在我心中，我覺得對我非常意義深刻。」因為這份深刻、堅定的愛，神入一首歌時我完成這部作品。在生命某個階段，我每天都祈禱神能完成它，因為我自己並不想做。神完成了祂應做的事。」最後總結的主打歌曲，凝聚了他對世界的愛與祈禱。',
    releaseDate: '2025 年 9 月 5 日',
    label: 'A Disputatio Records / UNIVERSAL SIGMA / HENN RECORDS release',
    copyright: '© 2025 UNIVERSAL MUSIC LLC\n℗ 2025 UNIVERSAL MUSIC LLC',
    songs: [
      {
        id: 'casket-girl',
        title: 'Casket Girl',
        duration: '4:05',
        description: '這首歌原本叫〈Basket Boys〉，是為 FIBA 世界盃籃球賽電視轉播創作時寫的。窩在洛杉磯的錄音室裡，不知為何給了我繼續以音樂人身份前進的充足能量。雖然歷經掙扎，但最後我還是找到某種希望，這份感受也如實反映在歌曲中。',
        questionText: '窩在洛杉磯的錄音室裡，不知為何給了我繼續以音樂人身份前進的充足能量。',
        youtubeId: 'gFOu5r-OuQ4'
      },
      {
        id: 'i-need-u-back',
        title: 'I Need U Back',
        duration: '3:06',
        description: '這首歌直接表達了我精疲力竭的狀態，以及對人生新方向的渴望。Jam & Lewis 在 80 年代末到 90 年代初的製作風格深深啟發了我。宏大的節拍與熱情的旋律，給了我推動這張新專輯必須重拾的能量。它可以說是其中最具個人色彩的一首歌。',
        questionText: '宏大的節拍與熱情的旋律，給了我推動這張新專輯必須重拾的能量。它可以說是其中最具個人色彩的一首歌。',
        youtubeId: 'ud0lMojStCs'
      },
      {
        id: 'hachiko',
        title: 'Hachikō',
        duration: '4:30',
        description: '這首歌展現了我玩心與挑戰新事物的意願。我從沒試過從電影拍攝開始創作，但製作團隊讓我嘗試，結果成品又酷又有型。『八公』(Hachiko) 就是那隻在主人去世後，仍等候超過九年的忠犬。',
        questionText: '這首歌展現了我玩心與挑戰新事物的意願。我從沒試過從電影拍攝開始創作，但製作團隊讓我嘗試，結果成品又酷又有型。',
        youtubeId: 'OodEsjZ88TQ'
      },
      {
        id: 'love-like-this',
        title: 'Love Like This',
        duration: '4:20',
        description: '這首歌受到 Gwen Stefani〈Cool〉的啟發，在我腦海裡存在超過七年，是整張專輯裡最早誕生的作品。我希望在這瘋狂的世界裡，它能讓人感受到想像中的烏托邦氛圍。所謂的『Love Like This』，並非來自身外，而是在我們的內心深處。',
        questionText: '我希望在這瘋狂的世界裡，它能讓人感受到想像中的烏托邦氛圍。',
        youtubeId: 'RoY_ZoWe-eI'
      },
      {
        id: 'prema',
        title: 'Prema',
        duration: '4:22',
        description: '我需要一首名為『Prema』的歌，而當我祈求時，神將它賜予我。無論是曲還是詞，彷彿都是由他自己寫出來的。我順從了，作品也就自然成型。在這裡，我與我的『高我』正在自我介紹。',
        questionText: '在這裡，我與我的『高我』正在自我介紹。',
        youtubeId: 'UJgPpzZcxGU'
      },
      {
        id: 'it-aint-over',
        title: "It Ain't Over",
        duration: '4:59',
        description: '我從未在自己的作品裡吹奏過薩克斯風，但製作人 250 提出這個想法，也讓這首歌變得更親密、更溫暖。若我最重要的人或事物永遠消失了呢？我想，我很可能會在空蕩的房間裡，再次唱起這首歌。',
        questionText: '若我最重要的人或事物永遠消失了呢？我想，我很可能會在空蕩的房間裡，再次唱起這首歌。',
        youtubeId: 'a2iohBRFrlc'
      },
      {
        id: 'you',
        title: 'You',
        duration: '4:41',
        description: '和 Shy Carter 一起寫詞是非常美好的回憶。他讓我有勇氣保持純粹的自己，並唱出自己真正想聽到的聲音，這首歌就是成果。在 R&B 律動裡，充滿了正向、令人振奮的訊息，這正是我渴望從音樂中聽見的。',
        questionText: '在 R&B 律動裡，充滿了正向、令人振奮的訊息，這正是我渴望從音樂中聽見的。',
        youtubeId: 'Pxv7cfxyE7k'
      },
      {
        id: 'forever-young',
        title: 'Forever Young',
        duration: '3:55',
        description: '在里島時，這段旋律就這樣流入我的體內，我終於相信自己能完成這張專輯。它就像缺失的最後一塊拼圖。如同〈Prema〉，它幾乎是自己成的，我則在其中唱著這段神聖的體驗。不必再憂慮了，這是值得慶祝的一刻。',
        questionText: '不必再憂慮了，這是值得慶祝的一刻。',
        youtubeId: 'tU953HcYdxU'
      },
      {
        id: 'okay-goodbye',
        title: 'Okay, Goodbye',
        duration: '5:12',
        description: '這同樣是我想聽的音樂。我總是唱著放手的重要性，而這是我目前最愛的一首。我們終將與世上的一切道別，我希望這首苦樂參半的歌，能以輕鬆的感覺陪伴我們渡過這個課題。',
        questionText: '我們終將與世上的一切道別，我希望這首苦樂參半的歌，能以輕鬆的感覺陪伴我們渡過這個課題。',
        youtubeId: 'EAtRDZQLsgk'
      }
    ]
  },
  {
    id: 'love-all-serve-all',
    name: 'LOVE ALL SERVE ALL',
    coverImage: image_2,
    concept: '以首張專輯《HELP EVER HURT NEVER》驚豔 J-Pop 樂壇的兩年後，日本天才創作歌手藤井風發布了第二張專輯《LOVE ALL SERVE ALL》，他引用印度教心靈導師賽巴巴的話語作為專輯名稱，亦與前作... read more',
    fullConcept: '以首張專輯《HELP EVER HURT NEVER》驚豔 J-Pop 樂壇的兩年後，日本天才創作歌手藤井風發布了第二張專輯《LOVE ALL SERVE ALL》，他引用印度教心靈導師賽巴巴的話語作為專輯名稱，亦與前作的專輯名互相呼應。在「愛一切，服務一切」的主題之下，專輯在無拘無束的曲風與歌詞裡，透露出對世間萬物充滿愛的樂天氣息。\n\n如同主打歌《Matsuri (まつり)》的歌名含義「祭典」一樣，整張專輯也如同一場盛大的祭典，讓人眼花撩亂、目不暇接。R&B、Funk、Disco、爵士等曲風的影響散佈各處，但藤井風還不滿足於此，更加入節奏密集的 Trap 節奏以及讓人想起日本傳統音樂的音色，獨特卻不顯得混亂。這也是藤井風與製作人 Yaffle 繼首張專輯之後再次合作，雙方在創作、製作上的雙重實力疊加，渾然天成地將如此多的風格全部熔於一爐。\n\n從小學習鋼琴，從上傳自彈自唱影片被人發掘的藤井風，經常在現場演出中以一人一琴的姿態給大家留下深刻印象，而這張專輯也使用了大量的鋼琴音色，穿梭在電氣聲響之中，為歌曲注入一絲清涼的透明感。這張專輯收錄了藤井風許多廣為傳唱的佳作，像是《Kirari (きらり)》、《Matsuri》、《Garden》、《damn》等歌，它們以爽快流暢的旋律、讓人隨之起舞的節奏，均為播放次數驚人、在海內外廣泛傳播的經典。',
    releaseDate: '2022 年 3 月 23 日',
    label: 'A UNIVERSAL SIGMA / HENN RECORDS release',
    copyright: '© 2022 UNIVERSAL MUSIC LLC\n℗ 2022 UNIVERSAL MUSIC LLC',
    songs: [
      {
        id: 'kirari',
        title: 'きらり',
        duration: '3:47',
        description: '多虧 HONDA 廣告，這首歌成為了我最多人認識的作品。很幸運地，這是一首能代表我自己、又很輕快開心的 pop song。我一直在尋找能被大眾喜愛的作品，就如副歌歌詞一樣，“どこにいたの 探してたよ”（你一直在哪裡呀 我找了很久了）！',
        questionText: '很幸運地，這是一首能代表我自己、又很輕快開心的 pop song。',
        youtubeId: 'TcLLpZBWsck'
      },
      {
        id: 'matsuri',
        title: 'まつり',
        duration: '3:45',
        description: '感覺『まつり』是我第二首出道曲，我把我現在能做的音樂和能說的話都放進了這首歌。即使未來如何，『まつり』訴說的是不會動搖的人生宗旨，我想有人在我的葬禮播放這首歌。人生的好、壞事都值得慶祝。我們要擁抱和接受人生所有事情，它們全是宇宙給予我們的禮物。',
        questionText: '人生的好、壞事都值得慶祝。我們要擁抱和接受人生所有事情，它們全是宇宙給予我們的禮物。',
        youtubeId: 'NwOvu-j_WjY'
      },
      {
        id: 'hedemo-ne-yo',
        title: 'へでもねーよ',
        duration: '3:08',
        description: '這個版本就像俯瞰當時的衝動，比較酷。啊，我也變成大人了。',
        questionText: '這個版本就像俯瞰當時的衝動，比較酷。啊，我也變成大人了。',
        youtubeId: '51jx8ilwM5Q'
      },
      {
        id: 'yaba',
        title: 'やば',
        duration: '4:18',
        description: '歌詞大概是天使的自己和惡魔的自己在吵架。不過怎樣解讀也可以啦，所以請依照自己的感覺解讀～',
        questionText: '歌詞大概是天使的自己和惡魔的自己在吵架。不過怎樣解讀也可以啦，所以請依照自己的感覺解讀～',
        youtubeId: '7xbokCesviM'
      },
      {
        id: 'moeyo',
        title: "燃えよ",
        duration: '4:37',
        description: '在人生裡我們會遇到難捱的日子，但我們並不孤單。所以請抬起頭，往天空燃燒自己。這首歌很年輕、很有熱誠，就像十七歲的自己。所以我要保護他，保護這首歌。',
        questionText: '在人生裡我們會遇到難捱的日子，但我們並不孤單。所以請抬起頭，往天空燃燒自己。',
        youtubeId: 'rZxR9bpsYLU'
      },
      {
        id: 'garden',
        title: "ガーデン",
        duration: '3:49',
        description: '推出首張專輯後，我有點燃燒殆盡。寫這首歌讓我獲得力量，緩緩前進。這首歌令我想像到在天晴的庭園，為鮮花和植物澆水的風景。Yaffle 的編曲讓『ガーデン』有福音音樂（Gospel）的味道，很 chill 又很崇高、也是本作的轉捩點。',
        questionText: '寫這首歌讓我獲得力量，緩緩前進。這首歌令我想像到在天晴的庭園，為鮮花和植物澆水的風景。',
        youtubeId: 'vkPfKnUaq5k'
      },
      {
        id: 'damn',
        title: "damn",
        duration: '4:19',
        description: '在我的印象中，這首歌是有點懷舊（nostalgic）的青春 pop/rock song，不過 Yaffle 讓它更 urban，是一個開心的驚喜。愛上一個人、彆扭、糾結、自虐，結局還是要先自己愛自己，damn it！',
        questionText: '在我的印象中，這首歌是有點懷舊（nostalgic）的青春 pop/rock song，不過 Yaffle 讓它更 urban，是一個開心的驚喜。',
        youtubeId: 'yP7K2lXr6GA'
      },
      {
        id: 'lonely-rhapsody',
        title: "ロンリーラプソディ",
        duration: '4:46',
        description: '我也不太知道什麼是狂想曲。不過旋律很自由、我行我素，所以曲名應該沒有錯。若黃昏或深夜時你在街上徘徊，這首歌可以陪伴孤獨的你。',
        questionText: '若黃昏或深夜時你在街上徘徊，這首歌可以陪伴孤獨的你。',
        youtubeId: 'I3oUsW9bXvQ'
      },
      {
        id: 'soredeha',
        title: "それでは、",
        duration: '3:50',
        description: '我想寫一首像電影歌曲的作品。在一個寒冷的夜晚，我從天上接到這首歌。我想跟大家分享這首歌帶來的閃爍靈感。',
        questionText: '在一個寒冷的夜晚，我從天上接到這首歌。我想跟大家分享這首歌帶來的閃爍靈感。',
        youtubeId: '1cXlo7vkxhE'
      },
      {
        id: 'seishin-sick',
        title: "青春病",
        duration: '5:24',
        description: '以為自己跨過了，但還是會再次患上青春病。大概就是在忘記的時候再次襲來。',
        questionText: '以為自己跨過了，但還是會再次患上青春病。大概就是在忘記的時候再次襲來。',
        youtubeId: 'kQvT37OzkP8'
      },
      {
        id: 'tabiji',
        title: "旅路",
        duration: '4:37',
        description: '「旅路」是「像一天完結之時美麗的夕陽，沒有歌比它更適合作為專輯結尾。無論發生多少事，總有一天一定會愛著所有事物。」',
        questionText: '「無論發生多少事，總有一天一定會愛著所有事物。」',
        youtubeId: '29p8FvT_puU'
      }
    ]
  },
  {
    id: 'help-ever-hurt-never',
    name: 'HELP EVER HURT NEVER',
    coverImage: image_3,
    concept: '在文字和音節上雕琢出完美的律動，再以各種潮流元素塑造出 J-Pop 新貌，被譽為新生代鋼琴創作小生的藤井風，從 2017 年開始在網路上發表翻唱來累積聲量。2020 年，他... read more',
    fullConcept: '在文字和音節上雕琢出完美的律動，再以各種潮流元素塑造出 J-Pop 新貌，被譽為新生代鋼琴創作小生的藤井風，從 2017 年開始在網路上發表翻唱來累積聲量。2020 年，他聯手電音、古典跨界製作人 Yaffle 推出首張個人創作專輯《HELP EVER HURT NEVER》，除了收錄此前已推出的輕快藍調曲《Nan-Nan (何なんw)》等首歌曲，更加入了其他優秀新作，其中融合了昭和歌謠律與 Trap 節拍的《Shinunoga E-Wa (死ぬのがいいわ)》，更是在各地被傳唱著。\n\n此輯中的曲目因情感上的起承轉合而各有不同的編曲與節奏變化，呈現了多彩的聽感。既有《Mo-Eh-Wa》、《YASASHISA》這樣結合 R&B 和爵士韻律的歌曲，也有以抒情鋼琴彈唱為基調的《Kazeyo (風よ)》，還有融入碎拍饒舌及震動鼓奏的《Kaerou (帰ろう)》，充分展現出藤井風所擁有的豐沛音樂底蘊。他在創作詞曲時，不僅鑽研了日語的子音母音與各種 groove 的搭配，還加上當地方言的應用和傳統民謠琅琅上口的旋律特徵。使得每首作品都有著鮮明的記憶點及流暢的線條。此外，其創作理念正如專輯標題所示：「永遠會伸出援手，絕不會造成傷害」，藤井風選擇在全球疫情肆虐之際發行專輯，正是希望透過療癒之聲，向世界傳遞一股溫暖而有力的生命能量。',
    releaseDate: '2020 年 5 月 20 日',
    label: 'A UNIVERSAL SIGMA / HENN RECORDS release',
    copyright: '© 2020 UNIVERSAL MUSIC LLC\n℗ 2020 UNIVERSAL MUSIC LLC',
    songs: [
      {
        id: 'nan-nan',
        title: '何なんw',
        duration: '5:20',
        description: '藤井風的出道單曲〈何なんｗ〉靈感來自他的口頭禪「什麼東西（何なん）」，歌名中特意加入日本網絡用語「w」，既帶有「笑」的輕鬆意味，也隱含一絲「嗤之以鼻」的趣味，這是因為藤井風想探討「尋找自我」的主題。藤井風透過輕鬆且淺顯的表達方式，巧妙地傳遞出在黑暗中尋找光明、在絕望中尋求希望的深刻訊息。',
        questionText: '透過輕鬆且淺顯的表達方式，巧妙地傳遞出在黑暗中尋找光明、在絕望中尋求希望的深刻訊息。',
        youtubeId: 'Nt6ZwuVzOS4'
      },
      {
        id: 'mo-eh-wa',
        title: 'もうええわ',
        duration: '5:01',
        description: '伴隨著受到嘻哈曲風影響的曲調，表現出有點骯髒、黑暗、惡劣的世界觀。以『從俗世、執著中得到解放』為隱藏主題，向人生中各式各樣負面的能量說『已經夠了，可以了唷』的，自由的歌。',
        questionText: '伴隨著受到嘻哈曲風影響的曲調，表現出有點骯髒、黑暗、惡劣的世界觀。',
        youtubeId: 'y4FYCJRjHBg'
      },
      {
        id: 'yasashisa',
        title: '優しさ',
        duration: '4:00',
        description: '想表達 ‘be kindness to others and kindness to oneself’ ，就是希望所有人能保持善良，對人有同理心，好好善待他人。',
        questionText: '‘be kindness to others and kindness to oneself',
        youtubeId: 'vzhTpIIQR5I'
      },
      {
        id: 'kiriganaikara',
        title: 'キリがないから',
        duration: '3:37',
        description: '給人緊張感的貝斯聲，與陷阱音樂風的節奏交織。Yaffle 大師的編曲帶來冷徹感，是充滿了速度感且讓人情緒高漲的帥氣樂曲。這是一首宣示要斬斷不必要事物，不畏懼變化，並持續進化下去的，下定決心的歌。',
        questionText: '這是一首宣示要斬斷不必要事物，不畏懼變化，並持續進化下去的，下定決心的歌。',
        youtubeId: '9f-tksBZ1Wk'
      },
      {
        id: 'tsumi-no-kaori',
        title: '罪の香り',
        duration: '3:34',
        description: 'There is a lot of musical flavors I’ll say. 前衛搖滾、爵士、拉丁風等等，散發著各種氣味的曲調是壓倒性地突出，是唱出對罪惡的恐懼的樂曲。也因為是專輯中唯一加入銅管樂器合奏的歌，完成了洋溢熱氣、現場感、充滿熱度的歌曲。',
        questionText: '前衛搖滾、爵士、拉丁風等等，散發著各種氣味的曲調是壓倒性地突出，是唱出對罪惡的恐懼的樂曲。',
        youtubeId: 'Ppf9IQgVarU'
      },
      {
        id: 'cho-si-noccha-te',
        title: '調子のってすちゃって',
        duration: '4:42',
        description: '這是一首成熟取向的慢板抒情歌，搭配幽默的歌詞，一點一點地逐步將歌曲情緒氣氛堆疊起來，是一首越咀嚼越有味道的歌曲。總之我想做出讓人從曲名想像不到的，成熟韻味的歌曲。「既然能寫出這種像是在告誡自己般的歌曲，應該代表我還沒怎麼得意忘形吧？」我要這樣想。',
        questionText: '這是一首成熟取向的慢板抒情歌，搭配幽默的歌詞，一點一點地逐步將歌曲情緒氣氛堆疊起來。',
        youtubeId: 'ihdYF6enCsU'
      },
      {
        id: 'tokuninai',
        title: '特にない',
        duration: '3:25',
        description: '意識到 Lo-Fi Hip Hop 特有的舒適感、溫暖感，是成為專輯轉折的一首歌。使用日文與英文混合的歌詞，將「知足」的精神平淡地，並且確實地唱出來，我是這麼打算的。',
        questionText: '意識到 Lo-Fi Hip Hop 特有的舒適感、溫暖感，是成為專輯轉折的一首歌。',
        youtubeId: 'VsmToj4IyPw'
      },
      {
        id: 'shinunogaiiwa',
        title: '死ぬのがいいわ',
        duration: '3:05',
        description: '這首歌我會說它既瘋狂又獨特，伴隨 Trap 節奏，我愛這首歌。來到東京後再買東西回家的路上，「與其要就這樣跟你分開，我寧可去死。」這樣的句子突然從天而降。雖然我覺得不管是歌詞還是旋律都很昭和風，但是因為搭配了現代感的陷阱音樂風節奏，所以成就出一首絕妙有趣又有個性的歌曲，超滿足！',
        questionText: '雖然我覺得不管是歌詞還是旋律都很昭和風，但是因為搭配了現代感的陷阱音樂風節奏，所以成就出一首絕妙有趣又有個性的歌曲，超滿足！',
        youtubeId: 'dawrQnvwMTY'
      },
      {
        id: 'kazeyo',
        title: '風よ',
        duration: '4:44',
        description: '是將我自己的音樂啟蒙之一，也就是昭和歌謠的韻味開到最大的一首歌。Yaffle 大師對這首歌做了現代的解釋後，盡可能刪去不必要元素的簡單編曲，將這首歌曲的哀愁感又提升到了更高的境界。將神比喻為吹拂的風，期望神能夠引導我的祈禱之歌。',
        questionText: '將神比喻為吹拂的風，期望神能夠引導我的祈禱之歌。',
        youtubeId: 'AmF0xNMRaP0'
      },
      {
        id: 'sayonara-baby',
        title: 'さよならベいベ',
        duration: '4:20',
        description: 'This is straightforward rock, Japanese Rock song. 離開家鄉前往東京的心情，要寫成歌留下來比較好，得到這樣的建議，我自己也這樣覺得。但是沒想到的是，會做成這麼搖滾風的歌曲，這是我連想都沒想過的事。是一首在專輯內散發著異彩，真實的離鄉上東京打拼的歌曲。',
        questionText: '是一首在專輯內散發著異彩，真實的離鄉上東京打拼的歌曲。',
        youtubeId: 'zXeusg_KEXY'
      },
      {
        id: 'kaerou',
        title: '帰ろう',
        duration: '4:44',
        description: '對於在這之前都是用亂七八糟的語言在寫歌的自己而言，這首歌的副歌旋律，事隨著日文歌詞降臨這件事，成為了促使我開始寫日文歌的原點。為了邁向死亡，該如何活著？將人生與回家的路途重疊在一起，我進行了自問自答。為首張專輯做結束的歌曲，就只能是這首歌！',
        questionText: '為了邁向死亡，該如何活著？將人生與回家的路途重疊在一起，我進行了自問自答。',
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