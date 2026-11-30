import { Link } from 'react-router-dom'

const baseStyles =
    'inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-medium tracking-wide transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand'

const variants = {
    primary: 'bg-brand text-white hover:bg-brand-dark',
    outline: 'border border-brand text-brand hover:bg-brand hover:text-white',
    // For dark backgrounds
    light: 'bg-white text-brand hover:bg-brand-light',
}

function Button({ children, variant = 'primary', to, href, className = '', ...props }) {
    const styles = `${baseStyles} ${variants[variant]} ${className}`

    // Internal route: React Router Link avoids a full page reload
    if (to) {
        return (
            <Link to={to} className={styles} {...props}>
                {children}
            </Link>
        )
    }

    // External link: open in a new tab
    if (href) {
        return (
            <a href={href} target="_blank" rel="noreferrer" className={styles} {...props}>
                {children}
            </a>
        )
    }

    return (
        <button className={styles} {...props}>
            {children}
        </button>
    )
}

export default Button