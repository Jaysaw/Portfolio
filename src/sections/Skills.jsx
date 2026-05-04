import React from 'react'
import { SiPython, SiJavascript, SiKubernetes, SiTailwindcss, SiMysql, SiMongodb, SiIntellijidea, SiCanva, SiPostman, SiTypescript } from "react-icons/si";
import { FaJava, FaAws, FaReact, FaNodeJs, FaBootstrap, FaGitAlt, FaWindows, FaUbuntu, FaFigma, } from "react-icons/fa";
import { TbBrandCpp } from "react-icons/tb";
import { GrDocker, GrGenai, GrVmware } from "react-icons/gr";
import { TiHtml5 } from "react-icons/ti";
import { IoLogoCss3 } from "react-icons/io";
import { FcLinux } from "react-icons/fc";
import { VscVscode } from "react-icons/vsc";
import { motion } from "framer-motion";
import { useRef, useEffect } from "react";
import { useMotionValue } from "framer-motion";
import ParticlesBackground from '../components/ParticlesBackground';
import { FcAndroidOs } from "react-icons/fc";


const Skills = () => {

    const skills = [
        { icon: <FaJava />, name: "Java" },
        { icon: <TbBrandCpp />, name: "C++" },
        { icon: <SiPython />, name: "Python" },
        { icon: <SiJavascript />, name: "JavaScript" },
        { icon: <FaAws />, name: "AWS" },
        { icon: <GrDocker />, name: "Docker" },
        { icon: <SiKubernetes />, name: "Kubernetes" },
        { icon: <TiHtml5 />, name: "HTML" },
        { icon: <IoLogoCss3 />, name: "CSS" },
        { icon: <FaReact />, name: "React.js" },
        { icon: <FaNodeJs />, name: "Node.js" },
        { icon: <FaBootstrap />, name: "Bootstrap" },
        { icon: <SiTailwindcss />, name: "Tailwind CSS" },
        { icon: <SiMysql />, name: "MySQL" },
        { icon: <SiMongodb />, name: "MongoDB" },
        { icon: <FaGitAlt />, name: "Git" },
        { icon: <FaWindows />, name: "Windows" },
        { icon: <FaUbuntu />, name: "Ubuntu" },
        { icon: <FcLinux />, name: "Linux" },
        { icon: <VscVscode />, name: "VsCode" },
        { icon: <SiIntellijidea />, name: "IntelliJIdea" },
        { icon: <GrVmware />, name: "VmWare" },
        { icon: <FaFigma />, name: "Figma" },
        { icon: <SiCanva />, name: "Canva" },
        { icon: <GrGenai />, name: "GenAI" },
        { icon: <SiPostman />, name: "Postman" },
        { icon: <SiTypescript />, name: "TypeScript" },
        { icon: <FcAndroidOs />, name: "Android" }
    ];

    const repeated = [...skills, ...skills];

    const [dir, setDir] = React.useState(-1);
    const [active, setActive] = React.useState(false);
    const sectionRef = useRef(null);
    const trackRef = useRef(null);
    const touchY = useRef(null);
    const x = useMotionValue(0);

    useEffect(() => {
        const el = sectionRef.current;
        if (!el) return;
        const io = new IntersectionObserver((
            [entry]) => {
            setActive(entry.isIntersecting && entry.intersectionRatio >= 0.1);
        }, { threshold: [0.1] }
        )
        io.observe(el);
        return () => io.disconnect();
    }, [])

    useEffect(() => {
        if (!active) return;

        const onWheel = (e) => setDir(e.deltaY > 0 ? -1 : 1);
        const onTouchStart = (e) => (touchY.current = e.touches[0].clientY);
        const onTouchMove = (e) => {
            if (touchY.current == null) return;
            const delta = e.touches[0].clientY - touchY.current;
            setDir(delta > 0 ? 1 : -1);
            touchY.current = e.touches[0].clientY;
        };
        window.addEventListener("wheel", onWheel, { Passive: true });
        window.addEventListener("touchstart", onTouchStart, { passive: true });
        window.addEventListener("touchmove", onTouchMove, { passive: true });

        return () => {
            window.removeEventListener("wheel", onWheel);
            window.removeEventListener("touchstart", onTouchStart);
            window.removeEventListener("touchmove", onTouchMove);
        }
    }, [active]);

    useEffect(() => {
        let id;
        let last = performance.now();
        const speed = 80;

        const tick = (now) => {
            const dt = (now - last) / 1000;
            last = now;
            let next = x.get() + speed * dir * dt;
            const loop = trackRef.current?.scrollWidth / 2 || 0;

            if (loop) {
                if (next <= -loop) next += loop;
                if (next >= 0) next -= loop;
            }
            x.set(next);
            id = requestAnimationFrame(tick);
        }
        id = requestAnimationFrame(tick);
        return () => cancelAnimationFrame(id);
    }, [dir, x]);

    return (
        <section id="skills" ref={sectionRef} className="h-1/2 w-full pb-8 flex flex-col items-center justify-center relative bg-black text-white overflow-hidden">
            <ParticlesBackground />
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-1/4 left-0 w-[300px] rounded-full bg-gradient-to-r from-[#302b63] via-[#00bf8f] to-[#1cd8d2] opacity-20 blur-[120px] animate-pulse delay-500" />
                <div className="absolute bottom-1/4 right-0 w-[300px] rounded-full bg-gradient-to-r from-[#302b63] via-[#00bf8f] to-[#1cd8d2] opacity-20 blur-[120px] animate-pulse delay-500" />
            </div>

            <motion.h2 className="text-4xl mt-5 sm:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-[#1cd8d2] to-[#00bf8f] via-[#302b63] z-10"
                initial={{ opacity: 0, y: -30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}>
                My Skills
            </motion.h2>
            <motion.p className="mt-2 mb-8 text-white/90 text-base sm:text-lg z-10"
                initial={{ opacity: 0, y: -10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}>
                Modern Applications | Modern Technologies
            </motion.p>

            <div className="relative w-full overflow-hidden">
                <motion.div ref={trackRef} className="flex gap-10 text-6xl text-[#1cd8d2]" style={{ x, whiteSpace: "nowrap", willChange: "transform" }}>
                    {repeated.map((s, i) => (
                        <div key={i} className="flex flex-col items-center gap-2 min-w-[120px]"
                            aria-label={s.name}
                            title={s.name}>
                            <span className="hover:scale-125 transition-transform duration-300">
                                {s.icon}
                            </span>
                            <p className="text-sm">
                                {s.name}
                            </p>
                        </div>
                    ))}

                </motion.div>

            </div>
        </section>
    )
}


export default Skills;


