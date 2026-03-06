# [No-AI] 백엔드 Flask 앱 명세 (app.py)

## 📌 개요
독립형 버전은 AI API 호출 과정 없이, 로컬의 `SajuEngine`을 사용하여 즉각적으로 모든 해석 데이터를 생성합니다. 네트워크 지연이 없으므로 최상의 사용자 경험을 제공합니다.

---

## 🔧 핵심 연동 구조

```python
from flask import Flask, render_template, request
from saju_engine import SajuEngine  # 통합 로컬 엔진

app = Flask(__name__)
engine = SajuEngine()

@app.route('/result', methods=['POST'])
def result():
    # 1. 폼 데이터 수집 (name, gender, birth_date, birth_time)
    
    # 2. 사주 원국 계산 및 오행 분석 (SajuEngine 내부 로직)
    # gan_idx, zhi_idx, gan_element 등이 포함된 딕셔너리 반환
    pillars = engine.get_pillars(y, m, d, h, m_t)
    ohaeng = engine.get_ohaeng(pillars)
    
    # 3. 로컬 내러티브 생성 (With AI 버전과 동일한 데이터 필드 보장)
    interp = engine.interpret(name, gender, pillars, ohaeng)
    
    # 4. 결과 렌더링
    return render_template('result.html', name=name, pillars=pillars, ohaeng=ohaeng, interp=interp)
```

---

## 🛣️ 라우트 상세
1. **GET `/`**: 사용자 정보 입력을 위한 `index.html` 반환.
2. **POST `/loading`**: `loading.html` 반환. AI 버전과의 UX 통일성을 위해 폼 데이터를 hidden 필드로 /result로 넘김.
3. **POST `/result`**: 모든 계산 및 해석을 로컬에서 수행 후 `result.html` 반환.

---

## ⚡ 주요 특징
1. **Full Compatibility**: [With AI] 버전의 `result.html` 템플릿을 수정 없이 그대로 사용 가능합니다.
2. **Zero Latency**: API 호출 대기 시간이 없어 즉각적인 결과 확인이 가능합니다.
3. **Robustness**: 인터넷 연결이나 API 키 문제로부터 자유롭습니다.
