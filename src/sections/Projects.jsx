import {
    motion,
    useScroll,
    useTransform,
    useMotionValue,
    useSpring,
    useTransform as useTransformValue
} from "framer-motion";

import { useRef, useEffect } from "react";
import ParticlesBackground from "../components/ParticlesBackground";
import ParticlesBackground1 from "../components/ParticlesBackground1";
import { Github, ExternalLink } from "lucide-react";
import Hospital from "../assets/Hospital.jpg";
import Movie from "../assets/Movie.png";
import multi from "../assets/multi.png";
import chatbot from "../assets/chatbot.jpg";

const projects = [
    {
        title: "MediTrack - Appointment Booking System",
        description: "A user-friendly appointment booking feature that simplifies scheduling, reduces missed visits, and improves healthcare accessibility.",
        image: Hospital,
        tags: ["React.js", "Express.js", "Node.js", "MongoDB"],
        year: "2026",
        github: "https://github.com/Jaysaw/MediTrack-",
        live: "https://medi-track-swart.vercel.app/"
    },
    {
        title: "MovieHouse - Movie Ticket Booking System",
        description: "A user-friendly movie ticket booking feature that simplifies scheduling, reduces missed visits, and improves movie-going experience.",
        image: Movie,
        tags: ["React.js", "TypeScript", "MySQL"],
        year: "2025",
        github: "https://github.com/Jaysaw/MovieTicket_Project",
        live: "https://movie-ticket-project-three.vercel.app/"
    },
    {
        title: "Multi-Utility Web Application ",
        description: "A user-friendly web Application where You can perform various tasks like calculator, BMI Calculation, etc..",
        image: multi,
        tags: ["Next.js", "Tailwind.css", "JavaScript"],
        year: "2024",
        github: "https://github.com/Jaysaw/MERN-TASK",
        live: "https://mern-task-lemon.vercel.app/"
    },
    {
        title: "MindMate - AI Chatbot",
        description: "A user-friendly AI Chatbot that can answer your questions and provide you with information.",
        image: chatbot,
        tags: ["TypeScript", "Bootstrap", "React.Js", "GenAI"],
        year: "2024",
        github: "https://github.com/Jaysaw/MINDMATE_CHATBOT",
        live: "https://mindmate-ai.vercel.app/"
    },
];

const ProjectCard = ({ title, description, image, tags, github, live, year }) => {
    const ref = useRef(null);

    const x = useMotionValue(0);
    const y = useMotionValue(0);

    const mouseXSpring = useSpring(x, { stiffness: 150, damping: 20 });
    const mouseYSpring = useSpring(y, { stiffness: 150, damping: 20 });

    const rotateX = useTransformValue(mouseYSpring, [-0.5, 0.5], ["8deg", "-8deg"]);
    const rotateY = useTransformValue(mouseXSpring, [-0.5, 0.5], ["-8deg", "8deg"]);

    const handleMouseMove = (e) => {
        const rect = ref.current.getBoundingClientRect();
        x.set((e.clientX - rect.left) / rect.width - 0.5);
        y.set((e.clientY - rect.top) / rect.height - 0.5);
    };

    return (
        <motion.div
            ref={ref}
            onMouseMove={handleMouseMove}
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{ scale: 1.05 }}
            style={{ rotateX, rotateY }}
            className="relative h-[420px] overflow-hidden rounded-3xl border border-white/10 shadow-xl group hover:shadow-cyan-400"
        >

            <img
                src={image}
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition duration-700"
            />


            <div className="absolute inset-0 bg-black/50 group-hover:bg-black/70 transition duration-500" />


            <div className="absolute bottom-0 p-6 z-10 w-full">
                <h3 className="text-2xl font-bold">{title} - {year}</h3>
                <p className="text-sm opacity-70">{description}</p>
            </div>


            <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 opacity-0 group-hover:opacity-100 transition duration-500 z-20">


                <div className="flex gap-2 flex-wrap justify-center px-4">
                    {tags.map((tag) => (
                        <span
                            key={tag}
                            className="text-xs border border-cyan-400 text-cyan-300 px-3 py-1 rounded-full backdrop-blur-md"
                        >
                            {tag}
                        </span>
                    ))}
                </div>


                <div className="flex gap-4 mt-3">

                    <a
                        href={github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-3 rounded-full border border-cyan-400 hover:bg-cyan-400/20 transition"
                    >
                        <Github size={20} />
                    </a>

                    <a
                        href={live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-3 rounded-full border border-cyan-400 hover:bg-cyan-400/20 transition"
                    >
                        <ExternalLink size={20} />
                    </a>
                </div>
            </div>
        </motion.div>
    );
};


const ProjectsSection = () => {
    const sectionRef = useRef(null);

    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    useEffect(() => {
        const move = (e) => {
            mouseX.set(e.clientX / window.innerWidth - 0.5);
            mouseY.set(e.clientY / window.innerHeight - 0.5);
        };
        window.addEventListener("mousemove", move);
        return () => window.removeEventListener("mousemove", move);
    }, []);

    const smoothX = useSpring(mouseX, { stiffness: 80, damping: 20 });
    const smoothY = useSpring(mouseY, { stiffness: 80, damping: 20 });

    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ["start start", "end end"],
    });

    const lineX = useTransform(smoothX, [-0.5, 0.5], ["48%", "52%"]);
    const lineY = useTransform(smoothY, [-0.5, 0.5], [-40, 40]);

    const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

    const glow = useTransform(
        scrollYProgress,
        [0, 1],
        [
            "0 0 10px rgba(0,255,200,0.3)",
            "0 0 40px rgba(0,255,200,1)"
        ]
    );

    return (
        <section id="projects"
            ref={sectionRef}
            className="min-h-screen px-6 py-24 relative bg-black text-white overflow-hidden"
        >
            <ParticlesBackground />
            <ParticlesBackground1 />

            <h2 className="text-5xl font-bold text-center mb-20 text- bg-clip-text bg-gradient-to-r from-[#302b63] via-[#00bf8f] to-[#1cd8d2] text-transparent">
                Featured Projects
            </h2>

            <div className="relative max-w-6xl mx-auto">


                <div className="absolute left-1/2 top-0 h-full w-[2px] bg-white/10 -translate-x-1/2" />


                <motion.div
                    style={{
                        left: lineX,
                        height: lineHeight,
                        y: lineY,
                        boxShadow: glow
                    }}
                    className="absolute top-0 w-[3px] bg-gradient-to-r from-[#302b63] via-[#00bf8f] to-[#1cd8d2] -translate-x-1/2"
                />

                {projects.map((project, index) => {
                    const isLeft = index % 2 === 0;

                    return (
                        <div key={index} className="relative w-full mb-28">


                            <motion.div
                                animate={{ y: [0, -40, 0] }}
                                transition={{ duration: 6, repeat: Infinity }}
                                className={`absolute w-[500px] h-[500px] blur-3xl rounded-full pointer-events-none
                ${isLeft
                                        ? "right-0 bg-[#1cd8d2]/30"   
                                        : "left-0 bg-[#00bf8f]/30"}  // card right → glow left
                top-1/2 -translate-y-1/2`}
                            />

                            <div className="flex items-center justify-between">


                                <motion.div
                                    style={{ x: useTransform(smoothX, [-0.5, 0.5], [-80, 80]) }}
                                    className={`w-[48%] ${isLeft ? "block" : "invisible"}`}
                                >
                                    <ProjectCard {...project} />
                                </motion.div>


                                <motion.div
                                    style={{ left: lineX, y: lineY }}
                                    className="absolute -translate-x-1/2"
                                >
                                    <motion.div
                                        animate={{
                                            scale: [1, 1.5, 1],
                                            opacity: [1, 0.6, 1]
                                        }}
                                        transition={{
                                            repeat: Infinity,
                                            duration: 2
                                        }}
                                        className="w-5 h-5 bg-cyan-400 rounded-full border-4 border-black shadow-[0_0_25px_#00ffcc]"
                                    />
                                </motion.div>


                                <motion.div
                                    style={{ x: useTransform(smoothX, [-0.5, 0.5], [80, -80]) }}
                                    className={`w-[48%] ${!isLeft ? "block" : "invisible"}`}
                                >
                                    <ProjectCard {...project} />
                                </motion.div>

                            </div>
                        </div>
                    );
                })}
            </div>
        </section>
    );
};

export default ProjectsSection;