import React, { useEffect, useRef } from 'react';
import { motion, useInView, useAnimation, useReducedMotion } from 'framer-motion';

const RevealOnScroll = ({ children, width = '100%', delay = 0 }) => {
    const ref = useRef(null);
    const prefersReducedMotion = useReducedMotion();
    const isInView = useInView(ref, { once: true, margin: '-40px' });
    const mainControls = useAnimation();

    useEffect(() => {
        if (isInView || prefersReducedMotion) {
            mainControls.start('visible');
        }
    }, [isInView, mainControls, prefersReducedMotion]);

    if (prefersReducedMotion) {
        return (
            <div style={{ position: 'relative', width, height: '100%' }}>
                {children}
            </div>
        );
    }

    return (
        <div ref={ref} style={{ position: 'relative', width, height: '100%' }}>
            <motion.div
                variants={{
                    hidden: { opacity: 0, y: 28 },
                    visible: { opacity: 1, y: 0 },
                }}
                initial="hidden"
                animate={mainControls}
                transition={{ duration: 0.35, delay, ease: 'easeOut' }}
                style={{ height: '100%' }}
            >
                {children}
            </motion.div>
        </div>
    );
};

export default RevealOnScroll;
