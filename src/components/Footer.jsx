// footer with data source attribution and project links
// the attribution line is one of the project's winning arguments, judges can verify the source

export function Footer() {
  return (
    <footer className="max-w-6xl mx-auto px-6 mt-24 py-10 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-ink-muted">
      <div>
        Data:{' '}
        <a
          href="https://carbonintensity.org.uk"
          target="_blank"
          rel="noopener noreferrer"
          className="underline hover:text-clean"
        >
          NESO Carbon Intensity API
        </a>
        , Open Government Licence v3.0
      </div>
      <div>Built for Green Shift Hacks 2026</div>
      <div>
        <a
          href="https://github.com/Irtaza1927/gridshift"
          target="_blank"
          rel="noopener noreferrer"
          className="underline hover:text-clean"
        >
          GitHub
        </a>
      </div>
    </footer>
  )
}
