# [No-AI] 프론트엔드 UI 명세 (Premium Edition)

## 📌 개요
본 문서는 "별하 (Byeolha)"의 프리미엄 **글라스모피즘(Glassmorphism)** 디자인과 5열 사주 원국표 시스템을 완벽하게 구현하기 위한 소스코드입니다. [With AI] 버전과 시각적/기능적으로 100% 동일한 환경을 제공합니다.

---

## 🏗️ 2. 페이지별 상세 코드 (Source Code)

> 아래 코드를 복사하여 지정된 파일 경로에 저장하세요.

### A. static/style.css (Premium Glass UI)

```css
:root {
    --bg-color: #fdfbf7;
    --card-bg: rgba(255, 255, 255, 0.65);
    --card-border: rgba(255, 255, 255, 0.8);
    --text-main: #333333;
    --text-muted: #666666;
    --primary: #a78bfa;
    --accent: #f472b6;
    --success: #34d399;
    --danger: #fbbf24;
    --glass-shadow: 0 8px 32px 0 rgba(74, 58, 237, 0.1);
}

* { box-sizing: border-box; margin: 0; padding: 0; }
body {
    font-family: 'Pretendard', -apple-system, BlinkMacSystemFont, system-ui, Roboto, sans-serif;
    background-color: var(--bg-color);
    color: var(--text-main);
    line-height: 1.6;
    overflow-x: hidden;
}

.container { width: 100%; max-width: 1000px; margin: 0 auto; padding: 2rem 1rem; }

/* Glassmorphism Card */
.glass-card {
    background: var(--card-bg);
    backdrop-filter: blur(16px);
    -webkit-backdrop-filter: blur(16px);
    border: 1px solid var(--card-border);
    border-radius: 24px;
    padding: 2rem;
    box-shadow: var(--glass-shadow);
    margin-bottom: 2rem;
    transition: transform 0.3s ease;
}
.glass-card:hover { transform: translateY(-4px); }

/* Typography & Forms */
.text-gradient {
    background: linear-gradient(135deg, var(--primary) 0%, var(--accent) 100%);
    -webkit-background-clip: text; background-clip: text; -webkit-text-fill-color: transparent;
}
input[type="text"], input[type="date"], input[type="time"], select {
    width: 100%; padding: 1rem; border-radius: 12px;
    border: 1px solid rgba(0,0,0,0.1); background: rgba(255,255,255,0.8);
    font-size: 1rem; outline: none; transition: all 0.3s ease;
}
input:focus { border-color: var(--primary); box-shadow: 0 0 0 4px rgba(167, 139, 250, 0.2); }
.btn-primary {
    width: 100%; padding: 1rem; border: none; border-radius: 12px;
    background: linear-gradient(135deg, var(--primary) 0%, var(--accent) 100%);
    color: white; font-size: 1.1rem; font-weight: 700; cursor: pointer;
    box-shadow: 0 4px 12px rgba(167, 139, 250, 0.3); transition: all 0.3s ease;
}
.btn-primary:hover { transform: scale(1.02); box-shadow: 0 6px 16px rgba(167, 139, 250, 0.4); }

/* Saju Table */
.saju-table { width: 100%; border-collapse: separate; border-spacing: 0.5rem; text-align: center; }
.saju-table th { padding: 1rem; font-size: 0.9rem; color: var(--text-muted); }
.saju-table td { padding: 1.5rem; background: rgba(255,255,255,0.5); border-radius: 16px; border: 1px solid var(--card-border); }
.hanja { font-size: 2.5rem; font-weight: 900; display: block; margin-bottom: 0.5rem; }
.ten-god { font-size: 0.85rem; font-weight: 600; color: var(--text-muted); }
.me-cell { border: 2px solid var(--primary) !important; background: rgba(167, 139, 250, 0.05) !important; }

/* Ohaeng Colors */
.wood { color: #16a34a !important; }
.fire { color: #ea580c !important; }
.earth { color: #d97706 !important; }
.metal { color: #475569 !important; }
.water { color: #2563eb !important; }

/* Tabs */
.tabs { display: flex; gap: 0.5rem; margin-bottom: 2rem; overflow-x: auto; padding-bottom: 0.5rem; }
.tab-btn {
    padding: 0.8rem 1.5rem; border: none; background: white; border-radius: 30px;
    cursor: pointer; white-space: nowrap; font-weight: 600; color: var(--text-muted);
    transition: all 0.3s ease;
}
.tab-btn.active { background: var(--primary); color: white; }
.tab-content { display: none; animation: fadeIn 0.5s ease; }
.tab-content.active { display: block; }
@keyframes fadeIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }

/* Timeline & Cards */
.timeline { position: relative; padding: 2rem 0; }
.timeline::before {
    content: ''; position: absolute; left: 20px; top: 0; bottom: 0; width: 2px;
    background: linear-gradient(to bottom, var(--primary), var(--accent));
}
.timeline-item { position: relative; padding-left: 60px; margin-bottom: 2rem; }
.timeline-item::before {
    content: ''; position: absolute; left: 11px; top: 24px; width: 20px; height: 20px;
    border-radius: 50%; background: var(--primary); border: 4px solid white;
    box-shadow: 0 0 10px rgba(167, 139, 250, 0.5);
}
.dw-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(150px, 1fr)); gap: 1rem; }
.dw-card { background: rgba(255,255,255,0.6); padding: 1.2rem; border-radius: 16px; text-align: center; border: 1px solid var(--card-border); }
.dw-pillar { font-size: 1.5rem; font-weight: 900; margin-bottom: 0.5rem; }
.elem-row { display: flex; gap: 0.5rem; margin-bottom: 1rem; }
.elem-item { flex: 1; text-align: center; padding: 1rem; background: white; border-radius: 12px; font-weight: 700; font-size: 0.9rem; }
```

### B. templates/index.html (입력 폼)

```html
<!DOCTYPE html>
<html lang="ko">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>별하 (Byeolha) - 당신의 운명을 비추다</title>
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard/dist/web/static/pretendard.css">
    <link rel="stylesheet" href="{{ url_for('static', filename='style.css') }}">
    <link href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css" rel="stylesheet">
</head>
<body>
    <div class="container" style="display: flex; align-items: center; justify-content: center; min-height: 100vh;">
        <div class="glass-card fade-in" style="width: 100%; max-width: 480px;">
            <div style="text-align: center; margin-bottom: 2rem;">
                <i class="fa-solid fa-moon text-gradient" style="font-size: 3.5rem; margin-bottom: 1rem;"></i>
                <h1 class="text-gradient" style="font-size: 2.5rem;">별하 (Byeolha)</h1>
                <p style="color: var(--text-muted); font-size: 1.1rem;">당신의 운명을 비추는 별</p>
            </div>
            
            <form action="/loading" method="POST">
                <div class="form-group">
                    <label for="name">성함</label>
                    <input type="text" id="name" name="name" required placeholder="홍길동" autocomplete="name">
                </div>
                
                <div class="form-group">
                    <label>성별</label>
                    <div style="display: flex; gap: 1rem;">
                        <label style="flex: 1; position: relative; cursor: pointer;">
                            <input type="radio" name="gender" value="male" checked style="display: none;">
                            <div class="gender-btn" style="padding:1rem; text-align:center; background:rgba(255,255,255,0.8); border-radius:12px; font-weight:600;">남성</div>
                        </label>
                        <label style="flex: 1; position: relative; cursor: pointer;">
                            <input type="radio" name="gender" value="female" style="display: none;">
                            <div class="gender-btn" style="padding:1rem; text-align:center; background:rgba(255,255,255,0.8); border-radius:12px; font-weight:600;">여성</div>
                        </label>
                    </div>
                </div>
                
                <style>input[type="radio"]:checked + .gender-btn { background: var(--primary) !important; color: white; }</style>

                <div class="form-group">
                    <label for="birth_date">생년월일 (양력)</label>
                    <input type="date" id="birth_date" name="birth_date" required>
                </div>
                
                <div class="form-group">
                    <label for="birth_time">태어난 시간</label>
                    <input type="time" id="birth_time" name="birth_time" required>
                </div>
                
                <button type="submit" class="btn-primary" style="margin-top: 1rem;">
                    운세 확인하기 <i class="fa-solid fa-sparkles" style="margin-left: 0.5rem;"></i>
                </button>
            </form>
        </div>
    </div>
</body>
</html>
```

### C. templates/loading.html (로딩 화면)

```html
<!DOCTYPE html>
<html lang="ko">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>운명을 읽는 중 - 별하</title>
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard/dist/web/static/pretendard.css">
    <link rel="stylesheet" href="{{ url_for('static', filename='style.css') }}">
    <style>
        body, html {
            margin: 0; padding: 0; width: 100%; height: 100%; overflow: hidden;
            background: #0f172a;
            display: flex; flex-direction: column; align-items: center; justify-content: center;
            color: white; font-family: 'Pretendard', sans-serif;
        }
        .mystic-spinner {
            position: relative; width: 140px; height: 140px; margin-bottom: 3.5rem;
        }
        .mystic-circle {
            position: absolute; width: 100%; height: 100%;
            border-radius: 50%; border: 2px solid transparent;
            box-shadow: 0 0 15px rgba(167, 139, 250, 0.2);
        }
        .circle-1 { border-top-color: #a78bfa; animation: spin 2s linear infinite; }
        .circle-2 { border-right-color: #f472b6; animation: spin 3s linear infinite reverse; transform: scale(0.8); }
        .circle-3 { border-bottom-color: #34d399; animation: spin 4s linear infinite; transform: scale(0.6); }

        @keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }
        
        .loading-text {
            font-size: 1.8rem; font-weight: 800; min-height: 2.5rem;
            background: linear-gradient(90deg, #a78bfa, #f472b6, #34d399);
            -webkit-background-clip: text; background-clip: text; -webkit-text-fill-color: transparent;
            opacity: 0; transition: opacity 0.5s ease;
        }
        .loading-text.visible { opacity: 1; }
        .sub-text { margin-top: 1.5rem; color: #94a3b8; font-size: 1.1rem; }
        
        #stars { position: fixed; top: 0; left: 0; width: 100%; height: 100%; z-index: -1; }
    </style>
</head>
<body>
    <canvas id="stars"></canvas>
    
    <div class="mystic-spinner">
        <div class="mystic-circle circle-1"></div>
        <div class="mystic-circle circle-2"></div>
        <div class="mystic-circle circle-3"></div>
    </div>
    
    <div style="text-align: center;">
        <div id="loading-msg" class="loading-text visible">하늘의 별을 읽고 있습니다...</div>
        <div class="sub-text">잠시만 기다려 주세요. 당신의 운명을 세밀하게 분석 중입니다.</div>
    </div>

    <form id="auto-form" action="/result" method="POST" style="display: none;">
        {% for key, value in data.items() %}
        <input type="hidden" name="{{ key }}" value="{{ value }}">
        {% endfor %}
    </form>

    <script>
        // Starfield
        const canvas = document.getElementById('stars');
        const ctx = canvas.getContext('2d');
        let stars = [];
        function resize() { canvas.width = window.innerWidth; canvas.height = window.innerHeight; }
        window.onresize = resize; resize();
        for(let i=0; i<150; i++) stars.push({x:Math.random()*canvas.width, y:Math.random()*canvas.height, size:Math.random()*1.5, spd:Math.random()*0.5});
        function animate() {
            ctx.clearRect(0,0,canvas.width,canvas.height); ctx.fillStyle = "white";
            stars.forEach(s => { ctx.beginPath(); ctx.arc(s.x, s.y, s.size, 0, Math.PI*2); ctx.fill(); s.y += s.spd; if(s.y > canvas.height) s.y = 0; });
            requestAnimationFrame(animate);
        }
        animate();

        // Messages
        const messages = ["하늘의 별을 읽고 있습니다...", "당신의 사주 원국을 해독 중입니다...", "오행의 균형을 살피고 있습니다...", "생애 주기별 흐름을 분석 중입니다..."];
        let idx = 0;
        const msgEl = document.getElementById('loading-msg');
        setInterval(() => {
            msgEl.classList.remove('visible');
            setTimeout(() => { idx = (idx + 1) % messages.length; msgEl.textContent = messages[idx]; msgEl.classList.add('visible'); }, 500);
        }, 2500);

        // Submit Delay
        window.onload = () => { setTimeout(() => { document.getElementById('auto-form').submit(); }, 3500); };
    </script>
</body>
</html>
```

### D. templates/result.html (결과 화면)

```html
<!DOCTYPE html>
<html lang="ko">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>{{ name }}님의 사주 분석 결과</title>
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard/dist/web/static/pretendard.css">
    <link rel="stylesheet" href="{{ url_for('static', filename='style.css') }}">
    <link href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css" rel="stylesheet">
    <script src="https://cdn.jsdelivr.net/npm/chart.js"></script>
    <script src="https://cdn.jsdelivr.net/npm/marked/marked.min.js"></script>
</head>
<body>
    <div class="container">
        <header style="text-align: center; margin-bottom: 3rem;">
            <h2 class="text-gradient">별하 (Byeolha)</h2>
            <h1 style="font-size: 2.5rem; margin-top: 0.5rem;">{{ name }}님의 심층 분석 결과</h1>
            <p style="color: var(--text-muted);">{{ interp.core | safe }}</p>
        </header>

        <!-- 사주 원국표 -->
        <div class="glass-card">
            <h3 style="margin-bottom: 1.5rem;"><i class="fa-solid fa-table-cells-large"></i> 사주 원국표</h3>
            <div style="overflow-x: auto;">
                <table class="saju-table">
                    <thead>
                        <tr>
                            <th style="width:10%">구분</th>
                            <th style="width:22.5%">시주 (Hour)</th>
                            <th style="width:22.5%">일주 (Day)</th>
                            <th style="width:22.5%">월주 (Month)</th>
                            <th style="width:22.5%">년주 (Year)</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td class="label-cell">천간</td>
                            <td class="{{ pillars.hour.gan_element }}"><span class="hanja">{{ pillars.hour.gan }}</span><div class="ten-god">{{ interp.ten_gods.hour.gan }}</div></td>
                            <td class="{{ pillars.day.gan_element }} me-cell"><span class="hanja">{{ pillars.day.gan }}</span><div class="ten-god">나</div></td>
                            <td class="{{ pillars.month.gan_element }}"><span class="hanja">{{ pillars.month.gan }}</span><div class="ten-god">{{ interp.ten_gods.month.gan }}</div></td>
                            <td class="{{ pillars.year.gan_element }}"><span class="hanja">{{ pillars.year.gan }}</span><div class="ten-god">{{ interp.ten_gods.year.gan }}</div></td>
                        </tr>
                        <tr>
                            <td class="label-cell">지지</td>
                            <td class="{{ pillars.hour.zhi_element }}"><span class="hanja">{{ pillars.hour.zhi }}</span><div class="ten-god">{{ interp.ten_gods.hour.zhi }}</div></td>
                            <td class="{{ pillars.day.zhi_element }}"><span class="hanja">{{ pillars.day.zhi }}</span><div class="ten-god">{{ interp.ten_gods.day.zhi }}</div></td>
                            <td class="{{ pillars.month.zhi_element }}"><span class="hanja">{{ pillars.month.zhi }}</span><div class="ten-god">{{ interp.ten_gods.month.zhi }}</div></td>
                            <td class="{{ pillars.year.zhi_element }}"><span class="hanja">{{ pillars.year.zhi }}</span><div class="ten-god">{{ interp.ten_gods.year.zhi }}</div></td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>

        <!-- 탭 네비게이션 -->
        <nav class="tabs">
            <button class="tab-btn active" onclick="openTab(event, 'basic')">기본 해석</button>
            <button class="tab-btn" onclick="openTab(event, 'ohaeng')">오행 & 십성</button>
            <button class="tab-btn" onclick="openTab(event, 'gmhs')">인생의 흐름</button>
            <button class="tab-btn" onclick="openTab(event, 'daewoon')">대운 (10년)</button>
        </nav>

        <!-- 탭 컨텐츠 1: 기본 해석 -->
        <div id="basic" class="tab-content active">
            <div class="glass-card" style="border-left: 6px solid var(--primary);">
                <h3><i class="fa-solid fa-crown"></i> 평생사주 총평</h3>
                <div class="md-content">{{ interp.total_summary }}</div>
            </div>
            <div class="glass-card">
                <h3><i class="fa-solid fa-star"></i> 오늘의 운세</h3>
                <p><strong>{{ interp.today_luck.date }} ({{ interp.today_luck.pillar }})</strong></p>
                <div class="md-content">{{ interp.today_luck.desc }}</div>
            </div>
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1.5rem;">
                <div class="glass-card"><h3><i class="fa-solid fa-fingerprint"></i> 심층 성향</h3><div class="md-content">{{ interp.personality_deep }}</div></div>
                <div class="glass-card"><h3><i class="fa-solid fa-briefcase"></i> 사회적 적성</h3><div class="md-content">{{ interp.social_analysis }}</div></div>
            </div>
        </div>

        <!-- 탭 컨텐츠 2: 오행 -->
        <div id="ohaeng" class="tab-content">
            <div class="glass-card">
                <h3>오행 균형</h3>
                <canvas id="ohaengChart" style="max-height: 300px;"></canvas>
            </div>
            <div class="glass-card">
                <h3>밸런스 분석</h3>
                <div class="md-content">{{ interp.ohaeng_analysis.balance_text }}</div>
                <hr style="margin: 1rem 0; border: 0; border-top: 1px solid rgba(0,0,0,0.1);">
                <div class="md-content">{{ interp.advice }}</div>
            </div>
        </div>

        <!-- 탭 컨텐츠 3: 인생의 흐름 -->
        <div id="gmhs" class="tab-content">
            <div class="timeline">
                {% for p in ['year', 'month', 'day', 'hour'] %}
                <div class="timeline-item">
                    <div class="glass-card">
                        <h3>{{ interp.gmhs[p].period }} <small>({{ interp.gmhs[p].pillar.gan }}{{ interp.gmhs[p].pillar.zhi }})</small></h3>
                        <p>{{ interp.gmhs[p].desc }}</p>
                    </div>
                </div>
                {% endfor %}
            </div>
        </div>

        <!-- 탭 컨텐츠 4: 대운 -->
        <div id="daewoon" class="tab-content">
            <div class="glass-card"><h3>대운의 흐름</h3><div class="md-content">{{ interp.daewoon_trend }}</div></div>
            <div class="dw-grid">
                {% for dw in interp.daewoon %}
                <div class="dw-card">
                    <div style="color:var(--primary); font-weight:800;">{{ dw.age }}세~</div>
                    <div class="dw-pillar"><span class="{{ dw.gan_element }}">{{ dw.gan }}</span><span class="{{ dw.zhi_element }}">{{ dw.zhi }}</span></div>
                    <p style="font-size:0.8rem;">{{ dw.text }}</p>
                </div>
                {% endfor %}
            </div>
        </div>
    </div>

    <script>
        function openTab(evt, name) {
            document.querySelectorAll('.tab-content').forEach(c => c.style.display = 'none');
            document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
            document.getElementById(name).style.display = 'block';
            evt.currentTarget.classList.add('active');
        }
        document.querySelectorAll('.md-content').forEach(el => el.innerHTML = marked.parse(el.textContent));

        new Chart(document.getElementById('ohaengChart'), {
            type: 'radar',
            data: {
                labels: ['목', '화', '토', '금', '수'],
                datasets: [{
                    label: '오행점수',
                    data: [{{ ohaeng.wood }}, {{ ohaeng.fire }}, {{ ohaeng.earth }}, {{ ohaeng.metal }}, {{ ohaeng.water }}],
                    backgroundColor: 'rgba(167, 139, 250, 0.4)', borderColor: '#a78bfa', pointBackgroundColor: '#fff'
                }]
            },
            options: { scales: { r: { suggestedMin: 0, suggestedMax: 5, ticks: { display: false } } } }
        });
    </script>
</body>
</html>
```
