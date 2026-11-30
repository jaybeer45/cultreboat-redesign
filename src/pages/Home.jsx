import Hero from '../components/home/Hero'
import Services from '../components/home/Services'
import SelectedWork from '../components/home/SelectedWork'
import About from '../components/home/About'
import Clients from '../components/home/Clients'

function Home() {
    return (
        <>
            <Hero />
            <Services />
            <SelectedWork />
            <About />
            <Clients />
        </>
    )
}

export default Home