import { usePage } from '@inertiajs/react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { Mail, MapPin, Phone } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

export default function GrandFooter() {
    const { name } = usePage<{ name: string }>().props;
    const buttonRef = useRef<HTMLButtonElement>(null);
    const [isHovered, setIsHovered] = useState(false);

    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    const springConfig = { damping: 20, stiffness: 200 };
    const x = useSpring(mouseX, springConfig);
    const y = useSpring(mouseY, springConfig);

    useEffect(() => {
        if (!buttonRef.current) return;

        const handleMouseMove = (e: MouseEvent) => {
            if (!buttonRef.current) return;

            const rect = buttonRef.current.getBoundingClientRect();
            const centerX = rect.left + rect.width / 2;
            const centerY = rect.top + rect.height / 2;

            const distanceX = e.clientX - centerX;
            const distanceY = e.clientY - centerY;
            const distance = Math.sqrt(distanceX ** 2 + distanceY ** 2);

            // Magnetic effect within 150px radius
            if (distance < 150) {
                const strength = Math.max(0, 1 - distance / 150);
                mouseX.set(distanceX * strength * 0.3);
                mouseY.set(distanceY * strength * 0.3);
            } else {
                mouseX.set(0);
                mouseY.set(0);
            }
        };

        window.addEventListener('mousemove', handleMouseMove);
        return () => window.removeEventListener('mousemove', handleMouseMove);
    }, [mouseX, mouseY]);

    return (
        <section
            id="contact"
            className="relative flex min-h-screen flex-col items-center justify-center bg-gradient-to-b from-indigo-950 to-indigo-900 px-6 py-20"
        >
            {/* Massive Organization Name */}
            <motion.h2
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                viewport={{ once: true }}
                className="text-serif mb-16 text-center text-[10vw] leading-none font-black text-white/90 md:text-[15vw]"
            >
                {name}
            </motion.h2>

            {/* Contact Info Grid */}
            <div className="mb-16 grid w-full max-w-4xl gap-6 md:grid-cols-3">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    viewport={{ once: true }}
                    className="glass-card flex items-start gap-4 p-6"
                >
                    <Mail className="mt-1 text-white/60" size={20} />
                    <div>
                        <p className="text-mono mb-1 text-xs text-white/50">
                            Email
                        </p>
                        <a
                            href="mailto:support@academia.co"
                            className="font-mono text-base text-white transition-colors hover:text-white/80"
                        >
                            support@academia.co
                        </a>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                    viewport={{ once: true }}
                    className="glass-card flex items-start gap-4 p-6"
                >
                    <Phone className="mt-1 text-white/60" size={20} />
                    <div>
                        <p className="text-mono mb-1 text-xs text-white/50">
                            Phone
                        </p>
                        <a
                            href="tel:+1234567890"
                            className="font-mono text-base text-white transition-colors hover:text-white/80"
                        >
                            +1 (234) 567-890
                        </a>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                    viewport={{ once: true }}
                    className="glass-card flex items-start gap-4 p-6"
                >
                    <MapPin className="mt-1 text-white/60" size={20} />
                    <div>
                        <p className="text-mono mb-1 text-xs text-white/50">
                            Location
                        </p>
                        <p className="text-white">Palembang</p>
                    </div>
                </motion.div>
            </div>

            {/* Magnetic CTA Button */}
            <motion.a
                href="/booking"
                ref={buttonRef as never}
                style={{ x, y }}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.5 }}
                viewport={{ once: true }}
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className="glass-card-strong text-mono group relative overflow-hidden px-16 py-6 text-base text-white"
            >
                <motion.div
                    className="absolute inset-0 rounded-3xl bg-white"
                    initial={{ scale: 0, opacity: 0.1 }}
                    animate={{
                        scale: isHovered ? 1 : 0,
                        opacity: isHovered ? 0.1 : 0,
                    }}
                    transition={{ duration: 0.4 }}
                />
                <span className="relative z-10">GET HELP NOW</span>
            </motion.a>

            {/* Footer Credits */}
            <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.7 }}
                viewport={{ once: true }}
                className="mt-20 text-center"
            >
                <p className="text-mono text-xs text-white/40">
                    © {new Date().getFullYear()} {name} • Premium IT Support &
                    Academic Consultancy
                </p>
                <p className="text-mono mt-2 text-xs text-white/30">
                    Empowering Students. Delivering Excellence.
                </p>
            </motion.div>
        </section>
    );
}
