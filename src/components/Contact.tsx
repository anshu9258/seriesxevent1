import { ContactForm } from "./ContactForm";

export function Contact() {
  return (
    <>
<section className="contact" id="contact">
  <div className="container">
    <div className="contact-grid">
      <div className="contact-info reveal">
        <div className="section-label">Get In Touch</div>
        <h2 className="section-title">Ready to Create Something <em>Epic?</em></h2>
        <p className="section-sub">Contact us to access our exclusive services tailored to elevate your event experience to the next level.</p>
        <div className="contact-info-items">
          <div className="contact-item">
            <div className="contact-icon">📞</div>
            <div><div className="contact-item-label">Phone</div><div className="contact-item-val">+91  8929830925</div></div>
          </div>
          <div className="contact-item">
            <div className="contact-icon">✉️</div>
            <div><div className="contact-item-label">Email</div><div className="contact-item-val">hello.seriesxevent@gmail.com</div></div>
          </div>
          <div className="contact-item">
            <div className="contact-icon">📍</div>
            <div><div className="contact-item-label">Location</div><div className="contact-item-val">Delhi NCR, India</div></div>
          </div>
        </div>
      </div>

      
      <div className="reveal">
        <ContactForm />
      </div>
    </div>
  </div>
</section>
    </>
  );
}
