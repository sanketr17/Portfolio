import certificate from "../assets/images/certificates/ey-microsoft-ai-skills-passport.png";
import { FaExternalLinkAlt } from "react-icons/fa";

function Certificates()
{
    return (

        <section id="certificates" className="certificates">

            <div className="container">

                <h2 className="section-title">
                    Featured Certification
                </h2>

                <p className="section-subtitle">
                    Professional certification showcasing my AI and technology skills.
                </p>

                <div className="certificate-card">

                    <div className="certificate-image">

                        <img
                            src={certificate}
                            alt="AI Skills Passport Certificate"
                        />

                    </div>

                    <div className="certificate-content">

                        <h3>AI Skills Passport</h3>

                        <h4>EY × Microsoft</h4>

                        <p>

                            Successfully completed the AI Skills Passport program
                            offered by EY and Microsoft, gaining practical
                            knowledge of Artificial Intelligence, business
                            applications and employability skills.

                        </p>

                        <a
                            href={certificate}
                            target="_blank"
                            rel="noreferrer"
                            className="btn"
                        >

                            View Certificate

                            <FaExternalLinkAlt />

                        </a>

                    </div>

                </div>

            </div>

        </section>

    );

}

export default Certificates;