import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="panel mx-auto max-w-md p-8 text-center">
      <h1 className="text-2xl font-bold">Page not found</h1>
      <p className="mt-2 text-soft">This route does not exist in the CyberCore network.</p>
      <Link to="/" className="btn-primary mt-5">
        Return to Dashboard
      </Link>
    </div>
  )
}
