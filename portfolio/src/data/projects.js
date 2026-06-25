import justiceiq from "../assets/images/justiceiq.png";
import devsync from "../assets/images/devsync.png";

const projects = [
    {
        id: 1,
        title: "JusticeIQ",
        subtitle: "AI Powered Legal Assistant",

        image: justiceiq,

        description:
            "JusticeIQ is an AI-powered legal platform that helps users analyze legal documents, understand legal concepts and simplify legal assistance through a modern interface.",

        technologies: [
            "React",
            "Node.js",
            "Express",
            "Supabase"
        ],

        github: "https://github.com/sanketr17",

        live: "#"
    },

    {
        id: 2,
        title: "DevSync AI",
        subtitle: "AI Developer Collaboration Platform",

        image: devsync,

        description:
            "A collaborative AI platform where developers can manage projects, review code and streamline software development workflows.",

        technologies: [
            "React",
            "Node.js",
            "Express",
            "AI"
        ],

        github: "https://github.com/sanketr17",

        live: "#"
    }
];

export default projects;