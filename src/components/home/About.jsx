import { ArrowRight } from 'lucide-react'
import Container from '../ui/Container'
import SectionHeading from '../ui/SectionHeading'
import Button from '../ui/Button'
import { aboutStats } from '../../data/about'

function About() {
  return (
    <section className="py-20 md:py-28">
      <Container className="grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-20">
        <div>
          <SectionHeading
            eyebrow="Who we are"
            title="A creative studio of marketers, copywriters, thinkers and designers."
          />
          <p className="mt-6 max-w-xl text-base text-ink/70 md:text-lg">
            We're a creative studio that specializes in brand strategy and digital creation, who
            enjoy a close working relationship with each of our clients and engaging in meaningful
            digital experiences.
          </p>
          <Button variant="outline" href="https://www.cultreboat.com/about-us" className="mt-8">
            More about us
            <ArrowRight size={16} />
          </Button>
        </div>

        <div className="grid grid-cols-2 gap-6">
          {aboutStats.map((stat) => (
            <div key={stat.label} className="rounded-2xl border border-brand/10 bg-white p-8">
              <p className="font-display text-5xl font-semibold text-brand md:text-6xl">
                {stat.value}
              </p>
              <p className="mt-2 text-sm uppercase tracking-wider text-ink/70">{stat.label}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  )
}

export default About