
import { useState } from "react";
import {
  Mail,
  MapPin,
  Clock,
  Send,
  ArrowUpRight,
  CheckCircle2,
} from "lucide-react";

import "./Contact.css";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    time: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    setSubmitted(true);

    setFormData({
      name: "",
      email: "",
      subject: "",
      time: "",
      message: "",
    });

    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <main id="contact" className="contact-page">

      {/* MAIN CONTACT SECTION */}
      <section className="contact-container">

        {/* LEFT INFORMATION PANEL */}
        <div className="contact-info">

          <div className="info-top">
            <span className="info-label">GET IN TOUCH</span>

            <h2>
              We'd love to
              <br />
              hear from <span>you.</span>
            </h2>

            <p>
              Have a question, suggestion or just want to say hello?
              Drop us a message. Our team is ready to help.
            </p>
          </div>

          {/* CONTACT DETAILS */}
          <div className="contact-details">

            <div className="contact-detail">
              <div className="contact-detail-icon">
                <MapPin size={22} />
              </div>

              <div className="contact-detail-content">
                <h3>Visit Our Cafe</h3>
                <p>Ekkatuthangal, Chennai</p>
              </div>

              <ArrowUpRight className="detail-arrow" size={19} />
            </div>

            <div className="contact-detail">
              <div className="contact-detail-icon">
                <Mail size={22} />
              </div>

              <div className="contact-detail-content">
                <h3>Email Us</h3>
                <p>luxcafe@gmail.com</p>
              </div>

              <ArrowUpRight className="detail-arrow" size={19} />
            </div>

            <div className="contact-detail">
              <div className="contact-detail-icon">
                <Clock size={22} />
              </div>

              <div className="contact-detail-content">
                <h3>Opening Hours</h3>
                <p>11:00 AM – 9:00 PM</p>
                <p className="closed-text">Tuesday: Closed</p>
              </div>

              <ArrowUpRight className="detail-arrow" size={19} />
            </div>

          </div>

          {/* BOTTOM TEXT */}
          <div className="info-bottom">
            <span className="info-bottom-line"></span>
            <p>GOOD COFFEE. GREAT CONNECTIONS.</p>
          </div>

          <div className="info-decoration"></div>

        </div>

        {/* RIGHT CONTACT FORM */}
        <div className="contact-form-wrapper">

          <div className="form-heading">
            <span className="form-label">YOUR MESSAGE MATTERS</span>

            <h2>Send Us a Message</h2>

            <p>
              Fill out the form below and we'll get back to you.
            </p>
          </div>

          {/* SUCCESS MESSAGE */}
          {submitted && (
            <div className="contact-success">
              <CheckCircle2 size={20} />
              Thank you for contacting Lux Cafe!
            </div>
          )}

          {/* CONTACT FORM */}
          <form className="contact-form" onSubmit={handleSubmit}>

            {/* NAME AND EMAIL */}
            <div className="form-row">

              <div className="form-group">
                <label htmlFor="contact-name">Your Name *</label>

                <input
                  id="contact-name"
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your name"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="contact-email">
                  Email Address *
                </label>

                <input
                  id="contact-email"
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  required
                />
              </div>

            </div>

            {/* SUBJECT */}
            <div className="form-group">
              <label htmlFor="contact-subject">Subject *</label>

              <input
                id="contact-subject"
                type="text"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                placeholder="What would you like to discuss?"
                required
              />
            </div>

            {/* VISIT TIME */}
            <div className="form-group">
              <label htmlFor="contact-time">
                Preferred Visit Time
              </label>

              <input
                id="contact-time"
                type="time"
                name="time"
                value={formData.time}
                onChange={handleChange}
              />
            </div>

            {/* MESSAGE */}
            <div className="form-group">
              <label htmlFor="contact-message">
                Your Message *
              </label>

              <textarea
                id="contact-message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Tell us how we can help you..."
                rows="5"
                required
              />
            </div>

            {/* SUBMIT BUTTON */}
            <button
              type="submit"
              className="contact-submit-btn"
            >
              <span>Send Message</span>
              <Send size={17} />
            </button>

            <p className="form-note">
              We'd love to make your Lux Cafe experience special.
            </p>

          </form>

        </div>

      </section>

    </main>
  );
}
