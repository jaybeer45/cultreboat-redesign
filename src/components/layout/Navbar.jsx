import { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import Container from '../ui/Container'
import Button from '../ui/Button'
import { navLinks, ctaLink } from '../../data/navLinks'

const baseLinkStyles = 'font-medium tracking-wide transition-colors duration-300'
const idleLinkStyles = 'text-ink/70 hover:text-brand'
const activeLinkStyles = 'text-brand'

// One link item: renders a plain <a> for external links and a NavLink for internal routes
function NavItem({ link, className = '', onClick }) {
    if (link.external) {
        return (
            <a
                href={link.href}
                target="_blank"
                rel="noreferrer"
                onClick={onClick}
                className={`${baseLinkStyles} ${idleLinkStyles} ${className}`}
            >
                {link.label}
            </a>
        )
    }

    return (
        <NavLink
            to={link.to}
            onClick={onClick}
            className={({ isActive }) =>
                `${baseLinkStyles} ${isActive ? activeLinkStyles : idleLinkStyles} ${className}`
            }
        >
            {link.label}
        </NavLink>
    )
}

function Navbar() {
    const [isOpen, setIsOpen] = useState(false)
    const [isScrolled, setIsScrolled] = useState(false)

    // Add a background to the navbar once the user scrolls down a little
    useEffect(() => {
        const handleScroll = () => setIsScrolled(window.scrollY > 10)

        handleScroll()
        window.addEventListener('scroll', handleScroll, { passive: true })

        // Cleanup: remove the listener when the component unmounts
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    const closeMenu = () => setIsOpen(false)

    return (
        <header
            className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${isScrolled || isOpen ? 'bg-ivory/90 shadow-sm backdrop-blur-md' : 'bg-transparent'
                }`}
        >
            <Container className="flex h-16 items-center justify-between md:h-20">
                <Link
                    to="/"
                    onClick={closeMenu}
                    className="font-display text-2xl font-semibold tracking-tight text-brand"
                >
                    Cultre Boat
                </Link>

                {/* Desktop and tablet navigation */}
                <nav className="hidden items-center gap-8 md:flex" aria-label="Main navigation">
                    {navLinks.map((link) => (
                        <NavItem key={link.label} link={link} className="text-sm" />
                    ))}
                    <Button href={ctaLink.href}>{ctaLink.label}</Button>
                </nav>

                {/* Mobile menu toggle */}
                <button
                    type="button"
                    onClick={() => setIsOpen((prev) => !prev)}
                    className="p-2 text-brand md:hidden"
                    aria-label={isOpen ? 'Close menu' : 'Open menu'}
                    aria-expanded={isOpen}
                >
                    {isOpen ? <X size={26} /> : <Menu size={26} />}
                </button>
            </Container>

            {/* Mobile menu panel: slides open by animating max-height */}
            <div
                className={`overflow-hidden transition-all duration-300 md:hidden ${isOpen ? 'visible max-h-96 border-t border-brand/10' : 'invisible max-h-0'
                    }`}
            >
                <Container className="flex flex-col gap-5 py-6">
                    {navLinks.map((link) => (
                        <NavItem key={link.label} link={link} className="text-xl" onClick={closeMenu} />
                    ))}
                    <Button href={ctaLink.href} className="mt-2 w-full">
                        {ctaLink.label}
                    </Button>
                </Container>
            </div>
        </header>
    )
}

export default Navbar