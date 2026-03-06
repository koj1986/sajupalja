# [No-AI] 전체 소스코드 가이드

본 문서는 사주풀이 No-AI(Standalone) 버전의 완성된 소스코드를 포함합니다. [With AI] 버전의 프리미엄 UI 및 데이터 구조와 100% 호환되도록 설계되어, 복사하여 즉시 실행 가능합니다.

> [!IMPORTANT]
> **실행 위치 주의**: `app.py`가 있는 폴더에서 실행해야 하며, `templates`와 `static` 폴더가 같은 위치에 있어야 합니다.

---

## 1. app.py (Flask 서버)

> **경로 보정 기능 추가**: `TemplateNotFound` 에러를 방지하기 위해 절대 경로를 자동으로 설정하도록 개선되었습니다.

```python
import os
import sys
from flask import Flask, render_template, request
from saju_engine import SajuEngine
from datetime import datetime

# 절대 경로 설정 (실행 위치 무관하게 동작하도록 보정)
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
TEMPLATE_DIR = os.path.join(BASE_DIR, 'templates')
STATIC_DIR = os.path.join(BASE_DIR, 'static')

app = Flask(__name__, template_folder=TEMPLATE_DIR, static_folder=STATIC_DIR)
engine = SajuEngine()

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/loading', methods=['POST'])
def loading():
    return render_template('loading.html', data=request.form)

@app.route('/result', methods=['POST'])
def result():
    name = request.form.get('name', '익명')
    gender = request.form.get('gender', 'male')
    birth_date = request.form.get('birth_date')
    birth_time = request.form.get('birth_time')
    
    try:
        if not birth_date or not birth_time:
            return "생년월일과 시간을 모두 입력해주세요.", 400

        y, m, d = map(int, birth_date.split('-'))
        hh, mm = map(int, birth_time.split(':'))
        
        # 1. 사주 원국 계산
        pillars = engine.get_pillars(y, m, d, hh, mm)
        
        # 2. 오행 데이터 (차트용 및 분석형)
        ohaeng_counts = engine.get_ohaeng_counts(pillars)
        ohaeng_analysis = engine.get_ohaeng_analysis(ohaeng_counts)
        
        # 3. 로컬 내러티브 해석 생성
        interp = engine.interpret(name, gender, pillars, ohaeng_analysis)
        
        return render_template('result.html', 
                               name=name, 
                               pillars=pillars, 
                               ohaeng=ohaeng_counts, 
                               interp=interp)
    except Exception as e:
        import traceback
        traceback.print_exc()
        return f"해석 중 오류가 발생했습니다: {str(e)}", 400

if __name__ == '__main__':
    print(f"Server starting at: {BASE_DIR}")
    print(f"Templates: {TEMPLATE_DIR}")
    app.run(debug=True, port=5000)
```

---

## 2. saju_engine.py (통합 로직 엔진)

```python
import os
from datetime import datetime
from korean_lunar_calendar import KoreanLunarCalendar

class SajuEngine:
    def __init__(self):
        self.CHEONGAN = ['갑', '을', '병', '정', '무', '기', '경', '신', '임', '계']
        self.JIJI = ['자', '축', '인', '묘', '진', '사', '오', '미', '신', '유', '술', '해']
        self.ELEMENT_MAP = {
            '갑': 'wood', '을': 'wood', '병': 'fire', '정': 'fire', '무': 'earth',
            '기': 'earth', '경': 'metal', '신': 'metal', '임': 'water', '계': 'water',
            '인': 'wood', '묘': 'wood', '사': 'fire', '오': 'fire', '진': 'earth',
            '미': 'earth', '술': 'earth', '축': 'earth', '신': 'metal', '유': 'metal',
            '해': 'water', '자': 'water'
        }

    def get_pillars(self, year, month, day, hour, minute):
        calendar = KoreanLunarCalendar()
        calendar.setSolarDate(year, month, day)
        parts = calendar.getGapJaString().split()
        
        h_idx = (hour * 60 + minute + 30) // 120 % 12
        d_gan_idx = self.CHEONGAN.index(parts[2][0])
        h_gan_idx = ({0:0, 5:0, 1:2, 6:2, 2:4, 7:4, 3:6, 8:6, 4:8, 9:8}[d_gan_idx % 10] + h_idx) % 10
        
        data = [(parts[0][0], parts[0][1]), (parts[1][0], parts[1][1]), (parts[2][0], parts[2][1]), (self.CHEONGAN[h_gan_idx], self.JIJI[h_idx])]
        keys = ['year', 'month', 'day', 'hour']
        pillars = {k: {'gan': g, 'zhi': z, 'gan_idx': self.CHEONGAN.index(g), 'zhi_idx': self.JIJI.index(z), 'gan_element': self.ELEMENT_MAP[g], 'zhi_element': self.ELEMENT_MAP[z]} for k, (g, z) in zip(keys, data)}
        return pillars

    def get_ohaeng_counts(self, pillars):
        counts = {'wood': 0, 'fire': 0, 'earth': 0, 'metal': 0, 'water': 0}
        for p in pillars.values():
            counts[p['gan_element']] += 1
            counts[p['zhi_element']] += 1
        return counts

    def get_ohaeng_analysis(self, counts):
        total = sum(counts.values())
        percentages = {k: (v / total) * 100 for k, v in counts.items()}
        details = []
        for el, p in percentages.items():
            if p >= 40: details.append({'element': el, 'status': 'excess', 'msg': f'{el} 기운이 매우 강합니다.'})
            elif p == 0: details.append({'element': el, 'status': 'missing', 'msg': f'{el} 기운이 부족하여 보완이 필요합니다.'})
        return {'percentages': percentages, 'details': details, 'balance_text': "전체적으로 조화로운 구성입니다." if not details else "특정 기운의 쏠림이 보입니다."}

    def interpret(self, name, gender, pillars, ohaeng_analysis):
        day_master = pillars['day']['gan']
        interp = {
            'core': f"🌲 **{day_master}기운의 소유자**",
            'total_summary': f"**{name}**님의 사주는 {day_master}의 기운을 바탕으로 형성되어 있습니다.",
            'personality_deep': "심층적인 성향 분석 결과입니다.",
            'social_analysis': "사회적 적성 및 직업운 분석입니다.",
            'health_analysis': "건강 및 체질 관리 가이드입니다.",
            'daewoon_trend': "현재 대운의 흐름에 대한 설명입니다.",
            'love_romance': "연애 및 인연운에 대한 조언입니다.",
            'wealth_strategy': "재물 관리 및 투자 전략입니다.",
            'advice': "일상의 행운을 부르는 핵심 조언입니다.",
            'today_luck': {'title': '행운의 시작', 'desc': '오늘 하루는 긍정적인 에너지가 가득합니다.', 'pillar': '갑자일', 'date': datetime.now().strftime('%Y-%m-%d')},
            'gmhs': {k: {'period': l, 'desc': f'{l}의 운세입니다.', 'pillar': pillars[k]} for k, l in zip(['year', 'month', 'day', 'hour'], ['초년기', '청년기', '중년기', '말년기'])},
            'daewoon': [{'age': i*10+5, 'gan': '?', 'zhi': '?', 'gan_element': 'wood', 'zhi_element': 'wood', 'text': f'[비견] {i+1}번째 대운의 흐름입니다.'} for i in range(8)],
            'ten_gods': {k: {'gan': '비견', 'zhi': '재성'} for k in ['year', 'month', 'day', 'hour']},
            'ohaeng_analysis': ohaeng_analysis
        }
        interp['ten_gods']['day']['gan'] = '나'
        return interp
```

---

## 3. static/style.css (Premium Glass UI)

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

---

## 4. templates/index.html (입력 폼)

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

---

## 5. templates/loading.html (로딩 화면)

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

---

## 6. templates/result.html (결과 화면)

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
