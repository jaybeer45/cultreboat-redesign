import { ArrowRight } from 'lucide-react'
import Container from '../ui/Container'
import SectionHeading from '../ui/SectionHeading'
import Button from '../ui/Button'
import WorkCard from './WorkCard'
import { works } from '../../data/works'

function SelectedWork() {
    return (
        <section className="bg-brand-light/50 py-20 md:py-28">
            <Container>
                <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
                    <SectionHeading eyebrow="Selected work" title="Work that tells the story." />
                    <Button variant="outline" to="/design">
                        View all design work
                        <ArrowRight size={16} />
                    </Button>
                </div>

                <div className="mt-12 grid gap-6 sm:grid-cols-2 md:mt-16 lg:grid-cols-3">
                    {works.map((work) => (
                        <WorkCard key={work.id} work={work} />
                    ))}
                </div>
            </Container>
        </section>
    )
}

export default SelectedWork