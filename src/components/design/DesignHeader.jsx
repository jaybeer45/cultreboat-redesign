import Container from '../ui/Container'

function DesignHeader() {
    return (
        <section className="pb-16 pt-32 md:pb-24 md:pt-44">
            <Container>
                <div className="flex animate-fade-up items-center gap-3 motion-reduce:animate-none">
                    <span className="h-px w-10 bg-accent" />
                    <p className="text-xs font-medium uppercase tracking-[0.25em] text-brand">
                        Decoding Branding
                    </p>
                </div>

                <h1
                    className="mt-6 animate-fade-up font-display text-6xl font-semibold leading-none text-brand motion-reduce:animate-none md:text-8xl lg:text-9xl"
                    style={{ animationDelay: '150ms' }}
                >
                    Design
                </h1>

                <p
                    className="mt-8 max-w-xl animate-fade-up text-base text-ink/70 motion-reduce:animate-none md:text-lg"
                    style={{ animationDelay: '300ms' }}
                >
                    Brand identity, print, packaging, mailers and digital design work by Cultre Boat.
                </p>
            </Container>
        </section>
    )
}

export default DesignHeader