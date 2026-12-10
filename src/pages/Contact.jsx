
import { useState } from "react";
import { Mail, MapPin, Clock, Send } from "lucide-react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    time: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Thank you for contacting Lux Cafe!");

    setFormData({
      name: "",
      email: "",
      subject: "",
      time: "",
      message: "",
    });
  };

  return (
    <main id="contact" className="contact-page">
      <section className="contact-heading">
        <p>WE'D LOVE TO HEAR FROM YOU</p>
        <h1>Get in Touch</h1>
        <p>Have a question or feedback? Send us a message.</p>
      </section>

      <section className="contact-container">
        <div className="contact-info">
          <h2>Contact Information</h2>
          <p>Visit us or get in touch with Lux Cafe.</p>

          <div className="contact-detail">
            <MapPin />
            <div>
              <h3>Our Location</h3>
              <p>Ekkatuthangal, Chennai</p>
            </div>
          </div>

          <div className="contact-detail">
            <Mail />
            <div>
              <h3>Email Address</h3>
              <p>luxcafe@gmail.com</p>
            </div>
          </div>

          <div className="contact-detail">
            <Clock />
            <div>
              <h3>Opening Hours</h3>
              <p>11:00 AM – 9:00 PM</p>
              <p>Tuesday: Closed</p>
            </div>
          </div>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <h2>Send Us a Message</h2>

          <label>Name</label>
          <input
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Your name"
            required
          />

          <label>Email</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Your email"
            required
          />

          <label>Subject</label>
          <input
            name="subject"
            value={formData.subject}
            onChange={handleChange}
            placeholder="How can we help?"
            required
          />

          <label>Preferred Visit Time</label>
          <input
            type="time"
            name="time"
            value={formData.time}
            onChange={handleChange}
          />

          <label>Message</label>
          <textarea
            name="message"
            value={formData.message}
            onChange={handleChange}
            placeholder="Write your message..."
            rows="4"
            required
          />

          <button type="submit">
            <Send size={17} />
            Send Message
          </button>
        </form>
      </section>
    </main>
  );
}
