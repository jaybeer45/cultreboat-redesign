function WorkCard({ work }) {
    return (
        <figure className="group relative aspect-[4/5] overflow-hidden rounded-2xl bg-brand-light">
            <img
                src={work.image}
                alt={work.title}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />

            {/* Dark gradient at the bottom so the caption stays readable on any image */}
            <div className="absolute inset-0 bg-linear-to-t from-ink/70 via-transparent to-transparent" />

            <figcaption className="absolute inset-x-0 bottom-0 p-6 text-white">
                <p className="text-xs font-medium uppercase tracking-[0.2em] text-white/70">
                    {work.category}
                </p>
                <h3 className="mt-1 font-display text-xl font-semibold">{work.title}</h3>
            </figcaption>
        </figure>
    )
}

export default WorkCard