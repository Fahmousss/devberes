import { motion } from 'framer-motion';
import type { LucideIcon } from 'lucide-react';
import { BookOpen, FileText, GraduationCap } from 'lucide-react';
import React from 'react';

const services = [
    {
        icon: GraduationCap,
        title: 'Thesis Support',
        description:
            'Complete thesis development from proposal to defense. Research methodology, data analysis, and academic writing.',
        highlight: 'Most Popular',
    },
    {
        icon: FileText,
        title: 'Journal Publication',
        description:
            'Professional assistance in preparing and publishing academic papers in reputable journals.',
        highlight: null,
    },
    {
        icon: BookOpen,
        title: 'Homework & Assignments',
        description:
            'Expert guidance on complex homework and academic assignments across all subjects.',
        highlight: null,
    },
];

export default function Services() {
    return (
        <section id="services" className="relative px-6 py-32">
            <div className="mx-auto max-w-7xl">
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    className="mb-20 text-center"
                >
                    <motion.p
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        viewport={{ once: true }}
                        className="text-mono mb-4 text-xs tracking-wider text-white/50"
                    >
                        WHAT WE OFFER
                    </motion.p>
                    <h2 className="text-serif mb-6 text-6xl font-bold text-white md:text-7xl lg:text-8xl">
                        Our Services
                    </h2>
                    <p className="text-mono mx-auto max-w-2xl text-sm text-white/70 md:text-base">
                        Comprehensive IT and academic support tailored to your
                        needs. From thesis development to cutting-edge software
                        solutions.
                    </p>
                </motion.div>

                {/* Services Grid */}
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {services.map((service, index) => {
                        const Icon = service.icon;
                        return (
                            <ServiceCard
                                key={service.title}
                                service={service}
                                Icon={Icon}
                                index={index}
                            />
                        );
                    })}
                </div>

                {/* Bottom CTA */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    viewport={{ once: true }}
                    className="mt-20 text-center"
                >
                    <p className="text-mono mb-6 text-sm text-white/50">
                        Don't see what you're looking for?
                    </p>
                    <motion.a
                        href="#contact"
                        className="glass-card text-mono inline-block px-12 py-4 text-sm text-white transition-all hover:bg-white/10"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                    >
                        Contact Us for Custom Solutions
                    </motion.a>
                </motion.div>
            </div>
        </section>
    );
}

function ServiceCard({
    service,
    Icon,
    index,
}: {
    service: (typeof services)[0];
    Icon: LucideIcon;
    index: number;
}) {
    const [isHovered, setIsHovered] = React.useState(false);

    return (
        <motion.button
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{
                duration: 0.6,
                delay: index * 0.1,
                ease: [0.16, 1, 0.3, 1],
            }}
            viewport={{ once: true }}
            whileHover={{ y: -8, transition: { duration: 0.3 } }}
            onHoverStart={() => setIsHovered(true)}
            onHoverEnd={() => setIsHovered(false)}
            className="glass-card group relative h-full w-full cursor-pointer p-8 text-left"
        >
            {/* Highlight Badge */}
            {service.highlight && (
                <div className="absolute top-4 right-4 rounded-full border border-white/20 bg-white/10 px-3 py-1 backdrop-blur-sm">
                    <span className="text-mono text-xs text-white/80">
                        {service.highlight}
                    </span>
                </div>
            )}

            {/* Icon */}
            <motion.div
                animate={{
                    scale: isHovered ? 1.1 : 1,
                    rotate: isHovered ? 5 : 0,
                }}
                transition={{ duration: 0.3 }}
                className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl border border-white/10 bg-white/5 transition-all group-hover:border-white/20 group-hover:bg-white/10"
            >
                <Icon size={32} className="text-white/80" />
            </motion.div>

            {/* Title */}
            <h3 className="text-serif mb-3 text-2xl font-semibold text-white">
                {service.title}
            </h3>

            {/* Description */}
            <p className="text-mono text-xs leading-relaxed text-white/60">
                {service.description}
            </p>

            {/* Hover Effect Arrow */}
            <motion.div
                animate={{
                    opacity: isHovered ? 1 : 0,
                    x: isHovered ? 0 : -10,
                }}
                transition={{ duration: 0.3 }}
                className="text-mono mt-6 flex items-center gap-2 text-xs text-white/80"
            >
                <span>Learn more</span>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <path
                        d="M3 8H13M13 8L8 3M13 8L8 13"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />
                </svg>
            </motion.div>
        </motion.button>
    );
}
