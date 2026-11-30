import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

// Scrolls to the top of the page every time the route changes
function ScrollToTop() {
    const { pathname } = useLocation()

    useEffect(() => {
        // "instant" skips the smooth-scroll we set in index.css
        window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
    }, [pathname])

    return null
}

export default ScrollToTop