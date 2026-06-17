// app.js - 戀愛戲劇學院 核心邏輯程式

document.addEventListener('DOMContentLoaded', () => {
  // === 1. 系統狀態與資料初始化 ===
  const state = {
    gender: 'female',      // 'female' 或 'male'
    currentSubpage: 0,     // 0 至 3 (16題分4頁，每頁4題)
    answers: {},           // 儲存格式: { questionId: selectedOptionIndex }
    matchedCharacter: null // 匹配到的角色物件
  };

  // 12個角色的標準向量與基礎全球統計百分比 (用於排行榜初始數據)
  const basePercentages = {
    juliet: 11.2, ophelia: 7.8, beatrice: 8.5, rosalind: 9.3, carmen: 6.4, violetta: 8.0,
    romeo: 10.5, hamlet: 8.2, donjose: 5.9, figaro: 9.1, orpheus: 7.5, cyrano: 7.6
  };

  // === 2. DOM 元素選取 ===
  const pages = {
    cover: document.getElementById('page-cover'),
    gender: document.getElementById('page-gender'),
    prologue: document.getElementById('page-prologue'),
    quiz: document.getElementById('page-quiz'),
    transition: document.getElementById('page-transition'),
    result: document.getElementById('page-result'),
    leaderboard: document.getElementById('page-leaderboard')
  };

  const fadeOverlay = (() => {
    const el = document.createElement('div');
    el.className = 'page-fade-overlay';
    document.body.appendChild(el);
    return el;
  })();
  const prologueContent = document.getElementById('prologue-content');
  const questionsContainer = document.getElementById('questions-list-container');
  const progressBar = document.getElementById('quiz-progress-bar');
  const progressText = document.getElementById('quiz-progress-text');
  
  // 按鈕
  const btnStartQuiz = document.getElementById('btn-start-quiz');
  const btnToQuiz = document.getElementById('btn-to-quiz');
  const btnQuizPrev = document.getElementById('btn-quiz-prev');
  const btnQuizNext = document.getElementById('btn-quiz-next');
  const btnDownloadPdf = document.getElementById('btn-download-pdf');
  const btnShowShare = document.getElementById('btn-show-share');
  const btnShowLeaderboard = document.getElementById('btn-show-leaderboard');
  const btnRestart = document.getElementById('btn-restart');
  const btnBackToResult = document.getElementById('btn-back-to-result');
  const btnLeaderboardRestart = document.getElementById('btn-leaderboard-restart');
  
  // 分享模態框
  const shareModal = document.getElementById('share-modal');
  const btnCloseShare = document.getElementById('btn-close-share');
  const shareImagePreview = document.getElementById('share-image-preview');
  const btnDownloadImage = document.getElementById('btn-download-image');

  // === 3. 背景粒子與落花系統 ===
  const canvas = document.getElementById('particle-canvas');
  const ctx = canvas.getContext('2d');
  
  let particles = [];
  const maxParticles = 60;
  
  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  
  window.addEventListener('resize', resizeCanvas);
  resizeCanvas();
  
  class Particle {
    constructor() {
      this.reset();
      this.y = Math.random() * canvas.height;
    }
    
    reset() {
      this.x = Math.random() * canvas.width;
      this.y = -20;
      this.size = Math.random() * 4 + 1;
      this.speedY = Math.random() * 1 + 0.5;
      this.speedX = Math.random() * 1 - 0.3;
      this.type = Math.random() > 0.6 ? 'petal' : 'sparkle';
      this.opacity = Math.random() * 0.5 + 0.3;
      this.rotation = Math.random() * 360;
      this.rotationSpeed = Math.random() * 2 - 1;
    }
    
    update() {
      this.y += this.speedY;
      this.x += this.speedX;
      this.rotation += this.rotationSpeed;
      
      // 飄落到底部或越過側邊時重置
      if (this.y > canvas.height + 20 || this.x < -20 || this.x > canvas.width + 20) {
        this.reset();
      }
    }
    
    draw() {
      ctx.save();
      ctx.globalAlpha = this.opacity;
      
      if (this.type === 'sparkle') {
        // 金色微粒 - 採用雙層填充模擬漸層發光，避免 createRadialGradient 的昂貴開銷
        // 外層淡金色柔光
        ctx.beginPath();
        ctx.fillStyle = 'rgba(200, 169, 106, 0.35)';
        ctx.arc(this.x, this.y, this.size * 2, 0, Math.PI * 2);
        ctx.fill();
        
        // 內層高亮核心
        ctx.beginPath();
        ctx.fillStyle = 'rgba(252, 246, 186, 0.9)';
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
      } else {
        // 柔和玫瑰色花瓣
        ctx.translate(this.x, this.y);
        ctx.rotate(this.rotation * Math.PI / 180);
        ctx.fillStyle = '#D7A7A0'; // Dusty Rose
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.bezierCurveTo(-this.size * 2, -this.size * 2, -this.size * 3, this.size, 0, this.size * 3);
        ctx.bezierCurveTo(this.size * 3, this.size, this.size * 2, -this.size * 2, 0, 0);
        ctx.fill();
      }
      
      ctx.restore();
    }
  }
  
  function initParticles() {
    for (let i = 0; i < maxParticles; i++) {
      particles.push(new Particle());
    }
  }
  
  function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => {
      p.update();
      p.draw();
    });
    requestAnimationFrame(animateParticles);
  }
  
  initParticles();
  animateParticles();

  // === 4. SPA 淡出淡入導航 ===
  let isNavigating = false;
  const FADE_OUT_MS = 280;  // 淡出至不透明所需時間
  const FADE_IN_MS  = 350;  // 淡入至完全透明所需時間

  function navigateTo(targetPageId) {
    if (isNavigating) return;
    isNavigating = true;

    // 第一步：淡出 (overlay 淡入 -> 覆蓋畫面)
    requestAnimationFrame(() => {
      fadeOverlay.classList.add('animating');

      // 第二步：在完全覆蓋後切換頁面內容並置頂
      setTimeout(() => {
        Object.keys(pages).forEach(key => pages[key].classList.remove('active'));
        document.getElementById(targetPageId).classList.add('active');
        window.scrollTo({ top: 0, behavior: 'instant' });

        // 第三步：淡入 (overlay 淡出 -> 露出新頁面)
        setTimeout(() => {
          fadeOverlay.classList.remove('animating');
          isNavigating = false;
        }, FADE_IN_MS);

      }, FADE_OUT_MS);
    });
  }

  // === 5. 序章文本與性別分流 ===
  btnStartQuiz.addEventListener('click', () => {
    navigateTo('page-gender');
  });

  const genderCards = document.querySelectorAll('.gender-card');
  genderCards.forEach(card => {
    card.addEventListener('click', () => {
      const selectedGender = card.getAttribute('data-gender');
      state.gender = selectedGender;
      setupPrologue();
      navigateTo('page-prologue');
    });
  });

  function setupPrologue() {
    let text = "";
    if (state.gender === 'female') {
      text = `春天的晨霧覆蓋著薔薇莊園。
      
      某天，你收到一封沒有署名的邀請函。
      
      信中用閃耀的燙金字跡寫著：
      
      <blockquote>「命運的舞會即將開始，
      而你的心，
      將決定故事的結局。」</blockquote>
      
      在這片靜謐的鄉野間，你將翻開屬於你的華麗冒險。`;
    } else {
      text = `你正在風沙漫天的王國邊境巡邏。
      
      忽然，一隻白鴿撲著翅膀落在你的鐵甲肩頭。
      
      牠帶來一封封蠟神秘信件：
      
      <blockquote>「在命運的劇院裡，
      愛情正等待你的選擇。」</blockquote>
      
      握緊你手中的長劍與誓言，踏上這趟考驗靈魂的歸鄉之路。`;
    }
    prologueContent.innerHTML = text;
  }

  btnToQuiz.addEventListener('click', () => {
    state.currentSubpage = 0;
    renderQuizPage();
    navigateTo('page-quiz');
  });

  // === 6. 故事問答渲染與互動 ===
  function renderQuizPage() {
    const list = quizQuestions[state.gender];
    const startIndex = state.currentSubpage * 4;
    const pageQuestions = list.slice(startIndex, startIndex + 4);
    
    // 更新進度條
    const answeredCount = Object.keys(state.answers).length;
    const progressPercent = (answeredCount / 16) * 100;
    progressBar.style.width = `${progressPercent}%`;
    progressText.innerText = `測驗進度 ${Math.round(progressPercent)}% | 第 ${state.currentSubpage + 1} / 4 頁`;
    
    // 渲染問答
    questionsContainer.innerHTML = "";
    pageQuestions.forEach((q, idx) => {
      const globalIdx = startIndex + idx;
      
      const block = document.createElement('div');
      block.className = 'question-block';
      
      const qText = document.createElement('div');
      qText.className = 'question-text';
      qText.innerText = `${globalIdx + 1}. ${q.story}`;
      block.appendChild(qText);
      
      const optContainer = document.createElement('div');
      optContainer.className = 'options-container';
      
      q.options.forEach((opt, optIdx) => {
        const optionTag = document.createElement('div');
        optionTag.className = 'option-tag';
        if (state.answers[globalIdx] === optIdx) {
          optionTag.classList.add('selected');
        }
        
        optionTag.innerText = opt.text;
        optionTag.addEventListener('click', () => {
          // 選取答案
          state.answers[globalIdx] = optIdx;
          
          // 重新整理目前頁的選取狀態
          const children = optContainer.children;
          for (let i = 0; i < children.length; i++) {
            children[i].classList.remove('selected');
          }
          optionTag.classList.add('selected');
          
          // 延遲更新進度條
          const newAnsweredCount = Object.keys(state.answers).length;
          progressBar.style.width = `${(newAnsweredCount / 16) * 100}%`;
          progressText.innerText = `測驗進度 ${Math.round((newAnsweredCount / 16) * 100)}% | 第 ${state.currentSubpage + 1} / 4 頁`;
        });
        
        optContainer.appendChild(optionTag);
      });
      
      block.appendChild(optContainer);
      questionsContainer.appendChild(block);
    });

    // 調整按鈕顯示
    if (state.currentSubpage === 0) {
      btnQuizPrev.innerText = "回序章";
    } else {
      btnQuizPrev.innerText = "上一頁";
    }

    if (state.currentSubpage === 3) {
      btnQuizNext.innerText = "提交並分析";
    } else {
      btnQuizNext.innerText = "下一頁";
    }
  }

  btnQuizPrev.addEventListener('click', () => {
    if (state.currentSubpage > 0) {
      state.currentSubpage--;
      renderQuizPage();
    } else {
      navigateTo('page-prologue');
    }
  });

  btnQuizNext.addEventListener('click', () => {
    // 檢查目前頁的 4 題是否都答了
    const startIndex = state.currentSubpage * 4;
    let pageAllAnswered = true;
    for (let i = 0; i < 4; i++) {
      if (state.answers[startIndex + i] === undefined) {
        pageAllAnswered = false;
        break;
      }
    }
    
    if (!pageAllAnswered) {
      alert("親愛的旅人，本頁中仍有命運的選擇題尚未完成，請隨心選取你的答案。");
      return;
    }
    
    if (state.currentSubpage < 3) {
      state.currentSubpage++;
      renderQuizPage();
    } else {
      // 答完最後一頁，進入過渡分析頁
      runTransitionPage();
    }
  });

  // === 7. 過渡分析頁與羽毛筆書寫動畫 ===
  function runTransitionPage() {
    navigateTo('page-transition');
    
    const statusText = document.getElementById('writing-status');
    const logs = [
      "正在翻閱你的愛情劇本...",
      "研磨墨水，鋪開羊皮紙...",
      "羽毛筆尖在靈魂深處跳舞...",
      "對應星軌，尋求命運的契合...",
      "愛情結局已然揭曉！"
    ];
    
    let logIdx = 0;
    statusText.innerText = logs[0];
    
    const timer = setInterval(() => {
      logIdx++;
      if (logIdx < logs.length) {
        statusText.innerText = logs[logIdx];
      } else {
        clearInterval(timer);
        // 計算結果並前往結果頁
        calculateResult();
        navigateTo('page-result');
      }
    }, 900);
  }

  // === 8. 演算法比對邏輯 ===
  function calculateResult() {
    // 1. 初始化使用者得分
    const userScores = { Passion: 0, Rationality: 0, Independence: 0, Devotion: 0 };
    const qList = quizQuestions[state.gender];
    
    // 2. 加總所有選擇分數
    Object.keys(state.answers).forEach(qIdx => {
      const qNum = parseInt(qIdx);
      const selectedOptIdx = state.answers[qNum];
      const optScores = qList[qNum].options[selectedOptIdx].scores;
      
      userScores.Passion += optScores.Passion;
      userScores.Rationality += optScores.Rationality;
      userScores.Independence += optScores.Independence;
      userScores.Devotion += optScores.Devotion;
    });

    // 3. 尋找匹配角色 (計算歐氏距離最小者)
    const characters = quizResults[state.gender];
    let minDistance = Infinity;
    let bestMatch = null;
    
    characters.forEach(char => {
      const d = Math.sqrt(
        Math.pow(userScores.Passion - char.vector.Passion, 2) +
        Math.pow(userScores.Rationality - char.vector.Rationality, 2) +
        Math.pow(userScores.Independence - char.vector.Independence, 2) +
        Math.pow(userScores.Devotion - char.vector.Devotion, 2)
      );
      if (d < minDistance) {
        minDistance = d;
        bestMatch = char;
      }
    });

    state.matchedCharacter = bestMatch;
    
    // 4. 更新本地排行榜計數
    updateLocalLeaderboard(bestMatch.id);

    // 5. 渲染結果頁面
    displayResult(bestMatch, userScores);
  }

  function updateLocalLeaderboard(charId) {
    const counts = JSON.parse(localStorage.getItem('ld_counts') || '{}');
    counts[charId] = (counts[charId] || 0) + 1;
    localStorage.setItem('ld_counts', JSON.stringify(counts));
  }

  // === 9. 渲染與展示結果資料 ===
  function displayResult(char, userScores) {
    document.getElementById('result-character-name').innerText = char.name;
    document.getElementById('result-play-title').innerText = char.play;
    document.getElementById('result-quote').innerText = char.quote;
    document.getElementById('result-description').innerText = char.description;
    document.getElementById('result-personality').innerText = char.personality;
    document.getElementById('result-best-style').innerText = char.bestStyle;
    
    // 渲染優劣勢 tags
    const strengthCont = document.getElementById('result-strengths');
    strengthCont.innerHTML = "";
    char.strengths.forEach(s => {
      const badge = document.createElement('span');
      badge.className = 'tag-badge';
      badge.innerText = s;
      strengthCont.appendChild(badge);
    });
    
    const weaknessCont = document.getElementById('result-weaknesses');
    weaknessCont.innerHTML = "";
    char.weaknesses.forEach(w => {
      const badge = document.createElement('span');
      badge.className = 'tag-badge';
      badge.innerText = w;
      weaknessCont.appendChild(badge);
    });

    // 渲染黃金配對
    const compatibleCont = document.getElementById('result-compatible-roles');
    compatibleCont.innerHTML = "";
    char.compatible.forEach(roleId => {
      // 在男生與女生名單中尋找該角色
      let foundRole = quizResults.female.find(r => r.id.toLowerCase() === roleId.toLowerCase());
      if (!foundRole) {
        foundRole = quizResults.male.find(r => r.id.toLowerCase() === roleId.toLowerCase());
      }
      
      if (foundRole) {
        const badge = document.createElement('span');
        badge.className = 'tag-badge';
        badge.style.borderColor = 'var(--vintage-gold)';
        badge.style.background = 'rgba(200, 169, 106, 0.15)';
        badge.innerText = foundRole.name.split(" ")[0]; // 僅取中文名
        compatibleCont.appendChild(badge);
      }
    });

    // 注入角色專屬 SVG 插畫
    const illContainer = document.getElementById('result-illustration-svg');
    illContainer.innerHTML = getCharacterSVG(char.symbol, char.themeColor);

    // 渲染雷達圖
    setTimeout(() => {
      drawRadarChart(userScores, char.vector);
    }, 200);
  }

  // === 10. Canvas 雷達圖繪製 ===
  function drawRadarChart(user, target) {
    const rCanvas = document.getElementById('radar-canvas');
    const rCtx = rCanvas.getContext('2d');
    
    const width = rCanvas.width;
    const height = rCanvas.height;
    const centerX = width / 2;
    const centerY = height / 2;
    const radius = 80;
    
    rCtx.clearRect(0, 0, width, height);
    
    // 定義 4 個軸心點座標 (頂部：Passion, 右側：Rationality, 底部：Devotion, 左側：Independence)
    // 依序: 0 = Passion (270度), 1 = Rationality (0度), 2 = Devotion (90度), 3 = Independence (180度)
    const axes = [
      { name: "Passion", angle: -Math.PI / 2 },
      { name: "Rationality", angle: 0 },
      { name: "Devotion", angle: Math.PI / 2 },
      { name: "Independence", angle: Math.PI }
    ];
    
    // 1. 繪製圓形背景網格 (古典星軌感)
    rCtx.strokeStyle = 'rgba(200, 169, 106, 0.2)';
    rCtx.lineWidth = 1;
    for (let r = 1; r <= 5; r++) {
      rCtx.beginPath();
      rCtx.arc(centerX, centerY, (radius / 5) * r, 0, Math.PI * 2);
      rCtx.stroke();
    }
    
    // 2. 繪製十字主軸線
    rCtx.beginPath();
    rCtx.moveTo(centerX - radius - 10, centerY);
    rCtx.lineTo(centerX + radius + 10, centerY);
    rCtx.moveTo(centerX, centerY - radius - 10);
    rCtx.lineTo(centerX, centerY + radius + 10);
    rCtx.stroke();
    
    // 3. 標註文字
    rCtx.fillStyle = '#4A563E'; // Forest Moss dark
    rCtx.font = '10px "Cinzel", "Noto Serif TC", serif';
    rCtx.textAlign = 'center';
    rCtx.textBaseline = 'middle';
    
    rCtx.fillText("Passion", centerX, centerY - radius - 18);
    rCtx.fillText("Rationality", centerX + radius + 25, centerY);
    rCtx.fillText("Devotion", centerX, centerY + radius + 18);
    rCtx.fillText("Independence", centerX - radius - 28, centerY);
    
    // 4. 計算得分頂點座標 (最大得分為 32 分，正常落在 0-16 區間。我們將最大值定為 16)
    // 為了美觀，將數值比例調節，最大上限為 16
    const getCoordinates = (scores) => {
      // scores 屬性對應
      const values = [
        Math.min(scores.Passion, 16),
        Math.min(scores.Rationality, 16),
        Math.min(scores.Devotion, 16),
        Math.min(scores.Independence, 16)
      ];
      
      return axes.map((axis, i) => {
        const val = values[i];
        const valPct = val / 16;
        const x = centerX + Math.cos(axis.angle) * radius * valPct;
        const y = centerY + Math.sin(axis.angle) * radius * valPct;
        return { x, y };
      });
    };
    
    const userPoints = getCoordinates(user);
    
    // 5. 繪製使用者多邊形 (水彩半透明效果)
    rCtx.fillStyle = 'rgba(215, 167, 160, 0.55)'; // Dusty Rose 半透明
    rCtx.strokeStyle = '#D7A7A0'; // Dusty Rose
    rCtx.lineWidth = 2.5;
    
    rCtx.beginPath();
    rCtx.moveTo(userPoints[0].x, userPoints[0].y);
    for (let i = 1; i < userPoints.length; i++) {
      rCtx.lineTo(userPoints[i].x, userPoints[i].y);
    }
    rCtx.closePath();
    rCtx.fill();
    rCtx.stroke();
    
    // 6. 繪製小圓點
    rCtx.fillStyle = '#C53030'; // Crimson Rose
    userPoints.forEach(p => {
      rCtx.beginPath();
      rCtx.arc(p.x, p.y, 4, 0, Math.PI * 2);
      rCtx.fill();
    });
  }

  // === 11. 角色專屬手繪向量圖 (SVG) ===
  function getCharacterSVG(symbol, color) {
    const strokeColor = '#4A563E'; // Forest Moss 深色
    
    let symbolContent = "";
    if (symbol === 'rose') {
      symbolContent = `
        <!-- 玫瑰花瓣與刺 -->
        <path d="M100,60 C90,40 70,55 75,75 C70,60 55,60 55,75 C55,95 85,115 100,135 C115,115 145,95 145,75 C145,60 130,60 125,75 C130,55 110,40 100,60 Z" fill="${color}" stroke="${strokeColor}" stroke-width="2.5" />
        <path d="M100,85 C95,80 90,83 90,90 C95,95 105,90 100,85 Z" fill="rgba(255,255,255,0.3)" />
        <!-- 莖與刺 -->
        <path d="M100,135 Q100,165 95,170" fill="none" stroke="${strokeColor}" stroke-width="2.5" />
        <polygon points="100,145 105,147 100,150" fill="${strokeColor}" />
        <polygon points="98,155 93,157 98,160" fill="${strokeColor}" />
        <!-- 葉子 -->
        <path d="M100,150 Q120,145 125,155 Q110,160 100,150 Z" fill="#A8B89A" stroke="${strokeColor}" stroke-width="1.5" />
      `;
    } else if (symbol === 'rosemary') {
      symbolContent = `
        <!-- 野花與迷迭香草葉 -->
        <path d="M100,170 C90,140 110,100 80,60" fill="none" stroke="${strokeColor}" stroke-width="2.5" />
        <path d="M100,170 C110,145 95,110 120,70" fill="none" stroke="${strokeColor}" stroke-width="2.5" />
        <!-- 綠色細長葉片 -->
        <path d="M92,120 Q80,115 78,125 Z" fill="#A8B89A" stroke="${strokeColor}" stroke-width="1.5" />
        <path d="M107,130 Q120,125 122,135 Z" fill="#A8B89A" stroke="${strokeColor}" stroke-width="1.5" />
        <path d="M88,90 Q75,85 70,95 Z" fill="#A8B89A" stroke="${strokeColor}" stroke-width="1.5" />
        <path d="M112,100 Q125,95 128,105 Z" fill="#A8B89A" stroke="${strokeColor}" stroke-width="1.5" />
        <!-- 小碎花 -->
        <circle cx="80" cy="60" r="6" fill="${color}" stroke="${strokeColor}" stroke-width="1.5" />
        <circle cx="120" cy="70" r="6" fill="${color}" stroke="${strokeColor}" stroke-width="1.5" />
        <circle cx="95" cy="110" r="5" fill="#FAF6EE" stroke="${strokeColor}" stroke-width="1.5" />
      `;
    } else if (symbol === 'feather') {
      symbolContent = `
        <!-- 羽毛筆與墨水瓶 -->
        <rect x="75" y="130" width="50" height="35" rx="5" fill="#A8B89A" stroke="${strokeColor}" stroke-width="2.5" />
        <rect x="87" y="120" width="26" height="10" fill="#C8A96A" stroke="${strokeColor}" stroke-width="2" />
        <!-- 墨水瓶中標籤 -->
        <rect x="85" y="138" width="30" height="18" fill="#F7F0E6" stroke="${strokeColor}" stroke-width="1" />
        <line x1="90" y1="147" x2="110" y2="147" stroke="${strokeColor}" stroke-width="1.5" />
        <!-- 斜插的羽毛 -->
        <path d="M140,40 Q110,80 98,125" fill="none" stroke="${strokeColor}" stroke-width="3" />
        <path d="M140,40 Q120,60 110,95 Q102,110 98,125 Q112,110 120,95 Q135,70 140,40 Z" fill="${color}" stroke="${strokeColor}" stroke-width="1.5" />
        <!-- 羽毛細細的紋理 -->
        <line x1="120" y1="70" x2="132" y2="65" stroke="${strokeColor}" stroke-width="1" />
        <line x1="113" y1="85" x2="125" y2="80" stroke="${strokeColor}" stroke-width="1" />
        <line x1="106" y1="100" x2="118" y2="95" stroke="${strokeColor}" stroke-width="1" />
      `;
    } else if (symbol === 'leaf') {
      symbolContent = `
        <!-- 常春藤樹葉裝飾圈 -->
        <circle cx="100" cy="100" r="60" fill="none" stroke="${strokeColor}" stroke-width="2.5" stroke-dasharray="10,5" />
        <!-- 圍繞的小綠葉 -->
        <path d="M100,30 Q90,20 100,10 Q110,20 100,30 Z" fill="${color}" stroke="${strokeColor}" stroke-width="1.5" />
        <path d="M160,100 Q170,90 180,100 Q170,110 160,100 Z" fill="${color}" stroke="${strokeColor}" stroke-width="1.5" />
        <path d="M100,170 Q110,180 100,190 Q90,180 100,170 Z" fill="${color}" stroke="${strokeColor}" stroke-width="1.5" />
        <path d="M40,100 Q30,110 20,100 Q30,90 40,100 Z" fill="${color}" stroke="${strokeColor}" stroke-width="1.5" />
        <!-- 兩片橡樹葉 -->
        <path d="M75,90 C60,80 65,110 75,120 C85,110 90,80 75,90 Z" fill="#A8B89A" stroke="${strokeColor}" stroke-width="1.5" />
        <path d="M125,90 C140,80 135,110 125,120 C115,110 110,80 125,90 Z" fill="#A8B89A" stroke="${strokeColor}" stroke-width="1.5" />
      `;
    } else if (symbol === 'fire') {
      symbolContent = `
        <!-- 祭壇與火焰 -->
        <path d="M60,150 L140,150 L130,170 L70,170 Z" fill="#C8A96A" stroke="${strokeColor}" stroke-width="2.5" />
        <rect x="75" y="125" width="50" height="25" fill="#A8B89A" stroke="${strokeColor}" stroke-width="2" />
        <!-- 燃燒的火焰 -->
        <path d="M100,30 C120,60 130,80 120,110 C110,125 90,125 80,110 C70,80 80,60 100,30 Z" fill="${color}" stroke="${strokeColor}" stroke-width="2.5" />
        <path d="M100,60 C110,80 115,90 110,110 C105,118 95,118 90,110 C85,90 90,80 100,60 Z" fill="#FFC837" />
      `;
    } else if (symbol === 'camellia') {
      symbolContent = `
        <!-- 茶花與綠葉 -->
        <path d="M70,110 Q40,120 50,140 Q75,140 85,125 Z" fill="#A8B89A" stroke="${strokeColor}" stroke-width="1.5" />
        <path d="M130,110 Q160,120 150,140 Q125,140 115,125 Z" fill="#A8B89A" stroke="${strokeColor}" stroke-width="1.5" />
        <!-- 圓形茶花瓣 -->
        <circle cx="100" cy="100" r="45" fill="${color}" stroke="${strokeColor}" stroke-width="2.5" />
        <!-- 內圈花瓣 -->
        <circle cx="100" cy="100" r="30" fill="#FAF6EE" stroke="${strokeColor}" stroke-width="2" />
        <circle cx="100" cy="100" r="15" fill="#E2C39B" stroke="${strokeColor}" stroke-width="1.5" />
        <!-- 黃色花蕊 -->
        <circle cx="95" cy="98" r="3" fill="#C8A96A" />
        <circle cx="105" cy="98" r="3" fill="#C8A96A" />
        <circle cx="100" cy="106" r="3" fill="#C8A96A" />
      `;
    } else if (symbol === 'sword-rose') {
      symbolContent = `
        <!-- 騎士長劍 -->
        <rect x="96" y="20" width="8" height="110" rx="3" fill="#CCCCCC" stroke="${strokeColor}" stroke-width="2.5" />
        <path d="M70,130 L130,130 L100,140 Z" fill="#C8A96A" stroke="${strokeColor}" stroke-width="2" />
        <rect x="93" y="140" width="14" height="35" fill="#C8A96A" stroke="${strokeColor}" stroke-width="2" />
        <circle cx="100" cy="180" r="8" fill="#C8A96A" stroke="${strokeColor}" stroke-width="2" />
        <!-- 繞劍的薔薇蔓藤 -->
        <path d="M85,50 Q105,70 95,90 T115,130" fill="none" stroke="${strokeColor}" stroke-width="2" />
        <circle cx="85" cy="50" r="8" fill="${color}" stroke="${strokeColor}" stroke-width="1.5" />
        <circle cx="108" cy="105" r="7" fill="${color}" stroke="${strokeColor}" stroke-width="1.5" />
        <path d="M75,70 Q70,65 80,60" fill="none" stroke="${strokeColor}" stroke-width="1.5" />
      `;
    } else if (symbol === 'skull-book') {
      symbolContent = `
        <!-- 古老書籍與星星 -->
        <rect x="50" y="80" width="100" height="70" rx="5" fill="#7D5B68" stroke="${strokeColor}" stroke-width="2.5" />
        <rect x="45" y="85" width="10" height="60" fill="#C8A96A" stroke="${strokeColor}" stroke-width="1.5" />
        <!-- 書頁紋路 -->
        <line x1="140" y1="85" x2="140" y2="145" stroke="#FAF6EE" stroke-width="2" />
        <line x1="145" y1="85" x2="145" y2="145" stroke="#FAF6EE" stroke-width="2" />
        <!-- 象徵思考與命運的神秘符號 -->
        <polygon points="100,95 105,108 118,108 108,118 112,130 100,122 88,130 92,118 82,108 95,108" fill="${color}" stroke="${strokeColor}" stroke-width="1.5" />
        <circle cx="70" cy="105" r="3" fill="#C8A96A" />
        <circle cx="130" cy="120" r="3" fill="#C8A96A" />
      `;
    } else if (symbol === 'chains-rose') {
      symbolContent = `
        <!-- 鎖鏈與荊棘玫瑰 -->
        <!-- 鎖鏈環 -->
        <rect x="70" y="80" width="60" height="40" rx="20" fill="none" stroke="#8FA3A6" stroke-width="4" />
        <rect x="80" y="60" width="40" height="80" rx="20" fill="none" stroke="#5A6978" stroke-width="4" />
        <!-- 纏繞的玫瑰花枝與花瓣 -->
        <path d="M60,110 Q100,50 140,110" fill="none" stroke="${strokeColor}" stroke-width="2" stroke-dasharray="4,2" />
        <circle cx="100" cy="50" r="9" fill="${color}" stroke="${strokeColor}" stroke-width="2" />
        <!-- 荊棘刺 -->
        <polygon points="80,80 75,75 83,78" fill="${strokeColor}" />
        <polygon points="120,80 125,75 117,78" fill="${strokeColor}" />
      `;
    } else if (symbol === 'guitar-mask') {
      symbolContent = `
        <!-- 曼陀林與戲劇面具 -->
        <!-- 樂器輪廓 -->
        <ellipse cx="80" cy="130" rx="25" ry="35" fill="#E2C39B" stroke="${strokeColor}" stroke-width="2.5" />
        <rect x="76" y="50" width="8" height="50" fill="#C8A96A" stroke="${strokeColor}" stroke-width="2" />
        <polygon points="70,50 90,50 80,40" fill="${strokeColor}" />
        <!-- 面具 -->
        <path d="M110,90 C110,75 145,75 145,95 C145,115 110,120 110,90 Z" fill="${color}" stroke="${strokeColor}" stroke-width="2" />
        <!-- 眼部孔洞 -->
        <circle cx="123" cy="92" r="4" fill="#FAF6EE" />
        <circle cx="137" cy="92" r="4" fill="#FAF6EE" />
      `;
    } else if (symbol === 'lyre') {
      symbolContent = `
        <!-- 里拉琴/豎琴 -->
        <!-- 琴弓主體 -->
        <path d="M65,60 L75,150 Q100,165 125,150 L135,60" fill="none" stroke="#C8A96A" stroke-width="4.5" />
        <!-- 橫樑 -->
        <rect x="60" y="55" width="80" height="10" rx="2" fill="#C8A96A" stroke="${strokeColor}" stroke-width="2" />
        <!-- 底座 -->
        <rect x="80" y="145" width="40" height="15" rx="3" fill="#A8B89A" stroke="${strokeColor}" stroke-width="2" />
        <!-- 琴弦 -->
        <line x1="82" y1="65" x2="82" y2="145" stroke="${color}" stroke-width="1.5" />
        <line x1="91" y1="65" x2="91" y2="145" stroke="${color}" stroke-width="1.5" />
        <line x1="100" y1="65" x2="100" y2="145" stroke="${color}" stroke-width="1.5" />
        <line x1="109" y1="65" x2="109" y2="145" stroke="${color}" stroke-width="1.5" />
        <line x1="118" y1="65" x2="118" y2="145" stroke="${color}" stroke-width="1.5" />
      `;
    } else if (symbol === 'quill-sword') {
      symbolContent = `
        <!-- 交叉的鋼筆羽毛與擊劍 -->
        <!-- 擊劍/西洋劍 -->
        <line x1="60" y1="140" x2="140" y2="60" stroke="#CCCCCC" stroke-width="3.5" stroke-linecap="round" />
        <circle cx="60" cy="140" r="10" fill="#C8A96A" stroke="${strokeColor}" stroke-width="2" />
        <!-- 交叉羽毛筆 -->
        <path d="M60,60 Q90,90 140,140" fill="none" stroke="${strokeColor}" stroke-width="3" />
        <path d="M60,60 Q80,75 105,105 L115,115 Q95,100 80,80 Z" fill="${color}" stroke="${strokeColor}" stroke-width="1.5" />
        <!-- 金色緞帶裝飾 -->
        <path d="M75,100 Q100,110 125,100" fill="none" stroke="#C8A96A" stroke-width="2" />
      `;
    }
    
    return `
      <svg viewBox="0 0 200 200" width="100%" height="220" style="display:block; margin:0 auto;">
        <!-- 圓形裝飾外框 -->
        <circle cx="100" cy="100" r="85" fill="none" stroke="#C8A96A" stroke-width="1.5" />
        <circle cx="100" cy="100" r="80" fill="none" stroke="#C8A96A" stroke-width="2.5" stroke-dasharray="5,3" />
        <!-- 植物藤蔓背景葉片 -->
        <path d="M35,160 Q20,130 30,100 Q40,120 35,160 Z" fill="#A8B89A" opacity="0.6" />
        <path d="M165,160 Q180,130 170,100 Q160,120 165,160 Z" fill="#A8B89A" opacity="0.6" />
        ${symbolContent}
      </svg>
    `;
  }

  // === 12. 戀愛戲劇排行榜邏輯 ===
  btnShowLeaderboard.addEventListener('click', () => {
    renderLeaderboard();
    navigateTo('page-leaderboard');
  });

  btnBackToResult.addEventListener('click', () => {
    navigateTo('page-result');
  });

  function renderLeaderboard() {
    const listContainer = document.getElementById('leaderboard-list');
    listContainer.innerHTML = "";
    
    // 合併女生與男生的角色資料
    const allChars = [...quizResults.female, ...quizResults.male];
    
    // 從 localStorage 獲取統計資料
    const counts = JSON.parse(localStorage.getItem('ld_counts') || '{}');
    
    // 總次數基數 (隨機加上一個虛擬總數使百分比顯得豐富)
    let userTestTotal = Object.values(counts).reduce((a, b) => a + b, 0);
    const mockTotal = 2500; // 虛擬模擬使用者基底數
    const total = userTestTotal + mockTotal;
    
    // 計算每位角色的百分比與名次
    const rankList = allChars.map(char => {
      const userCount = counts[char.id] || 0;
      const mockPct = basePercentages[char.id];
      // 權衡百分比 = 模擬比例 + 使用者實際測出的微調
      const realCount = userCount * 12 + (mockPct / 100) * mockTotal; // 適當放大使用者計數影響力
      const percentage = (realCount / total) * 100;
      return {
        id: char.id,
        name: char.name.split(" ")[0],
        play: char.play.split("》")[0] + "》",
        percentage: Math.round(percentage * 10) / 10,
        symbol: char.symbol,
        themeColor: char.themeColor
      };
    });
    
    // 排序
    rankList.sort((a, b) => b.percentage - a.percentage);
    
    // 渲染
    rankList.forEach((item, index) => {
      const row = document.createElement('div');
      row.className = 'leaderboard-row';
      
      const isUserMatch = state.matchedCharacter && state.matchedCharacter.id === item.id;
      if (isUserMatch) {
        row.style.background = 'rgba(215, 167, 160, 0.15)';
        row.style.borderLeft = '4px solid var(--dusty-rose)';
        row.style.paddingLeft = '10px';
      }
      
      const charInfo = document.createElement('div');
      charInfo.className = 'leaderboard-char-info';
      
      const rankSpan = document.createElement('span');
      rankSpan.className = 'leaderboard-rank';
      rankSpan.innerText = `#${index + 1}`;
      charInfo.appendChild(rankSpan);
      
      const textDiv = document.createElement('div');
      textDiv.innerHTML = `<strong>${item.name}</strong> <span style="font-size:0.8rem; color:#7D8A70;">${item.play}</span> ${isUserMatch ? ' <span style="font-size:0.75rem; background:#D7A7A0; color:#fff; padding:2px 6px; border-radius:10px;">你</span>' : ''}`;
      charInfo.appendChild(textDiv);
      
      row.appendChild(charInfo);
      
      const barOuter = document.createElement('div');
      barOuter.className = 'leaderboard-bar-outer';
      
      const barInner = document.createElement('div');
      barInner.className = 'leaderboard-bar-inner';
      barInner.style.width = `${item.percentage * 4}%`; // 放大視覺寬度
      barInner.style.maxWidth = '100%';
      barInner.style.background = `linear-gradient(90deg, ${item.themeColor}, var(--vintage-gold))`;
      
      barOuter.appendChild(barInner);
      row.appendChild(barOuter);
      
      const pctSpan = document.createElement('span');
      pctSpan.className = 'leaderboard-percentage';
      pctSpan.innerText = `${item.percentage}%`;
      row.appendChild(pctSpan);
      
      listContainer.appendChild(row);
    });
  }

  // === 13. 重啟測驗與清除狀態 ===
  function restartQuiz() {
    state.currentSubpage = 0;
    state.answers = {};
    state.matchedCharacter = null;
    navigateTo('page-cover');
  }

  btnRestart.addEventListener('click', restartQuiz);
  btnLeaderboardRestart.addEventListener('click', restartQuiz);

  // === 14. 分享卡片繪製系統 (Canvas 9:16) ===
  btnShowShare.addEventListener('click', () => {
    generateShareCard();
  });

  btnCloseShare.addEventListener('click', () => {
    shareModal.classList.remove('active');
  });
  
  // 點擊模態框背景關閉
  shareModal.addEventListener('click', (e) => {
    if (e.target === shareModal) {
      shareModal.classList.remove('active');
    }
  });

  function generateShareCard() {
    if (!state.matchedCharacter) return;
    const char = state.matchedCharacter;
    
    // 建立離屏 Canvas
    const sCanvas = document.createElement('canvas');
    sCanvas.width = 640;
    sCanvas.height = 1136; // 9:16比例
    const sCtx = sCanvas.getContext('2d');
    
    // 1. 繪製仿古羊皮紙背景
    const grad = sCtx.createRadialGradient(320, 568, 50, 320, 568, 600);
    grad.addColorStop(0, '#FDFBF7');
    grad.addColorStop(0.7, '#F7F0E6');
    grad.addColorStop(1, '#E2D3B8');
    sCtx.fillStyle = grad;
    sCtx.fillRect(0, 0, 640, 1136);
    
    // 2. 紙質紋理微弱底噪 (Canvas 像素隨機渲染)
    sCtx.fillStyle = 'rgba(139, 115, 85, 0.03)';
    for (let i = 0; i < 4000; i++) {
      const x = Math.random() * 640;
      const y = Math.random() * 1136;
      sCtx.fillRect(x, y, 1.5, 1.5);
    }
    
    // 3. 繪製金色與常春藤古典邊框
    sCtx.strokeStyle = '#C8A96A'; // Vintage Gold
    sCtx.lineWidth = 4;
    sCtx.strokeRect(25, 25, 590, 1086);
    
    sCtx.strokeStyle = '#6D7D5B'; // Forest Moss 線條
    sCtx.lineWidth = 1.5;
    sCtx.strokeRect(33, 33, 574, 1070);
    
    // 4. 寫入網頁標題
    sCtx.fillStyle = '#6D7D5B';
    sCtx.font = 'bold 20px "Cinzel", "Noto Serif TC", serif';
    sCtx.textAlign = 'center';
    sCtx.fillText("戀愛戲劇學院 ─ 角色配對結果", 320, 80);
    
    // 畫裝飾金線
    sCtx.strokeStyle = '#C8A96A'; // Vintage Gold
    sCtx.lineWidth = 2;
    sCtx.beginPath();
    sCtx.moveTo(180, 105);
    sCtx.lineTo(460, 105);
    sCtx.stroke();
    
    // 5. 寫入角色名稱與劇名
    sCtx.fillStyle = '#C53030'; // Crimson Rose
    sCtx.font = 'bold 44px "Cinzel", "Noto Serif TC", serif';
    sCtx.fillText(char.name, 320, 175);
    
    sCtx.fillStyle = '#6D7D5B';
    sCtx.font = 'bold 22px "EB Garamond", "Noto Serif TC", serif';
    sCtx.fillText(char.play, 320, 220);
    
    // 6. 寫入經典台詞 (畫虛線框)
    sCtx.save();
    sCtx.strokeStyle = 'rgba(200, 169, 106, 0.4)';
    sCtx.setLineDash([5, 5]);
    sCtx.strokeRect(60, 260, 520, 150);
    sCtx.restore();
    
    // 文字自動換行渲染
    sCtx.fillStyle = '#8C4F4F';
    sCtx.font = 'italic 20px "EB Garamond", "Noto Serif TC", serif';
    const words = char.quote;
    wrapText(sCtx, words, 320, 310, 460, 30);
    
    // 7. 繪製角色象徵圖示 (在 Canvas 上用程式碼繪製簡易代表圖案)
    sCtx.save();
    drawSymbolOnCanvas(sCtx, char.symbol, char.themeColor, 320, 560);
    sCtx.restore();
    
    // 8. 繪製性格描述
    sCtx.fillStyle = '#4A563E';
    sCtx.font = '19px "EB Garamond", "Noto Serif TC", serif';
    sCtx.textAlign = 'center';
    wrapText(sCtx, char.description, 320, 750, 480, 28);
    
    // 9. 底部裝飾與 QR Code 提示框
    sCtx.strokeStyle = '#C8A96A'; // Vintage Gold
    sCtx.lineWidth = 1;
    sCtx.beginPath();
    sCtx.arc(320, 940, 30, 0, Math.PI * 2);
    sCtx.stroke();
    sCtx.fillStyle = '#6D7D5B';
    sCtx.font = '32px "Cinzel"';
    sCtx.fillText("🎭", 320, 950);
    
    sCtx.font = '16px "Noto Serif TC"';
    sCtx.fillText("掃描右側，探索你的古典戀愛劇本", 280, 1025);
    sCtx.fillText("© 戀愛戲劇學院 | 歐洲古典時代的主角", 320, 1065);
    
    // 繪製模擬 QR 碼 (右側)
    sCtx.save();
    sCtx.fillStyle = '#4A563E';
    sCtx.fillRect(490, 970, 70, 70);
    sCtx.fillStyle = '#F7F0E6';
    sCtx.fillRect(495, 975, 60, 60);
    sCtx.fillStyle = '#4A563E';
    // 畫幾個點代表 QR code
    sCtx.fillRect(500, 980, 20, 20);
    sCtx.fillRect(530, 980, 20, 20);
    sCtx.fillRect(500, 1010, 20, 20);
    sCtx.fillRect(535, 1015, 10, 10);
    sCtx.restore();
    
    // 10. 匯出圖像並顯示在彈出視窗
    const dataUrl = sCanvas.toDataURL('image/png');
    shareImagePreview.src = dataUrl;
    shareModal.classList.add('active');
    
    // 點擊下載按鈕直接下載圖片
    btnDownloadImage.onclick = () => {
      const link = document.createElement('a');
      link.download = `戀愛戲劇學院_${char.name.split(" ")[0]}.png`;
      link.href = dataUrl;
      link.click();
    };
  }

  // === 15. 收藏劇本功能 (PDF / 高解析度 A4 卷軸) ===
  btnDownloadPdf.addEventListener('click', () => {
    generateParchmentScript();
  });

  function generateParchmentScript() {
    if (!state.matchedCharacter) return;
    const char = state.matchedCharacter;
    
    // 建立一個 A4 比例的高解析度離屏 Canvas
    const pCanvas = document.createElement('canvas');
    pCanvas.width = 1200;
    pCanvas.height = 1697; // A4 (1:1.414)
    const pCtx = pCanvas.getContext('2d');
    
    // 1. 羊皮紙底色
    const grad = pCtx.createRadialGradient(600, 848, 100, 600, 848, 900);
    grad.addColorStop(0, '#FAF6EE');
    grad.addColorStop(0.6, '#F5ECE0');
    grad.addColorStop(1, '#D8C7B0');
    pCtx.fillStyle = grad;
    pCtx.fillRect(0, 0, 1200, 1697);
    
    // 羊皮紙雜色噪點
    pCtx.fillStyle = 'rgba(139, 115, 85, 0.04)';
    for (let i = 0; i < 9000; i++) {
      const x = Math.random() * 1200;
      const y = Math.random() * 1697;
      pCtx.fillRect(x, y, 2, 2);
    }
    
    // 2. 雙重古典金框
    pCtx.strokeStyle = '#C8A96A'; // Vintage Gold
    pCtx.lineWidth = 8;
    pCtx.strokeRect(50, 50, 1100, 1597);
    
    pCtx.strokeStyle = '#6D7D5B';
    pCtx.lineWidth = 2.5;
    pCtx.strokeRect(66, 66, 1068, 1565);
    
    // 四角雙線紋
    pCtx.strokeStyle = '#C8A96A'; // Vintage Gold
    pCtx.lineWidth = 4;
    // Top-Left
    pCtx.strokeRect(75, 75, 80, 80);
    // Top-Right
    pCtx.strokeRect(1045, 75, 80, 80);
    // Bottom-Left
    pCtx.strokeRect(75, 1542, 80, 80);
    // Bottom-Right
    pCtx.strokeRect(1045, 1542, 80, 80);
    
    // 3. 寫入標題
    pCtx.fillStyle = '#6D7D5B';
    pCtx.font = 'bold 36px "Cinzel", "Noto Serif TC", serif';
    pCtx.textAlign = 'center';
    pCtx.fillText("戀愛戲劇學院 ─ 終極命運劇本", 600, 180);
    
    // 裝飾花紋線
    pCtx.strokeStyle = '#C8A96A'; // Vintage Gold
    pCtx.lineWidth = 3;
    pCtx.beginPath();
    pCtx.moveTo(400, 220);
    pCtx.lineTo(800, 220);
    pCtx.stroke();
    
    // 4. 寫入主角名稱與經典台詞
    pCtx.fillStyle = '#C53030';
    pCtx.font = 'bold 64px "Cinzel", "Noto Serif TC", serif';
    pCtx.fillText(char.name, 600, 310);
    
    pCtx.fillStyle = '#6D7D5B';
    pCtx.font = 'bold 32px "EB Garamond", "Noto Serif TC", serif';
    pCtx.fillText(char.play, 600, 380);
    
    // 經典台詞 (仿羽毛筆書寫，背景加一層超淡的水彩圈)
    pCtx.save();
    pCtx.fillStyle = 'rgba(215, 167, 160, 0.15)';
    pCtx.beginPath();
    pCtx.arc(600, 520, 110, 0, Math.PI * 2);
    pCtx.fill();
    pCtx.restore();
    
    pCtx.fillStyle = '#8C4F4F';
    pCtx.font = 'italic 28px "EB Garamond", "Noto Serif TC", serif';
    wrapText(pCtx, char.quote, 600, 480, 800, 40);
    
    // 5. 性格深度解析
    pCtx.fillStyle = '#4A563E';
    pCtx.font = 'bold 30px "Noto Serif TC"';
    pCtx.fillText("【戀愛性格分析】", 600, 680);
    
    pCtx.font = '24px "Noto Serif TC"';
    wrapText(pCtx, char.personality, 600, 740, 860, 38);
    
    // 最適合的戀愛方式
    pCtx.font = 'bold 26px "Noto Serif TC"';
    pCtx.fillText("【最適合的戀愛模式】", 600, 1020);
    
    pCtx.font = '24px "Noto Serif TC"';
    wrapText(pCtx, char.bestStyle, 600, 1080, 860, 38);
    
    // 優勢與缺點
    pCtx.font = 'bold 26px "Noto Serif TC"';
    pCtx.fillText("【靈魂特質】", 600, 1200);
    
    pCtx.font = '22px "Noto Serif TC"';
    pCtx.fillText(`優勢特徵：${char.strengths.join(' ✦ ')}`, 600, 1260);
    pCtx.fillText(`致命盲點：${char.weaknesses.join(' ✦ ')}`, 600, 1310);
    
    // 6. 畫一個精緻蠟封印章 (Wax Seal)
    pCtx.save();
    const sealX = 600;
    const sealY = 1480;
    // 蠟油不規則圓外緣
    pCtx.fillStyle = '#A33333';
    pCtx.beginPath();
    pCtx.arc(sealX, sealY, 48, 0, Math.PI * 2);
    pCtx.fill();
    // 內圈壓印
    pCtx.fillStyle = '#8C1F1F';
    pCtx.beginPath();
    pCtx.arc(sealX, sealY, 40, 0, Math.PI * 2);
    pCtx.fill();
    pCtx.strokeStyle = 'rgba(255,255,255,0.2)';
    pCtx.lineWidth = 2;
    pCtx.stroke();
    // 壓印字母 "L" 或 "D" (Love Drama)
    pCtx.fillStyle = '#FFFFFF';
    pCtx.font = 'bold 36px "Cinzel"';
    pCtx.fillText("LD", sealX, sealY + 12);
    pCtx.restore();
    
    // 底部文字
    pCtx.fillStyle = '#6D7D5B';
    pCtx.font = 'italic 18px "EB Garamond"';
    pCtx.fillText("戀愛戲劇學院 命運卷軸 ─ 此誓言永世留存", 600, 1590);
    
    // 7. 直接觸發 A4 圖片下載 (保存為永恆紀念)
    const dataUrl = pCanvas.toDataURL('image/png');
    const link = document.createElement('a');
    link.download = `戀愛戲劇學院_命運劇本_${char.name.split(" ")[0]}.png`;
    link.href = dataUrl;
    link.click();
  }

  // === 16. 工具函式: 文字換行與圖形繪製 ===
  function wrapText(context, text, x, y, maxWidth, lineHeight) {
    const lines = text.split('\n');
    let currentY = y;
    
    for (let i = 0; i < lines.length; i++) {
      let line = '';
      const chars = lines[i].trim();
      
      // 處理中文字符與西文字符混排 (一個個字元加進去判斷)
      for (let n = 0; n < chars.length; n++) {
        const testLine = line + chars[n];
        const metrics = context.measureText(testLine);
        const testWidth = metrics.width;
        
        if (testWidth > maxWidth && n > 0) {
          context.fillText(line, x, currentY);
          line = chars[n];
          currentY += lineHeight;
        } else {
          line = testLine;
        }
      }
      context.fillText(line, x, currentY);
      currentY += lineHeight;
    }
  }

  function drawSymbolOnCanvas(ctx, symbol, color, x, y) {
    // 繪製背景金色框
    ctx.strokeStyle = '#C8A96A'; // Vintage Gold
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(x, y, 90, 0, Math.PI * 2);
    ctx.stroke();
    
    ctx.strokeStyle = '#6D7D5B';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(x, y, 84, 0, Math.PI * 2);
    ctx.stroke();
    
    ctx.fillStyle = 'rgba(255,255,255,0.4)';
    ctx.beginPath();
    ctx.arc(x, y, 84, 0, Math.PI * 2);
    ctx.fill();

    // 依據符號在 Canvas 上畫簡筆畫 (對應 getCharacterSVG 的繪畫)
    ctx.strokeStyle = '#4A563E';
    ctx.lineWidth = 2.5;
    
    if (symbol === 'rose') {
      // 畫一個美麗的心型玫瑰花苞
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(x, y - 10, 25, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      
      // 葉子
      ctx.fillStyle = '#A8B89A';
      ctx.beginPath();
      ctx.ellipse(x - 25, y + 20, 15, 8, Math.PI/4, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      // 莖
      ctx.beginPath();
      ctx.moveTo(x, y + 15);
      ctx.quadraticCurveTo(x + 5, y + 55, x - 10, y + 70);
      ctx.stroke();
    } else if (symbol === 'rosemary') {
      ctx.beginPath();
      ctx.moveTo(x - 20, y + 50);
      ctx.lineTo(x + 20, y - 50);
      ctx.stroke();
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(x + 10, y - 30, 8, 0, Math.PI*2);
      ctx.arc(x - 10, y + 20, 8, 0, Math.PI*2);
      ctx.fill();
      ctx.stroke();
    } else if (symbol === 'feather') {
      // 墨水瓶
      ctx.fillStyle = '#A8B89A';
      ctx.fillRect(x - 30, y + 20, 60, 40);
      ctx.strokeRect(x - 30, y + 20, 60, 40);
      // 羽毛
      ctx.strokeStyle = '#4A563E';
      ctx.beginPath();
      ctx.moveTo(x + 40, y - 50);
      ctx.lineTo(x - 10, y + 30);
      ctx.stroke();
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.ellipse(x + 15, y - 10, 40, 15, -Math.PI/4, 0, Math.PI*2);
      ctx.fill();
      ctx.stroke();
    } else if (symbol === 'leaf') {
      ctx.strokeStyle = color;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(x, y, 50, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = '#A8B89A';
      ctx.beginPath();
      ctx.arc(x, y - 50, 10, 0, Math.PI*2);
      ctx.arc(x + 50, y, 10, 0, Math.PI*2);
      ctx.arc(x, y + 50, 10, 0, Math.PI*2);
      ctx.arc(x - 50, y, 10, 0, Math.PI*2);
      ctx.fill();
    } else if (symbol === 'fire') {
      // 祭壇底座
      ctx.fillStyle = '#C8A96A'; // Vintage Gold
      ctx.fillRect(x - 50, y + 30, 100, 20);
      ctx.strokeRect(x - 50, y + 30, 100, 20);
      // 火焰
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.moveTo(x, y - 50);
      ctx.quadraticCurveTo(x + 30, y, x, y + 25);
      ctx.quadraticCurveTo(x - 30, y, x, y - 50);
      ctx.fill();
      ctx.stroke();
    } else if (symbol === 'camellia') {
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(x, y, 35, 0, Math.PI*2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#FAF6EE';
      ctx.beginPath();
      ctx.arc(x, y, 20, 0, Math.PI*2);
      ctx.fill();
      ctx.stroke();
    } else if (symbol === 'sword-rose') {
      // 劍
      ctx.strokeStyle = '#8FA3A6';
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(x, y - 60);
      ctx.lineTo(x, y + 40);
      ctx.stroke();
      // 護手
      ctx.strokeStyle = '#C8A96A'; // Vintage Gold
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.moveTo(x - 30, y + 40);
      ctx.lineTo(x + 30, y + 40);
      ctx.stroke();
      // 花
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(x - 15, y - 10, 12, 0, Math.PI*2);
      ctx.fill();
      ctx.stroke();
    } else if (symbol === 'skull-book') {
      // 書本
      ctx.fillStyle = '#7D5B68';
      ctx.fillRect(x - 45, y - 30, 90, 60);
      ctx.strokeRect(x - 45, y - 30, 90, 60);
      // 金色符號
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(x, y, 10, 0, Math.PI*2);
      ctx.fill();
    } else if (symbol === 'chains-rose') {
      // 雙環鎖鏈
      ctx.strokeStyle = '#5A6978';
      ctx.lineWidth = 4;
      ctx.strokeRect(x - 35, y - 20, 40, 40);
      ctx.strokeRect(x - 5, y - 20, 40, 40);
      // 玫瑰
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(x, y, 12, 0, Math.PI*2);
      ctx.fill();
      ctx.stroke();
    } else if (symbol === 'guitar-mask') {
      // 曼陀林
      ctx.fillStyle = '#E2C39B';
      ctx.beginPath();
      ctx.ellipse(x - 15, y + 15, 20, 30, Math.PI/6, 0, Math.PI*2);
      ctx.fill();
      ctx.stroke();
      // 面具
      ctx.fillStyle = color;
      ctx.fillRect(x + 5, y - 25, 30, 20);
      ctx.strokeRect(x + 5, y - 25, 30, 20);
    } else if (symbol === 'lyre') {
      // 琴架
      ctx.strokeStyle = '#C8A96A'; // Vintage Gold
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(x - 30, y - 30);
      ctx.lineTo(x - 20, y + 30);
      ctx.quadraticCurveTo(x, y + 45, x + 20, y + 30);
      ctx.lineTo(x + 30, y - 30);
      ctx.stroke();
      // 弦
      ctx.strokeStyle = color;
      ctx.lineWidth = 1.5;
      for (let i = -15; i <= 15; i += 7.5) {
        ctx.beginPath();
        ctx.moveTo(x + i, y - 30);
        ctx.lineTo(x + i, y + 30);
        ctx.stroke();
      }
    } else if (symbol === 'quill-sword') {
      // 交叉劍與筆
      ctx.strokeStyle = '#5A6978';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(x - 40, y + 40);
      ctx.lineTo(x + 40, y - 40);
      ctx.moveTo(x - 40, y - 40);
      ctx.lineTo(x + 40, y + 40);
      ctx.stroke();
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(x, y, 10, 0, Math.PI*2);
      ctx.fill();
    }
  }
});
