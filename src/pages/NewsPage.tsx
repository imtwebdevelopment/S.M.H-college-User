import { Calendar, Newspaper } from '../components/Icons'
import { useMemo, useState } from 'react'
import { EditorialMedia } from '../components/EditorialMedia'
import { Reveal3D, TiltCard3D } from '../components/Motion3D'
import { COLLEGES, NEWS_ITEMS, type CollegeSlug } from '../data/siteData'
import { usePageMeta } from '../hooks/usePageMeta'

export function NewsPage() {
  usePageMeta(
    'News and Events',
    'Latest news, events, announcements and downloads from SMH Colleges.'
  )
  const [typeFilter, setTypeFilter] = useState<'all' | 'News' | 'Events'>('all')
  const [collegeFilter, setCollegeFilter] = useState<CollegeSlug | 'all'>('all')

  const filtered = useMemo(
    () =>
      NEWS_ITEMS.filter((item) => {
        const matchType = typeFilter === 'all' || item.type === typeFilter
        const matchCollege = collegeFilter === 'all' || item.collegeSlug === collegeFilter
        return matchType && matchCollege
      }),
    [typeFilter, collegeFilter]
  )

  return (
    <div className="overflow-x-clip">
      <section className="relative overflow-hidden bg-deep-teal py-10 text-white md:py-12">
        <img
          src="/images/library.jpg"
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-18"
        />
        <div className="container-smh relative z-10">
          <span className="mb-4 block h-1 w-12 rounded-full bg-amber" aria-hidden="true" />
          <h1 className="font-serif text-white">News and events</h1>
          <p className="mt-3 max-w-2xl text-[18px] text-mint/90">
            Announcements, admission notices, campus events and official updates.
          </p>
        </div>
      </section>

      <section className="container-smh py-8 md:py-12">
        <div className="card-smh p-5 shadow-sm flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by category">
            {(['all', 'News', 'Events'] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setTypeFilter(tab)}
                className={`min-h-[42px] rounded-lg px-4 font-ui text-sm font-medium transition-colors ${
                  typeFilter === tab
                    ? 'bg-deep-teal text-white'
                    : 'bg-mint-soft text-deep-teal hover:bg-mint'
                }`}
              >
                {tab === 'all' ? 'All updates' : tab}
              </button>
            ))}
          </div>

          <div className="w-full md:w-72">
            <label htmlFor="news-college-filter" className="form-label">
              Filter by college
            </label>
            <select
              id="news-college-filter"
              value={collegeFilter}
              onChange={(e) => setCollegeFilter(e.target.value as CollegeSlug | 'all')}
              className="form-field"
            >
              <option value="all">All colleges</option>
              {COLLEGES.map((c) => (
                <option key={c.slug} value={c.slug}>
                  {c.shortTitle === 'Occupational Th.' ? 'Occupational Therapy' : c.shortTitle}
                </option>
              ))}
            </select>
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="mt-8 card-smh px-6 py-14 text-center">
            <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-mint text-teal">
              <Newspaper className="h-6 w-6" aria-hidden="true" />
            </span>
            <p className="mt-4 font-ui text-[17px] font-medium text-deep-teal">
              No news yet. Please check back soon.
            </p>
            <button
              type="button"
              onClick={() => {
                setTypeFilter('all')
                setCollegeFilter('all')
              }}
              className="btn-secondary mt-5"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {filtered.map((item, idx) => (
              <Reveal3D key={item.id} delay={idx * 0.08} rotateX={14}>
                <TiltCard3D maxTilt={6} className="group">
                  <article className="card-smh flex h-full flex-col overflow-hidden rounded-2xl shadow-sm transition-shadow group-hover:shadow-elevated">
                    <EditorialMedia
                      variant={item.type === 'Events' ? 'campus' : 'library'}
                      aspect="aspect-[16/10]"
                      className="rounded-none border-0 border-b border-line shadow-none"
                    />
                    <div className="flex flex-1 flex-col p-6">
                      <div className="flex flex-wrap items-center gap-2 text-xs font-ui font-medium">
                        <span className="rounded-full bg-mint px-2.5 py-0.5 text-deep-teal">
                          {item.type}
                        </span>
                        <span className="text-muted">{item.collegeLabel}</span>
                      </div>
                      <p className="mt-3 inline-flex items-center gap-1.5 text-sm text-muted">
                        <Calendar className="h-4 w-4" aria-hidden="true" />
                        {item.date}
                      </p>
                      <h2 className="mt-2 font-serif text-[20px] font-semibold text-deep-teal leading-snug">
                        {item.title}
                      </h2>
                      <p className="mt-2 text-[15px] text-muted leading-relaxed">{item.summary}</p>
                    </div>
                  </article>
                </TiltCard3D>
              </Reveal3D>
            ))}
          </div>
        )}
      </section>
    </div>
  )
}
