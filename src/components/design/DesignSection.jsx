import Container from '../ui/Container'

// Full class names must be written out so Tailwind can detect them at build time
const gridColumns = {
    2: 'sm:grid-cols-2',
    3: 'md:grid-cols-3',
}

function DesignSection({ section, index }) {
    const { title, tags, images } = section

    // Every second section gets a light background to separate it from the previous one
    const isTinted = index % 2 === 1

    return (
        <section className={`py-16 md:py-24 ${isTinted ? 'bg-brand-light/50' : ''}`}>
            <Container>
                <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
                    <div className="flex items-baseline gap-4">
                        <span className="font-display text-lg text-brand/40">
                            {String(index + 1).padStart(2, '0')}
                        </span>
                        <h2 className="text-balance font-display text-3xl font-semibold leading-tight text-ink md:text-5xl">
                            {title}
                        </h2>
                    </div>

                    <ul className="flex flex-wrap gap-2">
                        {tags.map((tag) => (
                            <li
                                key={tag}
                                className="rounded-full border border-brand/20 px-4 py-1.5 text-sm text-brand"
                            >
                                {tag}
                            </li>
                        ))}
                    </ul>
                </div>

                <div className={`mt-10 grid gap-6 md:mt-14 ${gridColumns[images.length] ?? ''}`}>
                    {images.map((image) => (
                        <figure
                            key={image.src}
                            className="group aspect-[4/5] overflow-hidden rounded-2xl bg-brand-light"
                        >
                            <img
                                src={image.src}
                                alt={image.alt}
                                loading="lazy"
                                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                            />
                        </figure>
                    ))}
                </div>
            </Container>
        </section>
    )
}

export default DesignSection