import { Link } from 'react-router-dom'
import Button from '../components/ui/Button'

export default function NotFound() {
  return (
    <section className="container-custom flex min-h-[70vh] flex-col items-center justify-center text-center">
      <p className="eyebrow">404</p>
      <h1 className="section-heading mt-4">Page Not Found</h1>
      <p className="mt-4 font-sans text-mutedgrey">The page you are looking for does not exist.</p>
      <Button to="/" className="mt-8">Back to Home</Button>
    </section>
  )
}
