function About() {
  const features = [
    ["01", "Component-based", "Reusable React components"],
    ["02", "Responsive", "A seamless experience on every device"],
    ["03", "Dynamic", "Fast, interactive data rendering"],
    ["04", "Scalable", "Easy to maintain and expand"]
  ]

  return (
    <section className="about" id="about">
      <div className="section-heading">
        <span>Why ReactTech</span>
        <h2>Built for better team management</h2>
      </div>
      <div className="feature-grid">
        {features.map(([number, title, text]) => (
          <article className="feature-card" key={number}>
            <span>{number}</span>
            <h3>{title}</h3>
            <p>{text}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
export default About