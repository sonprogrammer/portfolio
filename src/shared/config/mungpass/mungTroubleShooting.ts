import { TroubleshootingItem } from "@/shared/model/types";


export const mungTroubleshooting: TroubleshootingItem[] = [
  {
    title: "Server Action 순차 실행으로 느린 운영 화면 로딩 개선",
    update: "신규",
    problem:
      "사장님이 대시보드와 매장 관리 화면에 들어오면 필요한 데이터가 모두 표시되기까지 각각 평균 3.90초와 4.13초가 걸렸습니다.",
    reason:
      "요청별 시작과 종료 시간을 측정한 결과, 클라이언트에서 호출한 8~9개의 Server Action이 앞 요청이 끝난 뒤에 하나씩 순서대로 실행되고 있었습니다.",
    solution:
      "각 화면에 필요한 데이터를 서버 컴포넌트에서 병렬로 조회하고 TanStack Query의 HydrationBoundary로 클라이언트 캐시에 전달했습니다. layout과 page가 함께 사용하는 매장 정보는 React cache로 묶어 한 요청에서 한 번만 조회하도록 구성했습니다.",
    results: [
      "Production 환경 5회 평균 기준 대시보드 로딩 3.90초 → 1.11초로 약 72% 단축",
      "Production 환경 5회 평균 기준 매장 관리 로딩 4.13초 → 1.08초로 약 74% 단축",
      "첫 로딩 시 브라우저가 보내는 요청 8개 → 1개",
      "기존 Custom Hook과 실시간 갱신 구조 유지",
    ],
  },
  {
    title: "AI 분석 결과 DB 저장과 재사용으로 중복 호출 및 재조회 시간 단축",
    problem:
      "사장님이 같은 날 매출 현황을 확인할 때마다 Gemini API를 호출하면 동일한 분석이 반복 생성되고 불필요한 응답 대기 시간과 API 비용이 발생했습니다.",

    reason:
      "매출 분석 결과를 조회할 때마다 새롭게 생성하는 구조였기 때문에 동일 날짜의 반복 조회도 모두 별도의 AI API 요청으로 처리됐습니다.",
    solution:
      "AI 매출 분석 결과를 DB에 저장하고 같은 날짜의 기본 조회에서는 저장된 결과를 재사용하도록 구성했습니다. 사용자가 새로운 분석을 요청하는 경우에는 다시 생성할 수 있도록 기존 기능을 유지했습니다.",
    results: [
      "같은 날짜의 기본 재조회에서 저장된 AI 분석 결과 재사용",
      "화면을 다시 열 때 불필요한 AI 분석 재생성 방지",
      "사용자가 새로운 분석을 요청하는 흐름 유지",
    ],
  },
  {
    title: "재사용 컴포넌트의 캐시 잔상과 렌더링 타이밍 불일치",
    problem:
      "지도 API와 BottomSheet 컴포넌트를 여러 페이지에서 재사용할 때 이전 매장의 데이터가 잠시 남거나 새로운 데이터와 UI 렌더링 시점이 일치하지 않는 문제가 발생했습니다.",
    reason:
      "상위 데이터의 ID만 변경되고 컴포넌트가 언마운트되지 않으면서 내부 훅과 로컬 상태가 이전 데이터 기준으로 유지됐습니다.",
    solution:
      "컴포넌트에 매장 ID를 기반으로 한 고유한 key를 부여해 대상이 변경될 때 컴포넌트와 내부 훅이 새롭게 초기화되도록 구성했습니다.",
    results: [
      "이전 매장 데이터가 남는 캐시 잔상 제거",
      "지도와 BottomSheet 데이터 정합성 확보",
      "매장 변경 시 내부 상태를 새로운 데이터 기준으로 초기화",
    ],
  },
  {
    title: "Next.js 사전 렌더링과 Hydration 오류 해결",
    problem:
      "Vercel 빌드 과정에서 useSearchParams 관련 사전 렌더링 오류가 발생했고 새로고침 직후에는 Zustand Persist 데이터가 복구되기 전에 UI가 렌더링돼 사용자 정보가 비어 보이는 문제가 있었습니다.",
    reason:
      "useSearchParams는 런타임에 의존하는 클라이언트 훅이므로 정적 렌더링 과정에서 CSR Bailout을 발생시켰습니다. 또한 서버에서는 localStorage에 접근할 수 없어 서버 렌더링 시점과 클라이언트 Rehydration 완료 시점 사이에 차이가 발생했습니다.",
    solution:
      "쿼리 스트링을 사용하는 로직을 별도 클라이언트 컴포넌트로 분리하고 상위에서 Suspense로 감쌌습니다. Zustand Persist에는 onRehydrateStorage를 적용해 저장소 복구 완료 여부를 관리하고 Hydration이 완료된 이후에만 관련 UI를 렌더링했습니다.",
    results: [
      "useSearchParams로 인한 Vercel 빌드 오류 해결",
      "CSR 전환이 필요한 컴포넌트 경계 명확화",
      "새로고침 직후 사용자 데이터 깜빡임 방지",
      "서버와 클라이언트 초기 상태 불일치 해결",
    ],
  },
  {
    title: "Refine QueryClient 분리로 인한 캐시 불일치",
    problem:
      "매장 검색 요청은 정상적으로 실행됐지만 TanStack Query Devtools에 쿼리가 표시되지 않거나 특정 상황에서 캐시 데이터와 실제 화면 상태가 일치하지 않는 문제가 발생했습니다.",
    reason:
      "Refine 내부에서 별도의 QueryClient가 사용되면서 애플리케이션 최상단 Provider의 QueryClient와 캐시 저장소가 분리됐습니다. 이로 인해 데이터 훅과 Devtools가 서로 다른 캐시 인스턴스를 참조했습니다.",
    solution:
      "애플리케이션 최상단에서 생성한 QueryClient 인스턴스를 Refine 설정에도 명시적으로 주입해 모든 데이터 훅과 Devtools가 하나의 캐시 저장소를 공유하도록 구조를 수정했습니다.",
    results: [
      "TanStack Query 캐시 저장소 단일화",
      "데이터 훅과 Devtools의 조회 상태 일치",
      "매장 검색 결과와 실제 UI 상태의 정합성 확보",
    ],
  },
  {
    title: "iPhone QR 인식 오류 해결 및 스캐너 라이브러리 교체",
    update: "개선",
    problem:
      "iPhone에서 QR 스캔을 실행할 때 인식 오류가 발생해 QR 인증 기능을 정상적으로 이용할 수 없었습니다.",
    reason:
        "기존 html5-qrcode 기반 구현에서 iPhone의 QR 인식 오류가 발생했습니다. 라이브러리 관련 문제 사례를 참고해 대체 라이브러리 적용을 검토했습니다.",

    solution:
      "QR 스캐너를 html5-qrcode에서 @zxing/browser로 교체했습니다. ngrok으로 테스트 서버를 터널링한 뒤 실제 iPhone에서 QR 인식과 인증 흐름이 정상 동작하는지 검증했습니다.",
    results: [
      "실제 iPhone에서 QR 인식 및 인증 정상 동작 확인",
      "ngrok을 활용한 HTTPS 테스트 환경에서 모바일 동작 검증"
    ]
  },
  {
    title: "비허용 경로 접근 시 리다이렉트 미완료",
    update: "신규",
    tested: true,
    problem:
        "사장님 계정으로 일반 사용자 경로인 /home에 직접 접근하면 본문은 표시되지 않았지만, 사장님 화면으로 이동하지 않고 해당 경로에 머무르는 현상이 발생했습니다.",
    reason:
        "클라이언트 가드에서 역할 불일치와 router, replace 호출까지 확인했지만 화면 전환이 완료되지 않았습니다. 기존 layout을 단순화하면 정상 이동했으나, 전환을 방해한 구체적인 원인은 확정하지 못했습니다.",
    solution:
        "클라이언트 역할 가드를 서버 layout의 공통 requireRole 함수로 대체했습니다. 서버에서 인증 여부와 DB 역할을 확인하고, 비허용 역할은 해당 역할의 기본 화면으로 리다이렉트하도록 변경했습니다.",
    results: [
        "사장님의 /home 직접 접근 시 /owner 이동 확인",
        "배포 환경에서 역할별 페이지 접근 및 리다이렉트 검증",
        "Vitest 단위 테스트 16개로 인증 예외와 역할별 접근 분기 검증"
    ]
}

];
