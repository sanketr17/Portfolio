import skills from "../data/skills";

function Skills()
{
    return (

        <section id="skills" className="skills">

            <div className="container">

                <h2 className="section-title">

                    Skills

                </h2>

                <p className="section-subtitle">

                    Technologies and tools I use to build
                    modern web applications.

                </p>

                <div className="skills-wrapper">

                    {
                        skills.map((category,index)=>

                            <div
                                key={index}
                                className="skill-category"
                            >

                                <h3>

                                    {category.title}

                                </h3>

                                <div className="skill-grid">

                                    {

                                        category.items.map((skill,index)=>

                                            <div
                                                key={index}
                                                className="skill-card"
                                            >

                                                <skill.icon className="skill-icon"/>

                                                <span>

                                                    {skill.name}

                                                </span>

                                            </div>

                                        )

                                    }

                                </div>

                            </div>

                        )
                    }

                </div>

            </div>

        </section>

    );

}

export default Skills;