import { FaqAccordion } from '../components/FaqAccordion'
import { FAQS, LEGAL_PAGES } from '../data/siteData'
import { usePageMeta } from '../hooks/usePageMeta'

export function LegalPage({ slug }: { slug: string }) {
  const isFaqs = slug === 'faqs'
  const page = LEGAL_PAGES[slug]

  usePageMeta(
    isFaqs ? 'FAQs' : (page?.title ?? 'Policy'),
    isFaqs
      ? 'Frequently asked questions about applying to SMH Colleges.'
      : (page?.subtitle ?? 'SMH Colleges policy information.')
  )

  if (isFaqs) {
    return (
      <div className="animate-fade-in">
        <section className="bg-teal py-12 text-white md:py-16">
          <div className="container-smh">
            <span className="mb-4 block h-1 w-10 rounded-full bg-amber" aria-hidden="true" />
            <h1 className="font-serif text-white">Frequently asked questions</h1>
            <p className="mt-3 max-w-2xl text-[17px] text-mint/90">
              Answers to common questions about applications, eligibility, fees and campus life.
            </p>
          </div>
        </section>
        <section className="container-smh max-w-3xl py-10 md:py-14">
          <FaqAccordion items={FAQS} />
        </section>
      </div>
    )
  }

  if (!page) return null

  return (
    <div className="animate-fade-in">
      <section className="bg-teal py-12 text-white md:py-16">
        <div className="container-smh">
          <span className="mb-4 block h-1 w-10 rounded-full bg-amber" aria-hidden="true" />
          <h1 className="font-serif text-white">{page.title}</h1>
          <p className="mt-3 max-w-2xl text-[17px] text-mint/90">{page.subtitle}</p>
        </div>
      </section>

      <section className="container-smh max-w-3xl py-10 md:py-14">
        <div className="card-smh divide-y divide-line p-6 md:p-10">
          {page.sections.map((section) => (
            <div key={section.heading} className="py-6 first:pt-0 last:pb-0">
              <h2 className="text-[22px]">{section.heading}</h2>
              <p className="mt-3 text-[16px] leading-relaxed text-ink">{section.body}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
