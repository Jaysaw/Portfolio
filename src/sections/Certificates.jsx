import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useMotionValue, useSpring } from "framer-motion";
import { ExternalLink, Star, Eye } from "lucide-react";
import ParticlesBackground from '../components/ParticlesBackground';
import { Crown } from "lucide-react";

const PremiumCard = ({ cert, setOpenId }) => {
    // 3D tilt effect
    const x = useMotionValue(0);
    const y = useMotionValue(0);

    const rotateX = useSpring(y, { stiffness: 200, damping: 20 });
    const rotateY = useSpring(x, { stiffness: 200, damping: 20 });

    const handleMouseMove = (e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width - 0.5;
        const py = (e.clientY - rect.top) / rect.height - 0.5;

        x.set(px * 20);
        y.set(-py * 20);
    };

    const reset = () => {
        x.set(0);
        y.set(0);
    };

    return (
        <motion.div
            onMouseMove={handleMouseMove}
            onMouseLeave={reset}
            whileHover={{ scale: 1.05 }}
            style={{
                rotateX,
                rotateY,
                transformStyle: "preserve-3d",
            }}
            className="relative w-[320px] h-[220px] rounded-2xl p-[1px] cursor-pointer group shrink-0"
            onClick={() => setOpenId(cert.id)}
        >
            {/* Glow Border */}
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-[#1cd8d2] via-[#614385] to-[#516395] opacity-40 blur-md group-hover:opacity-100 transition duration-500" />

            {/* Glass Card */}
            <div className="relative h-full rounded-2xl bg-black/50 backdrop-blur-xl border border-white/10 p-6 flex flex-col justify-between overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-[#1cd8d2]/20 to-transparent rounded-bl-full -z-10" />

                <div>
                    <div className="flex justify-between items-center mb-3">
                        <span className="text-xs font-semibold tracking-wider uppercase text-[#1cd8d2] bg-[#1cd8d2]/10 px-3 py-1 rounded-full">{cert.category}</span>
                        {cert.isTop && <Star size={16} className="text-yellow-400 drop-shadow-[0_0_8px_rgba(250,204,21,0.8)]" />}
                    </div>

                    <h3 className="font-bold text-lg leading-snug text-white group-hover:text-[#1cd8d2] transition-colors duration-300">
                        {cert.title}
                    </h3>
                </div>

                <div className="flex justify-between items-end text-sm opacity-80 mt-4">
                    <span className="font-medium text-gray-300">{cert.organization}</span>
                    <span className="flex items-center gap-1.5 text-[#1cd8d2] font-semibold bg-[#1cd8d2]/10 px-2 py-1 rounded-lg group-hover:bg-[#1cd8d2]/20 transition-colors">
                        <Eye size={14} /> View
                    </span>
                </div>
            </div>
        </motion.div>
    );
};

/* -------------------- MAIN -------------------- */
const AdvancedCertificates = () => {
    const CERTS = [
        { id: 1, title: "Privacy And Security in Social Media", organization: "NPTEL", category: "Tech", description: "Comprehensive study on privacy and security mechanisms in modern social media platforms.", link: "https://drive.google.com/file/d/1vPDOWas3RkF6lefV5okhHJVqsK2ffMAA/view?usp=sharing", isTop: true },
        { id: 2, title: "Trinetra", organization: "LPU", category: "Tech", description: "Participated in a 20-hour hackathon Trinetra, developing innovative solutions under tight deadlines. Gained hands-on experience in teamwork, problem-solving, and rapid prototyping.", link: "https://drive.google.com/file/d/1AAzgEhFGpzuXHq_6ycKQssPEA5ykPh-O/view?usp=sharing", isTop: true },
        { id: 3, title: "ChatGpt-4 Prompt Engineering", organization: "Infosys", category: "AI", description: "Learned to use AI to solve problems and automate tasks.", link: "https://drive.google.com/file/d/1E72zunESKRnEZymlPVeixzHMRBiu5CfX/view?usp=sharing", isTop: true },
        { id: 4, title: "Code-A-Haunt-2.0", organization: "LPU", category: "Coding - Problem Solving", description: "In-depth understanding of algorithms, data structures, and problem-solving strategies.", link: "https://drive.google.com/file/d/1tmP5nznPqaYnyGQXePQCrRzvgvLEZSE0/view?usp=sharing", isTop: true },
        { id: 5, title: "CPP with OOPS", organization: "Cipher School", category: "Coding", description: "Completed C++ training with OOP concepts from Cipher Schools, building a strong foundation in object-oriented programming.", link: "https://drive.google.com/file/d/1tmP5nznPqaYnyGQXePQCrRzvgvLEZSE0/view?usp=sharing", isTop: true },
        { id: 6, title: "Java", organization: "HackerRank", category: "Coding", description: "Completed Java Basic concepts from HackerRank, building a strong foundation in java programming.", link: "https://drive.google.com/file/d/1wpgap43MkematIWx0Mru5Bckqo2IoD3r/view?usp=sharing", isTop: true },
    ];

    const repeatedCerts = [...CERTS, ...CERTS, ...CERTS, ...CERTS];

    const [openId, setOpenId] = useState(null);
    const [isHovered, setIsHovered] = useState(false);

    const trackRef = useRef(null);
    const x = useMotionValue(0);

    const [active, setActive] = useState(false);
    const sectionRef = useRef(null);

    useEffect(() => {
        const el = sectionRef.current;
        if (!el) return;
        const io = new IntersectionObserver((
            [entry]) => {
            setActive(entry.isIntersecting);
        }, { threshold: [0.1] }
        );
        io.observe(el);
        return () => io.disconnect();
    }, []);

    useEffect(() => {
        let id;
        let last = performance.now();
        const speed = 40; // pixels per second

        const tick = (now) => {
            const dt = (now - last) / 1000;
            last = now;

            if (!isHovered && openId === null && active) {
                let next = x.get() - speed * dt;

                // Track width
                const trackWidth = trackRef.current?.scrollWidth;
                if (trackWidth) {
                    const singleSetWidth = trackWidth / 4;
                    if (next <= -singleSetWidth) {
                        next += singleSetWidth;
                    }
                }

                x.set(next);
            }
            id = requestAnimationFrame(tick);
        };
        id = requestAnimationFrame(tick);
        return () => cancelAnimationFrame(id);
    }, [x, isHovered, openId, active]);

    const activeCert = CERTS.find(c => c.id === openId);

    return (
        <section id="certificates" ref={sectionRef} className="relative w-full pb-20 pt-10 flex flex-col items-center justify-center bg-black text-white overflow-hidden">
            <ParticlesBackground />

            <div className="absolute inset-0 pointer-events-none z-0">
                <div className="absolute top-1/4 left-0 w-[300px] h-[300px] rounded-full bg-gradient-to-r from-[#302b63] via-[#00bf8f] to-[#1cd8d2] opacity-20 blur-[120px] animate-pulse delay-500" />
                <div className="absolute bottom-1/4 right-0 w-[300px] h-[300px] rounded-full bg-gradient-to-r from-[#302b63] via-[#00bf8f] to-[#1cd8d2] opacity-20 blur-[120px] animate-pulse delay-500" />
            </div>

            <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full border border-white/10 bg-white/5 mb-6">
                <Crown size={14} className="text-purple-400" />
                <span className="text-xs text-purple-400 uppercase ">
                    Certificates and Certifications
                </span>
            </div>




            <motion.h2
                className="text-4xl sm:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-[#1cd8d2] to-[#00bf8f] via-[#302b63] z-10 mb-4"
                initial={{ opacity: 0, y: -30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                viewport={{ once: true }}
            >
                My Certificates
            </motion.h2>

            <motion.p className="mb-12 text-white/80 text-base sm:text-lg z-10"
                initial={{ opacity: 0, y: -10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                viewport={{ once: true }}
            >
                Continuous Learning | Global Achievements
            </motion.p>

            {/* Infinite Slider Carousel */}
            <div className="relative w-full overflow-hidden z-10 py-10"
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}>

                {/* Left/Right fading edges */}
                <div className="absolute left-0 top-0 bottom-0 w-16 sm:w-32 bg-gradient-to-r from-black to-transparent z-20 pointer-events-none" />
                <div className="absolute right-0 top-0 bottom-0 w-16 sm:w-32 bg-gradient-to-l from-black to-transparent z-20 pointer-events-none" />

                <motion.div
                    ref={trackRef}
                    className="flex gap-8 px-8"
                    style={{ x, width: "max-content", willChange: "transform" }}
                >
                    {repeatedCerts.map((cert, i) => (
                        <PremiumCard key={i} cert={cert} setOpenId={setOpenId} />
                    ))}
                </motion.div>
            </div>

            {/* MODAL */}
            <AnimatePresence>
                {openId !== null && activeCert && (
                    <motion.div
                        className="fixed inset-0 bg-black/80 backdrop-blur-md flex items-center justify-center z-50 p-4"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setOpenId(null)}
                    >
                        <motion.div
                            className="relative bg-[#111] rounded-3xl p-8 w-full max-w-[500px] border border-white/10 overflow-hidden shadow-2xl shadow-[#1cd8d2]/20"
                            initial={{ scale: 0.8, opacity: 0, y: 50 }}
                            animate={{ scale: 1, opacity: 1, y: 0 }}
                            exit={{ scale: 0.8, opacity: 0, y: 50 }}
                            transition={{ type: "spring", damping: 25, stiffness: 300 }}
                            onClick={(e) => e.stopPropagation()}
                        >
                            {/* Decorative glowing orb inside modal */}
                            <div className="absolute -top-20 -right-20 w-40 h-40 bg-[#1cd8d2] opacity-20 blur-[60px] rounded-full pointer-events-none" />

                            <div className="flex justify-between items-start mb-6 relative z-10">
                                <div>
                                    <span className="text-xs font-bold tracking-wider uppercase text-[#1cd8d2] bg-[#1cd8d2]/10 px-3 py-1.5 rounded-full inline-block mb-3">
                                        {activeCert.category}
                                    </span>
                                    <h3 className="text-2xl font-bold text-white leading-tight">{activeCert.title}</h3>
                                </div>
                                {activeCert.isTop && (
                                    <div className="bg-yellow-400/10 p-2 rounded-full shrink-0">
                                        <Star size={24} className="text-yellow-400 drop-shadow-[0_0_8px_rgba(250,204,21,0.8)]" />
                                    </div>
                                )}
                            </div>

                            <p className="text-gray-300 mb-8 text-sm leading-relaxed relative z-10">
                                {activeCert.description}
                            </p>

                            <div className="flex justify-between items-center mt-6 pt-6 border-t border-white/10 relative z-10">
                                <div className="flex flex-col">
                                    <span className="text-xs text-gray-500 uppercase tracking-widest mb-1">Issued by</span>
                                    <span className="font-semibold text-white">{activeCert.organization}</span>
                                </div>
                                <a
                                    href={activeCert.link}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="flex items-center gap-2 text-sm font-semibold text-[#1cd8d2] hover:text-white bg-[#1cd8d2]/10 hover:bg-[#1cd8d2] px-5 py-2.5 rounded-xl transition-all duration-300"
                                >
                                    Verify <ExternalLink size={16} />
                                </a>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
};

export default AdvancedCertificates;