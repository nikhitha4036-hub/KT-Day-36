import "./Programs.css";

export default function Programs() {
  return (
    <div className="events-page">
      <section className="events-hero">
        <div className="eyebrow">OUR PROGRAMS</div>
        <h1>
          Programs that lift communities <em>with care</em>
        </h1>
        <p className="intro">
          From emergency relief to education and livelihoods, our programs are
          designed for measurable results and community ownership. Below are a
          selection of current initiatives with clear goals, timelines, and
          budget transparency.
        </p>
        <a className="explore-link" href="#programs">
          See all programs <span>→</span>
        </a>
        <div className="sun-shape" aria-hidden>
          <span>❤</span>
        </div>
      </section>

      <section className="events-list" id="programs">
        <div className="section-heading">
          <h2>Active Programs</h2>
          <button>
            View reports <span>→</span>
          </button>
        </div>

        <div className="cards">
          <article className="event-card">
            <div className="date-block gold">
              <strong>24</strong>
              <span>APR</span>
            </div>
            <div className="event-content">
              <p className="event-type">Food Security</p>
              <h2>Community Pantry & Mobile Food Distribution</h2>
              <p className="event-description">
                Weekly food distributions in partnership with local centers,
                prioritizing families with young children and older adults.
                Transparent purchasing and beneficiary reports are published
                monthly.
              </p>
              <div className="event-meta">
                <div>Location: Multiple neighborhoods</div>
                <div>Volunteers: 120 active</div>
                <div>Budget: Publicly available</div>
              </div>
            </div>
            <a className="event-arrow">→</a>
          </article>

          <article className="event-card">
            <div className="date-block sage">
              <strong>11</strong>
              <span>MAY</span>
            </div>
            <div className="event-content">
              <p className="event-type">Education</p>
              <h2>After-school Tutoring & Scholarships</h2>
              <p className="event-description">
                Targeted tutoring and scholarship support that increases school
                retention. We publish program metrics and student stories to
                keep donors informed.
              </p>
              <div className="event-meta">
                <div>Beneficiaries: 300 students</div>
                <div>Partners: 8 local schools</div>
                <div>Impact: Improved attendance</div>
              </div>
            </div>
            <a className="event-arrow">→</a>
          </article>

          <article className="event-card">
            <div className="date-block terracotta">
              <strong>03</strong>
              <span>JUN</span>
            </div>
            <div className="event-content">
              <p className="event-type">Health</p>
              <h2>Community Health Clinics & Outreach</h2>
              <p className="event-description">
                Regular clinics providing preventive care, vaccination drives,
                and health education. All clinic summaries include itemized
                expenses and patient counts.
              </p>
              <div className="event-meta">
                <div>Clinics: Monthly</div>
                <div>Medical Staff: Partner clinics</div>
                <div>Reporting: Full transparency</div>
              </div>
            </div>
            <a className="event-arrow">→</a>
          </article>
        </div>
      </section>

      <section className="invitation">
        <div className="eyebrow">GET INVOLVED</div>
        <h2>
          Join us: donate, volunteer, or partner with us to expand impact{" "}
          <em>today</em>
        </h2>
        <a href="#donate">Give now</a>
      </section>
    </div>
  );
}
