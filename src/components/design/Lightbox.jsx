import { useEffect } from 'react'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'

const iconButtonStyles =
    'rounded-full bg-white/10 p-3 text-white transition-colors duration-300 hover:bg-white/20'

function Lightbox({ image, onClose, onPrev, onNext }) {
    useEffect(() => {
        // Keyboard controls
        const handleKeyDown = (event) => {
            if (event.key === 'Escape') onClose()
            if (event.key === 'ArrowLeft') onPrev()
            if (event.key === 'ArrowRight') onNext()
        }
        window.addEventListener('keydown', handleKeyDown)

        // Lock page scroll while the lightbox is open
        const previousOverflow = document.body.style.overflow
        document.body.style.overflow = 'hidden'

        // Cleanup: undo both when the lightbox closes
        return () => {
            window.removeEventListener('keydown', handleKeyDown)
            document.body.style.overflow = previousOverflow
        }
    }, [onClose, onPrev, onNext])

    return (
        // Clicking the dark backdrop closes the lightbox
        <div
            role="dialog"
            aria-modal="true"
            aria-label="Image viewer"
            className="fixed inset-0 z-[60] flex items-center justify-center bg-ink/90 p-4 backdrop-blur-sm"
            onClick={onClose}
        >
            <button
                type="button"
                autoFocus
                onClick={onClose}
                aria-label="Close image viewer"
                className={`absolute right-4 top-4 md:right-8 md:top-8 ${iconButtonStyles}`}
            >
                <X size={22} />
            </button>

            {/* stopPropagation: clicking a control must not bubble up and close the lightbox */}
            <button
                type="button"
                onClick={(event) => {
                    event.stopPropagation()
                    onPrev()
                }}
                aria-label="Previous image"
                className={`absolute left-3 top-1/2 -translate-y-1/2 md:left-8 ${iconButtonStyles}`}
            >
                <ChevronLeft size={24} />
            </button>

            <img
                src={image.src}
                alt={image.alt}
                onClick={(event) => event.stopPropagation()}
                className="max-h-[85vh] max-w-full rounded-lg object-contain"
            />

            <button
                type="button"
                onClick={(event) => {
                    event.stopPropagation()
                    onNext()
                }}
                aria-label="Next image"
                className={`absolute right-3 top-1/2 -translate-y-1/2 md:right-8 ${iconButtonStyles}`}
            >
                <ChevronRight size={24} />
            </button>
        </div>
    )
}

export default Lightbox