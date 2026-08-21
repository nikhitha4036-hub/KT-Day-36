import "./Home.css";

export default function Home() {
  return (
    <div className="home-page">
      <section className="hero">
        <div className="hero-content">
          <div className="eyebrow">COMMUNITY • COMPASSION • TRANSPARENCY</div>
          <h1>SmartLogix — Building stronger communities together</h1>
          <p className="intro">
            We partner with local leaders, volunteers and donors to deliver
            programs that meet immediate needs and foster long-term resilience.
            Our work centers on dignity, accountability, and measurable impact.
          </p>
          <a className="explore-link" href="/programs">
            Explore Programs <span>→</span>
          </a>
        </div>

        <div className="hero-strap">
          <div className="mission">
            <h3>Our Purpose</h3>
            <p>
              To provide information about charity programs, fundraising events,
              and donation options — emphasizing compassion, transparency, and
              community support.
            </p>
          </div>
          <div className="values">
            <h3>Our Values</h3>
            <ul>
              <li>Compassionate service</li>
              <li>Transparent reporting</li>
              <li>Community partnerships</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="overview">
        <br />
        <h2>What we do</h2>
        <p>
          We run programs that address essential needs — food security,
          education access, and health outreach — while investing in local
          capacity so communities can thrive independently.
        </p>

        <div className="quick-cards">
          <div className="card">
            <h4>Fundraising Events</h4>
            <p>
              Seasonal drives and community events designed to raise funds with
              full public reporting of outcomes and fund allocation.
            </p>
          </div>
          <div className="card">
            <h4>Direct Programs</h4>
            <p>
              Hands-on programs delivering essentials, training, and follow-up
              to ensure lasting benefit.
            </p>
          </div>
          <div className="card">
            <h4>Volunteer Network</h4>
            <p>
              Volunteer opportunities with clear role descriptions and oversight
              to maximize impact and safety.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
