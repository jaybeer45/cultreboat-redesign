import { ArrowRight } from 'lucide-react'
import Container from '../ui/Container'
import Button from '../ui/Button'
import { ctaLink } from '../../data/navLinks'

function Hero() {
    return (
        <section className="relative flex min-h-[85svh] items-center overflow-hidden pb-16 pt-28">
            {/* Decorative blurred shapes (hidden from screen readers) */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-24 top-1/4 h-72 w-72 rounded-full bg-brand/10 blur-3xl md:h-[28rem] md:w-[28rem]"
            />
            <div
                aria-hidden="true"
                className="pointer-events-none absolute -left-24 bottom-24 h-56 w-56 rounded-full bg-accent/20 blur-3xl md:h-80 md:w-80"
            />

            <Container className="relative">
                {/* Eyebrow label */}
                <div className="flex animate-fade-up items-center gap-3 motion-reduce:animate-none">
                    <span className="h-px w-10 bg-accent" />
                    <p className="text-xs font-medium uppercase tracking-[0.25em] text-brand">
                        Creative Studio · Delhi, India
                    </p>
                </div>

                {/* Main heading: each element gets a slightly longer delay for a staggered entrance */}
                <h1
                    className="mt-6 max-w-4xl animate-fade-up text-balance font-display text-4xl font-semibold leading-tight text-ink motion-reduce:animate-none sm:text-5xl lg:text-7xl"
                    style={{ animationDelay: '150ms' }}
                >
                    Everybody loves a good story and we love to{' '}
                    <span className="italic text-brand">build</span> them.
                </h1>

                <p
                    className="mt-6 max-w-xl animate-fade-up text-base text-ink/70 motion-reduce:animate-none md:text-lg"
                    style={{ animationDelay: '300ms' }}
                >
                    A creative studio for brand strategy and digital creation.
                </p>

                <div
                    className="mt-10 flex animate-fade-up flex-col gap-4 motion-reduce:animate-none sm:flex-row"
                    style={{ animationDelay: '450ms' }}
                >
                    <Button href={ctaLink.href}>
                        Start a project
                        <ArrowRight size={16} />
                    </Button>
                    <Button variant="outline" to="/design">
                        Explore our design work
                    </Button>
                </div>
            </Container>
        </section>
    )
}

export default Hero