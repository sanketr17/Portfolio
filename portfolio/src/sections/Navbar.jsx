import { useEffect, useState } from "react";

function Navbar()
{
    const [activeSection, setActiveSection] = useState("home");

    useEffect(() =>
    {
        const sections = document.querySelectorAll("section");

        const observer = new IntersectionObserver(

            (entries) =>
            {
                entries.forEach((entry) =>
                {
                    if (entry.isIntersecting)
                    {
                        setActiveSection(entry.target.id);
                    }
                });
            },

            {
                threshold: 0.5,
            }

        );

        sections.forEach((section) =>
        {
            observer.observe(section);
        });

        return () =>
        {
            sections.forEach((section) =>
            {
                observer.unobserve(section);
            });
        };

    }, []);

    return (

        <header className="navbar">

            <div className="container nav-container">

                <div className="logo">
                    <span>SR</span>
                </div>

                <nav>

                    <ul className="nav-links">

                        <li>
                            <a
                                href="#home"
                                className={activeSection === "home" ? "active" : ""}
                            >
                                Home
                            </a>
                        </li>

                        <li>
                            <a
                                href="#about"
                                className={activeSection === "about" ? "active" : ""}
                            >
                                About
                            </a>
                        </li>

                        <li>
                            <a
                                href="#skills"
                                className={activeSection === "skills" ? "active" : ""}
                            >
                                Skills
                            </a>
                        </li>

                        <li>
                            <a
                                href="#projects"
                                className={activeSection === "projects" ? "active" : ""}
                            >
                                Projects
                            </a>
                        </li>

                        <li>
                            <a
                                href="#contact"
                                className={activeSection === "contact" ? "active" : ""}
                            >
                                Contact
                            </a>
                        </li>

                    </ul>

                </nav>

                <a
                    href="/Sanket_Rathod_Resume.pdf"
                    className="btn"
                    download
                >
                    Resume
                </a>

            </div>

        </header>

    );
}

export default Navbar;