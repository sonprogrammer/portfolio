import { SectionHeader } from "@/shared/ui/project-section-ui";
import { Gauge, Layers3, ShieldCheck, Wrench } from "lucide-react";

const principles = [
    {
        number: "01",
        icon: Layers3,
        title: "Structure before Implementation",
        description: "구현에 앞서 해결하려는 문제와 요구사항을 정의합니다. 필요한 데이터와 흐름을 설계하고 클라이언트와 서버의 책임을 구분하며 유지보수와 기능 확장을 고려한 구조를 결정합니다."
    },
    {
        number: "02",
        icon: ShieldCheck,
        title: "Ownership & Verification",
        description: "직접 작성한 코드와 AI가 생성한 코드에 동일한 품질 기준을 적용합니다. 구현 의도와 기술적 선택의 근거를 이해하고 테스트와 검토를 통해 결과를 검증하며 최종 의사결정과 결과물에 대한 책임을 유지합니다."
    },
    {
        number: "03",
        icon: Wrench,
        title: "Problem-driven DX & AX",
        description: "일상과 업무에서 반복적이거나 비효율적인 흐름을 발견하면 문제의 원인부터 파악합니다. 기술 도입 자체를 목적으로 삼기보다 디지털화와 자동화를 통해 문제를 해결하고 AI가 실질적인 가치를 더할 수 있는 영역을 탐색합니다."
    },
    {
        number: "04",
        icon: Gauge,
        title: "Measure and Improve",
        description: "사용자의 관점에서 서비스를 직접 경험하며 불편한 흐름과 성능 문제를 발견합니다. 응답 시간과 렌더링 성능, API 요청 횟수 등 측정 가능한 지표를 기반으로 개선 전후를 비교하고 사용자 경험과 시스템의 안정성을 높입니다."
    }
];

export function EnginPrinciples() {
    return (
        <section id="principles" className="scroll-mt-24">
            <SectionHeader
                number="04"
                title="Engineering Principles"
                description="문제 정의부터 설계, 구현, 검증 및 개선까지 개발 과정에서 일관되게 지향하는 원칙입니다."
            />

            <div className="mt-8 grid gap-4 sm:px-10 md:grid-cols-2">
                {principles.map(principle => {
                    const Icon = principle.icon;
                    return (
                        <article
                            key={principle.number}
                            className="group relative overflow-hidden rounded-[2.5rem] border border-zinc-800 bg-zinc-900/60 p-6 shadow-xl backdrop-blur-md transition-all duration-300 hover:border-zinc-700 hover:bg-zinc-900/80 sm:p-8"
                        >
                            <div className="flex items-center gap-4">
                                <div className="flex size-12 shrink-0 items-center justify-center rounded-2xl border border-purple-500/20 bg-purple-500/10 text-purple-400 shadow-inner">
                                    <Icon size={20} aria-hidden="true" />
                                </div>
                                <div>
                                    <span className="text-sm font-black tabular-nums text-zinc-500 transition-colors group-hover:text-purple-400">
                                        {principle.number}
                                    </span>
                                    <h3 className="text-lg font-extrabold tracking-tight text-white">
                                        {principle.title}
                                    </h3>
                                </div>
                            </div>
                            <p className="mt-5 text-sm font-medium leading-7 text-zinc-300">
                                {principle.description}
                            </p>
                        </article>
                    );
                })}
            </div>
        </section>
    );
}