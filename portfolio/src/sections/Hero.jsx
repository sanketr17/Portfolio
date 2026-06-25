import profile from "../assets/images/profile.png";
import { FaArrowRight, FaDownload } from "react-icons/fa";

function Hero()
{
    return (
        <section id="home" className="hero">

            <div className="hero-glow glow-one"></div>
            <div className="hero-glow glow-two"></div>

            <div className="container hero-container">

                <div className="hero-content">

                    <p className="hero-greeting">
                        👋 Hello, I'm
                    </p>

                    <h1>
                        Sanket <span>Rathod</span>
                    </h1>

                    <h2>
                        Full Stack Developer
                    </h2>

                    <p className="hero-description">

                        Passionate about building modern,
                        responsive and scalable web applications
                        using React, Node.js, Express and AI.
                        I enjoy transforming ideas into
                        real-world digital experiences.

                    </p>

                    <div className="hero-buttons">

                        <a href="#projects" className="btn">

                            View Projects
                            <FaArrowRight />

                        </a>

                        <a
                            href="/Sanket_Rathod_Resume.pdf"
                            download
                            className="btn btn-outline"
                        >

                            <FaDownload />

                            Resume

                        </a>

                    </div>

                </div>

                <div className="hero-image">

                    <div className="image-card">

                        <img
                            src={profile}
                            alt="Sanket Rathod"
                        />

                        <div className="experience-card">

                            <h3>10+</h3>

                            <p>Projects</p>

                        </div>

                        <div className="hero-skill-card">

                            React ⚛

                        </div>

                    </div>

                </div>

            </div>

        </section>
    );
}

export default Hero;