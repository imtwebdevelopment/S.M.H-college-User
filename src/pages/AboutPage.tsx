import { Award, Compass, Heart, Users } from '../components/Icons'
import { Link } from 'react-router-dom'
import { EditorialMedia } from '../components/EditorialMedia'
import { IconBadge } from '../components/IconBadge'
import { Reveal3D, ScrollTilt3D, TiltCard3D } from '../components/Motion3D'
import { usePageMeta } from '../hooks/usePageMeta'

const VALUES = [
  { name: 'Compassion', desc: 'Putting patient dignity and empathy at the heart of care.', icon: Heart },
  { name: 'Competence', desc: 'Building steady clinical judgement through science and practice.', icon: Award },
  { name: 'Integrity', desc: 'Honesty, ethics and accountability in study and service.', icon: Compass },
  { name: 'Teamwork', desc: 'Learning side by side across health science disciplines.', icon: Users },
]

export function AboutPage() {
  usePageMeta(
    'About Us',
    'Learn about SMH Colleges — our story, vision, mission, core values and leadership message.'
  )

  return (
    <div className="overflow-x-clip">
      <section className="relative overflow-hidden bg-deep-teal py-10 text-white md:py-12">
        <img
          src="/images/hero-campus.jpg"
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-22"
        />
        <div className="container-smh relative z-10">
          <span className="mb-4 block h-1 w-12 rounded-full bg-amber" aria-hidden="true" />
          <h1 className="font-serif text-white">About us</h1>
          <p className="mt-3 max-w-2xl text-[18px] text-mint/90">
            Four health science institutions united by science, practical training and compassionate
            care.
          </p>
        </div>
      </section>

      <section className="container-smh py-10 md:py-12">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:items-center">
          <div className="md:col-span-6">
            <Reveal3D>
              <h2>Our group</h2>
              <p className="mt-4 text-[17px] leading-relaxed text-ink">
                Operating under <strong>Sugnana Education Trust</strong>, the{' '}
                <strong>SMH Group of Institutions</strong> includes{' '}
                <strong>S.M.H. College of Physiotherapy</strong>,{' '}
                <strong>Harshika Institute of Allied Health Sciences</strong>,{' '}
                <strong>Harshika School of Nursing</strong> and{' '}
                <strong>Harshman Institute of Occupational Therapy</strong>.
              </p>
              <p className="mt-4 rounded-xl border border-amber/40 bg-warning-bg px-4 py-3 text-[15px] text-warning">
                <strong>Campus note:</strong> Admissions desk listed at Horamavu Agara Road
                (Bengaluru – 560043) and Bidarahalli / Kadahagrahara (560049). Call{' '}
                <a href="tel:+916360083983" className="underline font-medium">
                  +91 63600 83983
                </a>{' '}
                to confirm campus location and active affiliation orders before enrolment.
              </p>
            </Reveal3D>
          </div>
          <div className="md:col-span-6">
            <ScrollTilt3D tiltRange={7} yRange={24}>
              <EditorialMedia
                variant="library"
                caption="Health sciences library and collaborative study hall"
                className="shadow-elevated"
              />
            </ScrollTilt3D>
          </div>
        </div>

        {/* Vision and mission */}
        <div className="mt-10 md:mt-12 grid grid-cols-1 gap-5 md:grid-cols-2">
          <Reveal3D delay={0.05}>
            <TiltCard3D maxTilt={5}>
              <div className="card-smh h-full p-7 md:p-9 shadow-sm">
                <span className="mb-4 block h-1.5 w-10 rounded-full bg-amber" aria-hidden="true" />
                <h2 className="text-[26px]">Vision</h2>
                <p className="mt-3 text-[17px] leading-relaxed text-ink">
                  To be a trusted centre for health science education that prepares skilled and
                  compassionate professionals.
                </p>
              </div>
            </TiltCard3D>
          </Reveal3D>
          <Reveal3D delay={0.12}>
            <TiltCard3D maxTilt={5}>
              <div className="card-smh h-full p-7 md:p-9 shadow-sm">
                <span className="mb-4 block h-1.5 w-10 rounded-full bg-amber" aria-hidden="true" />
                <h2 className="text-[26px]">Mission</h2>
                <ul className="mt-3 space-y-2.5 text-[16px] text-ink list-disc pl-5">
                  <li>Teach with a strong base in science and practice</li>
                  <li>Give students supervised experience with real patient care</li>
                  <li>Build respect, honesty and responsibility</li>
                  <li>Serve the health needs of the surrounding community</li>
                </ul>
              </div>
            </TiltCard3D>
          </Reveal3D>
        </div>

        {/* Values */}
        <div className="mt-10 md:mt-12">
          <Reveal3D>
            <h2>Our values</h2>
          </Reveal3D>
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {VALUES.map((val, idx) => {
              const Icon = val.icon
              return (
                <Reveal3D key={val.name} delay={idx * 0.07}>
                  <TiltCard3D maxTilt={7}>
                    <div className="card-smh group h-full p-6 shadow-sm">
                      <IconBadge tone={idx % 2 === 0 ? 'teal' : 'amber'} size="lg">
                        <Icon className="h-6 w-6" aria-hidden="true" />
                      </IconBadge>
                      <h3 className="mt-4 font-ui text-[18px] font-semibold text-deep-teal">
                        {val.name}
                      </h3>
                      <p className="mt-1.5 text-[15px] text-muted">{val.desc}</p>
                    </div>
                  </TiltCard3D>
                </Reveal3D>
              )
            })}
          </div>
        </div>

        {/* Chairman's message */}
        <div className="mt-10 md:mt-12">
          <Reveal3D rotateX={10}>
            <div className="card-smh overflow-hidden p-6 md:p-10 shadow-elevated">
              <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:items-center">
                <div className="md:col-span-4">
                  <EditorialMedia
                    variant="chairman"
                    caption="Chairman's portrait [to be approved]"
                    aspect="aspect-[4/4]"
                  />
                </div>
                <div className="md:col-span-8">
                  <span className="mb-3 block h-1 w-10 rounded-full bg-amber" aria-hidden="true" />
                  <h2 className="text-[26px]">
                    Chairman&apos;s message{' '}
                    <span className="font-sans text-base font-normal text-muted">
                      [name and photo, to be approved]
                    </span>
                  </h2>
                  <blockquote className="mt-4 border-l-4 border-amber pl-5 font-serif text-[20px] leading-relaxed text-deep-teal italic">
                    &ldquo;Welcome. We started these institutions so that students can gain a
                    profession that matters. We ask you to bring curiosity and discipline, and we
                    will work to give you the guidance to grow.&rdquo;
                  </blockquote>
                  <div className="mt-6 flex flex-wrap gap-3">
                    <Link to="/courses" className="btn-secondary">
                      Explore our courses
                    </Link>
                    <Link to="/contact" className="btn-primary">
                      Contact admissions
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </Reveal3D>
        </div>
      </section>
    </div>
  )
}
