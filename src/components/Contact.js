// Contact.js
import React, { useState } from "react";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import Footer from "./footer"
function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault(); // stop form reload
    if (name.trim() && email.trim() && subject.trim() && message.trim()) {
      alert("Your query is successfully submitted. Thank you for contacting!");
      // clear form after submit
      setName("");
      setEmail("");
      setSubject("");
      setMessage("");
    } else {
      alert("Please fill in all the required fields.");
    }
  };

  return (
    <div className="us">
    <div className="Contact">
      {/* --- Form --- */}
      
      <div className="form1">
        <form onSubmit={handleSubmit}>
          <h2>Send Us a Message</h2>
          <p>Have a question or a special request? We'd love to hear from you.</p>

          <h3>Full Name</h3>
          <input
            type="text"
            placeholder="John Doe"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <h3>Email</h3>
          <input
            type="email"
            placeholder="john.doe@example.com"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <h3>Subject</h3>
          <input
            type="text"
            placeholder="Inquiry about custom cakes"
            required
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
          />

          <h3>Message</h3>
          <textarea
            placeholder="Please provide details about your request here..."
            rows="4"
            required
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          ></textarea>

          <br /> <br />
          <button type="submit" className="submit">
            Submit Inquiry
          </button>
        </form>
      </div>
      <br />
      <br />
      <br />

      {/* --- Bakery Details --- */}
      <div className="form2">
        <h2>Bakery Details</h2> <hr></hr>
        <p>Find us, call us, or send us an email.</p>

        <div className="detail-item">
          <h3>
            <MapPin className="icon" /> Our Location
          </h3>
          <p>123 Sweet Street, Baker's Town, BT 56789</p>
        </div>

        <div className="detail-item">
          <h3>
            <Phone className="icon" /> Phone Number
          </h3>
          <p>+1 (555) 123-4567</p>
        </div>

        <div className="detail-item">
          <h3>
            <Mail className="icon" /> Email Address
          </h3>
          <p>hello@sweetdelights.com</p>
        </div>

        <div className="detail-item">
          <h3>
            <Clock className="icon" /> Operating Hours
          </h3>
          <p>Mon-Sat: 9:00 AM - 6:00 PM</p>
          <p>Sunday: Closed</p>
        </div>
      </div>
     
    </div>
    <Footer />
    </div>
    
  );
}

export default Contact;
