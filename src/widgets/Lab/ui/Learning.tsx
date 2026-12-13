
import { SectionHeader } from "@/shared/ui/project-section-ui";
import {
    ArrowRight,
    Braces,
    CheckCircle2,
    FlaskConical,
    Network,
    RefreshCw
} from "lucide-react";

const learningItems = [
    {
        icon: Network,
        title: "System Thinking",
        description: "서비스를 사용하면서 화면 뒤에서 어떤 시스템 구조와 데이터 흐름으로 동작하는지 고민합니다. 예상한 구조를 공식 문서와 실제 구현 사례를 통해 비교하며 이해의 범위를 넓히고 있습니다.",
        points: [
            "서비스의 동작 원리와 시스템 구조 분석",
            "클라이언트와 서버의 역할 및 책임 구분",
            "데이터의 생성, 전달, 저장 과정 이해",
            "기술 자료와 구현 사례를 통한 가설 검증"
        ]
    },
    {
        icon: Braces,
        title: "Engineering Fundamentals",
        description: "특정 프레임워크나 라이브러리의 사용법에만 집중하기보다 다양한 기술 환경에서도 활용할 수 있는 개발 원리와 문제 해결 역량을 학습합니다.",
        points: [
            "상태 관리와 데이터 흐름 및 모듈 설계",
            "인증, 인가 및 클라이언트와 서버의 통신 구조",
            "렌더링과 네트워크 성능 최적화",
            "테스트, 예외 처리 및 시스템 안정성"
        ]
    },
    {
        icon: FlaskConical,
        title: "Continuous Experimentation",
        description: "새로운 기술과 개발 방법론을 지속적으로 탐색하고 직접 실험합니다. 기술의 장단점과 적용 조건을 파악한 뒤 실제 프로젝트에 필요한 방식으로 활용하고 있습니다.",
        points: [
            "공식 문서와 기술 업데이트를 통한 지속적인 학습",
            "기술별 장단점과 프로젝트 적용 조건 비교",
            "사이드 프로젝트를 통한 구현 및 검증",
            "실험 결과를 바탕으로 기존 개발 방식 개선"
        ]
    }
];

const learningCycle = [
    {
        title: "Observe",
        description: "서비스와 기술 관찰"
    },
    {
        title: "Analyze",
        description: "동작 원리 및 문제 분석"
    },
    {
        title: "Experiment",
        description: "직접 구현하고 검증"
    },
    {
        title: "Apply",
        description: "실제 프로젝트에 적용"
    },
    {
        title: "Improve",
        description: "결과 분석 및 개선"
    }
];

export function Learning() {
    return (
        <section id="learning" className="scroll-mt-24">
            <SectionHeader
                number="03"
                title="Learning System"
                description="기술을 단순히 익히는 데 그치지 않고 동작 원리를 이해하며 직접 실험하고 실제 프로젝트에 적용합니다."
            />

            <div className="mt-8 grid gap-6 sm:px-10 md:grid-cols-2 lg:grid-cols-3">
                {learningItems.map(item => {
                    const Icon = item.icon;
                    return (
                        <article
                            key={item.title}
                            className="flex flex-col rounded-[2.5rem] border border-zinc-800 bg-zinc-900/60 p-6 text-zinc-100 shadow-xl backdrop-blur-md transition-all duration-300 hover:border-zinc-700 hover:bg-zinc-900/80 sm:p-8"
                        >
                            <div className="flex items-center gap-4">
                                <div className="flex size-12 shrink-0 items-center justify-center rounded-2xl border border-purple-500/20 bg-purple-500/10 text-purple-400 shadow-inner">
                                    <Icon size={20} aria-hidden="true" />
                                </div>
                                <h3 className="text-base font-extrabold tracking-tight text-white">
                                    {item.title}
                                </h3>
                            </div>
                            <p className="mt-4 text-sm font-medium leading-7 text-zinc-300">
                                {item.description}
                            </p>
                            <ul className="mt-6 flex-1 space-y-3 border-t border-zinc-800/80 pt-5">
                                {item.points.map(point => (
                                    <li
                                        key={point}
                                        className="flex items-start gap-2.5"
                                    >
                                        <CheckCircle2
                                            size={14}
                                            className="mt-1 shrink-0 text-purple-400"
                                            aria-hidden="true"
                                        />
                                        <span className="text-xs font-medium leading-relaxed text-zinc-400">
                                            {point}
                                        </span>
                                    </li>
                                ))}
                            </ul>
                        </article>
                    );
                })}
            </div>

            <div className="mt-6 sm:px-10">
                <div className="rounded-[2.5rem] border border-zinc-800 bg-zinc-900/60 p-6 shadow-xl backdrop-blur-md transition-all duration-300 hover:border-zinc-700 sm:p-8">
                    <div className="flex items-center gap-3">
                        <div className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-purple-500/20 bg-purple-500/10 text-purple-400">
                            <RefreshCw size={18} aria-hidden="true" />
                        </div>
                        <div>
                            <p className="text-xs font-black uppercase tracking-[0.16em] text-purple-400">
                                My Learning Cycle
                            </p>
                            <h3 className="mt-1 text-base font-extrabold tracking-tight text-white">
                                학습을 실제 개발 경험으로 연결합니다.
                            </h3>
                        </div>
                    </div>
                    <ol className="mt-6 flex flex-col gap-3 lg:flex-row lg:items-stretch">
                        {learningCycle.map((item, index) => (
                            <li
                                key={item.title}
                                className="flex flex-1 flex-col gap-3 lg:flex-row lg:items-center"
                            >
                                <div className="flex h-full flex-1 flex-col justify-center rounded-2xl border border-zinc-800/80 bg-zinc-950/40 p-4 transition-colors hover:border-purple-500/30">
                                    <span className="text-xs font-bold tabular-nums text-purple-400">
                                        {String(index + 1).padStart(2, "0")}
                                    </span>
                                    <h4 className="mt-2 text-sm font-extrabold text-white">
                                        {item.title}
                                    </h4>
                                    <p className="mt-2 text-xs font-medium leading-relaxed text-zinc-400">
                                        {item.description}
                                    </p>
                                </div>
                                {index < learningCycle.length - 1 && (
                                    <ArrowRight
                                        size={16}
                                        className="mx-auto shrink-0 rotate-90 text-zinc-600 lg:rotate-0"
                                        aria-hidden="true"
                                    />
                                )}
                            </li>
                        ))}
                    </ol>
                    <p className="mt-6 border-t border-zinc-800/80 pt-5 text-sm font-medium leading-7 text-zinc-300">
                        새로운 기술을 무조건 도입하기보다 해결하려는 문제와
                        기술의 특성을 먼저 이해합니다. 실제 프로젝트에서 발견한
                        문제를 다시 학습의 출발점으로 삼아 설계와 구현 역량을
                        지속적으로 개선하고 있습니다.
                    </p>
                </div>
            </div>
        </section>
    );
}
