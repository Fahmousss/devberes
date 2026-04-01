import { motion, useMotionValue, useSpring } from 'framer-motion';
import { useEffect, useState } from 'react';

export default function CustomCursor() {
    const [mounted, setMounted] = useState(false);
    const [isHovering, setIsHovering] = useState(false);
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    // Spring animation for smooth cursor following
    const springConfig = { damping: 25, stiffness: 150 };
    const x = useSpring(mouseX, springConfig);
    const y = useSpring(mouseY, springConfig);

    useEffect(() => {
        setMounted(true);

        const handleMouseMove = (e: MouseEvent) => {
            mouseX.set(e.clientX);
            mouseY.set(e.clientY);

            // Check if hovering over interactive elements
            const target = e.target as HTMLElement;
            const isInteractive = target.closest('a, button, [role="button"], input');
            setIsHovering(!!isInteractive);
        };

        window.addEventListener('mousemove', handleMouseMove);
        return () => window.removeEventListener('mousemove', handleMouseMove);
    }, [mouseX, mouseY]);

    if (!mounted) return null;

    return (
        <motion.div
            style={{
                left: x,
                top: y,
            }}
            className="pointer-events-none fixed z-100 h-[50px] w-[50px] -translate-x-1/2 -translate-y-1/2 rounded-full"
            initial={{ opacity: 0, scale: 1 }}
            animate={{
                opacity: 1,
                scale: isHovering ? 1.5 : 1,
            }}
            transition={{
                opacity: { delay: 0.5 },
                scale: { duration: 0.3, ease: [0.16, 1, 0.3, 1] },
            }}
        >
            <div className="h-full w-full rounded-full border border-white/20 bg-white/10 shadow-2xl backdrop-blur-xl" />
        </motion.div>
    );
}
