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
        ],
        metric: "10.16s → 0.27s",
        metricLabel: "Chrome Network 5회 측정 · AI 매출 분석 재조회 약 97% 단축",
        theme: {
            icon: "bg-orange-500/10 text-orange-500",
            border: "hover:border-orange-500/40",
            text: "text-orange-500",
            glow: "bg-orange-500/10",
        },
        featured: true,
        link: '/mungpass',
        recentUpdate: true
    },
    {
        id: "fuelly",
        name: "Fuelly",
        projectType: "Personal Project",
        period: "2025.12 ~ 2026.01",
        category: "AI · NUTRITION",
        summary:
            "AI 기반 개인 맞춤 영양 관리 서비스",
        description:
            "사용자 식습관과 영양 목표를  반영한 AI 추천에 구조화 응답 검증과 조건부 재시도를 적용하고 Redis 기반 Refresh Token Rotation과 서버 측 무효화로 인증 안정성을 강화했습니다.",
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
            "AI 개인화 추천 및 구조화 응답 검증",
            "Timeout 및 조건부 Retry 기반 AI 요청 안정화",
            "Redis 기반 Refresh Token Rotation 및 서버 측 무효화",
        ],
        metric: "1,046.1ms → 0.5ms",
        metricLabel: "performance.now() 5회 평균 · 동일 음식 영양 정보 재조회 99% 이상 단축",
        theme: {
            icon: "bg-emerald-500/10 text-emerald-500",
            border: "hover:border-emerald-500/40",
            text: "text-emerald-500",
            glow: "bg-emerald-500/10",
        },
        link: '/fuelly',
        recentUpdate: true
    },

    {
        id: "vc",
        name: "Virtual Coin(VC)",
        projectType: "Personal Project",
        period: "2025.03 ~ 2025.04",
        category: "CRYPTO TRADING · REALTIME",
        summary:
            "Upbit API 기반 실시간 모의 코인 투자 서비스",
        description:
            "REST, WebSocket 하이브리드 구조로 초기 시세 로딩을 개선하고, 최신 데이터 동기화와 WebSocket 자동 재연결을 통해 실시간 시세의 정합성과 안정성을 강화했습니다.",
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
        ],
        metric: "4.68s → 0.9s",
        metricLabel: "Production · Chrome Network 5회 측정 · 초기 시세 로딩 약 81% 단축",
        theme: {
            icon: "bg-red-500/10 text-red-500",
            border: "hover:border-red-500/40",
            text: "text-red-500",
            glow: "bg-red-500/10",
        },
        link: '/vc',
        recentUpdate: true
    },
    {
        id: "bnty",
        name: "BNTY",
        projectType: "Personal Project",
        period: "2024.09 ~ 2024.10",
        category: "FITNESS · PT MANAGEMENT",
        summary:
            "트레이너와 회원을 연결하는 PT 관리 서비스",
        description:
            "QR 기반 PT 관리와 실시간 채팅을 구현하고, 초기 렌더링 성능과 JWT 기반 인증 및 접근 권한 처리를 개선했습니다.",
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
            "JWT 인증과 채팅방 접근 권한 검증"
        ],
        metric: "8.0s → 1.1s",
        metricLabel: "Lighthouse 5회 측정 · LCP 약 86% 개선",
        theme: {
            icon: "bg-blue-500/10 text-blue-500",
            border: "hover:border-blue-500/40",
            text: "text-blue-500",
            glow: "bg-blue-500/10",
        },
        link: '/bnty',
        recentUpdate: true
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
