import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import Container from '../ui/Container'
import Button from '../ui/Button'
import { navLinks, ctaLink } from '../../data/navLinks'
import { socialLinks } from '../../data/social'

const linkStyles = 'text-white/70 transition-colors duration-300 hover:text-white'
const columnTitleStyles = 'text-xs font-medium uppercase tracking-[0.25em] text-white/60'

// Internal links use React Router, external ones open the original site in a new tab
function FooterLink({ link }) {
  if (link.external) {
    return (
      <a href={link.href} target="_blank" rel="noreferrer" className={linkStyles}>
        {link.label}
      </a>
    )
  }

  return (
    <Link to={link.to} className={linkStyles}>
      {link.label}
    </Link>
  )
}

function Footer() {
  return (
    <footer className="bg-brand text-white">
      <Container className="py-16 md:py-24">
        {/* Call to action */}
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <h2 className="max-w-2xl text-balance font-display text-3xl font-semibold leading-tight md:text-5xl">
            Tell us about your project and find out how we can help your business grow.
          </h2>
          <Button variant="light" href={ctaLink.href}>
            Contact us
            <ArrowRight size={16} />
          </Button>
        </div>

        {/* Link columns */}
        <div className="mt-16 grid gap-12 border-t border-white/15 pt-12 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <p className="font-display text-2xl font-semibold">Cultre Boat</p>
            <p className="mt-4 max-w-xs text-white/70">
              Everybody loves a good story, and we love to build them.
            </p>
          </div>

          <div>
            <h3 className={columnTitleStyles}>Explore</h3>
            <ul className="mt-5 space-y-3">
              {navLinks.map((link) => (
                <li key={link.label}>
                  <FooterLink link={link} />
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className={columnTitleStyles}>Office</h3>
            <p className="mt-5 text-white/70">Delhi, India</p>
            <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
              {socialLinks.map((social) => (
                <li key={social.label}>
                  <a href={social.href} target="_blank" rel="noreferrer" className={linkStyles}>
                    {social.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <p className="mt-16 border-t border-white/15 pt-6 text-sm text-white/60">
          © {new Date().getFullYear()} Cultre Boat. All rights reserved.
        </p>
      </Container>
    </footer>
  )
}

export default Footer