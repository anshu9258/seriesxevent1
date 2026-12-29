import { NewsletterForm } from "./NewsletterForm";

export function Footer() {
  return (
    <>
<footer>
  <div className="container">
    <div className="footer-grid">
      <div className="footer-about">
        <a href="#" className="logo" style={{ textDecoration: "none" }}>Series<span>X</span>Event</a>
        <p>SeriesXEvent offers professional LED screens, stage setups, and lighting solutions for indoor and outdoor events. Making every moment unforgettable since 2026.</p>
        <div className="social-links">
          <a href="https://www.instagram.com/seriesx_event/" target="_blank" rel="noopener noreferrer" className="social-link">📷</a>
           <a href="https://x.com/SeriesXevents" 
     target="_blank" rel="noopener noreferrer" 
     className="social-link">𝕏</a>

  <a href="https://www.linkedin.com/in/series-x-event-a75480408/" 
     target="_blank" rel="noopener noreferrer" 
     className="social-link">in</a>
        </div>
      </div>
      <div className="footer-col">
        <h4>Quick Links</h4>
        <ul className="footer-links">
          <li><a href="#home">Home</a></li>
          <li><a href="#about">About Us</a></li>
          <li><a href="#services">Services</a></li>
          <li><a href="#events">Events</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </div>
      <div className="footer-col">
        <h4>Services</h4>
        <ul className="footer-links">
          <li><a href="#services">LED Walls</a></li>
          <li><a href="#services">Stage Setups</a></li>
          <li><a href="#services">Lighting Solutions</a></li>
          <li><a href="#services">Singer</a></li>
          <li><a href="#services">Band</a></li>

        </ul>
      </div>
      <div className="footer-col">
        <h4>Newsletter</h4>
        <p style={{ fontSize: "0.82rem", color: "rgba(255,255,255,0.4)", marginBottom: "14px", lineHeight: "1.6" }}>Subscribe for event inspiration and exclusive offers.</p>
        
        <NewsletterForm />
      </div>
    </div>
    <div className="footer-bottom">
      <span>SeriesXEvent 2026 © All Rights Reserved.</span>
      <div style={{ display: "flex", gap: "24px" }}>
        <a href="#">Terms &amp; Conditions</a>
        <a href="#">Privacy Policy</a>
      </div>
    </div>
  </div>
</footer>
    </>
  );
}
