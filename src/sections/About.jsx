import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Code2, Cloud, GraduationCap } from "lucide-react";
import P from "../assets/p.jpeg";
import Jay from "../assets/Jay.jpeg";
import ParticlesBackground from "../components/ParticlesBackground";
import { FcAndroidOs } from "react-icons/fc";

const roles = [
    { icon: GraduationCap, title: "CSE", desc: "Aspiring Software Engineer with Strong Computer Science Fundamentals" },
    { icon: Code2, title: "Full Stack Developer", desc: "Building scalable web apps with React, Node.js, Express & MongoDB/MySQL" },
    { icon: FcAndroidOs, title: "Android Developer", desc: "Crafting intuitive, pixel-perfect interfaces with Android Studio, Kotlin & Jetpack Compose" },
    { icon: Cloud, title: "Cloud Engineer", desc: "Deploying & managing infrastructure on AWS, Docker, Kubernetes" },
];

const About = () => {
    const sectionRef = useRef(null);
    const inView = useInView(sectionRef, { once: true, margin: "-100px" });

    const glows = [
        "-top-10 -left-10 w-[360px] h-[360px] opacity-20 blur-[120px]",
        "bottom-0 right-10 w-[420px] h-[420px] opacity-15 blur-[140px] delay-300",
        "top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[220px] h-[220px] opacity-10 blur-[100px]"
    ];

    return (
        <section
            id="about"
            ref={sectionRef}
            className="min-h-screen relative bg-black text-white overflow-hidden flex items-start pt-2"
        >

            <ParticlesBackground />

            <div className="absolute inset-0 pointer-events-none">
                {glows.map((g, i) => (
                    <div
                        key={i}
                        className={`absolute rounded-full bg-gradient-to-r from-[#302b63] via-[#00bf8f] to-[#1cd8d2] animate-pulse ${g}`}
                    />
                ))}
            </div>


            <div className="relative z-10 container px-6 scale-[0.90] origin-top">


                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                    className="mb-10"
                >
                    <p className="font-mono text-primary text-sm tracking-widest uppercase mb-2">
                        // About Me
                    </p>
                    <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
                        Who <span className="bg-gradient-to-r from-[#00bf8f] to-[#1cd8d2] bg-clip-text text-transparent">Am I?</span>
                    </h2>
                </motion.div>


                <div className="grid lg:grid-cols-12 gap-0 lg:gap-0 items-center">


                    <motion.div
                        className="lg:col-span-5"
                        initial={{ opacity: 0, x: -40 }}
                        animate={inView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.7, delay: 0.2 }}
                    >
                        <div className="relative group max-w-[320px] p-[2px] rounded-2xl cursor-pointer">
                            <div className="absolute inset-0 rounded-2xl gradient opacity-20 blur-sm transition-opacity duration-500 group-hover:opacity-50"></div>
                            <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-[#00bf8f] to-[#1cd8d2] opacity-0 group-hover:opacity-80 blur-xl transition-all duration-700 -z-10"></div>
                            <div className="relative rounded-2xl overflow-hidden bg-card border border-border transition-transform duration-500 group-hover:-translate-y-2">
                                <img
                                    src={Jay}
                                    alt="Profile"
                                    className="w-full aspect-[4/5] object-cover transition-transform duration-700 group-hover:scale-110"
                                />
                            </div>

                        </div>
                    </motion.div>

                    <motion.div
                        className="lg:col-span-7 space-y-5 text-center max-w-[800px] mx-auto lg:mx-0"
                        initial={{ opacity: 0, x: 40 }}
                        animate={inView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.7, delay: 0.3 }}
                    >
                        <p className="text-lg md:text-xl leading-relaxed">
                            Hi! I'm a third-year developer passionate about building scalable and impactful digital products. As a Full Stack Developer and Cloud enthusiast, I enjoy turning complex problems into clean, efficient, and user-friendly solutions.
                        </p>
                        <p className="text-gray-400 leading-relaxed">
                            From developing responsive front-end interfaces to designing robust backend systems and deploying them on cloud platforms, I work across the entire stack. My focus is on writing clean code, building optimized systems, and creating seamless user experiences.
                        </p>
                        <p className="text-gray-400 leading-relaxed">
                            I'm continuously exploring modern technologies, improving my problem-solving skills in DSA, and working on real-world projects that combine development with cloud infrastructure. My goal is to build high-performance applications that are both reliable and scalable.
                        </p>
                    </motion.div>
                </div>

                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
                    {roles.map(({ icon: Icon, title, desc }, i) => (
                        <motion.div
                            key={title}
                            initial={{ opacity: 0, y: 30 }}
                            animate={inView ? { opacity: 1, y: 0 } : {}}
                            transition={{ delay: 0.5 + i * 0.12, duration: 0.5 }}
                            whileHover={{ scale: 1.05, y: -8 }}
                            className="group relative rounded-2xl p-[1px] cursor-pointer"
                        >
                            <div className="absolute inset-0 rounded-2xl gradient opacity-20 blur-sm transition-opacity duration-500 group-hover:opacity-50"></div>
                            <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-[#00bf8f] to-[#1cd8d2] opacity-0 group-hover:opacity-60 blur-xl transition-all duration-700 -z-10"></div>
                            <div className="relative bg-black/40 backdrop-blur-md border border-white/10 group-hover:border-[#00bf8f]/50 rounded-2xl p-6 text-center transition-all duration-500 h-full flex flex-col items-center">
                                <div className="relative z-10">
                                    <div className="w-12 h-12 rounded-xl bg-primary/10 group-hover:bg-primary/20 flex items-center justify-center mb-4 mx-auto group-hover:scale-110 transition-all duration-300">
                                        <Icon className="w-8 h-8 text-primary group-hover:text-[#1cd8d2] transition-colors duration-300" />
                                    </div>
                                    <h3 className="text-2xl font-bold mb-2 text-white group-hover:text-[#1cd8d2] group-hover:drop-shadow-[0_0_8px_rgba(0,191,143,0.6)] transition-all duration-300">
                                        {title}
                                    </h3>
                                    <p className="text-sm text-gray-400 group-hover:text-gray-200 transition-colors duration-300">
                                        {desc}
                                    </p>

                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default About;