import Container from '../ui/Container'
import SectionHeading from '../ui/SectionHeading'
import ServiceCard from './ServiceCard'
import { services } from '../../data/services'

function Services() {
    return (
        <section className="py-20 md:py-28">
            <Container>
                <SectionHeading
                    eyebrow="Services"
                    title="Three ways we build your story."
                    description="From brand identity to press and social, here is where we can help."
                />

                <div className="mt-12 grid gap-6 md:mt-16 md:grid-cols-2 lg:grid-cols-3">
                    {services.map((service, index) => (
                        <ServiceCard
                            key={service.id}
                            service={service}
                            // On tablet the third card spans both columns so it does not sit alone
                            className={index === 2 ? 'md:col-span-2 lg:col-span-1' : ''}
                        />
                    ))}
                </div>
            </Container>
        </section>
    )
}

export default Services