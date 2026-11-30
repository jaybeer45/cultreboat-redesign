import { useCallback, useState } from 'react'
import Container from '../ui/Container'
import SectionHeading from '../ui/SectionHeading'
import Lightbox from './Lightbox'
import { galleryImages } from '../../data/gallery'

function Gallery() {
    // null = lightbox closed, otherwise the index of the image being viewed
    const [activeIndex, setActiveIndex] = useState(null)

    const closeLightbox = useCallback(() => setActiveIndex(null), [])

    // The modulo (%) wraps around: after the last image we go back to the first
    const showPrev = useCallback(
        () => setActiveIndex((index) => (index - 1 + galleryImages.length) % galleryImages.length),
        [],
    )
    const showNext = useCallback(
        () => setActiveIndex((index) => (index + 1) % galleryImages.length),
        [],
    )

    return (
        <section className="py-16 md:py-24">
            <Container>
                <SectionHeading
                    eyebrow="Gallery"
                    title="Mailer designs"
                    description="Select any design to view it full size."
                />

                {/* CSS columns create a masonry layout that keeps each image's own aspect ratio */}
                <div className="mt-10 columns-2 gap-4 md:mt-14 lg:columns-3">
                    {galleryImages.map((image, index) => (
                        <button
                            key={image.id}
                            type="button"
                            onClick={() => setActiveIndex(index)}
                            aria-label={`View ${image.alt} full size`}
                            className="group mb-4 block w-full cursor-zoom-in break-inside-avoid overflow-hidden rounded-2xl bg-brand-light"
                        >
                            <img
                                src={image.src}
                                alt={image.alt}
                                loading="lazy"
                                className="h-auto w-full transition-transform duration-700 group-hover:scale-105"
                            />
                        </button>
                    ))}
                </div>
            </Container>

            {activeIndex !== null && (
                <Lightbox
                    image={galleryImages[activeIndex]}
                    onClose={closeLightbox}
                    onPrev={showPrev}
                    onNext={showNext}
                />
            )}
        </section>
    )
}

export default Gallery