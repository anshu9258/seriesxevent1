export function Services() {
  return (
    <>
<section className="services" id="services">
  <div className="container">
    <div className="services-header reveal">
      <div>
        <div className="section-label">What We Offer</div>
        <h2 className="section-title">Excellence in <em>Every Moment</em></h2>
      </div>
      <p className="section-sub" style={{ maxWidth: "340px" }}>Professional services backed by our talented team, ensuring every event is flawless.</p>
    </div>
    <div className="services-grid">
      <div className="service-card reveal">
        <div className="service-num">01</div>
        <div className="service-icon">🖥️</div>
        <h3>LED Walls</h3>
        <p>Rent or buy high-quality LED walls for stunning displays at any event. Indoor and outdoor solutions available in all sizes.</p>
        <a href="#contact" className="service-link">Learn more →</a>
      </div>
      <div className="service-card reveal">
        <div className="service-num">02</div>
        <div className="service-icon">💡</div>
        <h3>Lighting Solutions</h3>
        <p>Top-quality stage lighting for vibrant, dynamic displays. From subtle ambience to full concert rigs — we've got you covered.</p>
        <a href="#contact" className="service-link">Learn more →</a>
      </div>
      <div className="service-card reveal">
        <div className="service-num">03</div>
        <div className="service-icon">🎭</div>
        <h3>Stage Setups</h3>
        <p>Stages tailored to your event needs for a stunning, memorable experience. Custom designs built to your specifications.</p>
        <a href="#contact" className="service-link">Learn more →</a>
      </div>
    </div>
  </div>
</section>
    </>
  );
}
