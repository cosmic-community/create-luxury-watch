import type { Metadata } from 'next'
import SectionHeading from '@/components/SectionHeading'
import ContactForm from '@/components/ContactForm'

export const metadata: Metadata = {
  title: 'About & Contact',
  description: 'Our approach to watchmaking, and how to reach the atelier.',
}

const pillars = [
  {
    title: 'In-house Movements',
    body: 'Every calibre is designed, assembled and regulated under one roof, then tested for a minimum of 500 hours before it leaves the atelier.',
  },
  {
    title: 'Finished by Hand',
    body: 'Bevels, bridges and dials are finished by hand. It is slower, it does not scale, and it is the entire point.',
  },
  {
    title: 'Built to Be Serviced',
    body: 'Our references are designed to be opened, serviced and worn for decades — not replaced.',
  },
]

export default function AboutPage() {
  return (
    <div className="px-6 py-20 md:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          kicker="About"
          title="Time, Made Deliberately"
          subtitle="We build a small number of watches each year, in a small number of references, for people who intend to keep them."
        />

        <div className="mt-16 grid gap-10 md:grid-cols-3">
          {pillars.map((pillar) => (
            <div key={pillar.title} className="border-t border-neutral-200 pt-6">
              <h3 className="text-lg font-light">{pillar.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-neutral-600">{pillar.body}</p>
            </div>
          ))}
        </div>

        <div id="contact" className="mt-24 border-t border-neutral-200 pt-16">
          <SectionHeading
            kicker="Contact"
            title="Speak With the Atelier"
            subtitle="Enquiries about availability, servicing or a specific reference are answered personally."
          />
          <div className="mt-12 max-w-2xl">
            <ContactForm />
          </div>
        </div>
      </div>
    </div>
  )
}
