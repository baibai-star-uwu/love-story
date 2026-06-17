const quizResults = {
  female: [
    {
      id: "juliet",
      name: "茱麗葉 (Juliet)",
      play: "《羅密歐與茱麗葉》 Romeo and Juliet",
      tagline: "燃盡生命的烈火，只為譜寫靈魂的終曲",
      vector: { Passion: 10, Rationality: 2, Independence: 2, Devotion: 10 },
      description: "你是純粹與激情的化身。對你而言，愛情不是生活的一部分，而是生命的全部。一旦愛上，你便願意跨越家族的恩怨、命運的阻礙，燃燒自我去擁抱那一瞬間的真摯。",
      personality: "你的戀愛性格如同一首熱烈而悲壯的十四行詩。你擁有極高的熱情度與投入度，不屑於世俗的妥協與理性的算計。當面對心愛之人，你會展現出驚人的勇氣，甚至能夠為了這份感情與整個世界的規則對抗。但在理性和獨立性上，你相對脆弱，容易因為情感的劇烈波動而陷入盲目與極端，在風雨來臨時容易自我毀滅。",
      strengths: ["熱烈無私的愛", "無比堅定的勇氣", "情感純粹而真摯"],
      weaknesses: ["容易衝動行事", "缺乏理性防線", "過度依賴情感體驗"],
      bestStyle: "尋找一個懂你熱烈、能與你共舞於靈魂之巔，並在關鍵時刻拉住你的人。",
      quote: "「我的慷慨像海一樣無邊，我的愛也像海一樣深；我給你的越多，我自己也越富有，因為兩者都是沒有限制的。」",
      compatible: ["Romeo", "Orpheus"],
      themeColor: "#D7A7A0", // Dusty Rose
      symbol: "rose" // Rose symbol
    },
    {
      id: "ophelia",
      name: "奧菲莉亞 (Ophelia)",
      play: "《哈姆雷特》 Hamlet",
      tagline: "在水草與薔薇之間，靜靜流淌的溫柔詩意",
      vector: { Passion: 6, Rationality: 2, Independence: 1, Devotion: 9 },
      description: "你是溫柔、敏感且充滿藝術氣息的靈魂。你習慣將情感深藏在柔軟的內心，默默地為所愛之人付出，即便面對冷落與傷害，依然保持著純潔與善良。",
      personality: "在戀愛中，你是一個典型的付出者，有著極高的投入度。你將愛人視為生命的重心，願意為了對方的志向與命運退居幕後。然而，你缺乏足夠的獨立防禦機制，過度順從於周圍的期望或愛人的情緒起伏。當面臨愛情與現實的雙重打擊時，你往往會選擇壓抑自我，退縮到自己幻想的溫柔世界中。",
      strengths: ["體貼入微的包容心", "富有詩意與想像力", "忠貞不渝的奉獻精神"],
      weaknesses: ["過度壓抑自我需求", "容易受對方情緒左右", "面對危機時顯得無助"],
      bestStyle: "適合細水長流、溫柔相待的關係，需要一個能看穿你的脆弱、並用堅實肩膀保護你的伴侶。",
      quote: "「玫瑰是代表愛情的。迷迭香，是為了幫助回憶；親愛的，請你記著我。」",
      compatible: ["Cyrano", "Romeo"],
      themeColor: "#A8B89A", // Sage Green
      symbol: "rosemary" // Rosemary/Wildflowers symbol
    },
    {
      id: "beatrice",
      name: "碧翠絲 (Beatrice)",
      play: "《無事生非》 Much Ado About Nothing",
      tagline: "以智慧為劍，以歡笑為盾的獨立鶼鵣",
      vector: { Passion: 8, Rationality: 9, Independence: 10, Devotion: 4 },
      description: "你是聰慧、犀利且無比獨立的現代古典女性。你拒絕依附於任何人，常用敏捷的才思和幽默的冷嘲熱諷來掩飾內心深處對真摯情感的渴望。",
      personality: "你擁有極高的獨立性與理性。在戀愛關係中，你要求絕對的平等與智力上的共鳴。你絕不容許自己被浪漫的甜言蜜語衝昏頭腦。你的愛是建立在互相尊重、棋逢敵手的基礎上。雖然你表面上言詞犀利，但一旦確定對方是值得信任的同伴，你將展現出無比的忠誠與隱蔽的深情。",
      strengths: ["智商與情商雙高", "高度獨立，拒絕盲從", "幽默機智，充滿活力"],
      weaknesses: ["口硬心軟，不易敞開心扉", "常用嘲諷掩飾脆弱", "過度防備親密關係"],
      bestStyle: "一段既是知己又是對手、能在言語交鋒中擦出火花，同時能包容你驕傲的靈性關係。",
      quote: "「我寧可聽見一隻松鼠對我吱吱叫，也不願聽見一個男人對我說他愛我——除非他能用智慧贏得我的尊敬。」",
      compatible: ["Figaro", "Cyrano"],
      themeColor: "#C8A96A", // Vintage Gold
      symbol: "feather" // Quill / Feather pen symbol
    },
    {
      id: "rosalind",
      name: "羅莎琳德 (Rosalind)",
      play: "《皆大歡喜》 As You Like It",
      tagline: "漫步在亞登森林的智者，掌握愛情命運的導演",
      vector: { Passion: 7, Rationality: 8, Independence: 9, Devotion: 8 },
      description: "你是智慧、主動與感性完美平衡的靈魂。你既能熱烈地投入愛河，又能抽身而出以旁觀者的清醒分析愛情的本質，並主動掌控自己幸福的方向。",
      personality: "你展現了非常均衡且強大的戀愛性格：高獨立性、高理性，同時又極具投入度。你敢於在必要時偽裝自己（如女扮男裝）去觀察與測試愛人，這表明你不會盲目崇拜。你擅長運用智慧解決戀愛中的阻礙，是引領感情發展的「掌舵者」。你既有熱情的靈魂，又有強大的理智防線，能讓愛情既浪漫又穩固地落實於生活。",
      strengths: ["掌控全局的智謀", "理智與熱情的完美平衡", "極強的適應力與幽默感"],
      weaknesses: ["有時掌控欲過強", "過於清醒而少了一絲夢幻", "習慣獨自承受壓力"],
      bestStyle: "與你並肩作戰、願意坦誠溝通，並能欣賞你卓越智慧的平等戀人。",
      quote: "「愛情不過是一種瘋狂。但是我可以做你的導師，治好你的瘋狂，只要你願意聽我的指引。」",
      compatible: ["Figaro", "Hamlet"],
      themeColor: "#6D7D5B", // Forest Moss
      symbol: "leaf" // Ivy / Oak leaf symbol
    },
    {
      id: "carmen",
      name: "卡門 (Carmen)",
      play: "《卡門》 Carmen",
      tagline: "如野火般自由，寧可燃盡也絕不接受枷鎖",
      vector: { Passion: 10, Rationality: 4, Independence: 10, Devotion: 2 },
      description: "你是吉普賽荒野上的自由風暴，是危險而又致命的致命吸引力。對你而言，自由重於一切，包括生命。你的愛如火山爆發般猛烈，卻也如流星般短暫。",
      personality: "你擁有滿格的熱情與無與倫比的獨立性，但投入度極低（拒絕被誓言綁架）。你追求極致的情感張力與征服感，若愛，便愛得轟轟烈烈；若不愛，便轉身離去，絕不拖泥帶水。你的性格極具張力，能夠激發伴侶最深處的佔有欲與瘋狂，但也因為拒絕妥協和收斂，容易讓感情走向毀滅性的悲劇結局。",
      strengths: ["無人能擋的魅力", "絕對的自我掌控與自由", "無比熱烈坦率的生命力"],
      weaknesses: ["拒絕長期承諾", "親密關係中極易反覆無常", "容易招致毀滅性的衝突"],
      bestStyle: "需要一個同樣熱愛自由、能跟上你的熱情，且不會試圖用道德或婚姻枷鎖限制你的靈魂旅人。",
      quote: "「卡門想愛就愛，她不受任何法律約束。如果我不愛你了，那你就得小心；如果我愛上了你，那你更要當心！」",
      compatible: ["Don José", "Romeo"],
      themeColor: "#C53030", // Crimson Rose
      symbol: "fire" // Flame / Tarot card symbol
    },
    {
      id: "violetta",
      name: "薇奧莉塔 (Violetta)",
      play: "《茶花女》 La Traviata",
      tagline: "在繁華塵囂中凋零，卻把最純淨的愛留給人間",
      vector: { Passion: 9, Rationality: 5, Independence: 8, Devotion: 9 },
      description: "你是高貴、敏感且充滿自我犧牲精神的偉大靈魂。你在繁華世界中看透人情冷暖，卻依然保留了最真摯的愛意，並在命運的抉擇前，甘願忍受痛苦去成全對方的幸福。",
      personality: "你擁有極高的熱情度、投入度與獨立性。你並非弱不禁風的女子，而是在看清現實的殘酷後，依然選擇去愛、去承擔代價的強者。在戀愛中，你願意全心全意地投入，甚至在面臨世俗偏見與愛人前途的衝突時，選擇獨自承受所有誤解與痛苦，默默退場。這種深沉而高尚的愛，讓你成為經典的愛情聖徒。",
      strengths: ["深沉無私的奉獻", "強大的心靈韌性", "明辨是非的高雅氣質"],
      weaknesses: ["習慣獨自承擔痛苦", "容易自我犧牲過度", "悲觀主義傾向"],
      bestStyle: "一段充滿理解、沒有世俗偏見，且對方能夠回報你同等深度與尊重的情感。",
      quote: "「愛我吧，阿爾弗雷多，像我愛你那樣深……再見，不要忘記我這顆為你跳動到最後一刻的心。」",
      compatible: ["Don José", "Orpheus"],
      themeColor: "#D6B8AE", // Pearl Dusty Rose
      symbol: "camellia" // Camellia flower symbol
    }
  ],
  male: [
    {
      id: "romeo",
      name: "羅密歐 (Romeo)",
      play: "《羅密歐與茱麗葉》 Romeo and Juliet",
      tagline: "跨越星軌的流星，為愛而生的命運叛徒",
      vector: { Passion: 10, Rationality: 1, Independence: 3, Devotion: 10 },
      description: "你是無可救藥的浪漫主義者，是為愛燃燒的詩人與戰士。在你的世界裡，沒有「中庸」兩個字，愛是照亮黑暗的唯一火把，也是你活著的終極意義。",
      personality: "你的熱情度與投入度直接衝破頂點，但理性幾乎為零。一旦墜入愛河，你會立刻拋棄所有的理智、責任與自我防禦。你會用最華麗、最激烈的詞彙讚美所愛，並且在行動上毫無保留。你極易衝動，情緒大起大落，對愛情的信仰堅定如鐵，卻也極易被一時的變故推向絕望的深淵。你的愛是極致的浪漫，也是美麗的風暴。",
      strengths: ["無與倫比的浪漫與真誠", "為愛犧牲一切的無畏", "情感表達極富渲染力"],
      weaknesses: ["極度衝動，缺乏理智", "情緒化嚴重", "容易給人沉重的窒息感"],
      bestStyle: "需要一個同樣純粹、能完全理解你這份狂熱，且願意與你攜手面對命運狂風暴雨的女子。",
      quote: "「我的靈魂在召喚我的名字。戀人的聲音在夜裡是多麼甜蜜，像最柔和的音樂傳入傾聽者的耳中。」",
      compatible: ["Juliet", "Violetta"],
      themeColor: "#E2C39B", // Pale Gold
      symbol: "sword-rose" // Sword wrapped in roses symbol
    },
    {
      id: "hamlet",
      name: "哈姆雷特 (Hamlet)",
      play: "《哈姆雷特》 Hamlet",
      tagline: "在思辨的深淵中掙扎，孤獨的靈魂觀察者",
      vector: { Passion: 4, Rationality: 10, Independence: 5, Devotion: 5 },
      description: "你是深沉、憂鬱且極具哲思的靈魂。你擁有看穿世俗虛偽的敏銳雙眼，但在愛情的舞臺上，你常因為過度思考、疑慮重重而顯得若即若離，難以抉擇。",
      personality: "你擁有極致的理性，這使你在面對感情時總是帶著冷靜的審視與懷疑。你不容易相信輕易許下的誓言，甚至會用刺人的言語去測試愛人的真心。你內心其實有著深沉的情感，但因為背負了沉重的思考與自我懷疑，你的愛意往往被淹沒在滔滔不絕的哲學論辯與憂鬱中，讓伴侶感到難以捉摸與孤獨。",
      strengths: ["極度深沉的思想", "看穿謊言的敏銳度", "追求靈魂本質的真誠"],
      weaknesses: ["猶豫不決，錯失良機", "常用懷疑傷害親密關係", "過度壓抑情感表達"],
      bestStyle: "需要一個溫柔但智力超群、能夠耐心地傾聽你內心的風暴，並用溫暖的理智引導你走出深淵的伴侶。",
      quote: "「你可以懷疑星星是火，懷疑太陽會移動，懷疑真理是謊言，但絕不要懷疑我的愛。」",
      compatible: ["Rosalind", "Beatrice"],
      themeColor: "#5A6978", // Steel Blue / Slate Gray
      symbol: "skull-book" // Skull and book symbol
    },
    {
      id: "donjose",
      name: "唐荷西 (Don José)",
      play: "《卡門》 Carmen",
      tagline: "在執念的牢籠中沉淪，無法自拔的狂熱信徒",
      vector: { Passion: 10, Rationality: 2, Independence: 2, Devotion: 9 },
      description: "你是執著、濃烈且極易走向極端的戀人。你願意為愛拋棄前途、名譽甚至道德，但你的愛帶有強烈的佔有欲與毀滅性，往往讓對方感到窒息。",
      personality: "你擁有高爆發的熱情與極強的投入度，但獨立性與理性極低。在愛中，你像是一個忠誠的信徒，將愛人視為唯一的神明，甚至願意墮落為盜匪去迎合對方。然而，你無法容忍對方的遠離或背叛，你的愛會迅速演變為致命的控制欲。一旦感覺到即將失去，你寧可親手將這份美麗撕碎，也不願讓別人染指。",
      strengths: ["毫無保留的付出", "驚人的專一與執著", "情感濃烈至深"],
      weaknesses: ["強烈的佔有欲與控制欲", "容易因愛生恨，走極端", "失去自我與道德底線"],
      bestStyle: "需要一個同樣追求極致情感糾纏、且能給你百分之百安全感的伴侶，否則極易走向悲劇。",
      quote: "「卡門，我愛你！只要你對我忠誠，我願意為你做任何事。但如果你背叛我，我寧可殺了你！」",
      compatible: ["Carmen", "Violetta"],
      themeColor: "#9B3030", // Dark Crimson
      symbol: "chains-rose" // Chains and rose symbol
    },
    {
      id: "figaro",
      name: "費加洛 (Figaro)",
      play: "《塞維亞的理髮師》 The Barber of Seville",
      tagline: "以幽默撥弄命運，在混亂中舞蹈的智多星",
      vector: { Passion: 6, Rationality: 9, Independence: 10, Devotion: 5 },
      description: "你是聰明、樂觀、熱愛自由且充滿市井智慧的奇才。你絕不被任何傳統教條束縛，總能用無窮的妙計和笑聲解決感情與生活中的所有難題。",
      personality: "你擁有極高的獨立性與理性，熱情適中，投入度較為務實。你不會為了愛情而要死要活，而是把愛情當作一場精彩的智力遊戲或溫暖的生活伴侶。你擅長為愛人出謀劃策，打破封建領主的刁難。你靈活機智，即使面對挫折也能一笑置之。你代表了古典喜劇中最健康、最健康自主的男性力量。",
      strengths: ["解決問題的卓越智慧", "無比樂觀積極的心態", "高度獨立，不依附他人"],
      weaknesses: ["有時顯得過於務實與世俗", "缺乏一些悲劇性的深情浪漫", "習慣用玩笑逃避嚴肅情感"],
      bestStyle: "尋找一個同樣聰慧靈動、熱愛自由，能在智商上與你勢均力敵、一起笑看人間冷暖的女子。",
      quote: "「如果我不笑，我就必須哭；既然生活充滿了荒謬，我們何不用笑聲將它徹底擊碎？」",
      compatible: ["Beatrice", "Rosalind"],
      themeColor: "#D8B168", // Golden Mustard
      symbol: "guitar-mask" // Guitar / Mandolin and Comedy mask symbol
    },
    {
      id: "orpheus",
      name: "奧菲斯 (Orpheus)",
      play: "《奧菲斯與尤麗迪絲》 Orpheus and Eurydice",
      tagline: "琴聲響徹冥府，用歌聲與死亡爭奪愛人的藝術家",
      vector: { Passion: 9, Rationality: 3, Independence: 4, Devotion: 10 },
      description: "你是純粹的藝術家，情感深沉、浪漫且充滿了神聖的專一。你的愛跨越生死，為了尋回逝去的愛人，你敢於隻身走入冥界，用琴聲打動冥王。",
      personality: "你擁有滿格的投入度與極高的熱情。你的愛是神聖而充滿藝術感的，將愛人視為唯一的謬思女神。你願意為了對方做出最偉大的壯舉，甚至與死亡抗衡。然而，你的理性偏低，情感脆弱且容易衝動（如傳說中因為忍不住回頭而再次失去愛人），你容易被悲傷與思念吞噬，是一個典型的悲劇浪漫英雄。",
      strengths: ["無懈可擊的專一與忠誠", "極高的藝術才華與感召力", "純潔而偉大的深情"],
      weaknesses: ["意志力在誘惑/疑慮前脆弱", "過度沉溺於悲傷與回憶", "缺乏面對殘酷現實的韌性"],
      bestStyle: "需要一個能給你心靈慰藉、溫柔而堅定的伴侶，在黑夜中為你提燈，讓你不至於因為懷疑而回頭。",
      quote: "「我的歌聲是我的武器，也是我的靈魂。如果沒有你，陽光也將化為冰冷的黑暗。」",
      compatible: ["Juliet", "Violetta"],
      themeColor: "#8FA3A6", // Harp Blue-Gray
      symbol: "lyre" // Lyre / Harp symbol
    },
    {
      id: "cyrano",
      name: "西哈諾 (Cyrano)",
      play: "《西哈諾·德·貝傑拉克》 Cyrano de Bergerac",
      tagline: "藏在陰影中的情書，將驕傲與愛意寫入無言的夜空",
      vector: { Passion: 7, Rationality: 7, Independence: 10, Devotion: 9 },
      description: "你是無比驕傲、才華橫溢卻也無比自卑的靈魂。你擁有俠客的膽識與詩人的文筆，卻因為外表的缺陷，選擇將深情隱藏在暗處，用一封封代寫的情書去成就愛人的幸福。",
      personality: "你擁有極高的獨立性與投入度，理性與熱情也維持在良好的平衡點。你的愛是高尚且令人心痛的自我奉獻。你甘願站在月光照不到的陰影裡，為別人的幸福代筆，只要能看到愛人臉上的笑容，你便甘之如飴。你死守著尊嚴與承諾，直到生命最後一刻才讓愛意昭雪。你是不求回報的極致守護者。",
      strengths: ["驚世駭俗的才華與文筆", "高尚無私的守護與犧牲", "頂天立地的尊嚴與驕傲"],
      weaknesses: ["過度自卑，不敢爭取自己的幸福", "過分維護自尊，顯得頑固", "習慣把真實情感深埋心底"],
      bestStyle: "適合那些能看穿你言語與面具之下的溫柔、不因外表而因你的靈魂與才華深深愛上你的人。",
      quote: "「我的愛從不減少，它如此沉重，壓迫著我的心靈。如果你願意傾聽，這黑暗中的每一個音符，都是我在為你跳動的心跳。」",
      compatible: ["Ophelia", "Beatrice"],
      themeColor: "#7D5B68", // Vintage Plum
      symbol: "quill-sword" // Quill crossed with a sword symbol
    }
  ]
};
