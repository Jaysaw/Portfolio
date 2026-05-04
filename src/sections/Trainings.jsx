import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
    Trophy,
    Flame,
    Zap,
    Star,
    Medal,
    Rocket,
    Crown,
} from "lucide-react";
import ParticlesBackground1 from "../components/ParticlesBackground1";

const ACHIEVEMENTS = [
    {
        id: "1",
        title: "200+ DSA Problems",
        subtitle: "LeetCode & HackerRank ",
        description: "Trees, graphs, DP, and greedy across multiple platforms.",
        icon: <Flame size={22} />,
        color: "#ff7a18",
        metric: "200+",
        metricLabel: "PROBLEMS",
    },
    {
        id: "2",
        title: "Mern + Cloud + DevOps Training",
        subtitle: "Cipher Schools",
        description: "Designed scalable, fault-tolerant distributed systems.",
        icon: <Rocket size={22} />,
        color: "#3aa0ff",
        metric: "3",
        metricLabel: "CERTS",
    },
    {
        id: "3",
        title: "DSA Training",
        subtitle: "Java, Java FX/Swing",
        description: "Built DSA Visualizer From Scratch",
        icon: <Zap size={22} />,
        color: "#22c55e",
        metric: "1",
        metricLabel: "PROJECT",
    },
    {
        id: "4",
        title: "Hackathon Winner",
        subtitle: "University Level",
        description: "3rd place in 36-hour coding marathon.",
        icon: <Trophy size={22} />,
        color: "#facc15",
        metric: "3",
        metricLabel: "PLACE",
    },
    {
        id: "5",
        title: "Open Source Contributor",
        subtitle: "GitHub & Community",
        description: "Contributed to multiple open-source repositories.",
        icon: <Star size={22} />,
        color: "#8b5cf6",
        metric: "10+",
        metricLabel: "PRS",
    },
    {
        id: "6",
        title: "Silver Badge – Algorithms",
        subtitle: "HackerRank",
        description: "Achieved Silver-level ranking in algorithms.",
        icon: <Medal size={22} />,
        color: "#ec4899",
        metric: "Silver",
        metricLabel: "BADGE",
    },
];

const AchievementCard = ({ item, index }) => {
    const [hovered, setHovered] = useState(false);

    return (
        <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            viewport={{ once: true }}
            onHoverStart={() => setHovered(true)}
            onHoverEnd={() => setHovered(false)}
            className="relative group"
        >
            {/* Glow Background */}
            <div
                className="absolute -inset-6 blur-3xl opacity-40 group-hover:opacity-70 transition duration-500"
                style={{
                    background: item.color,
                }}
            />

            {/* Card */}
            <motion.div
                whileHover={{ scale: 1.05, y: -8 }}
                className="relative bg-white/5 border border-white/10 backdrop-blur-xl rounded-2xl p-6 shadow-xl overflow-hidden"
            >
                {/* Gradient overlay */}
                <div
                    className="absolute inset-0 opacity-20"
                    style={{
                        background: `radial-gradient(circle at top left, ${item.color}, transparent 70%)`,
                    }}
                />

                {/* Header */}
                <div className="flex justify-between items-start mb-4">
                    <div
                        className="p-3 rounded-xl"
                        style={{
                            background: `${item.color}20`,
                            color: item.color,
                        }}
                    >
                        {item.icon}
                    </div>

                    <div className="text-right">
                        <h3
                            className="text-xl font-bold"
                            style={{ color: item.color }}
                        >
                            {item.metric}
                        </h3>
                        <p className="text-xs text-gray-400">
                            {item.metricLabel}
                        </p>
                    </div>
                </div>

                {/* Title */}
                <h3 className="text-white font-semibold text-lg">
                    {item.title}
                </h3>

                <p
                    className="text-sm mb-2"
                    style={{ color: item.color }}
                >
                    {item.subtitle}
                </p>

                {/* Description (hover reveal) */}
                <AnimatePresence>
                    {hovered && (
                        <motion.p
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            className="text-gray-400 text-sm mt-2"
                        >
                            {item.description}
                        </motion.p>
                    )}
                </AnimatePresence>

                {/* Bottom progress line */}
                <div className="mt-4 h-[2px] bg-gray-700 rounded-full overflow-hidden">
                    <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: "100%" }}
                        transition={{ duration: 1 }}
                        className="h-full"
                        style={{
                            background: `linear-gradient(to right, ${item.color}, transparent)`,
                        }}
                    />
                </div>
            </motion.div>
        </motion.div>
    );
};

const TrainingSection = () => {
    return (
        <section className="bg-black py-24 px-6 relative overflow-hidden">
            <ParticlesBackground1 />
            {/* Background blobs */}
            <div className="absolute top-1/3 right-1/4 w-80 h-80 bg-blue-500/10 blur-[120px] rounded-full" />
            <div className="absolute bottom-1/4 left-1/3 w-80 h-80 bg-pink-500/10 blur-[120px] rounded-full" />

            <div className="max-w-6xl mx-auto text-center">
                {/* Heading */}
                <div className="mb-16">
                    <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full border border-white/10 bg-white/5 mb-6">
                        <Crown size={14} className="text-purple-400" />
                        <span className="text-xs text-purple-400 uppercase">
                            Training & Milestones
                        </span>
                    </div>

                    <h2 className="text-5xl font-bold text-white mb-4">
                        Training & Achievements
                    </h2>

                    <p className="text-gray-400 max-w-xl mx-auto">
                        Key milestones and training highlights that shaped my engineering journey.
                    </p>
                </div>

                {/* Grid */}
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
                    {ACHIEVEMENTS.map((item, i) => (
                        <AchievementCard key={item.id} item={item} index={i} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default TrainingSection;