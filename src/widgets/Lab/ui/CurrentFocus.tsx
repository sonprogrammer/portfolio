import { SectionHeader } from "@/shared/ui/project-section-ui";

const focusItems = [
    {
        title: "AI Engineering",
        description: "Codex와 Claude Code를 활용하며 컨텍스트 엔지니어링, 하네스 엔지니어링, 에이전트 오케스트레이션 등 AI 기반 개발 방법론을 학습하고 실제 개발 프로세스에 적용하고 있습니다.",
        status: "Active"
    },
    {
        title: "Engineering Fundamentals",
        description: "프론트엔드를 중심으로 서버 아키텍처, 데이터 흐름, 인증 및 인가, 상태 관리, 성능 최적화 등 기술 환경의 변화에도 활용할 수 있는 개발 역량을 강화하고 있습니다.",
        status: "Active"
    },
    {
        title: "Product Engineering",
        description: "사용자의 문제와 요구사항을 발견하고 이를 서비스로 구체화하는 과정에 관심을 갖고 있습니다. 빠른 MVP 구현과 사용자 경험 검토를 통해 기술적 구현을 실제 서비스 가치로 연결하는 역량을 강화하고 있습니다.",
        status: "Active"
    },
    {
        title: "Reliability & Automation",
        description: "테스트 자동화, CI/CD, 실행 환경 제어 및 검증 프로세스를 개선하며 반복 작업을 줄이고 안정적이고 지속 가능한 개발 환경을 구축하는 데 집중하고 있습니다.",
        status: "Active"
    }
];

export function CurrentFocus() {
    return (
        <section id="focus" className="scroll-mt-24">
            <SectionHeader
                number="05"
                title="Current Focus"
                description="변화하는 기술 환경에 대응하며 개발 역량과 서비스 설계 및 문제 해결 능력을 함께 확장하고 있습니다."
            />

            <div className="mt-8 overflow-hidden rounded-[2.5rem] border border-zinc-800 bg-zinc-900/60 shadow-xl backdrop-blur-md sm:mx-10">
                {focusItems.map((item, index) => (
                    <article
                        key={item.title}
                        className={`grid gap-4 px-6 py-6 transition-colors hover:bg-zinc-800/30 sm:px-8 md:grid-cols-[0.3fr_0.55fr_0.15fr] md:items-center ${
                            index !== focusItems.length - 1
                                ? "border-b border-zinc-800/80"
                                : ""
                        }`}
                    >
                        <h3 className="text-base font-extrabold tracking-tight text-white">
                            {item.title}
                        </h3>
                        <p className="text-sm font-medium leading-7 text-zinc-300">
                            {item.description}
                        </p>
                        <div className="md:text-right">
                            <span className="inline-flex items-center gap-2 rounded-full border border-purple-500/30 bg-purple-500/10 px-3.5 py-1 text-xs font-bold text-purple-400">
                                <span
                                    className="size-1.5 rounded-full bg-purple-400"
                                    aria-hidden="true"
                                />
                                {item.status}
                            </span>
                        </div>
                    </article>
                ))}
            </div>
        </section>
    );
}