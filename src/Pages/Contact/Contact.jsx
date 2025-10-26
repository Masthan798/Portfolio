import React, { useState } from "react";
import "./Contact.css";

const Contact = () => {
  const [result, setResult] = useState("");

  const onSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    formData.append("access_key", "1ae6a5df-9b07-4020-b027-a64ff464d21e");

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData,
    });

    const data = await response.json();
    if (data.success) {
      setResult("✅ Message Sent Successfully!");
      e.target.reset();
    } else {
      setResult("❌ Failed to Send Message. Please try again!");
    }
  };

  return (
    <div id="Contact_Page_Section" className="fade-up">
      <div id="Contact_Page_Container">
        <div id="Contact_Left_Page_Container">
          <div id="Contact_Left_Top_Text">
            <p>Get in Touch</p>
            <p>
              I’m always open to discussing new projects, creative ideas, or
              opportunities to be part of your vision.
            </p>
          </div>

          <form id="Contact_Left_Home_container" onSubmit={onSubmit}>
            <div className="Contact_Input">
              <input
                type="text"
                name="name"
                placeholder="Contact Name"
                required
              />
            </div>
            <div className="Contact_Input">
              <input type="text" name="street" placeholder="Street" required />
            </div>
            <div className="Contact_Input_row">
              <input type="text" name="city" placeholder="City" />
              <input
                type="number"
                name="postcode"
                placeholder="Postcode"
                maxLength={6}
                required
              />
            </div>
            <div className="Contact_Input">
              <input
                type="number"
                name="phone"
                placeholder="Contact Phone"
                maxLength={10}
                required
              />
            </div>
            <div className="Contact_Input">
              <input
                type="email"
                name="email"
                placeholder="E-Mail"
                required
              />
            </div>
            <div className="Contact_Input">
              <textarea
                name="message"
                placeholder="Let's talk about your idea"
                required
              />
            </div>

            <button type="submit" className="contact_btn">
              Submit
            </button>
            <p className="form_result">{result}</p>
          </form>

          <div id="Contact_info">
            <div className="contact_Info_box">
              <i className="fa-solid fa-phone-volume"></i>
              <p>7981155096</p>
            </div>
            <div className="contact_Info_box">
              <i className="fa-solid fa-envelope"></i>
              <p>kvskiran1432@gmail.com</p>
            </div>
          </div>
        </div>

        <div id="Contact_Right_Page_Container">
          <iframe
            id="Contact_Map"
            src="https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d124440.04182764835!2d77.627392!3d12.9236992!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sen!2sin!4v1760527475643!5m2!1sen!2sin"
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Google Map"
          />
        </div>
      </div>
    </div>
  );
};

export default Contact;
