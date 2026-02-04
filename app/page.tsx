import {
  acceptanceCriteria,
  algorithms,
  apiContracts,
  arMobileNotes,
  dataModel,
  ecommerce,
  highPrioritySpec,
  roadmap,
  stats,
  uiBehaviors,
} from "./page-data";

function SectionHeading({
  title,
  subtitle,
}: {
  title: string;
  subtitle: string;
}) {
  return (
    <div className="section-heading">
      <h2>{title}</h2>
      <p>{subtitle}</p>
    </div>
  );
}

export default function Page() {
  return (
    <main className="page">
      <header>
        <h1>MahaVastu Delivery Brief</h1>
        <p>
          Activate MahaVastu intelligence end-to-end: compass calibration, zone
          remediation, progress analytics, AR overlays, and commerce flows
          packaged for a cross-functional team.
        </p>
        <div className="stats">
          {stats.map((item) => (
            <span className="stat-pill" key={item}>
              {item}
            </span>
          ))}
        </div>
      </header>

      <section className="card">
        <SectionHeading
          title="Mission-Critical Scope"
          subtitle="Launch-ready spec layered with ritual intelligence, analytics, and commerce."
        />
        <div className="grid two">
          {highPrioritySpec.map((block) => (
            <article className="card" key={block.title}>
              <span className="tag">Priority</span>
              <h3>{block.title}</h3>
              <ul>
                {block.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="card">
        <SectionHeading
          title="Technical Algorithms"
          subtitle="Normalization logic that keeps the MahaVastu dial precise and immersive."
        />
        <div className="grid two">
          {algorithms.map((algorithm) => (
            <article className="card" key={algorithm.title}>
              <h3>{algorithm.title}</h3>
              <ul>
                {algorithm.steps.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="card">
        <SectionHeading
          title="API & Data Contracts"
          subtitle="Authoritative interfaces to sync calibration, remedies, and analytics."
        />
        <div className="grid two">
          {apiContracts.map((contract) => (
            <article className="card" key={contract.name}>
              <span className="tag">Endpoint</span>
              <h3>{contract.name}</h3>
              <p>{contract.description}</p>
              <pre>{contract.request}</pre>
              <pre>{contract.response}</pre>
            </article>
          ))}
        </div>
        <article className="card">
          <span className="tag">Database</span>
          <h3>Core Tables</h3>
          <div className="grid two">
            {dataModel.map((table) => (
              <div key={table.table}>
                <h4>{table.table}</h4>
                <ul>
                  {table.fields.map((field) => (
                    <li key={field}>{field}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </article>
      </section>

      <section className="card">
        <SectionHeading
          title="UI & Experience Directives"
          subtitle="Detailed flows to delight seekers and consultants across devices."
        />
        <div className="grid two">
          {uiBehaviors.map((behavior) => (
            <article className="card" key={behavior.title}>
              <h3>{behavior.title}</h3>
              <ul>
                {behavior.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
        <article className="card">
          <h3>AR & Mobile Notes</h3>
          <ul>
            {arMobileNotes.map((note) => (
              <li key={note}>{note}</li>
            ))}
          </ul>
        </article>
      </section>

      <section className="card">
        <SectionHeading
          title="Commerce Integration"
          subtitle="Revenue-ready blueprint to monetize remedies and toolkits."
        />
        <ul>
          {ecommerce.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <section className="card">
        <SectionHeading
          title="Acceptance Criteria"
          subtitle="Measurable gates to ship confidently."
        />
        <ul>
          {acceptanceCriteria.map((criterion) => (
            <li key={criterion}>{criterion}</li>
          ))}
        </ul>
      </section>

      <section className="card">
        <SectionHeading
          title="Roadmap"
          subtitle="Phased delivery from MVP to immersive omni-channel experiences."
        />
        <table className="roadmap-table">
          <thead>
            <tr>
              <th>Phase</th>
              <th>Focus Areas</th>
            </tr>
          </thead>
          <tbody>
            {roadmap.map((entry) => (
              <tr key={entry.tier}>
                <td>{entry.tier}</td>
                <td>
                  <ul>
                    {entry.focus.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="footnote">
          Assign delivery pods per phase: Core Platform (Next.js, Supabase),
          Immersive (WebXR & sensors), Intelligence (ML, analytics), and Revenue
          (commerce + partnerships). Maintain fortnightly steering syncs with
          ritual consultants for continuous validation.
        </p>
      </section>
    </main>
  );
}
