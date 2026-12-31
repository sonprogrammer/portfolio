import { Bitcoin, BrainCircuit, Dumbbell, Music2, PawPrint } from "lucide-react";

export const projects = [
    {
        id: "mungpass",
        name: "MungPass",
        projectType: "Personal Project",
        period: "2026.01 ~ 2026.05",
        category: "SIGNATURE PROJECT",
        summary:
            "회원, 사장님, 관리자를 연결하는 애견카페 O2O 운영 플랫폼",
        description:
            "QR 체크인부터 실시간 이용 현황, 매출 관리, 관리자 운영 환경과 AI 매출 분석까지 하나의 서비스 흐름으로 구현했습니다.",
        icon: PawPrint,
        technologies: [
            "Next.js",
            "Supabase",
            "FSD",
            "Realtime",
            "Refine",
        ],
        highlights: [
            "QR 기반 O2O 이용 흐름",
            "B2B 운영 대시보드",
            "Server Action 8~9개 순차 실행을 서버 병렬 조회로 전환",
        ],
        metric: "72~74%",
        metricLabel: "대시보드 3.90s → 1.11s\n매장 관리 4.13s → 1.08s (Production 5회 평균)",
        theme: {
            icon: "bg-orange-500/10 text-orange-500",
            border: "hover:border-orange-500/40",
            text: "text-orange-500",
            glow: "bg-orange-500/10",
        },
        featured: true,
        link: '/mungpass',
        recentUpdate: true,
        updateLabel: "최근 업데이트 2026.12"
    },
    {
        id: "fuelly",
        name: "Fuelly",
        projectType: "Personal Project",
        period: "2025.12 ~ 2026.01",
        category: "AI & NUTRITION",
        summary:
            "공공데이터와 AI로 영양 정보를 찾고, 남은 목표에 맞는 음식을 추천하는 식단 관리 서비스",
        description:
            "공공데이터에서 영양 정보를 먼저 찾고 없는 값만 AI로 추정하도록 개선했습니다. 첫 화면에 필요한 요청을 하나로 합치고 화면을 먼저 표시해 홈 화면 로딩을 줄였으며, Redis 기반 Refresh Token Rotation과 서버 측 무효화로 인증 안정성을 강화했습니다.",
        icon: BrainCircuit,
        technologies: [
            "Next.js",
            "Groq",
            "MongoDB",
            "Redis",
            "TanStack Query",
            "Zustand",
        ],
        highlights: [
            "공공데이터 우선 조회 및 AI 추정값 보완",
            "AI 중복 재시도 제거로 최대 요청 6회 → 2회",
            "Redis 기반 Refresh Token Rotation 및 서버 측 무효화",
        ],
        metric: "1.48s → 0.56s",
        metricLabel: "홈 화면 재방문 로딩 약 62% 단축 (배포 환경 5회 평균)",
        theme: {
            icon: "bg-emerald-500/10 text-emerald-500",
            border: "hover:border-emerald-500/40",
            text: "text-emerald-500",
            glow: "bg-emerald-500/10",
        },
        link: '/fuelly',
        recentUpdate: true,
        updateLabel: "최근 업데이트 2026.12"
    },

    {
        id: "vc",
        name: "Virtual Coin(VC)",
        projectType: "Personal Project",
        period: "2025.03 ~ 2025.04",
        category: "REALTIME CRYPTO TRADING",
        summary:
            "Upbit API 기반 실시간 모의 코인 투자 서비스",
        description:
            "초기 시세는 REST로 조회하고 WebSocket으로 실시간 시세를 동기화합니다. 코인 상세 화면에서는 서버가 보고 있는 종목의 호가만 보내도록 바꿔 불필요한 데이터 전송을 줄였습니다.",
        icon: Bitcoin,
        technologies: [
            "React",
            "TypeScript",
            "Node.js",
            "WebSocket",
            "Recoil",
            "TanStack Query",
            "Lightweight Charts",
        ],
        highlights: [
            "REST + WebSocket 하이브리드",
            "실시간 시세 정합성 및 장애 복구",
            "코인 상세 화면 WebSocket 연결 2개 → 1개",
        ],
        metric: "95.7%",
        metricLabel: "코인 상세 화면 WebSocket 수신량 초당 1,208KB → 53KB (Playwright 10초씩 5회 평균)",
        theme: {
            icon: "bg-red-500/10 text-red-500",
            border: "hover:border-red-500/40",
            text: "text-red-500",
            glow: "bg-red-500/10",
        },
        link: '/vc',
        recentUpdate: true,
        updateLabel: "최근 업데이트 2026.12"
    },
    {
        id: "bnty",
        name: "BNTY",
        projectType: "Personal Project",
        period: "2024.09 ~ 2024.10",
        category: "FITNESS & PT MANAGEMENT",
        summary:
            "트레이너와 회원을 연결하는 PT 관리 서비스",
        description:
            "QR 기반 PT 관리와 실시간 채팅을 구현하고, 로고를 경량화하고 화면별로 코드를 나눠 첫 화면 로딩을 개선했습니다.",
        icon: Dumbbell,
        technologies: [
            "React",
            "TypeScript",
            "Node.js",
            "Socket.IO",
            "MongoDB",
            "TanStack Query",
        ],
        highlights: [
            "QR 기반 PT 관리",
            "실시간 1:1 채팅",
            "첫 화면 메인 JS 348KB → 189KB (압축 기준)",
        ],
        metric: "7.7s → 1.9s",
        metricLabel: "첫 화면 모바일 LCP 약 75% 단축 (Lighthouse 모바일 5회 평균)",
        theme: {
            icon: "bg-blue-500/10 text-blue-500",
            border: "hover:border-blue-500/40",
            text: "text-blue-500",
            glow: "bg-blue-500/10",
        },
        link: '/bnty',
        recentUpdate: true,
        updateLabel: "최근 업데이트 2026.12"
    },
    {
        id: "mingle",
        name: "Mingle",
        projectType: "Team Project",
        period: "2023.11 ~ 2023.11",
        category: "MUSIC SOCIAL",
        summary: "음악을 중심으로 사용자와 플레이리스트를 연결하는 서비스",
        description:
            "5인 팀 프로젝트에서 프론트엔드 개발을 담당하며 TanStack Query 기반 서버 데이터 관리 Recoil 상태 관리와 외부 API 연동을 경험했습니다.",
        icon: Music2,
        technologies: [
            "React",
            "TypeScript",
            "TanStack Query",
            "Recoil",
        ],
        highlights: [
            "5인 팀 협업",
            "OpenWeather API 연동",
        ],
        metric: "CORS 해결",
        metricLabel: "외부 API 헤더 충돌",
        theme: {
            icon: "bg-violet-500/10 text-violet-500",
            border: "hover:border-violet-500/40",
            text: "text-violet-500",
            glow: "bg-violet-500/10",
        },
        link: "/mingle",
    },
];
