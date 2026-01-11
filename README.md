# 그때만나양 - 프론트엔드

약속을 잘 지키면 양을 키울 수 있는 귀여운 약속 관리 앱

## 🛠 기술 스택

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **UI Library**: Material-UI (MUI) v5
- **State Management**: Redux Toolkit
- **HTTP Client**: Axios
- **Date Library**: Day.js

## 📁 프로젝트 구조

```
src/
├── app/                    # Next.js App Router 페이지
│   ├── layout.tsx         # 루트 레이아웃
│   ├── page.tsx           # 홈 페이지 (랜딩)
│   ├── login/             # 로그인 페이지
│   ├── farm/              # 양 목장 페이지
│   ├── promises/          # 약속 관련 페이지
│   │   ├── page.tsx       # 약속 목록
│   │   └── new/           # 새 약속 생성
│   └── ...
├── components/            # 공통 컴포넌트
│   ├── ReduxProvider.tsx  # Redux Provider
│   └── MuiThemeProvider.tsx # MUI Theme Provider
├── store/                 # Redux 상태 관리
│   ├── index.ts          # Store 설정
│   └── slices/           # Redux Slices
│       ├── authSlice.ts  # 인증 상태
│       ├── promiseSlice.ts # 약속 상태
│       └── lambSlice.ts  # 양 상태
├── services/             # API 서비스
│   ├── authService.ts    # 인증 API
│   ├── promiseService.ts # 약속 API
│   └── lambService.ts    # 양 API
├── utils/                # 유틸리티
│   ├── apiClient.ts      # Axios 인스턴스
│   └── theme.ts          # MUI 테마 설정
└── types/                # TypeScript 타입 정의
```

## 🚀 시작하기

### 1. 의존성 설치

```bash
npm install
```

### 2. 환경 변수 설정

`.env.local` 파일을 생성하고 다음 내용을 추가하세요:

```env
NEXT_PUBLIC_API_URL=http://localhost:8080
```

### 3. 개발 서버 실행

```bash
npm run dev
```

브라우저에서 [http://localhost:3000](http://localhost:3000)을 열어 확인하세요.

### 4. 프로덕션 빌드

```bash
npm run build
npm start
```

## 🎨 주요 기능

### 인증
- 로그인/로그아웃
- 회원가입
- JWT 토큰 기반 인증
- 자동 로그인 유지

### 약속 관리
- 약속 생성, 조회, 수정, 삭제
- 약속 알림 설정
- 약속 장소 설정
- 약속 메모 기능

### 양 키우기
- 내 양 목록 조회
- 양 이름 짓기
- 양 밥 주기
- 양 털 깎기
- 양 위치 이동 (울타리 ↔ 목장)

## 🎨 디자인 시스템

### 색상 팔레트 (실제 프로토타입 기준)

**베이스 색상 (많이 사용)**
- **배경**: #F2F2F2 (연한 회색)
- **카드/표면**: #FFFFFF (흰색)
- **보조 배경**: #F2E8DF (연한 베이지)

**포인트 색상 (강조에만 사용)**
- **Primary**: #D99E89 (중간 톤 코랄) - 버튼, 강조
- **Primary Dark**: #A66566 (진한 로즈) - 중요 강조

**텍스트 색상**
- **주요 텍스트**: #0D0D0D (거의 검정)
- **보조 텍스트**: #666666 (중간 회색)

**기타**
- **연한 회색**: #D9D9D9
- **흰색**: #FFFFFF
- **검정**: #000000

### 양 등급별 색상

- **일반 (COMMON)**: #D9D9D9 (연한 회색)
- **희귀 (RARE)**: #D99E89 (중간 코랄)
- **특급 (EPIC)**: #A66566 (진한 로즈)
- **전설 (LEGENDARY)**: #8B4F50 (더 진한 로즈)

## 📡 API 통신

백엔드 API와의 통신은 `src/services/` 디렉토리의 서비스 파일을 통해 이루어집니다.

모든 API 요청은 Axios 인터셉터를 통해 자동으로 JWT 토큰이 헤더에 추가됩니다.

### API 엔드포인트 예시

```typescript
// 로그인
POST /api/auth/login

// 약속 목록 조회
GET /api/promise

// 약속 생성
POST /api/promise

// 내 양 목록 조회
GET /api/lamb/my

// 양 밥 주기
POST /api/lamb/shepherd/:shepId/feed
```

## 🔧 개발 가이드

### 새로운 페이지 추가

1. `src/app/` 디렉토리에 새 폴더 생성
2. `page.tsx` 파일 생성
3. 클라이언트 컴포넌트인 경우 상단에 `'use client'` 추가

### Redux 상태 추가

1. `src/store/slices/` 에 새 slice 파일 생성
2. `src/store/index.ts`에 slice 추가
3. 컴포넌트에서 `useSelector`, `useDispatch` 훅 사용

### API 서비스 추가

1. `src/services/` 에 새 서비스 파일 생성
2. `apiClient`를 import하여 HTTP 요청 작성
3. TypeScript 타입 정의 추가

## 📝 주요 라이브러리 버전

- Next.js: 14.2.5
- React: 18.3.1
- @reduxjs/toolkit: 2.2.7
- @mui/material: 5.16.7
- Axios: 1.7.4
- Day.js: 1.11.13

## 🐛 트러블슈팅

### CORS 에러 발생 시

`next.config.js`의 rewrites 설정을 확인하세요. 개발 환경에서는 프록시가 자동으로 설정됩니다.

### 로그인 후 페이지 이동이 안 될 때

브라우저 개발자 도구의 콘솔을 확인하여 에러 메시지를 확인하세요.
로컬 스토리지에 토큰이 제대로 저장되었는지 확인하세요.

### 빌드 에러 발생 시

```bash
rm -rf .next
rm -rf node_modules
npm install
npm run build
```

## 📄 라이선스

이 프로젝트는 MIT 라이선스를 따릅니다.
