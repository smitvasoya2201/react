function Home() {
  return (
    <main className="hero" id="home">
      <section className="hero__content">
        <span className="eyebrow">Employee Information System</span>
        <h1>People data, <span>made simple.</span></h1>
        <p>
          A modern workspace for managing employee details, team insights,
          and everyday information in one organized place.
        </p>
        <div className="hero__actions">
          <a className="button button--primary" href="#about">Explore the system</a>
          <a className="button button--secondary" href="#contact">Contact us</a>
        </div>
      </section>

      <section className="hero__visual" aria-label="System preview">
        <div className="dashboard-card">
          <div className="dashboard-card__header">
            <div>
              <span className="status-dot"></span>
              <strong>Team overview</strong>
            </div>
            <span className="dashboard-menu">•••</span>
          </div>
          <div className="stats">
            <div><strong>248</strong><span>Employees</span></div>
            <div><strong>92%</strong><span>Retention</span></div>
            <div><strong>18</strong><span>Departments</span></div>
          </div>
          <div className="chart" aria-hidden="true">
            <div style={{ "--height": "38%" }}></div>
            <div style={{ "--height": "52%" }}></div>
            <div style={{ "--height": "46%" }}></div>
            <div style={{ "--height": "68%" }}></div>
            <div style={{ "--height": "58%" }}></div>
            <div style={{ "--height": "82%" }}></div>
            <div style={{ "--height": "72%" }}></div>
          </div>
        </div>
      </section>
    </main>
  )
}
export default Home