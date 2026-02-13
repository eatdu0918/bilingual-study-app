# Bilingual Study App 개발 계획

## 현재 상태 분석
- [x] **기본 아키텍처**: Vite + React + TypeScript + Tailwind CSS 기반 프로젝트 구조 수립
- [x] **상태 관리**: Zustand를 이용한 `userStore` (XP, 레벨, 스트릭 계측) 및 `vocabStore` 구현
- [x] **AI 통합**: Ollama(로컬 LLM) 연동을 위한 `aiService` 및 `AIChatPage` 구현
- [x] **학습 기능**: SRS(간격 반복 학습) 로직이 적용된 `FlashcardPage` 및 어휘 관리 기능 구현

## 향후 진행 가능한 작업 제안

### 1. AI 퀴즈 시스템 고도화 [x]
- 단어장에서 자동으로 AI가 퀴즈를 생성하여 제공하는 기능 (구현 완료: `QuizPage.tsx`)
- 퀴즈 결과에 따른 XP 보상 시스템 연결 (완료: 정답 시 +15 XP)
- **[New] 주제별 랜덤 퀴즈 생성 및 오답 자동 저장 기능** (진행 예정)




### 2. AI 튜터 역할극(Roleplay) 기능 [x]
- 상황별 대화 시나리오(음식점 예약, 공항 체크인 등) 추가 (완료: `RoleplayPage.tsx`)
- 특정 시나리오에 맞는 시스템 프롬프트 템플릿 구현 (완료)



### 3. 게임화(Gamification) 요소 강화
- `RankBadge` 컴포넌트 확장 (레벨별 아이콘 및 칭호 부여)
- 학습 성취도에 따른 뱃지 획득 시스템
- 주간 학습 리포트 및 그래프 시각화

### 4. 로컬 AI 사용자 환경 개선 [x]
- Ollama 서버 연결 상태 확인 UI 추가 (진행 예정)
- Docker Compose를 이용한 모델 관리 환경 구축 (완료: `docker-compose.yml`)
- 사용 중인 모델 선택 기능 및 설정 페이지 구현

### 6. 초기 사용자 적응(Onboarding) 강화 [/]
- 데이터가 없을 때 표시할 'Empty State' UI 구현 (진행 예정)
- 앱의 핵심 기능을 단계별로 안내하는 '가이드 투어' 추가





---
**원하시는 방향을 선택해 주시면 바로 구현을 위한 상세 설계를 진행하겠습니다.**
