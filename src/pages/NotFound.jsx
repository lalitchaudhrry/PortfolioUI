import { Link } from 'react-router-dom'

function NotFound() {
  return (
    <div className="pt-24 px-6 max-w-4xl mx-auto text-center">
      <h1 className="text-gradient text-5xl font-bold mb-4">404</h1>
      <p className="text-text-secondary mb-6">This page doesn't exist.</p>
      <Link to="/" className="glass rounded-pill px-6 py-3 inline-block hover:bg-surface-hover transition">
        Back home
      </Link>
    </div>
  )
}

export default NotFound