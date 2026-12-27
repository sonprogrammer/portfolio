export const fuellyTechnologyGroups = [
  {
    title: "Frontend",
    description: "영양 관리 화면과 식단 데이터를 시각화하고 기기에서 바코드를 인식",
    items: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Recharts",
      "zxing-wasm",
    ],
  },
  {
    title: "State & Data",
    description: "서버 데이터와 클라이언트 상태의 책임을 분리하고 공통 데이터 로직을 재사용",
    items: [
      "TanStack Query",
      "Zustand",
      "Custom Hook",
      "Axios",
      "Zod"
    ],
  },
  {
    title: "Backend · Auth · Automation",
    description: "서버 API와 데이터 저장, 인증 세션 및 예약 알림 처리",
    items: [
      "Route Handler",
      "MongoDB",
      "jose",
      "JWT",
      "Redis",
      "Web Push",
      "Vercel Cron"
    ],
  },
  {
    title: "AI & Food Data",
    description: "공공데이터를 우선 조회하고 없는 영양 정보만 AI로 보완",
    items: [
      "Groq API",
      "GPT-OSS 20B",
      "JSON Schema",
      "공공데이터포털 API",
      "식품안전나라 API",
      "Open Food Facts API",
    ],
  },
  {
    title: "Quality & CI",
    description:
      "테스트와 자동 검사를 실행하고 커밋 전 변경 파일을 검사",
    items: [
      "Vitest",
      "GitHub Actions",
      "Husky",
      "lint-staged"
    ]
  }
];
