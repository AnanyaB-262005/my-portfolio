import { useState } from "react";
import "./contact.css";
import linkedin from "../../assets/icons/linkedin.svg";
import github from "../../assets/icons/github.svg";
import gmail from "../../assets/icons/gmail.svg";
import { supabase } from "../../services/supabaseClient";

export default function Contact() {
  const [formData, setFormData] = useState({
    first_name: "",
    last_name: "",
    email: "",
    phone: "",
    message: ""
  });
  

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const { error } = await supabase
      .from("contact_messages")
      .insert([formData]);

    setLoading(false);

    if (error) {
      alert("❌ Failed to send message. Try again.");
      console.error(error);
    } else {
      alert("✅ Message sent successfully!");
      setFormData({
        first_name: "",
        last_name: "",
        email: "",
        phone: "",
        message: ""
      });
    }
  };

  return (
    <section id="contact" className="contact-section">
      
      <div className="contact-container">

        {/* LEFT SIDE */}
        <div className="contact-left">
          <h2>Let’s Connect</h2>

          <p>
            Interested in collaborating or discussing opportunities in
            Data Science, Machine Learning, or Web Development?
            <br />
            Feel free to reach out — I’d love to connect.
          </p>

          <div className="contact-info">
            <h3>Ananya B</h3>
            <p>📞 +91 8197613075</p>
          </div>

          <div className="contact-socials">
            <a href="https://www.linkedin.com/in/1ananya" target="_blank" rel="noreferrer">
              <img src={linkedin} alt="LinkedIn" />
            </a>
            <a href="https://github.com/AnanyaB-262005" target="_blank" rel="noreferrer">
              <img src={github} alt="GitHub" />
            </a>
            <a href="mailto:ananyaa962@gmail.com">
              <img src={gmail} alt="Gmail" />
            </a>
          </div>
        </div>

        {/* RIGHT SIDE – FORM */}
        <div className="contact-right">
          <form className="contact-form" onSubmit={handleSubmit}>

            <div className="form-row">
              <input
                type="text"
                name="first_name"
                placeholder="First Name"
                value={formData.first_name}
                onChange={handleChange}
                required
              />
              <input
                type="text"
                name="last_name"
                placeholder="Last Name"
                value={formData.last_name}
                onChange={handleChange}
                required
              />
            </div>

            <input
              type="email"
              name="email"
              placeholder="Email Address"
              value={formData.email}
              onChange={handleChange}
              required
            />

            <input
              type="tel"
              name="phone"
              placeholder="Phone Number"
              value={formData.phone}
              onChange={handleChange}
            />

            <textarea
              name="message"
              placeholder="Your Message"
              rows="5"
              value={formData.message}
              onChange={handleChange}
              required
            />

            <button type="submit" disabled={loading}>
              {loading ? "Sending..." : "Send Message"}
            </button>

          </form>
        </div>

      </div>
    </section>
  );
}
