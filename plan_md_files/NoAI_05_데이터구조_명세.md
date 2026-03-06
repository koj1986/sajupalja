# [No-AI] 데이터 구조 명세

## 📌 개요
로컬 엔진(`SajuEngine`)과 UI(`result.html`) 간의 데이터 규격을 정의합니다. AI 버전의 데이터 구조를 100% 계승하여 프론트엔드 작업량을 최소화합니다.

---

## 🏛️ 1. 사주 원국 (`pillars`)

`engine.get_pillars()` 반환 구조:

```python
{
    'year': {
        'gan': '경', 'zhi': '오',
        'gan_idx': 6, 'zhi_idx': 6,
        'gan_element': 'metal', 'zhi_element': 'fire'
    },
    'month': { ... },
    'day': { ... },
    'hour': { ... }
}
```

---

## 📊 2. 오행 데이터 (`ohaeng` & `interp.ohaeng_analysis`)

- **`ohaeng` (Top-level)**: Radar Chart 연동용 텍스트/숫자 맵.
    - `{ wood: 2, fire: 1, earth: 3, metal: 1, water: 1 }`
- **`interp.ohaeng_analysis` (Nested)**: 상세 분석 및 밸런스 메시지.
    - `{ percentages: {...}, details: [...], balance_text: "..." }`

---

## 🏛️ 3. 분석 결과 객체 (`interp`) 상세 구조

| 필드명 | 타입 | 설명 | 구조 / 비고 |
| :--- | :--- | :--- | :--- |
| `core` | String | 핵심 성향 요약 | Markdown 지원 |
| `total_summary` | String | 전체 인생 총평 | [With AI] 호환 |
| `gmhs` | Object | 근묘화실 (4단계) | `{year: {period, desc, pillar}, ...}` |
| `daewoon` | List | 대운 리스트 (8개) | `[{age, gan, zhi, text}, ...]` |
| `ten_gods` | Object | 십성 정보 | `{year: {gan, zhi}, ...}` |
| `today_luck` | Object | 오늘의 운세 | `{title, desc, pillar, date}` |

---

## 🧬 4. 데이터 흐름 (Data Flow)
1. **Engine**: 사용자 생년월시 입력 → `pillars` 생성.
2. **Engine**: 원국 기반 오행 개수(`ohaeng`) 및 상세 분석(`ohaeng_analysis`) 수행.
3. **Engine**: 일간 기준 십성(`ten_gods`) 매핑 및 인생 주기(`gmhs`) 텍스트 생성.
4. **Flask**: `render_template`을 통해 통합 객체를 UI로 전달.
5. **UI**: Jinja2 및 Chart.js가 데이터를 받아 프리미엄 화면 렌더링.
