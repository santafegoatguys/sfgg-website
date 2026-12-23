import ClosingFooter from '../components/ClosingFooter'

/**
 * The whole public site since Dec 2026, when the herd was sold. The old grazing
 * pages redirect here (vercel.json); their code is still in src/ but not routed.
 */
export default function ClosingPage() {
  return (
    <div className="min-h-screen flex flex-col bg-sand text-charcoal">
      <header className="relative">
        <img
          src="/images/hero/hero-bg.jpg"
          alt="The Santa Fe Goat Guys herd in a fenced field"
          width={1920}
          height={1079}
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/60" />
        <div className="relative max-w-5xl mx-auto px-6 pt-8 pb-16 sm:pb-24 text-white">
          <div className="flex items-center gap-3 mb-20 sm:mb-28">
            <img src="/images/logo/website-logo-nav.png" alt="" width={48} height={48} className="h-12 w-auto" />
            <span className="font-bold text-lg">Santa Fe Goat Guys</span>
          </div>
          <h1 className="font-serif text-4xl sm:text-6xl font-bold leading-tight mb-5">We've sold the herd.</h1>
          <p className="text-lg sm:text-xl leading-relaxed max-w-2xl">
            Santa Fe Goat Guys no longer takes grazing jobs. Thank you to everyone who let
            our goats onto their land.
          </p>
        </div>
      </header>

      <main className="flex-1 max-w-5xl w-full mx-auto px-6 py-14 sm:py-20 grid md:grid-cols-[1.6fr_1fr] gap-12">
        <section>
          <h2 className="font-serif text-3xl font-bold mb-4">What we do now: FireReady</h2>
          <p className="text-lg leading-relaxed mb-4">
            While we ran the goats, homeowners kept telling us they were worried about
            wildfire and didn't know what to do first. So our family built FireReady.
          </p>
          <p className="text-lg leading-relaxed mb-8">
            Enter your address, answer four questions, and see the most important wildfire
            fix for your home. The assessment and the full report are free.
          </p>
          <a
            href="https://fireready.ai/?utm_source=santafegoatguys&utm_medium=referral"
            className="inline-block bg-terracotta hover:bg-terracotta-dark text-white font-semibold text-lg px-7 py-4 transition-colors"
          >
            Go to FireReady →
          </a>
        </section>
        <section>
          <h2 className="font-serif text-xl font-bold mb-3">Worked with us before?</h2>
          <p className="leading-relaxed mb-4">If you have a question about a past job, call or email us.</p>
          <p className="leading-loose font-semibold">
            <a href="tel:5052191019" className="underline underline-offset-4 hover:text-forest">505-219-1019</a>
            <br />
            <a href="mailto:info@sfgoatguys.com" className="underline underline-offset-4 hover:text-forest">info@sfgoatguys.com</a>
          </p>
        </section>
      </main>

      <ClosingFooter />
    </div>
  )
}
