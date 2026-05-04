import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";
import ParticlesBackground1 from "../components/ParticlesBackground1";

const EDUCATION = [
    {
        id: "1",
        degree: "B.Tech, Computer Science",
        institution: "Lovely Professional University, Punjab",
        period: "2023–2027",
        score: "Secured 7.2 CGPA",
        icon: "🎓",
        color: "hsl(166, 72%, 50%)",
    },
    {
        id: "2",
        degree: "Intermediate",
        institution: "Jamshedpur worker's College, Jharkhand",
        period: "2021–2023",
        score: "Secured 70%",
        icon: "📘",
        color: "hsl(262, 60%, 58%)",
    },
    {
        id: "3",
        degree: "Matriculation",
        institution: "DAV Public School, Jharkhand",
        period: "2020–2021",
        score: "Secured 81%",
        icon: "🏫",
        color: "hsl(330, 65%, 55%)",
    },
];

const TimelineNode = ({ edu, index }) => (
    <motion.div
        className="relative z-10 flex items-center justify-center"
        initial={{ scale: 0, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: index * 0.2 }}
    >
        <div
            className="w-4 h-4 rounded-full border-2 relative"
            style={{ borderColor: edu.color, background: `${edu.color}30` }}
        >
            <motion.div
                className="absolute -inset-2 rounded-full"
                style={{ border: `1px solid ${edu.color}` }}
                animate={{ scale: [1, 1.8], opacity: [0.5, 0] }}
                transition={{ duration: 2, repeat: Infinity, delay: index * 0.5 }}
            />
        </div>
    </motion.div>
);

const CardContent = ({ edu, index }) => (
    <div className="relative group w-full">
        <div
            className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-50 transition duration-500 blur-[40px] -z-10"
            style={{ background: edu.color }}
        />

        <div className="relative rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm p-5 transition duration-500 group-hover:translate-y-[-4px]">
            <div
                className="w-10 h-10 rounded-xl flex items-center justify-center text-lg mb-3"
                style={{ background: `${edu.color}18` }}
            >
                {edu.icon}
            </div>

            <div className="flex items-center gap-2 mb-2 flex-wrap">
                <span
                    className="text-xs px-2 py-1 rounded-full"
                    style={{ background: `${edu.color}20`, color: edu.color }}
                >
                    {edu.period}
                </span>
                <span className="text-gray-400 text-xs">• {edu.score}</span>
            </div>

            <h3 className="text-white font-semibold">{edu.degree}</h3>
            <p className="text-gray-400 text-sm">{edu.institution}</p>

            <div className="mt-3 h-[2px] bg-gray-700 rounded">
                <motion.div
                    className="h-full rounded"
                    style={{ background: edu.color }}
                    initial={{ width: 0 }}
                    whileInView={{ width: "100%" }}
                    transition={{ duration: 1, delay: index * 0.2 }}
                />
            </div>
        </div>
    </div>
);

const EducationSection = () => {
    return (
        <section className="relative py-24 px-4 bg-black text-white overflow-hidden">
            <div className="max-w-6xl mx-auto">
                <ParticlesBackground1 />

                <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(55%_60%_at_70%_35%,rgba(13,88,202,0.35),transparent_70%)]" />
                <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(50%_55%_at_30%_70%,rgba(16,185,129,0.30),transparent_70%)]" />


                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    className="text-center mb-20"
                >
                    <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full border border-white/10 mb-4">
                        <GraduationCap size={14} />
                        <span className="text-xs uppercase text-green-400 hover:scale-110 transition-all duration-300 " >Academic Background</span>
                    </div>

                    <h2 className="text-4xl font-bold mb-4 text-cyan-400">Education</h2>
                    <p className="text-gray-400 max-w-xl mx-auto">
                        My academic journey that laid the foundation for a career in technology.
                    </p>
                </motion.div>


                <div className="relative">


                    <div className="hidden md:block absolute top-1/2 left-0 right-0 h-[2px] bg-gray-700" />


                    <div className="md:hidden absolute left-4 top-0 bottom-0 w-[2px] bg-gray-700" />

                    <div className="hidden md:flex justify-between items-center relative z-10">
                        {EDUCATION.map((edu, i) => (
                            <div key={edu.id} className="flex-1 flex flex-col items-center">

                                {i % 2 === 0 ? (
                                    <div className="mb-8 w-full">
                                        <CardContent edu={edu} index={i} />
                                    </div>
                                ) : <div className="mb-8 w-full" />}

                                <TimelineNode edu={edu} index={i} />

                                {i % 2 !== 0 ? (
                                    <div className="mt-8 w-full">
                                        <CardContent edu={edu} index={i} />
                                    </div>
                                ) : <div className="mt-8 w-full" />}
                            </div>
                        ))}
                    </div>


                    <div className="md:hidden flex flex-col gap-10 mt-10">
                        {EDUCATION.map((edu, i) => (
                            <div key={edu.id} className="flex gap-4">
                                <div className="flex flex-col items-center">
                                    <TimelineNode edu={edu} index={i} />
                                </div>
                                <CardContent edu={edu} index={i} />
                            </div>
                        ))}
                    </div>

                </div>
            </div>
        </section>
    );
};

export default EducationSection;