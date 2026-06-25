import {
    FaReact,
    FaHtml5,
    FaCss3Alt,
    FaJs,
    FaJava,
    FaGithub,
} from "react-icons/fa";

import {
    SiNodedotjs,
    SiExpress,
    SiSupabase,
    SiMongodb,
    SiPostman,
    SiPython,
} from "react-icons/si";

import { VscVscode } from "react-icons/vsc";

const skills = [
    {
        title: "Frontend",
        items: [
            { name: "React", icon: FaReact },
            { name: "JavaScript", icon: FaJs },
            { name: "HTML5", icon: FaHtml5 },
            { name: "CSS3", icon: FaCss3Alt },
        ],
    },

    {
        title: "Backend",
        items: [
            { name: "Node.js", icon: SiNodedotjs },
            { name: "Express.js", icon: SiExpress },
        ],
    },

    {
        title: "Database",
        items: [
            { name: "Supabase", icon: SiSupabase },
            { name: "MongoDB", icon: SiMongodb },
        ],
    },

    {
        title: "Languages",
        items: [
            { name: "Java", icon: FaJava },
            { name: "Python", icon: SiPython },
        ],
    },

    {
        title: "Tools",
        items: [
            { name: "GitHub", icon: FaGithub },
            { name: "VS Code", icon: VscVscode },
            { name: "Postman", icon: SiPostman },
        ],
    },
];

export default skills;