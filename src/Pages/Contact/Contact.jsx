import React, { useRef } from "react";
import emailjs from "emailjs-com";
import "./Contact.css";

const Contact = () => {
  const form = useRef();

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm(
        "service_yi3bhtm",
        "template_3gr4wwh",
        form.current,
        "BrmQubfkiwa5TLlIa"
      )
      .then(
        (result) => {
          console.log(result.text);
          alert("✅ Message Sent Successfully!");
          form.current.reset();
        },
        (error) => {
          console.log(error.text);
          alert(
            "❌ Failed to Send Message. Please try again! Because API key not in public . So Connect to Whatsapp"
          );
        }
      );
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
          <form
            id="Contact_Left_Home_container"
            ref={form}
            onSubmit={sendEmail}
          >
            <div className="Contact_Input">
              <input
                type="text"
                name="from_name"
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
                pattern="\d{6}"
                required
              />
            </div>
            <div className="Contact_Input">
              <input
                type="number"
                name="phone"
                placeholder="Contact Phone"
                maxLength={10}
                pattern="\d{10}"
                required
              />
            </div>
            <div className="Contact_Input">
              <input
                type="email"
                name="from_email"
                placeholder="E-Mail"
                required
              />
            </div>
            <div className="Contact_Input">
              <textarea
                name="message"
                placeholder="Let's talk about your idea"
              />
            </div>

            <button type="submit" className="contact_btn">
              Submit
            </button>
          </form>

          <div id="Contact_info">
            <div className="contact_Info_box">
              <i class="fa-brands fa-whatsapp"></i>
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
