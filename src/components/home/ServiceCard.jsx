import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'

function ServiceCard({ service, className = '' }) {
    // Rename "icon" to "Icon": React components must start with a capital letter
    const { number, title, description, items, icon: Icon, to, href } = service

    const cardStyles = `group flex h-full flex-col rounded-2xl border border-brand/10 bg-white p-8 transition-all duration-300 hover:-translate-y-1 hover:border-brand/30 hover:shadow-xl hover:shadow-brand/10 ${className}`

    const content = (
        <>
            <div className="flex items-start justify-between">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-light text-brand transition-colors duration-300 group-hover:bg-brand group-hover:text-white">
                    <Icon size={22} />
                </span>
                <span className="font-display text-lg text-brand/40">{number}</span>
            </div>

            <h3 className="mt-8 font-display text-2xl font-semibold text-ink">{title}</h3>
            <p className="mt-3 text-ink/70">{description}</p>

            <ul className="mt-6 space-y-2 border-t border-brand/10 pt-6 text-sm text-ink/80">
                {items.map((item) => (
                    <li key={item} className="flex items-center gap-2">
                        <span className="h-1 w-1 rounded-full bg-accent" />
                        {item}
                    </li>
                ))}
            </ul>

            <span className="mt-auto inline-flex items-center gap-1 pt-8 text-sm font-medium text-brand">
                Explore
                <ArrowUpRight
                    size={16}
                    className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-1"
                />
            </span>
        </>
    )

    // Internal route: React Router Link. External page: plain anchor in a new tab
    if (to) {
        return (
            <Link to={to} className={cardStyles}>
                {content}
            </Link>
        )
    }

    return (
        <a href={href} target="_blank" rel="noreferrer" className={cardStyles}>
            {content}
        </a>
    )
}

export default ServiceCard