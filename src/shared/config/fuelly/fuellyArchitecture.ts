import { ArchitectureItem } from "@/shared/model/types";
import {
  BrainCircuit,
  Database,
  KeyRound,
  Layers3,
  RefreshCcw,
  ShieldAlert,
  ShieldCheck,
} from "lucide-react";

export const fuellyArchitecture: ArchitectureItem[] = [
  {
    icon: BrainCircuit,
    title: "공공데이터 우선 영양 조회와 개인화 AI 추천",
    description:
      "공공데이터에서 영양 정보를 먼저 찾고 없는 값만 AI로 보완하며, 사용자의 영양 목표와 식습관을 추천 컨텍스트에 반영했습니다.",
    points: [
      "식약처 음식 데이터 17,479개와 가공식품 API에서 영양 정보 우선 조회",
      "공공데이터에 없는 값만 AI로 추정하고 데이터 출처 표시",
      "제공량 변경 시 추가 API 요청 없이 영양 정보 재계산",
      "최근 30일간 자주 먹은 음식과 오늘 먹은 음식을 추천 컨텍스트에 반영",
      "JSON Schema 기반 구조화 응답과 서버 런타임 검증 적용",
    ],
    update: '신규',

  },
  {
    icon: ShieldAlert,
    title: "AI 요청 재시도 및 사용량 제어",
    description:
      "Groq API 한도 초과 시 SDK와 앱의 재시도가 중복되지 않도록 재시도 책임을 앱으로 통합하고 사용자별 요청 횟수를 제한했습니다.",
    points: [
      "Groq SDK의 자동 재시도를 비활성화하고 앱에서만 조건부 재시도",
      "버튼 한 번 기준 한도 초과 시 최대 요청 수 6회에서 2회로 감소",
      "하루 한도가 소진된 경우 추가 재시도 없이 요청 1회로 종료",
      "사용자별 AI 요청을 1분에 3회로 제한",
      "Mock 서버에서 SDK와 앱의 중복 재시도 제거 결과 검증",
    ],
    update: "개선",
  },
  {
    icon: ShieldCheck,
    title: "jose 기반 JWT 인증 구조",
    description:
      "Next.js Middleware에서도 인증 토큰을 검증할 수 있도록 jose를 사용하고 Access Token과 Refresh Token의 역할과 저장 위치를 분리했습니다.",
    points: [
      "jose를 이용한 JWT 생성 및 검증",
      "Access Token을 브라우저 영구 저장소가 아닌 메모리에서 관리",
      "Refresh Token을 HttpOnly Cookie로 관리",
      "Next.js Middleware에서 토큰을 검증해 보호 라우트 접근 제어",
    ],
  },
  {
    icon: KeyRound,
    title: "Redis 기반 Refresh Token Rotation 및 세션 무효화",
    description:
      "Refresh Token 해시를 Redis 세션으로 관리하고, 재발급마다 토큰을 교체하며 로그아웃 시 해당 세션을 삭제해 기존 토큰을 서버에서 무효화했습니다.",
    points: [
      "로그인 세션별 Refresh Token SHA-256 해시를 Redis에 저장",
      "Redis Lua Script로 토큰 검증과 Rotation을 원자적으로 처리",
      "로그아웃 시 jti에 해당하는 Redis 세션을 삭제해 기존 토큰 무효화",
      "멱등성 키로 응답 유실, 새로고침, 여러 탭 상황에서 30초간 기존 발급 결과 복구",
    ],
    update: "신규",
  },
  {
    icon: RefreshCcw,
    title: "Axios Interceptor와 Promise 공유 기반 토큰 재발급",
    description:
      "Access Token 만료 시 Refresh Token을 이용해 토큰을 재발급하고, 여러 요청이 동시에 실패하면 진행 중인 refreshPromise를 공유하도록 구성했습니다.",
    points: [
      "Axios Interceptor를 이용한 인증 요청 처리",
      "Access Token 만료 시 Refresh Token 기반 재발급",
      "진행 중인 refreshPromise를 공유해 중복 재발급 요청 방지",
      "재발급 성공 후 새 Access Token으로 대기 중인 요청 재실행",
    ],
    update: "개선",
  },
  {
    icon: Layers3,
    title: "서버 상태와 UI 로직의 책임 분리",
    description:
      "서버에서 조회되는 데이터와 클라이언트 전역 상태의 책임을 TanStack Query와 Zustand로 분리하고 반복되는 데이터 처리 로직은 Custom Hook으로 구성했습니다.",

    points: [
      "TanStack Query 기반 Custom Hook으로 서버 데이터 조회 및 변경 및 캐싱 관리",
      "사용자 정보는 TanStack Query로 관리하고, Access Token과 AI 추천 결과 같은 클라이언트 상태만 Zustand로 관리",
      "반복되는 상태와 비즈니스 로직을 Custom Hook으로 분리해 컴포넌트의 UI 책임과 데이터 처리 책임 구분",

    ],
  },
  {
    icon: ShieldCheck,
    title: "Zod 기반 API 요청및 응답 검증",
    description:
      "TypeScript 타입만으로 보장할 수 없는 실제 요청 및 응답 데이터를 Zod로 검증하고, 검증된 데이터를 저장과 화면 처리에 사용하도록 구성했습니다.",
    points: [
      "서버에서 요청 데이터를 검증한 뒤 DB 저장, 수정에 사용",
      "클라이언트에서 API 응답을 검증한 뒤 상태, 캐시, 화면에 반영",
      "응답 스키마와 클라이언트 타입의 선택 필드 및 null 허용 여부 정리",
    ],
    update: "신규"
  },
  {
    icon: Database,
    title: "MongoDB 기반 사용자, 식단, AI 데이터 관리",
    description:
      "사용자와 식단 데이터뿐 아니라 AI 개인화 설정과 검색 기록을 사용자 계정 기준으로 저장하고 서버를 통해 관리하도록 구성했습니다.",
    points: [
      "사용자와 식단, AI 개인화 설정을 MongoDB에 저장",
      "AI 검색 결과를 사용자별 검색 기록으로 저장",
      "바코드 제품 조회 결과를 저장해 모든 사용자가 재사용",
      "검색 기록 조회 및 삭제 API 구현",
      "TanStack Query 캐시 무효화를 통해 서버 상태와 UI 동기화",
    ],
    update: '개선',
  },
];
