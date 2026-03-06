# 별하 (Byeolha) Standalone - 독립형 사주풀이 프로그램

<p align="center">
  <strong>외부 API 없이 당신의 운명을 비추는 별 ✨</strong>
</p>

---

## 📖 소개

**별하 Standalone**은 외부 AI 연동 없이, 내부적으로 정립된 **명리학 알고리즘(Narrative Engine)**만으로도 프리미엄급 사주 풀이를 제공하는 독립형 웹 서비스입니다. 원본 AI 버전의 고급스러운 UI와 데이터 구조를 **100% (1:1)** 유지하면서도 비용과 속도 면에서 최상의 효율을 제공합니다.

---

## ✨ 주요 특징

1. **프리미엄 UI/UX**: 글래스모피즘 기반의 세련된 디자인과 인터랙티브한 탭 시스템.
2. **독자적 내러티브 엔진**: AI급의 풍성한 장문 해석을 생성하는 로컬 로직 탑재.
3. **독립적 구동**: OpenAI API 키 없이도 모든 기능을 즉시 사용 가능.
4. **최상의 보안**: 모든 데이터가 로컬에서 처리되어 외부로 유출되지 않음.

---

## 🚀 빠른 시작

```bash
# 1. 패키지 설치
pip install -r requirements.txt

# 2. 프로젝트 폴더로 이동 (중요: templates 폴더가 있는 위치에서 실행해야 함)
cd [프로젝트_폴더명]

# 3. 서버 시작
python app.py

# 4. 브라우저 접속 (http://127.0.0.1:5000)
```

---

## 📁 파생 명세 문서 (Documentation)

| 문서 번호 | 파일명 | 내용 |
|-----------|--------|------|
| 01 | [NoAI_01_프로젝트_개요.md](NoAI_01_프로젝트_개요.md) | 프로젝트 전반 및 철학 |
| 02 | [NoAI_02_사주로직_내러티브_명세.md](NoAI_02_사주로직_내러티브_명세.md) | 로직 및 텍스트 조합 설계 |
| 03 | [NoAI_03_Flask앱_명세.md](NoAI_03_Flask앱_명세.md) | 백엔드 라우팅 및 연동 |
| 04 | [NoAI_04_프론트엔드_UI명세.md](NoAI_04_프론트엔드_UI명세.md) | 프리미엄 UI 전체 코드 |
| 05 | [NoAI_05_데이터구조_명세.md](NoAI_05_데이터구조_명세.md) | 데이터 통신 규격 |
| 06 | [NoAI_06_전체_소스코드_가이드.md](NoAI_06_전체_소스코드_가이드.md) | 직접 구현을 위한 전체 코드 |

---

## 🛠️ 기술 스택

- **Backend**: Flask
- **Narrative Logic**: Rule-based Python Engine
- **Frontend**: Premium CSS (Glass), Chart.js, FontAwesome
- **Calendar**: korean-lunar-calendar
