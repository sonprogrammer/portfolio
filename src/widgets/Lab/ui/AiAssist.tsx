
import { SectionHeader } from "@/shared/ui/project-section-ui";
import {
    ArrowUpRight,
    Bot,
    BrainCircuit,
    CheckCircle2,
    GitBranch,
    ListChecks,
    Network,
    RefreshCw,
    ShieldCheck,
    Terminal
} from "lucide-react";
import { SiGithub } from "react-icons/si";

const aiUsage = [
    "서비스 기획 및 요구사항 구체화",
    "UI/UX 설계 및 빠른 프로토타이핑",
    "아키텍처 설계 및 기술적 의사결정",
    "코드베이스 분석 및 구현 작업",
    "문제 해결 및 기술적 대안 탐색",
    "코드 리뷰 및 결과물 검증"
];

const aiTools = ["Codex", "Claude Code"];

const harnessCapabilities = [
    {
        icon: BrainCircuit,
        title: "Context Engineering",
        description: "프로젝트 지침, Skill, 요구사항 문서를 구성하여 AI가 작업에 필요한 맥락과 규칙을 기반으로 판단하도록 설계합니다."
    },
    {
        icon: Network,
        title: "Task & Agent Orchestration",
        description: "요구사항을 단계별 작업으로 분리하고 작업 범위와 의존성, 실행 가능한 완료 조건을 정의합니다."
    },
    {
        icon: ShieldCheck,
        title: "Guardrails & Verification",
        description: "Hook과 실행 권한을 통해 작업 범위를 제어하고 테스트 및 독립적인 코드 리뷰를 통해 결과물을 검증합니다."
    },
    {
        icon: RefreshCw,
        title: "Continuous Improvement",
        description: "반복되는 오류와 작업 실패 사례를 분석하여 프로젝트 지침과 실행 환경 및 검증 규칙을 개선합니다."
    }
];

const harnessWorkflow = [
    {
        icon: ListChecks,
        title: "Plan",
        description: "요구사항 분석 및 작업 분해, 완료 조건 정의"
    },
    {
        icon: CheckCircle2,
        title: "Approve",
        description: "개발자의 실행 계획 및 작업 범위 검토"
    },
    {
        icon: Terminal,
        title: "Execute",
        description: "Step별 독립 세션 기반 작업 실행"
    },
    {
        icon: ShieldCheck,
        title: "Verify",
        description: "완료 조건 및 테스트 결과 자동 검증"
    },
    {
        icon: BrainCircuit,
        title: "Review",
        description: "독립적인 리뷰 세션을 통한 결과 검토"
    },
    {
        icon: GitBranch,
        title: "Integrate",
        description: "개발자의 최종 검토 및 변경 사항 통합"
    }
];

const harnessTools = [
    "Claude Code",
    "Python",
    "Skills",
    "Hooks",
    "Git",
    "TDD",
    "Acceptance Criteria"
];

const cardClassName = "rounded-[2.5rem] border border-zinc-800 bg-zinc-900/60 p-6 text-zinc-100 shadow-xl backdrop-blur-md transition-all duration-300 hover:border-zinc-700 sm:p-8";

export function AiAssit() {
    return (
        <section id="ai-development" className="scroll-mt-24">
            <SectionHeader
                number="02"
                title="AI-assisted Development"
                description="AI를 개발 프로세스에 통합하고 컨텍스트와 실행 환경, 검증 체계를 설계하여 개발 생산성과 결과물의 품질을 높이고 있습니다."
            />

            <div className="mt-8 grid items-stretch gap-6 sm:px-10 lg:grid-cols-2">
                <div className={cardClassName}>
                    <div className="flex size-12 items-center justify-center rounded-2xl border border-purple-500/20 bg-purple-500/10 text-purple-400 shadow-inner">
                        <Bot size={20} aria-hidden="true" />
                    </div>
                    <p className="mt-6 text-xs font-black uppercase tracking-[0.16em] text-purple-400">
                        AI Development Workflow
                    </p>
                    <h3 className="mt-3 text-xl font-extrabold tracking-tight text-white">
                        개발 과정 전반에 AI를 활용하고
                        <br />
                        구현 역량을 확장합니다.
                    </h3>
                    <p className="mt-4 text-sm font-medium leading-7 text-zinc-300">
                        Codex와 Claude Code를 활용하여 서비스 기획부터
                        설계, 구현, 검증까지 개발 과정 전반의 생산성을 높이고
                        있습니다. 작업의 목적과 특성에 따라 도구를 선택하고
                        기술적 의사결정과 결과물에 대한 책임은 직접 유지합니다.
                    </p>
                    <ul className="mt-7 space-y-3">
                        {aiUsage.map(item => (
                            <li
                                key={item}
                                className="flex items-center gap-3 rounded-2xl border border-zinc-800/80 bg-zinc-950/40 px-4 py-3.5 transition-colors hover:border-zinc-700"
                            >
                                <CheckCircle2
                                    size={16}
                                    className="shrink-0 text-purple-400"
                                    aria-hidden="true"
                                />
                                <span className="text-sm font-medium text-zinc-200">
                                    {item}
                                </span>
                            </li>
                        ))}
                    </ul>
                    <div className="mt-6 flex flex-wrap gap-2 border-t border-zinc-800/80 pt-5">
                        {aiTools.map(tool => (
                            <span
                                key={tool}
                                className="rounded-lg border border-purple-500/20 bg-purple-500/5 px-3 py-1.5 text-xs font-semibold text-purple-300"
                            >
                                {tool}
                            </span>
                        ))}
                    </div>
                </div>

                <div className={cardClassName}>
                    <div className="flex size-12 items-center justify-center rounded-2xl border border-purple-500/20 bg-purple-500/10 text-purple-400 shadow-inner">
                        <Network size={20} aria-hidden="true" />
                    </div>
                    <p className="mt-6 text-xs font-black uppercase tracking-[0.16em] text-purple-400">
                        Harness Engineering
                    </p>
                    <h3 className="mt-3 text-xl font-extrabold tracking-tight text-white">
                        AI가 작업하는 환경과
                        <br />
                        실행 및 검증 체계를 설계합니다.
                    </h3>
                    <p className="mt-4 text-sm font-medium leading-7 text-zinc-300">
                        프롬프트를 통한 단순한 작업 요청을 넘어 AI가 일관된
                        지침과 명확한 작업 범위를 기반으로 실행할 수 있는
                        환경을 구성합니다. 작업 결과를 검증하고 실패 사례를
                        기반으로 개발 프로세스를 지속적으로 개선합니다.
                    </p>
                    <ul className="mt-7 space-y-3">
                        {harnessCapabilities.map(item => {
                            const Icon = item.icon;
                            return (
                                <li
                                    key={item.title}
                                    className="rounded-2xl border border-zinc-800/80 bg-zinc-950/40 p-4 transition-colors hover:border-zinc-700"
                                >
                                    <div className="flex items-center gap-3">
                                        <div className="flex size-9 shrink-0 items-center justify-center rounded-xl border border-zinc-800 bg-zinc-900 text-purple-400 shadow-inner">
                                            <Icon size={18} aria-hidden="true" />
                                        </div>
                                        <h4 className="text-sm font-extrabold text-white">
                                            {item.title}
                                        </h4>
                                    </div>
                                    <p className="mt-3 text-xs font-medium leading-6 text-zinc-300">
                                        {item.description}
                                    </p>
                                </li>
                            );
                        })}
                    </ul>
                </div>
            </div>

            <div className="mt-6 sm:px-10">
                <div className={`${cardClassName} sm:p-10`}>
                    <div className="flex flex-wrap items-center justify-between gap-4">
                        <div className="flex items-center gap-4">
                            <div className="flex size-12 shrink-0 items-center justify-center rounded-2xl border border-purple-500/20 bg-purple-500/10 text-purple-400 shadow-inner">
                                <Terminal size={22} aria-hidden="true" />
                            </div>
                            <div>
                                <p className="text-xs font-black uppercase tracking-[0.16em] text-purple-400">
                                    Custom Development Harness
                                </p>
                                <h3 className="mt-1 text-xl font-extrabold tracking-tight text-white">
                                    Auto Process
                                </h3>
                            </div>
                        </div>
                        <a
                            href="https://github.com/sonprogrammer/auto-process"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 rounded-xl border border-zinc-700 bg-zinc-800/50 px-4 py-2.5 text-xs font-semibold text-zinc-200 transition-colors hover:border-purple-500/50 hover:text-purple-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-purple-400"
                        >
                            <SiGithub size={16} aria-hidden="true" />
                            View Repository
                            <ArrowUpRight size={14} aria-hidden="true" />
                        </a>
                    </div>
                    <h4 className="mt-6 text-xl font-extrabold leading-snug tracking-tight text-white sm:text-2xl">
                        반복 가능한 AI 개발 프로세스를 위한
                        <br className="hidden sm:block" />
                        <span className="text-purple-300">
                            {" "}재사용 가능한 개발 하네스
                        </span>
                    </h4>
                    <p className="mt-4 max-w-4xl text-sm font-medium leading-7 text-zinc-300">
                        프로젝트마다 AI에게 반복적으로 작업 방식과 검증 기준을
                        전달하는 문제를 개선하기 위해 Claude Code 기반 개발
                        하네스를 구성했습니다. 요구사항 분석부터 작업 분해,
                        독립적인 세션 실행, 완료 조건 검증 및 리뷰까지 일관된
                        프로세스로 수행할 수 있도록 설계했습니다.
                    </p>

                    <div className="mt-8">
                        <p className="text-xs font-black uppercase tracking-[0.16em] text-purple-400">
                            Execution Pipeline
                        </p>
                        <ol className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
                            {harnessWorkflow.map((item, index) => {
                                const Icon = item.icon;
                                return (
                                    <li
                                        key={item.title}
                                        className="rounded-2xl border border-zinc-800/80 bg-zinc-950/40 p-5 transition-colors hover:border-purple-500/30"
                                    >
                                        <div className="flex items-center justify-between">
                                            <div className="flex size-10 items-center justify-center rounded-xl border border-purple-500/10 bg-purple-500/5 text-purple-400">
                                                <Icon size={18} aria-hidden="true" />
                                            </div>
                                            <span className="text-xs font-bold tabular-nums text-zinc-500">
                                                {String(index + 1).padStart(2, "0")}
                                            </span>
                                        </div>
                                        <h5 className="mt-4 text-base font-extrabold text-white">
                                            {item.title}
                                        </h5>
                                        <p className="mt-2 text-xs font-medium leading-6 text-zinc-300">
                                            {item.description}
                                        </p>
                                    </li>
                                );
                            })}
                        </ol>
                    </div>

                    <div className="mt-6 rounded-2xl border border-purple-500/20 bg-purple-500/5 p-5">
                        <div className="flex items-center gap-2 text-purple-300">
                            <ShieldCheck size={18} aria-hidden="true" />
                            <h4 className="text-sm font-bold">
                                Verification over Assumption
                            </h4>
                        </div>
                        <p className="mt-3 text-sm font-medium leading-7 text-zinc-300">
                            AI의 작업 완료 보고를 그대로 신뢰하지 않고 실행기가
                            완료 조건을 독립적으로 검증하도록 구성했습니다.
                            구현과 리뷰의 컨텍스트를 분리하고 개발자가 최종
                            결과를 확인하여 작업을 통합합니다.
                        </p>
                    </div>

                    <div className="mt-6 flex flex-wrap gap-2 border-t border-zinc-800/80 pt-6">
                        {harnessTools.map(tool => (
                            <span
                                key={tool}
                                className="rounded-lg border border-zinc-800 bg-zinc-950/50 px-3 py-1.5 text-xs font-semibold text-zinc-300"
                            >
                                {tool}
                            </span>
                        ))}
                    </div>
                </div>
            </div>

            <div className="mt-6 sm:px-10">
                <div className={`${cardClassName} sm:p-10`}>
                    <p className="text-xs font-black uppercase tracking-[0.16em] text-purple-400">
                        My Perspective on AI
                    </p>
                    <h3 className="mt-4 text-xl font-extrabold leading-snug tracking-tight text-white sm:text-2xl">
                        AI를 활용하는 것을 넘어
                        <br />
                        <span className="text-purple-300">
                            AI와 함께 개발하는 방식을 설계합니다.
                        </span>
                    </h3>
                    <div className="mt-6 max-w-5xl space-y-4">
                        <p className="text-sm font-medium leading-7 text-zinc-300">
                            AI 시대에는 단순히 새로운 도구를 사용할 줄 아는
                            능력뿐만 아니라 문제를 정의하고 적절한 컨텍스트와
                            실행 환경을 구성하며 결과를 검증하는 능력이
                            중요하다고 생각합니다.
                        </p>
                        <p className="text-sm font-medium leading-7 text-zinc-300">
                            변화하는 기술을 적극적으로 학습하고 기존의 설계 및
                            구현 역량과 결합하여 개발 생산성과 서비스의 품질을
                            함께 높이는 개발자로 성장하고자 합니다.
                        </p>
                    </div>
                    <div className="mt-6 border-t border-zinc-800/80 pt-6">
                        <p className="text-sm font-semibold leading-7 text-zinc-200">
                            AI로 개발 역량을 확장하되 기술적 판단과 결과물에
                            대한 책임을 유지하며 사용자의 감정과 맥락을 이해하고
                            이를 더 나은 사용자 경험으로 연결하는 개발자를
                            지향합니다.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}
