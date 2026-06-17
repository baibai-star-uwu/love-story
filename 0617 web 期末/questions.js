const quizQuestions = {
  female: [
    {
      id: 1,
      story: "春天的晨霧覆蓋著薔薇莊園。某天，你收到一封沒有署名的精美邀請函，金色字跡寫著：「命運的舞會即將開始，而你的心，將決定故事的結局。」你會：",
      options: [
        { text: "「這一定是浪漫命運的召喚！」雙眼發亮，立刻開始想像舞會的場景。", scores: { Passion: 2, Rationality: 0, Independence: 0, Devotion: 0 } },
        { text: "仔細觀察邀請函的紙質、墨水與封蠟圖案，理智地推敲這可能是誰的惡作劇或邀約。", scores: { Passion: 0, Rationality: 2, Independence: 0, Devotion: 0 } },
        { text: "不急著決定。先放在桌上，等自己心情好、有空閒時再考慮要不要去。", scores: { Passion: 0, Rationality: 0, Independence: 2, Devotion: 0 } },
        { text: "感到一陣溫熱的悸動，將信輕輕貼在胸口，真誠地期待這能帶來一段深刻的緣分。", scores: { Passion: 0, Rationality: 0, Independence: 0, Devotion: 2 } }
      ]
    },
    {
      id: 2,
      story: "為了這場命運的舞會，你必須挑選一件最能代表自己的華服。你最終選擇了：",
      options: [
        { text: "大膽前衛的鮮紅天鵝絨露背長裙，要在步入會場的瞬間奪走所有人的目光。", scores: { Passion: 2, Rationality: 0, Independence: 0, Devotion: 0 } },
        { text: "剪裁大方、方便行動的深藍色綢緞禮服，美麗卻不流於繁瑣，方便應對各種狀況。", scores: { Passion: 0, Rationality: 2, Independence: 0, Devotion: 0 } },
        { text: "獨一無二的古董墨綠刺繡長裙，不隨波逐流，展現自己獨特的審美與高雅。", scores: { Passion: 0, Rationality: 0, Independence: 2, Devotion: 0 } },
        { text: "溫柔浪漫的粉色蕾絲宮廷長裙，裙擺綴滿手工小花，希望給注定相遇的人留下最溫暖的印象。", scores: { Passion: 0, Rationality: 0, Independence: 0, Devotion: 2 } }
      ]
    },
    {
      id: 3,
      story: "夜幕降臨，馬車將你載到古老城堡。宴會廳金碧輝煌，無數面具在燈火下閃爍。此時，角落裡一位氣質神祕的陌生人正目不轉睛地注視著你。你會：",
      options: [
        { text: "揚起自信的微笑，主動端著水晶杯走過去，大方地與對方攀談。", scores: { Passion: 2, Rationality: 0, Independence: 0, Devotion: 0 } },
        { text: "在原地保持禮貌的距離，冷靜觀察對方的穿著打扮與眼神，評估其來意。", scores: { Passion: 0, Rationality: 2, Independence: 0, Devotion: 0 } },
        { text: "別開視線，假裝沒看見。走到露台享受夜晚的晚風，不希望被任何人打擾。", scores: { Passion: 0, Rationality: 0, Independence: 2, Devotion: 0 } },
        { text: "心跳有些漏拍，微微低頭，在心裡默默期待對方會主動走過來邀請你共舞。", scores: { Passion: 0, Rationality: 0, Independence: 0, Devotion: 2 } }
      ]
    },
    {
      id: 4,
      story: "舞會的高潮，華爾滋舞曲響起。那位神祕人穿過人群向你伸出雙手，低聲問道：「能否有幸與你共譜今晚的旋律？」你回答：",
      options: [
        { text: "「這是我的榮幸！」毫不猶豫地搭上對方的手，將自己完全融入激情的旋律中。", scores: { Passion: 2, Rationality: 0, Independence: 0, Devotion: 0 } },
        { text: "「在共舞之前，能否先揭曉你的名字？」理智地與對方談話，試圖在起舞前多了解一點。", scores: { Passion: 0, Rationality: 2, Independence: 0, Devotion: 0 } },
        { text: "「我更喜歡獨自漫步。」優雅地婉拒，轉身走向花園，享受自得其樂的夜晚。", scores: { Passion: 0, Rationality: 0, Independence: 2, Devotion: 0 } },
        { text: "默默地牽起對方的手，眼神交會的瞬間，你感到自己彷彿能為了這一刻燃燒靈魂。", scores: { Passion: 0, Rationality: 0, Independence: 0, Devotion: 2 } }
      ]
    },
    {
      id: 5,
      story: "在共舞或散步的過程中，對方突然低聲說：「這個舞會太過喧囂，你願意隨我前往古堡後山的神祕花園嗎？」你會：",
      options: [
        { text: "「聽起來像是一場奇妙的冒險，我們走吧！」渴望探索未知，爽快答應。", scores: { Passion: 2, Rationality: 0, Independence: 0, Devotion: 0 } },
        { text: "「夜晚的後山可能不安全。」理智地婉拒，建議就在明亮溫暖的宴會廳露台聊天。", scores: { Passion: 0, Rationality: 2, Independence: 0, Devotion: 0 } },
        { text: "「我自己去參觀過那裡，確實很美。」表示不需要被帶領，自己有方向感。", scores: { Passion: 0, Rationality: 0, Independence: 2, Devotion: 0 } },
        { text: "看著對方真誠深邃的眼睛，點了點頭，暗自決定不論去哪裡都願意相隨。", scores: { Passion: 0, Rationality: 0, Independence: 0, Devotion: 2 } }
      ]
    },
    {
      id: 6,
      story: "你們漫步到林間花園，月光如水灑在薔薇花瓣上。對方不小心碰倒了石桌上的水晶杯，紅酒傾瀉而出，染紅了你們的腳步。你會：",
      options: [
        { text: "笑著說「這就像是我們命運的洗禮！」，甚至調皮地用手指沾紅酒在手帕上畫畫。", scores: { Passion: 2, Rationality: 0, Independence: 0, Devotion: 0 } },
        { text: "立刻後退一步避免弄髒鞋襪，隨後拿出乾淨的絲巾，冷靜遞給對方擦拭。", scores: { Passion: 0, Rationality: 2, Independence: 0, Devotion: 0 } },
        { text: "輕巧地避開，並淡然表示「只是一杯酒，沒關係的」，隨後自顧自地欣賞起夜色。", scores: { Passion: 0, Rationality: 0, Independence: 2, Devotion: 0 } },
        { text: "有些緊張地關心對方有沒有受傷，輕柔地蹲下幫忙拂去落下的碎屑，全然不顧自己染紅的裙擺。", scores: { Passion: 0, Rationality: 0, Independence: 0, Devotion: 2 } }
      ]
    },
    {
      id: 7,
      story: "天空突然烏雲密布，下起了傾盆大雨。你們被困在一座破舊的守林人木屋中。寒風刺骨，對方輕輕將外套披在你的肩上。此時你內心的想法是：",
      options: [
        { text: "心跳如擂鼓！這種雨夜的二人世界簡直就是劇作中最浪漫、最熱烈的一幕！", scores: { Passion: 2, Rationality: 0, Independence: 0, Devotion: 0 } },
        { text: "冷靜地分析風向與雨勢，默默計算這場大雨大約何時會停，並思索回莊園的路線。", scores: { Passion: 0, Rationality: 2, Independence: 0, Devotion: 0 } },
        { text: "雖然感謝外套，但覺得自己也能撐過去。將外套還給對方，自己開始動手生火取暖。", scores: { Passion: 0, Rationality: 0, Independence: 2, Devotion: 0 } },
        { text: "感到無比安心與幸福，貪戀對方外套上的餘溫，心想只要能在一起，風雨再大也無所謂。", scores: { Passion: 0, Rationality: 0, Independence: 0, Devotion: 2 } }
      ]
    },
    {
      id: 8,
      story: "雨過天晴，清晨的陽光照在古堡旁的湖泊上。一隻優雅的黑天鵝在湖心游弋，神態孤傲。你覺得這隻黑天鵝讓你想起：",
      options: [
        { text: "一種高傲而激烈的生命力，正等待著某人去點燃牠內心的烈火。", scores: { Passion: 2, Rationality: 0, Independence: 0, Devotion: 0 } },
        { text: "大自然中一種平衡的生物個體，牠孤自游動是因為這最符合生存策略。", scores: { Passion: 0, Rationality: 2, Independence: 0, Devotion: 0 } },
        { text: "不需要任何人陪伴的靈魂，獨自美麗、自在徜徉，這才是最理想的狀態。", scores: { Passion: 0, Rationality: 0, Independence: 2, Devotion: 0 } },
        { text: "受困於孤獨的主角，多麼希望能在微風中向伴侶獻出自己全部的羽翼。", scores: { Passion: 0, Rationality: 0, Independence: 0, Devotion: 2 } }
      ]
    },
    {
      id: 9,
      story: "回到莊園幾天後，你在梳妝台上發現了一封匿名的手寫情書，字裡行間充滿了對你刻骨銘心的思念與愛慕。你會：",
      options: [
        { text: "內心如小鹿亂撞，激動不已！立刻拿出一張帶香氣的信紙，熱情回信投寄到神祕郵筒。", scores: { Passion: 2, Rationality: 0, Independence: 0, Devotion: 0 } },
        { text: "反覆比對字跡與之前的邀請函，理性推敲情書的來源與寫信者的真正動機。", scores: { Passion: 0, Rationality: 2, Independence: 0, Devotion: 0 } },
        { text: "淡淡一笑，覺得被讚美是件好事。將信收進木盒，但日子該怎麼過還是怎麼過。", scores: { Passion: 0, Rationality: 0, Independence: 2, Devotion: 0 } },
        { text: "深受感動，反覆閱讀那些溫柔的字句，在心中默默承諾自己會回報這份真摯的愛。", scores: { Passion: 0, Rationality: 0, Independence: 0, Devotion: 2 } }
      ]
    },
    {
      id: 10,
      story: "在繁華的歐洲古典小鎮市集上，有一位年邁的手工藝人正在展示他畢生的得意之作。你最想買下：",
      options: [
        { text: "一個精雕細琢、能演奏出熱情如火匈牙利舞曲的黃銅純金八音盒。", scores: { Passion: 2, Rationality: 0, Independence: 0, Devotion: 0 } },
        { text: "一本厚重的沙漏日曆，能精確記錄四季星軌運作與時間流逝，實用且充滿智慧。", scores: { Passion: 0, Rationality: 2, Independence: 0, Devotion: 0 } },
        { text: "一把鑲嵌著紅寶石的精緻純銀防身匕首，既是藝術品，又能保護自己的安全。", scores: { Passion: 0, Rationality: 0, Independence: 2, Devotion: 0 } },
        { text: "一對心形純銀對戒，希望能在未來的某天與生命中的唯一一人各執一枚。", scores: { Passion: 0, Rationality: 0, Independence: 0, Devotion: 2 } }
      ]
    },
    {
      id: 11,
      story: "在市集的一角，你突然看見你喜歡的那個人正與一位陌生的俊美貴族相談甚歡，兩人的笑聲傳入你的耳中。你此時的心情是：",
      options: [
        { text: "醋意大發！立刻大步走過去，帶著挑釁又迷人的微笑直接插話，宣示存在。", scores: { Passion: 2, Rationality: 0, Independence: 0, Devotion: 0 } },
        { text: "冷靜站在遠處觀察他們的肢體語言與談話氣氛，分析他們到底是什麼關係。", scores: { Passion: 0, Rationality: 2, Independence: 0, Devotion: 0 } },
        { text: "覺得無所謂，對方有社交的自由。轉身離開，繼續逛自己的市集，不受影響。", scores: { Passion: 0, Rationality: 0, Independence: 2, Devotion: 0 } },
        { text: "心口一緊，感到些許委屈與難過，默默低頭走開，擔心自己是不是多餘的那個人。", scores: { Passion: 0, Rationality: 0, Independence: 0, Devotion: 2 } }
      ]
    },
    {
      id: 12,
      story: "鎮上的領主擁有一座巨大的「薔薇迷宮」，據說在迷宮深處有一朵永不凋謝的金色玫瑰。你獨自走入迷宮，卻在半路迷失了方向。你會：",
      options: [
        { text: "「迷路也是冒險的一環！」興奮地順著直覺奔跑，尋找那朵傳說中的金玫瑰。", scores: { Passion: 2, Rationality: 0, Independence: 0, Devotion: 0 } },
        { text: "停下腳步，利用太陽的方向、風吹的阻力與樹影規律，冷靜在地板上畫出地圖前進。", scores: { Passion: 0, Rationality: 2, Independence: 0, Devotion: 0 } },
        { text: "絲毫不慌張。攀爬上迷宮的石牆，直接站在高處俯瞰全局，尋找出口或金色玫瑰。", scores: { Passion: 0, Rationality: 0, Independence: 2, Devotion: 0 } },
        { text: "站在原地，閉上雙眼靜靜聆聽。默默期盼此時能傳來對方的呼喚，引導自己走出去。", scores: { Passion: 0, Rationality: 0, Independence: 0, Devotion: 2 } }
      ]
    },
    {
      id: 13,
      story: "在迷宮中心，你真的找到了金色玫瑰，旁邊還有一把「誓言之鎖」。傳說鎖上它，愛情便能永恆。你會：",
      options: [
        { text: "「太棒了！」立刻想要和愛人一起來鎖上它，讓全世界見證這份狂熱的愛。", scores: { Passion: 2, Rationality: 0, Independence: 0, Devotion: 0 } },
        { text: "覺得「永恆的愛情」是浪漫的幻想，但鎖本身是一件精緻的機械工藝，值得研究。", scores: { Passion: 0, Rationality: 2, Independence: 0, Devotion: 0 } },
        { text: "不相信鎖能鎖住人心，自己的心靈應永遠保持自由，因此只是看看便轉身離去。", scores: { Passion: 0, Rationality: 0, Independence: 2, Devotion: 0 } },
        { text: "雙手合十許願，將玫瑰與鎖視為神聖的象徵，發誓若能與心愛之人相守，絕不背叛。", scores: { Passion: 0, Rationality: 0, Independence: 0, Devotion: 2 } }
      ]
    },
    {
      id: 14,
      story: "你們約定好在小鎮的古鐘樓下見面。然而約定的時間過去了兩個小時，對方卻遲遲沒有現身，天空再次陰暗下來。你會：",
      options: [
        { text: "既焦急又生氣，直接衝去對方的莊園或常去的地方，一定要當面問個明白！", scores: { Passion: 2, Rationality: 0, Independence: 0, Devotion: 0 } },
        { text: "推測可能遇到了突發事故或馬車壞了。冷靜回家寫封信詢問，不盲目等待。", scores: { Passion: 0, Rationality: 2, Independence: 0, Devotion: 0 } },
        { text: "不等了。時間寶貴，轉身去圖書館看書或去茶館喝下午茶，過好自己的一天。", scores: { Passion: 0, Rationality: 0, Independence: 2, Devotion: 0 } },
        { text: "非常難過與擔心，強忍著淚水與寒冷在鐘樓下繼續等待，堅信對方一定會趕來。", scores: { Passion: 0, Rationality: 0, Independence: 0, Devotion: 2 } }
      ]
    },
    {
      id: 15,
      story: "領主發布了命令，要求所有人參與王國的北遷，這意味著你與愛人將被拆散在兩個相隔萬里的領地。面對命運的洪流，你會：",
      options: [
        { text: "「去他的領主命令！」哪怕拋棄名譽與財富，也要與愛人私奔，追隨烈火般的愛情。", scores: { Passion: 2, Rationality: 0, Independence: 0, Devotion: 0 } },
        { text: "冷靜評估局勢，尋找法律漏洞或透過商業手段買下免遷權，用最有效率的方式解決問題。", scores: { Passion: 0, Rationality: 2, Independence: 0, Devotion: 0 } },
        { text: "接受命運的改變。即使在新的領地，自己也能獨立生活得很好，相信距離能考驗一切。", scores: { Passion: 0, Rationality: 0, Independence: 2, Devotion: 0 } },
        { text: "悲傷欲絕，寫下以血淚凝聚的訣別信，誓言此生不論生死，靈魂都只屬於對方一人。", scores: { Passion: 0, Rationality: 0, Independence: 0, Devotion: 2 } }
      ]
    },
    {
      id: 16,
      story: "故事迎來了謝幕的時刻，舞台的燈光漸漸暗去。如果用一句話來為你的這段愛情傳奇下注腳，你希望是：",
      options: [
        { text: "「我們的愛如夏日烈陽，縱使燃盡靈魂，也絕不留一絲遺憾。」", scores: { Passion: 2, Rationality: 0, Independence: 0, Devotion: 0 } },
        { text: "「理性是愛情的羅盤，引導我們在混亂的世界中找到最穩固的港灣。」", scores: { Passion: 0, Rationality: 2, Independence: 0, Devotion: 0 } },
        { text: "「我首先是我自己，然後才是你的愛人。獨立與自由是愛最美的姿態。」", scores: { Passion: 0, Rationality: 0, Independence: 2, Devotion: 0 } },
        { text: "「若能與你共度一生，我願獻上整顆心靈，生生世世，永誌不忘。」", scores: { Passion: 0, Rationality: 0, Independence: 0, Devotion: 2 } }
      ]
    }
  ],
  male: [
    {
      id: 1,
      story: "你正在王國風沙瀰漫的邊境巡邏。忽然，一隻純白的飛鴿落在你的鐵甲肩頭，牠的腳尖綁著一封精緻的紅色羊皮紙信件，寫著：「在命運的劇院裡，愛情正等待你的選擇。」你會：",
      options: [
        { text: "心潮澎湃！立刻調轉馬頭，熱血沸騰地準備迎接這場未知的命運挑戰。", scores: { Passion: 2, Rationality: 0, Independence: 0, Devotion: 0 } },
        { text: "警惕地觀察白鴿的來歷，確認信上沒有毒藥或陷阱，冷靜解讀信中的暗號。", scores: { Passion: 0, Rationality: 2, Independence: 0, Devotion: 0 } },
        { text: "將信收入懷中，繼續完成今日的巡邏任務。決定權在自己，絕不受一封信的擺佈。", scores: { Passion: 0, Rationality: 0, Independence: 2, Devotion: 0 } },
        { text: "輕撫白鴿的羽毛，感到信中傳來一絲遙遠的溫柔呼喚，誓言不負這份神祕的託付。", scores: { Passion: 0, Rationality: 0, Independence: 0, Devotion: 2 } }
      ]
    },
    {
      id: 2,
      story: "為了前往命運的起點，身為騎士學徒的你必須選擇帶上一件最重要的隨身裝備。你選擇了：",
      options: [
        { text: "一柄祖傳的雙手巨劍，鋒利無匹，準備在戰鬥中展現最無畏的英姿。", scores: { Passion: 2, Rationality: 0, Independence: 0, Devotion: 0 } },
        { text: "一套精密的黃銅星盤與指南針，確保自己在任何複雜的荒野中都不會迷失方向。", scores: { Passion: 0, Rationality: 2, Independence: 0, Devotion: 0 } },
        { text: "一襲隱蔽性極佳的深灰色斗篷，防風遮雨，能讓自己隨時隱入暗處獨立行動。", scores: { Passion: 0, Rationality: 0, Independence: 2, Devotion: 0 } },
        { text: "一面雕刻著守護天使與薔薇花藤的圓盾，發誓將用它保護自己未來唯一的愛人。", scores: { Passion: 0, Rationality: 0, Independence: 0, Devotion: 2 } }
      ]
    },
    {
      id: 3,
      story: "你騎馬穿過一片荒涼的迷霧沼澤。突然，遠處傳來呼救聲，似乎有人被野獸襲擊。然而你若前去營救，可能會耽誤命運之約的時間。你會：",
      options: [
        { text: "拔出巨劍，大吼一聲拍馬衝向野獸！熱血不容許自己有絲毫的退縮與猶豫。", scores: { Passion: 2, Rationality: 0, Independence: 0, Devotion: 0 } },
        { text: "迅速觀察野獸的數量與沼澤地形，用石塊和圈套引開野獸，用最安全有效的方法救人。", scores: { Passion: 0, Rationality: 2, Independence: 0, Devotion: 0 } },
        { text: "判斷被襲者是否有自救能力。若風險過高，選擇繞道前行，自己的任務才是第一優先。", scores: { Passion: 0, Rationality: 0, Independence: 2, Devotion: 0 } },
        { text: "不忍見任何人受難，心中祈禱命運的寬容，哪怕耽誤約定也要將傷者護送安全地帶。", scores: { Passion: 0, Rationality: 0, Independence: 0, Devotion: 2 } }
      ]
    },
    {
      id: 4,
      story: "你終於抵達了巍峨的古堡。古堡的哨崗要求你出示通行證，否則將以入侵者罪名將你逮捕。此時你會：",
      options: [
        { text: "朗聲宣告自己的名號與勇氣，挑釁守衛，相信實力能證明自己的通行權。", scores: { Passion: 2, Rationality: 0, Independence: 0, Devotion: 0 } },
        { text: "拿出白鴿帶來的信件，指出上面的金色領主徽章，用邏輯與法規條理說服守衛。", scores: { Passion: 0, Rationality: 2, Independence: 0, Devotion: 0 } },
        { text: "不與守衛正面衝突。假裝轉身離去，實則繞到城堡後方的常春藤外牆攀爬而入。", scores: { Passion: 0, Rationality: 0, Independence: 2, Devotion: 0 } },
        { text: "誠懇地向守衛訴說自己是為了一份真摯的誓約而來，言詞懇切，以真情打動對方。", scores: { Passion: 0, Rationality: 0, Independence: 0, Devotion: 2 } }
      ]
    },
    {
      id: 5,
      story: "你步入奢華的宴會廳。在面具華爾滋的隊伍中，你與一位身穿水彩長裙、雙眸如星的女子四目相對。你體內的熱血彷彿瞬間沸騰。你會：",
      options: [
        { text: "立刻排開人群走到她面前，行一個標準的騎士禮，熾熱地邀請她共舞。", scores: { Passion: 2, Rationality: 0, Independence: 0, Devotion: 0 } },
        { text: "在遠處端著酒杯，冷靜打量她的舉止與氣質，思考她是否就是寫信給你的神祕人。", scores: { Passion: 0, Rationality: 2, Independence: 0, Devotion: 0 } },
        { text: "對她點頭致意，但並不急於靠近。轉身靠在石柱旁，享受喧囂之外的安靜。", scores: { Passion: 0, Rationality: 0, Independence: 2, Devotion: 0 } },
        { text: "心懷敬畏與溫柔，默默注視著她，發誓如果能與她共舞，自己願意付出一切代價。", scores: { Passion: 0, Rationality: 0, Independence: 0, Devotion: 2 } }
      ]
    },
    {
      id: 6,
      story: "共舞時，一位傲慢的年輕貴族突然衝過來，無理地推開你，並挑釁地將手套扔在你的腳下，要求與你決鬥。看著心儀的女子在場，你會：",
      options: [
        { text: "憤怒地撿起手套，厲聲迎戰！要在她面前用武力徹底擊碎這個狂妄之徒的尊嚴。", scores: { Passion: 2, Rationality: 0, Independence: 0, Devotion: 0 } },
        { text: "冷笑一聲，用辛辣幽默的言詞回擊，點出對方的失禮與荒謬，讓旁人發笑，智取化解。", scores: { Passion: 0, Rationality: 2, Independence: 0, Devotion: 0 } },
        { text: "不屑與愚蠢之人爭鬥。轉頭徵詢女子的意見，若她感到不適，便直接帶她優雅離去。", scores: { Passion: 0, Rationality: 0, Independence: 2, Devotion: 0 } },
        { text: "默默護在女子身前擋住危險，沉著地接受挑戰，宣示自己誓死捍衛她的名譽與安全。", scores: { Passion: 0, Rationality: 0, Independence: 0, Devotion: 2 } }
      ]
    },
    {
      id: 7,
      story: "為了避開喧囂，你們穿過鐵線蓮拱門來到森林深處。月光下，有一處爬滿青苔的古老遺跡。在廢墟石碑前，你與她並肩坐下，你會：",
      options: [
        { text: "興奮地談論這片遺跡可能隱藏的英雄傳說，手舞足蹈，分享你熾熱的夢想。", scores: { Passion: 2, Rationality: 0, Independence: 0, Devotion: 0 } },
        { text: "仔細研究石碑上的古代銘文，向她考證這座廢墟的歷史背景與地理變遷。", scores: { Passion: 0, Rationality: 2, Independence: 0, Devotion: 0 } },
        { text: "靜靜看著遠處的星空，享受這份難得的寂靜，認為彼此保持獨立的空間也是種美。", scores: { Passion: 0, Rationality: 0, Independence: 2, Devotion: 0 } },
        { text: "溫柔地看著她的側臉，輕聲詢問她的過去與夢想，渴望傾聽她心底最深處的聲音。", scores: { Passion: 0, Rationality: 0, Independence: 0, Devotion: 2 } }
      ]
    },
    {
      id: 8,
      story: "她從胸口取下一枚刻有薔薇圖案的家徽銅章遞給你，說這是她家族相傳的信物。拿著這枚徽章，你發誓：",
      options: [
        { text: "「這代表我們激情的見證！」一定要將它鑲嵌在自己的佩劍上，與生命同在。", scores: { Passion: 2, Rationality: 0, Independence: 0, Devotion: 0 } },
        { text: "「我會妥善保管。」冷靜地將它放入貼身暗袋，作為未來聯絡或識別的信物。", scores: { Passion: 0, Rationality: 2, Independence: 0, Devotion: 0 } },
        { text: "「感謝你的信任。」接受這份心意，但也表示自己不需要依靠徽章來證明忠誠。", scores: { Passion: 0, Rationality: 0, Independence: 2, Devotion: 0 } },
        { text: "「人在章在。」誓言這枚徽章重於自己的生命，將用一生去守護徽章代表的主人。", scores: { Passion: 0, Rationality: 0, Independence: 0, Devotion: 2 } }
      ]
    },
    {
      id: 9,
      story: "幾天後，你在營地收到一封沒有署名的告密信，聲稱你心儀的她其實是敵對家族的間諜，接近你另有目的。你會：",
      options: [
        { text: "怒火中燒！直接騎馬去找她，當面直白地質問她是否背叛了你們的感情。", scores: { Passion: 2, Rationality: 0, Independence: 0, Devotion: 0 } },
        { text: "保持絕對冷靜。私下調查告密信的來源，並暗中核實她的身世背景，用事實說話。", scores: { Passion: 0, Rationality: 2, Independence: 0, Devotion: 0 } },
        { text: "付之一笑。不管她是誰，自己都有足夠的實力應對任何變故，感情不該被流言左右。", scores: { Passion: 0, Rationality: 0, Independence: 2, Devotion: 0 } },
        { text: "拒絕相信。將信揉碎燒毀，堅信自己眼睛看到的溫柔，誓言永遠信任她。", scores: { Passion: 0, Rationality: 0, Independence: 0, Devotion: 2 } }
      ]
    },
    {
      id: 10,
      story: "在行軍經過的異國市集上，你打算挑選一件禮物寄送給遠方的她。你選擇了：",
      options: [
        { text: "一顆火紅如烈焰的天然紅寶石原石，代表自己狂熱、不加掩飾的愛意。", scores: { Passion: 2, Rationality: 0, Independence: 0, Devotion: 0 } },
        { text: "一幅詳盡繪製的王國全境星圖，能夠幫助她在旅行或夜晚找到方向。", scores: { Passion: 0, Rationality: 2, Independence: 0, Devotion: 0 } },
        { text: "一支用銀杏葉銀飾做成、能防身又便於攜帶的精巧短羽鋼筆。", scores: { Passion: 0, Rationality: 0, Independence: 2, Devotion: 0 } },
        { text: "一枚由同心青金石雕刻而成的誓言護身符，祈求神明保佑她一生平安順遂。", scores: { Passion: 0, Rationality: 0, Independence: 0, Devotion: 2 } }
      ]
    },
    {
      id: 11,
      story: "你突然聽聞別人口中關於她的傳言，說她即將被許配給一位富有的鄰國公爵，婚禮將在下個月舉行。你的第一反應是：",
      options: [
        { text: "「我絕不允許！」恨不得立刻隻身闖入公爵府邸，帶她逃離這場沒有愛情的婚姻。", scores: { Passion: 2, Rationality: 0, Independence: 0, Devotion: 0 } },
        { text: "冷靜客觀地分析這樁政治聯姻背後的家族利益衝突，思索解決此局勢的良策。", scores: { Passion: 0, Rationality: 2, Independence: 0, Devotion: 0 } },
        { text: "雖然難過，但認為這是她個人的選擇。若她妥協，自己也會收回感情，各自安好。", scores: { Passion: 0, Rationality: 0, Independence: 2, Devotion: 0 } },
        { text: "心如刀割，但發誓只要她能幸福，自己即使退回到陰影中默默守護，也在所不惜。", scores: { Passion: 0, Rationality: 0, Independence: 0, Devotion: 2 } }
      ]
    },
    {
      id: 12,
      story: "在一次任務中，你遭遇了突如其來的暴風雨，被困在海岸邊一處荒廢的古老燈塔中。風浪拍擊著石牆，你會：",
      options: [
        { text: "迎著暴風雨站在燈塔頂端，向著咆哮的大海吶喊，發洩心中壓抑的強烈情感。", scores: { Passion: 2, Rationality: 0, Independence: 0, Devotion: 0 } },
        { text: "檢查燈塔內殘存的柴火與淡水，修補漏雨的窗戶，並記錄風暴規律，理性等待晴天。", scores: { Passion: 0, Rationality: 2, Independence: 0, Devotion: 0 } },
        { text: "點燃一支蠟燭，安靜地擦拭自己的盔甲與佩劍。孤獨是修行，自己早已習慣獨立。", scores: { Passion: 0, Rationality: 0, Independence: 2, Devotion: 0 } },
        { text: "在黑暗中看著象徵思念的徽章，虔誠地為遠方的她祈禱，希望她此時平安無憂。", scores: { Passion: 0, Rationality: 0, Independence: 0, Devotion: 2 } }
      ]
    },
    {
      id: 13,
      story: "國王因為你的赫赫戰功，決定賜予你高官厚祿與領地，條件是你必須娶國王的姪女為妻，這意味著你必須徹底放棄她。在王座前，你：",
      options: [
        { text: "憤而拒絕，直言自己心中已有摯愛，絕不拿愛情做政治交易，甚至不惜當場棄劍。", scores: { Passion: 2, Rationality: 0, Independence: 0, Devotion: 0 } },
        { text: "委婉陳詞，以自己德行不足、更願駐守邊疆為由，理智且體面地化解國王的逼婚。", scores: { Passion: 0, Rationality: 2, Independence: 0, Devotion: 0 } },
        { text: "謝絕賞賜，表示自己追求的是戰場的榮譽與心靈的自由，不願受宮廷枷鎖束縛。", scores: { Passion: 0, Rationality: 0, Independence: 2, Devotion: 0 } },
        { text: "單膝跪地，堅定表示自己的靈魂與誓言早已獻給了唯一的人，縱死也絕不娶旁人。", scores: { Passion: 0, Rationality: 0, Independence: 0, Devotion: 2 } }
      ]
    },
    {
      id: 14,
      story: "你們相約在暴風雨過後的小鎮老橡樹下見面。你在雨後的泥濘中等了三個小時，她卻因家族禁錮未能前來。此時你：",
      options: [
        { text: "不顧一切地衝向她家族的古堡，準備打破緊閉的大門，去確認她的安危！", scores: { Passion: 2, Rationality: 0, Independence: 0, Devotion: 0 } },
        { text: "冷靜思考她未到的原因，推測她可能被軟禁。決定先撤退，暗中策劃營救方案。", scores: { Passion: 0, Rationality: 2, Independence: 0, Devotion: 0 } },
        { text: "在樹皮上刻下自己平安的標記，隨即離去。相信她有能力處理，不作無謂等待。", scores: { Passion: 0, Rationality: 0, Independence: 2, Devotion: 0 } },
        { text: "繼續站在寒風泥濘中等待，直到深夜。心想只要她還安全，哪怕等到天明也無悔。", scores: { Passion: 0, Rationality: 0, Independence: 0, Devotion: 2 } }
      ]
    },
    {
      id: 15,
      story: "家族長老以她家族的名譽與生命威脅，逼迫你離開這個國家，永遠不得與她相見。面對這份沉重的壓迫，你會：",
      options: [
        { text: "怒吼反抗！帶領忠誠於自己的部下，不惜與整個保守勢力決裂，開闢愛情的生路。", scores: { Passion: 2, Rationality: 0, Independence: 0, Devotion: 0 } },
        { text: "假裝妥協出發，實則暗中聯合長老們的政敵，用智謀與權術將阻礙勢力連根拔起。", scores: { Passion: 0, Rationality: 2, Independence: 0, Devotion: 0 } },
        { text: "接受流放。相信命運是自由的，自己在國外也能建功立業，總有一天會以強者姿態歸來。", scores: { Passion: 0, Rationality: 0, Independence: 2, Devotion: 0 } },
        { text: "為了她的安全與家族平安，默默背起行囊走向異鄉，甘願將所有的痛苦獨自承受。", scores: { Passion: 0, Rationality: 0, Independence: 0, Devotion: 2 } }
      ]
    },
    {
      id: 16,
      story: "英雄的旅程終將謝幕，古老的故事書緩緩合上。你希望後世的行吟詩人在歌頌你的愛情時，唱出哪句歌詞：",
      options: [
        { text: "「他的愛如燃燒的流星，在黑夜裡劃出最耀眼、最狂熱的軌跡。」", scores: { Passion: 2, Rationality: 0, Independence: 0, Devotion: 0 } },
        { text: "「智慧與理智是他的長劍，斬斷命運的糾葛，守護著永恆的真理。」", scores: { Passion: 0, Rationality: 2, Independence: 0, Devotion: 0 } },
        { text: "「他自荒野而來，歸於孤獨的榮耀。他是自己靈魂唯一的君王。」", scores: { Passion: 0, Rationality: 0, Independence: 2, Devotion: 0 } },
        { text: "「縱使世界毀滅、肉身化為塵土，他的誓言與忠誠依然萬世長存。」", scores: { Passion: 0, Rationality: 0, Independence: 0, Devotion: 2 } }
      ]
    }
  ]
};
