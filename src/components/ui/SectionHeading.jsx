function SectionHeading({ eyebrow, title, description, className = '' }) {
    return (
        <div className={`max-w-2xl ${className}`}>
            {eyebrow && (
                <div className="flex items-center gap-3">
                    <span className="h-px w-10 bg-accent" />
                    <p className="text-xs font-medium uppercase tracking-[0.25em] text-brand">{eyebrow}</p>
                </div>
            )}
            <h2 className="mt-4 font-display text-balance text-3xl font-semibold leading-tight text-ink md:text-5xl">
                {title}
            </h2>
            {description && <p className="mt-4 text-base text-ink/70 md:text-lg">{description}</p>}
        </div>
    )
}

export default SectionHeading