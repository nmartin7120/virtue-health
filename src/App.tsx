import './App.css'

type Site = {
  name: string
  url: string
  description: string
}

const sites: Site[] = [
  {
    name: 'Virtue Health',
    url: 'https://virtue.health',
    description: 'The central home for patient-first care experiences.',
  },
  {
    name: 'VirtueMD',
    url: 'https://virtuemd.com',
    description: 'Direct access to modern concierge and primary care services.',
  },
  {
    name: 'Virtue Specialty Care',
    url: 'https://virtuespecialtycare.com',
    description: 'Specialist-led treatment pathways for complex conditions.',
  },
  {
    name: 'Virtue IPA',
    url: 'https://virtueipa.com',
    description: 'Provider network optimization with data-informed alignment.',
  },
  {
    name: 'Virtue MedLegal',
    url: 'https://virtuemedlegal.com',
    description: 'Trusted medical-legal expertise for claims and case clarity.',
  },
  {
    name: 'Virtue VBC',
    url: 'https://virtuevbc.com',
    description: 'Value-based care enablement for measurable outcome growth.',
  },
  {
    name: 'Private Practice League',
    url: 'https://privatepracticeleague.com',
    description: 'A modern community and growth platform for private practices.',
  },
]

function App() {
  return (
    <main className="hub">
      <section className="hero">
        <p className="eyebrow">Virtue Network</p>
        <h1>One premium gateway to every Virtue experience.</h1>
        <p className="subtitle">
          Explore our full ecosystem of healthcare, specialty, legal, and value-based
          care brands—unified in mission, elevated in presentation.
        </p>
      </section>

      <section className="cards" aria-label="Virtue network properties">
        {sites.map((site) => (
          <a
            key={site.url}
            className="card"
            href={site.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Visit ${site.name}`}
          >
            <h2>{site.name}</h2>
            <p>{site.description}</p>
            <span>Visit site →</span>
          </a>
        ))}
      </section>

      <footer>
        <p>© {new Date().getFullYear()} Virtue Health Network</p>
      </footer>
    </main>
  )
}

export default App
