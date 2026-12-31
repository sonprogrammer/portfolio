import { TroubleshootingItem } from "@/shared/model/types";


export const vcTroubleShooting: TroubleshootingItem[] = [
    {
        title: "WebSocket 단독 수신으로 인한 초기 시세 로딩 지연",
        update: "개선",
        tested: true,
        problem:
            "초기 시세를 WebSocket으로만 받으면 첫 화면 10개 코인의 시세가 모두 표시되기까지 평균 2.17초가 걸렸습니다.",
        reason:
            "초기 화면 렌더링이 WebSocket 연결과 첫 데이터 수신 시점에 의존하고 있어 실시간 연결이 완료될 때까지 시세 표시가 지연되었습니다.",
        solution:
            "초기 시세는 REST API로 먼저 조회해 렌더링하고, 이후 WebSocket을 백그라운드에서 연결해 실시간 데이터로 동기화하는 하이브리드 방식으로 변경했습니다.",
        results: [
            "첫 화면 10개 코인의 시세 표시 시간 2.17초 → 0.93초로 약 57% 단축",
            "로컬 프로덕션 빌드를 배포 시세 서버에 연결해 performance.now()로 측정한 5회 평균",
            "초기 데이터 표시와 실시간 시세 동기화의 역할 분리",
        ],
    },
    {
        title: "코인 상세 화면에서 불필요한 호가를 받던 문제",
        update: "개선",
        tested: true,
        problem:
            "코인 상세 화면에서 보고 있지 않은 종목의 호가까지 받았고, WebSocket 연결 두 개로 일부 데이터를 중복 수신했습니다.",
        reason:
            "중계 서버가 전 종목의 호가를 모든 접속자에게 전송해 접속자가 늘수록 불필요한 전송량도 늘어났습니다.",
        solution:
            "시세와 호가를 한 연결로 받고, 클라이언트가 보고 있는 종목을 서버에 알리면 해당 종목의 호가만 보내도록 변경했습니다. 재연결하면 보고 있던 종목을 다시 구독합니다.",
        results: [
            "비트코인 상세 화면 WebSocket 수신량 초당 1,208KB → 53KB, 평균 95.7% 감소",
            "개선 전후 로컬 프로덕션 빌드를 동시에 실행해 Playwright로 10초씩 5회 측정",
            "WebSocket 연결 2개 → 1개",
            "재연결 후 보고 있던 종목의 호가를 다시 구독하는 동작을 테스트로 확인",
        ],
    },
    {
        title: "동시 매도 시 보유 수량을 초과해 체결되던 문제",
        update: "개선",
        tested: true,
        problem:
            "코인 1개를 보유한 상태에서 매도 요청 20건을 동시에 보내면 20건이 모두 체결됐습니다.",
        reason:
            "서버가 수량과 보유량을 충분히 검증하지 않았고, 동시에 들어온 요청이 같은 보유 수량을 기준으로 처리될 수 있었습니다.",
        solution:
            "주문 수량과 가격이 양수인지 확인하고, 기존 매도 예약을 뺀 수량까지만 주문을 받습니다. 체결 직전 보유 수량을 다시 확인하고, Mongoose의 낙관적 동시성 제어로 저장 충돌이 감지되면 최신 자산을 다시 조회해 검증합니다.",
        results: [
            "로컬 테스트 DB에서 코인 1개 보유 상태로 매도 요청 20건을 동시에 보냈을 때 체결 20건 → 1건",
        ],
    },
    {
        title: "실시간 시세 수신으로 인한 과도한 상태 업데이트",
        update: "개선",
        tested: true,
        problem:
            "Upbit WebSocket에서 실시간 시세가 지속적으로 수신되면서 빈번한 전역 상태 업데이트가 발생할 수 있었습니다.",
        reason:
            "실시간 데이터를 수신할 때마다 Recoil 상태를 변경하면 불필요한 렌더링 부담이 증가할 수 있기 때문입니다.",
        solution:
            "기존 lodash throttle(300ms)을 유지하면서 코인별 WebSocket 시세를 Map에 누적하고, 주기적으로 Recoil 상태에 일괄 반영하도록 개선했습니다. 동일 코인의 시세는 timestamp를 비교해 최신 데이터만 유지하도록 구성했습니다.",
        results: [
            "기존 throttle(300ms)을 통한 Recoil 상태 업데이트 빈도 제한 유지",
            "Map을 이용한 코인별 시세 누적 및 일괄 상태 업데이트",
            "timestamp 비교로 순서가 뒤바뀐 시세의 덮어쓰기 방지",
            "시세 처리 로직에 대한 자동화 테스트 검증",
        ],
    },
    {
        title: "Upbit API CORS 및 요청 제한 문제",
        problem:
            "브라우저에서 Upbit API를 직접 호출하는 과정에서 CORS 오류와 429 Too Many Requests 문제가 발생했습니다.",
        reason:
            "브라우저 요청에 Origin 헤더가 포함되면서 Upbit의 Origin 기반 요청 제한이 적용되었고 REST API와 WebSocket 모두 10초당 1회의 제한을 받았습니다.",
        solution:
            "기존 브라우저에서 직접 요청하는 방식 대신 Node.js 백엔드에 중계 서버를 구축해 Upbit REST API와 WebSocket 연결을 서버에서 처리하도록 변경했습니다. 이를 통해 브라우저의 CORS 제약을 해결하고 Origin 기반 요청 제한 문제를 해결했습니다.",
        results: [
            "Upbit API 요청 구조를 서버 중계 방식으로 개선",
            "CORS 및 Origin 기반 요청 제한 문제 해결",
        ],
    },
    {
        title: "WebSocket 연결 장애 복구 및 REST, 실시간 시세 동기화",
        update: "신규",
        tested: true,
        problem:
            "REST 초기 조회와 WebSocket 실시간 수신이 동시에 진행되면서 오래된 시세가 최신 데이터를 덮어쓸 가능성이 있었고, WebSocket 연결 장애 발생 시 누락된 시세를 복구할 필요가 있었습니다.",
        reason:
            "REST 응답과 WebSocket 메시지의 도착 순서가 시세 생성 순서와 일치하지 않을 수 있으며, 재연결만으로는 연결이 끊긴 동안의 데이터 누락을 해소할 수 없었습니다.",
        solution:
            "REST 요청 중 수신한 WebSocket 시세를 Map에 임시 저장하고 timestamp를 비교해 최신 데이터만 반영하도록 구성했습니다. syncRequestId로 오래된 REST 응답을 무효화하고, Ping/Pong Heartbeat 및 최대 30초 지수 백오프 재연결을 구현했습니다. 또한 연결 복구 후 REST 재조회로 시세를 다시 동기화하도록 개선했습니다. 12월에는 Upbit REST 요청과 WebSocket 연결 시도에 5초 타임아웃을 추가해 응답이 멈춰도 재연결 흐름이 이어지도록 했습니다.",
        results: [
            "timestamp 기반 비교 및 요청 ID 검증으로 오래된 시세 반영 방지",
            "Ping/Pong 미응답 감지와 지수 백오프 기반 자동 재연결 구현",
            "연결 복구 후 REST 재동기화 처리",
            "Vitest 단위 테스트 6개 및 훅 통합 테스트 7개 통과",
            "WebSocket 강제 종료, Pong 미응답 및 재연결 간격 시나리오 검증",
            "Upbit 무응답 시 약 6~7초 뒤 재연결 확인 (모의 Upbit 서버)",
        ],
    },

]
