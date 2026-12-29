export function Hero() {
  return (
    <>
<section className="hero" id="home">
  <div className="hero-bg"></div>
  <div className="hero-grid"></div>
  <div className="hero-content">
    <div className="hero-tag"><span></span>Premium Event Production</div>
    <h1>Experience<br /><em>Events</em><br />Like Never<br />Before.</h1>
    <p>SeriesXEvent delivers world-class LED walls, stage setups, and lighting solutions — ensuring every event is executed flawlessly and leaves a lasting impression.</p>
    <div className="hero-btns">
      <a href="#services" className="btn-primary">Our Services</a>
      <a href="#contact" className="btn-outline">Book an Event</a>
    </div>
  </div>
  <div className="hero-stat-bar">
    <div className="hero-stat"><div className="num">1+</div><div className="label">Years</div></div>
    <div className="hero-stat-divider"></div>
    <div className="hero-stat"><div className="num">200+</div><div className="label">Events</div></div>
    <div className="hero-stat-divider"></div>
    <div className="hero-stat"><div className="num">5.0</div><div className="label">Rating</div></div>
  </div>
  <div className="hero-scroll"><div className="scroll-line"></div>Scroll to explore</div>
</section>
    </>
  );
}
