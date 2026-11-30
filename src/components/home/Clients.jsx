import Container from '../ui/Container'
import { clientLogos } from '../../data/clients'

// One full row of logos. The marquee renders this twice for a seamless loop.
function LogoRow({ hidden = false }) {
    return (
        <ul aria-hidden={hidden || undefined} className="flex shrink-0 gap-6 pr-6">
            {clientLogos.map((logo) => (
                <li
                    key={logo.id}
                    className="flex h-24 w-44 shrink-0 items-center justify-center rounded-xl bg-white px-6 shadow-sm ring-1 ring-brand/10"
                >
                    <img
                        src={logo.src}
                        alt=""
                        loading="lazy"
                        className="max-h-16 w-auto object-contain opacity-80 transition duration-300 hover:opacity-100"
                    />
                </li>
            ))}
        </ul>
    )
}

function Clients() {
    return (
        <section
            aria-label="Brands we have worked with"
            className="border-y border-brand/10 bg-white/60 py-12 md:py-16"
        >
            <Container>
                <p className="text-center text-xs font-medium uppercase tracking-[0.25em] text-brand">
                    Brands we have worked with
                </p>
            </Container>

            {/* Edges fade out with a CSS mask so logos do not get cut off sharply */}
            <div className="mt-10 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
                <div className="flex w-max animate-marquee hover:[animation-play-state:paused] motion-reduce:animate-none">
                    <LogoRow />
                    <LogoRow hidden />
                </div>
            </div>
        </section>
    )
}

export default Clients