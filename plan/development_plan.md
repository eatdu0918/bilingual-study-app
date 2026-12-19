# Development Roadmap: AI-Driven Bilingual Study App

사용자의 피드백을 반영하여 수립된 **완전 자동화 AI 학습 앱** 개발 계획입니다.
수동 입력을 배제하고, AI가 사용자의 레벨에 맞춰 학습 콘텐츠를 자동으로 생성하는 시스템을 구축합니다.

## 1. 핵심 철학 (Core Philosophy)
- **Zero Manual Input**: 사용자는 단어를 직접 입력하지 않습니다. AI가 모든 콘텐츠를 관리합니다.
- **Level-Based**: `LevelTestPage`에서 진단된 레벨(Beginner/Intermediate/Advanced)에 따라 맞춤형 콘텐츠가 제공됩니다.
- **Gamification**: 게임처럼 즐거운 학습을 위해 경험치(XP), 스트릭(Streak), 등급(Tier) 시스템을 도입합니다.

---

## 2. 완료된 기능 (Completed Modules)
- [x] **프로젝트 기반**: Vite + React + TypeScript + Tailwind CSS v4
- [x] **로컬 AI 환경**: Ollama (Docker) 연동 및 CORS 설정 완료
- [x] **AI 레벨 테스트**: 영어/일본어 실력 진단 및 결과 저장 (`userStore`)
- [x] **기본 학습 기능**: AI Roleplay(역할극), AI Quiz(퀴즈)
- [x] **대시보드**: 레벨 테스트 온보딩 및 학습 현황(Streak, XP) 시각화

---

## 3. Phase 1: 자동 퀘스트 생성 시스템 (Next Priority)
**목표**: 매일 자정, 혹은 접속 시 AI가 유저 레벨에 맞는 'Daily Quest'를 생성합니다.

### [NEW] Daily Quest System
1. **일일 학습 세트 생성**:
   - AI가 유저의 `englishLevel`, `japaneseLevel`을 분석하여 학습할 표제어/표현 3~5개를 선정.
   - 선정된 표현을 활용한 **짧은 지문(Reading)** 및 **대화문(Dialogue)** 생성.
2. **학습 흐름(Flow)**:
   - `Today's Words` (학습) -> `Roleplay` (활용) -> `Quiz` (검증) 순서로 진행.
3. **데이터 지속성**:
   - 생성된 퀘스트는 `questStore`에 저장하여 하루 동안 유지.

---

## 4. Phase 2: 오답 노트 및 복습 시스템 (Review)
**목표**: 틀린 문제는 AI가 자동으로 오답 노트에 저장하고, 반복 학습을 유도합니다.

- **오답 감지**: 퀴즈 및 레벨 테스트에서 틀린 문제를 `vocabStore`의 'Review Needed' 목록으로 자동 저장.
- **복습 퀴즈**: 오답 노트에 쌓인 표현들로만 구성된 별도의 복습 퀴즈 생성.
- **약점 분석**: AI가 자주 틀리는 유형(문법, 어휘, 청해 등)을 분석하여 피드백 제공.

---

## 5. Phase 3: 심화 게임화 (Advanced Gamification)
**목표**: 사용자가 지속적으로 접속하게 만드는 보상 체계 강화.

- **티어 시스템 (Tier System)**:
  - XP 순위에 따라 `Bronze` -> `Silver` -> `Gold` -> `Platinum` -> `Diamond` 등급 부여.
- **상점 (Shop)**:
  - 획득한 XP로 '스트릭 프리즈(Streak Freeze)', '테마 스킨', '프로필 아이콘' 구매.
- **업적 (Achievements)**:
  - "7일 연속 출석", "퀴즈 100점", "레벨 업" 뱃지 시스템.
