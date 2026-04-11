import React, { useState } from "react";
import "./ContactForm.css";

const ContactForm = () => {
  const [result, setResult] = useState("");

  const onSubmit = async (e) => {
    e.preventDefault();
    setResult("Sending...");

    const formData = new FormData(e.target);
    formData.append("access_key", "1920dd7b-6897-47f1-b003-21ddbd316e2b");

    const res = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData,
    });

    const data = await res.json();

    if (data.success) {
      setResult("Message sent successfully ✅");
      e.target.reset();
    } else {
      setResult("Something went wrong ❌");
    }
  };

  return (
    <div className="contact-wrapper">
      <div className="contact-box">
        <h2>Contact Us</h2>
        <p className="subtitle">Shine Computer Classes</p>

        <form onSubmit={onSubmit}>
          <div className="input-group">
            <input type="text" name="name" required />
            <label>Full Name</label>
          </div>

          <div className="input-group">
            <input type="email" name="email" required />
            <label>Email Address</label>
          </div>

          <div className="input-group">
            <input type="tel" name="phone" required />
            <label>Phone Number</label>
          </div>

          <div className="input-group">
            <select name="course" required>
              <option value=""></option>
              <option>Web Development</option>
              <option>Tally</option>
              <option>CCC</option>
              <option>DCA</option>
            </select>
            <label>Select Course</label>
          </div>

          <div className="input-group">
            <textarea name="message" required></textarea>
            <label>Your Message</label>
          </div>

          <input type="hidden" name="subject" value="New Inquiry" />
          <input type="checkbox" name="botcheck" className="hidden" />

          <button type="submit">Send Message</button>

          <p className="result">{result}</p>
        </form>
      </div>
    </div>
  );
};

export default ContactForm;