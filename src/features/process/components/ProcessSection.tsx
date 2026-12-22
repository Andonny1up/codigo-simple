import { SectionHeader } from '@/components/ui'
import { siteConfig } from '@/data/siteConfig'
import { ProcessStepCard } from './ProcessStepCard'

export function ProcessSection() {
  const { process } = siteConfig

  return (
    <section
      id="proceso"
      className="scroll-mt-24 py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={process.eyebrow}
          title={process.title}
          subtitle={process.subtitle}
        />

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {process.steps.map((step) => (
            <ProcessStepCard key={step.number} step={step} />
          ))}
        </div>
      </div>
    </section>
  )
}
