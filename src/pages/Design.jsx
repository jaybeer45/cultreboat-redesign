import DesignHeader from '../components/design/DesignHeader'
import DesignSection from '../components/design/DesignSection'
import Gallery from '../components/design/Gallery'
import Clients from '../components/home/Clients'
import { designSections } from '../data/designSections'

function Design() {
    return (
        <>
            <DesignHeader />

            {designSections.map((section, index) => (
                <DesignSection key={section.id} section={section} index={index} />
            ))}

            <Gallery />
            <Clients />
        </>
    )
}

export default Design