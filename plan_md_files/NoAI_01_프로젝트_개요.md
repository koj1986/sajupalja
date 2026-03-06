# [No-AI] 별하 (Byeolha) 사주풀이 프로그램 - 프로젝트 개요

## 📋 프로젝트 정보

| 항목 | 내용 |
|------|------|
| **프로젝트명** | 별하 (Byeolha) Standalone - No-AI 프리미엄 버전 |
| **개발 목표** | AI 버전의 프리미엄 UI/UX 및 데이터 구조를 100% 유지하면서 로컬 로직으로 전환 |
| **핵심 기술** | Python Flask, Narrative Logic-to-Text Engine, Premium Glass UI (With-AI 호환) |
| **주요 특징** | 5열 사주표, 레이더 차트, 4단계 탭 시스템, AI급 장문 내러티브 |

---

## 🏗️ 프로젝트 구조

```
NoAI_프로젝트_폴더/
├── app.py                  # Flask 메인 애플리케이션 (독립형)
├── saju_engine.py          # 사주 계산 + 내러티브 생성 통합 엔진
├── requirements.txt        # 의존성 (flask, korean-lunar-calendar 등)
├── static/
│   └── style.css          # 글로벌 스타일 (프리미엄 UI/UX)
└── templates/
    ├── index.html         # 입력 폼 페이지
    ├── loading.html       # 로딩 애니메이션
    └── result.html        # 결과 페이지 (심층 분석 탭 시스템)
```

---

## ✨ 주요 특징

1. **프리미엄 UI/UX**: 글래스모피즘 디자인, 레이더 차트, 생애 주기 타임라인 적용.
2. **독자적 내러티브 엔진**: 로컬 데이터를 기반으로 정교한 장문 분석 결과를 조합 생성.
3. **완벽한 환경 독립**: OpenAI 등 외부 API 키가 전혀 필요 없는 구조.
4. **Offline 구동**: 인터넷 연결 환경에 구애받지 않는 안정적인 서비스 제공.

---

## 🔄 사용자 플로우

AI 버전과 동일한 흐름을 유지하여 사용자 경험을 보존합니다.

1. **입력 페이지**: 이름, 성별, 생년월일, 시간 입력.
2. **로딩 페이지**: 신비로운 스피너와 메시지를 보이며 약 1.5초 대기 (심층 분석 연출).
3. **결과 페이지**: 로컬 엔진이 생성한 구조화된 데이터(Radar 차트, 타임라인 등) 표시.

---

## 📦 필수 패키지

```
flask
korean-lunar-calendar
python-dotenv
```
*(OpenAI API 관련 패키지 불필요)*

---

## 🚀 실행 방법

> [!WARNING]
> **경로 주의 (TemplateNotFound Error)**
> Flask는 실행 위치를 기준으로 `templates` 폴더를 찾습니다. 
> 반드시 **`app.py`와 `templates/` 폴더가 함께 있는 디렉토리**로 이동(`cd`)한 후 실행하세요.

```bash
# 1. 패키지 설치
pip install -r requirements.txt

# 2. 프로젝트 폴더로 이동 (필수)
cd [프로젝트_폴더명]

# 3. 서버 실행 (API 키 불필요)
python app.py

# 4. 브라우저 접속
# http://127.0.0.1:5000
```

---

## 📄 파생 명세 문서 목록

| 문서 | 설명 |
|------|------|
| 문서 | 설명 |
|------|------|
| `NoAI_01_프로젝트_개요.md` | 로컬 로직 기반 프로젝트 목표 및 개요 |
| `NoAI_02_사주로직_내러티브_명세.md` | Rule-based 내러티브 엔진 설계도 |
| `NoAI_03_Flask앱_명세.md` | Standalone 라우팅 및 연동 구조 |
| `NoAI_04_프론트엔드_UI명세.md` | 프리미엄 UI 전체 코드 및 가이드 |
| `NoAI_05_데이터구조_명세.md` | 엔진 간 데이터 호환 규격 |
| `NoAI_06_전체_소스코드_가이드.md` | 전체 소스코드 (Full Implementation) |
| `NoAI_README.md` | 프로젝트 시작 및 설치 가이드 |

---

## 🎨 디자인 컨셉

- **핵심**: 디자인은 AI 버전과 100% 동일하게 유지.
- **스타일**: 글라스모피즘, 파스텔 그라데이션 적용.
