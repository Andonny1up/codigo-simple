import type { ProcessStep } from '@/types/site'

interface ProcessStepCardProps {
  step: ProcessStep
}

export function ProcessStepCard({ step }: ProcessStepCardProps) {
  return (
    <article className="surface-card surface-card-hover relative flex h-full flex-col p-7">
      <div className="flex items-center gap-3">
        <span className="inline-flex h-11 w-11 items-center justify-center bg-[#0284c7] font-mono text-sm font-extrabold text-white shadow-md shadow-sky-500/20">
          {step.number}
        </span>
        <span
          className="h-px flex-1 bg-gradient-to-r from-[#38bdf8]/45 to-transparent"
          aria-hidden="true"
        />
      </div>

      <h3 className="mt-6 text-xl font-bold tracking-tight text-white">
        <span className="mr-1.5 text-[#38bdf8]">{step.number}.</span>
        {step.title}
      </h3>

      <p className="mt-3 text-sm leading-relaxed text-slate-300/90 sm:text-[15px]">
        {step.description}
      </p>
    </article>
  )
}
