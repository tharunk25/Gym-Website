import React from "react";
import "./Contact.css"

function Contact() {
    return (
        <section className="contact-section" id="contact">
            <div className="contact-overlay">
                <h2>Contact <span>IronFitElite</span></h2>
                <p>Have any Questions or wanna join gym? Let's get in touch!</p>
                <form className="contact-form">
                    <div className="input-group">
                        <input type="text" placeholder="Your Name" required />
                        <input type="eamil" placeholder="Your Email" required />
                    </div>

                    <textarea placeholder="Your Message" required></textarea>
                    <button type="submit" className="contact-btn">Send message</button>
                </form>
            </div>
        </section>
    );
}

export default Contact;