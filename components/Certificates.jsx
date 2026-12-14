function GoogleWord() {
  return (
    <span className="google-word" aria-label="Google">
      <span className="g-blue">G</span>
      <span className="g-red">o</span>
      <span className="g-yellow">o</span>
      <span className="g-blue">g</span>
      <span className="g-green">l</span>
      <span className="g-red">e</span>
    </span>
  );
}

export default function Certificates() {
  return (
    <section className="certs" id="mastery">
      <div className="container">
        <h2 className="sr-only">My Path To Mastery in UI/UX Design</h2>

        <div className="cert-grid" data-reveal>
          <div className="cert-card">
            <div className="cert-paper">
              <span className="cert-kicker">Course Certificate</span>
              <span className="cert-paper-title">Google UX Design</span>
              <span className="cert-presented">Presented to</span>
              <span className="cert-name">Emily Carter</span>
              <span className="cert-meta">Issued November 2024</span>
              <span className="cert-seal">&#10022;</span>
            </div>
          </div>

          <div className="cert-card">
            <div className="cert-paper">
              <span className="cert-kicker">Course Certificate</span>
              <span className="cert-paper-title">Design Thinking Essentials</span>
              <span className="cert-presented">Presented to</span>
              <span className="cert-name">Emily Carter</span>
              <span className="cert-meta">Issued March 2024</span>
              <span className="cert-seal">&#10022;</span>
            </div>
          </div>

          <div className="cert-card cert-card--google">
            <GoogleWord />
            <span className="cert-kicker">Professional Certificate</span>
            <span className="cert-g-title">User Experience Design</span>
            <span className="cert-badge">Completed</span>
          </div>

          <div className="cert-card cert-card--claude">
            <span className="cert-pill">Most Popular AI Credential</span>
            <span className="cert-kicker">Future Envision</span>
            <span className="cert-name">Emily Carter</span>
            <span className="cert-claude-title">Claude 101</span>
            <span className="cert-brand">Anthropic</span>
          </div>
        </div>
      </div>
    </section>
  );
}
