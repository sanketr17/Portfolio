import {
    FaEnvelope,
    FaPhoneAlt,
    FaMapMarkerAlt,
    FaGithub,
    FaLinkedin
} from "react-icons/fa";

function Contact()
{
    return (

        <section id="contact" className="contact">

            <div className="container">

                <h2 className="section-title">
                    Get In Touch
                </h2>

                <p className="section-subtitle">
                    Have a project or opportunity? Let's connect.
                </p>

                <div className="contact-wrapper">

                    <div className="contact-info">

                        <div className="contact-item">
                            <FaEnvelope />
                            <span>sanketr980@gmail.com</span>
                        </div>

                        <div className="contact-item">
                            <FaPhoneAlt />
                            <span>+91 7498686767</span>
                        </div>

                        <div className="contact-item">
                            <FaMapMarkerAlt />
                            <span>Maharashtra, India</span>
                        </div>

                       <div className="social-icons">

                            <a
                                href="https://github.com/sanketr17"
                                target="_blank"
                                rel="noreferrer"
                            >
                            <FaGithub />
                            </a>

                            <a
                            href="https://www.linkedin.com/in/sanket-rathod-652257416/"
                            target="_blank"
                            rel="noreferrer"
                            >
                            <FaLinkedin />
                            </a>

                        </div>

                    </div>

                    <form className="contact-form">

                        <input
                            type="text"
                            placeholder="Your Name"
                        />

                        <input
                            type="email"
                            placeholder="Your Email"
                        />

                        <textarea
                            rows="6"
                            placeholder="Your Message"
                        ></textarea>

                        <button className="btn">
                            Send Message
                        </button>

                    </form>

                </div>

            </div>

        </section>

    );

}

export default Contact;