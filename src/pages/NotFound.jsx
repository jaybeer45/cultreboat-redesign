import Container from '../components/ui/Container'
import Button from '../components/ui/Button'

function NotFound() {
  return (
    <section className="pb-24 pt-40 md:pt-52">
      <Container>
        <p className="text-xs font-medium uppercase tracking-[0.25em] text-brand">Error 404</p>
        <h1 className="mt-4 text-balance font-display text-5xl font-semibold text-ink md:text-7xl">
          This page does not exist.
        </h1>
        <p className="mt-6 max-w-md text-ink/70">
          The page you are looking for may have moved or never existed.
        </p>
        <Button to="/" className="mt-10">
          Back to home
        </Button>
      </Container>
    </section>
  )
}

export default NotFound