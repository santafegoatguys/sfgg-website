import { Link } from 'react-router-dom'

export default function ClosingFooter() {
  return (
    <footer className="bg-forest-dark text-white/80 px-6 py-8">
      <div className="max-w-5xl mx-auto flex flex-col sm:flex-row justify-between gap-4 text-sm">
        <div>&copy; {new Date().getFullYear()} Santa Fe Goat Guys, LLC</div>
        <div className="flex gap-6">
          <a href="https://fireready.ai" className="hover:text-white underline-offset-4 hover:underline">FireReady</a>
          <Link to="/terms" className="hover:text-white underline-offset-4 hover:underline">Terms</Link>
          <Link to="/privacy" className="hover:text-white underline-offset-4 hover:underline">Privacy</Link>
        </div>
      </div>
    </footer>
  )
}
