# CareBot Admin Dashboard 🏥

React + TypeScript + Ant Design으로 구축된 헬스케어 AI 챗봇 관리자 대시보드

## 🚀 프로젝트 개요

CareBot Admin은 헬스케어 AI 챗봇 서비스의 관리자 대시보드입니다. 사용자 관리, 상담 현황 모니터링, 데이터 분석 등의 기능을 제공합니다.

## 🛠 기술 스택

- **Frontend**: React 18 + TypeScript
- **UI Library**: Ant Design 5.x
- **Charts**: Recharts
- **Icons**: Ant Design Icons
- **Routing**: React Router DOM
- **Styling**: Ant Design Theme System

## 📁 프로젝트 구조

```
carebot-admin/
├── public/
│   └── index.html          # HTML 템플릿
├── src/
│   ├── App.tsx            # 메인 애플리케이션 컴포넌트
│   ├── index.tsx          # 엔트리 포인트
│   └── components/        # 재사용 가능한 컴포넌트들
├── package.json           # 프로젝트 의존성
├── tsconfig.json          # TypeScript 설정
└── README.md             # 프로젝트 문서
```

## 🎯 주요 기능

### 📊 대시보드
- **실시간 통계**: 총 사용자, 일일 상담, 완료된 상담, 만족도
- **차트 분석**: 주간 상담 현황 및 사용자 활동 트렌드
- **시스템 모니터링**: 서버 상태, 메모리 사용량, 응답 시간
- **최근 활동**: 최신 상담 목록 및 상태

### 👥 사용자 관리
- 사용자 목록 조회 및 관리
- 상태별 필터링 (활성/비활성)
- 사용자별 상담 횟수 추적
- 마지막 로그인 정보

### 💬 상담 관리
- 상담 세션 현황 모니터링
- 상태별 분류 (대기 중/진행 중/완료)
- 환자별 상담 주제 및 소요 시간
- 상담 품질 관리

### 📈 분석
- 상담 트렌드 분석
- 사용자 행동 패턴
- 성과 지표 대시보드
- 데이터 시각화

### ⚙️ 설정
- 시스템 환경 설정
- 사용자 권한 관리
- 알림 설정
- 백업 및 복원

## 🚦 시작하기

### 1. 의존성 설치
```bash
npm install
```

### 2. 개발 서버 실행
```bash
npm start
```
브라우저에서 [http://localhost:3000](http://localhost:3000)으로 접속

### 3. 프로덕션 빌드
```bash
npm run build
```

### 4. 테스트 실행
```bash
npm test
```

## 🎨 UI/UX 특징

### 디자인 시스템
- **Ant Design 5.x**: 일관된 디자인 언어
- **다크 사이드바**: 전문적인 관리자 인터페이스
- **반응형 레이아웃**: 모든 디바이스 지원
- **한국어 지원**: 완전한 로컬라이제이션

### 컴포넌트
- **Layout**: 사이드바 + 헤더 + 콘텐츠 영역
- **Navigation**: 직관적인 메뉴 구조
- **Charts**: 인터랙티브 데이터 시각화
- **Tables**: 정렬, 필터링, 페이지네이션
- **Cards**: 정보 그룹화 및 시각적 분리

### 상호작용
- **Collapsible Sidebar**: 공간 효율성
- **Responsive Charts**: 터치 및 마우스 상호작용
- **Real-time Updates**: 동적 데이터 갱신
- **Smooth Animations**: 부드러운 트랜지션

## 📊 데이터 구조

### User Interface
```typescript
interface User {
  id: string;
  name: string;
  email: string;
  status: 'active' | 'inactive';
  lastLogin: string;
  consultations: number;
}
```

### Consultation Interface
```typescript
interface Consultation {
  id: string;
  patientName: string;
  topic: string;
  status: 'pending' | 'completed' | 'in-progress';
  date: string;
  duration: string;
}
```

### Chart Data Interface
```typescript
interface ChartData {
  name: string;
  consultations: number;
  users: number;
}
```

## 🔧 커스터마이징

### 테마 변경
`src/index.tsx`에서 Ant Design 테마를 수정할 수 있습니다:

```typescript
<ConfigProvider 
  theme={{
    token: {
      colorPrimary: '#1890ff',  // 기본 색상
      borderRadius: 8,          // 모서리 둥글기
    },
  }}
>
```

### 메뉴 추가
`App.tsx`의 `menuItems` 배열에 새로운 메뉴를 추가:

```typescript
{
  key: 'new-menu',
  icon: <IconComponent />,
  label: '새 메뉴',
}
```

## 🌟 향후 개발 계획

- [ ] **실시간 알림 시스템**: WebSocket 연동
- [ ] **고급 분석**: ML 기반 인사이트
- [ ] **다국어 지원**: 영어, 중국어 추가
- [ ] **모바일 앱**: React Native 버전
- [ ] **API 연동**: RESTful API 클라이언트
- [ ] **권한 관리**: 역할 기반 접근 제어
- [ ] **데이터 내보내기**: Excel, PDF 지원
- [ ] **다크 모드**: 사용자 선택 가능

## 🤝 기여하기

1. 이 저장소를 Fork합니다
2. Feature 브랜치를 생성합니다 (`git checkout -b feature/새기능`)
3. 변경사항을 커밋합니다 (`git commit -am '새 기능 추가'`)
4. 브랜치에 Push합니다 (`git push origin feature/새기능`)
5. Pull Request를 생성합니다

## 📝 라이선스

MIT License

## 📞 지원

- **이슈 리포트**: GitHub Issues 사용
- **기능 요청**: Feature Request 템플릿 사용
- **문의사항**: 이메일 또는 Slack 채널

---

CareBot Admin Dashboard로 효율적인 헬스케어 서비스 관리를 경험해보세요! 💙#carebot-admin
