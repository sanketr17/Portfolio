import projects from "../data/projects";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

function Projects()
{
    return (

        <section id="projects" className="projects">

            <div className="container">

                <h2 className="section-title">
                    Featured Projects
                </h2>

                <p className="section-subtitle">
                    Some of my recent work and personal projects.
                </p>

                <div className="projects-wrapper">

                    {
                        projects.map((project) => (

                            <div className="project-card" key={project.id}>

                                <div className="project-image">

                                    <img
                                        src={project.image}
                                        alt={project.title}
                                    />

                                </div>

                                <div className="project-content">

                                    <h3>{project.title}</h3>

                                    <h4>{project.subtitle}</h4>

                                    <p>{project.description}</p>

                                    <div className="tech-stack">

                                        {
                                            project.technologies.map((tech, index) => (

                                                <span key={index}>
                                                    {tech}
                                                </span>

                                            ))
                                        }

                                    </div>

                                    <div className="project-buttons">

                                        <a
                                            href={project.live}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="btn"
                                        >

                                            Live Demo

                                            <FaExternalLinkAlt />

                                        </a>

                                        <a
                                            href={project.github}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="btn btn-outline"
                                        >

                                            GitHub

                                            <FaGithub />

                                        </a>

                                    </div>

                                </div>

                            </div>

                        ))
                    }

                </div>

            </div>

        </section>

    );
}

export default Projects;