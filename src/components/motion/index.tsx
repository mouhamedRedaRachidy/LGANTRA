import { motion, type Variants } from 'framer-motion';
import * as React from 'react';

import { cn } from '@/lib/utils';

export function FadeIn({
    children,
    className,
    delay = 0,
    y = 16,
}: {
    children: React.ReactNode;
    className?: string;
    delay?: number;
    y?: number;
}) {
    return (
        <motion.div
            initial={{ opacity: 0, y }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
            className={className}
        >
            {children}
        </motion.div>
    );
}

const staggerContainer: Variants = {
    hidden: {},
    visible: {
        transition: { staggerChildren: 0.08, delayChildren: 0.05 },
    },
};

const staggerItem: Variants = {
    hidden: { opacity: 0, y: 16 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
    },
};

export function StaggerGroup({
    children,
    className,
}: {
    children: React.ReactNode;
    className?: string;
}) {
    return (
        <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
            className={className}
        >
            {children}
        </motion.div>
    );
}

export function StaggerItem({
    children,
    className,
}: {
    children: React.ReactNode;
    className?: string;
}) {
    return (
        <motion.div variants={staggerItem} className={className}>
            {children}
        </motion.div>
    );
}

export function Spotlight({
    className,
    fill = 'white',
}: {
    className?: string;
    fill?: string;
}) {
    return (
        <svg
            className={cn(
                'pointer-events-none absolute z-[1] h-[169%] w-[138%] animate-spotlight opacity-0 lg:w-[84%]',
                className,
            )}
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 3787 2842"
            fill="none"
            aria-hidden="true"
        >
            <g filter="url(#spotlight-filter)">
                <ellipse
                    cx="1924.71"
                    cy="273.501"
                    rx="1924.71"
                    ry="273.501"
                    transform="matrix(-0.822377 -0.568943 -0.568943 0.822377 3631.88 2291.09)"
                    fill={fill}
                    fillOpacity="0.21"
                />
            </g>
            <defs>
                <filter
                    id="spotlight-filter"
                    x="0.860352"
                    y="0.838989"
                    width="3785.16"
                    height="2840.26"
                    filterUnits="userSpaceOnUse"
                    colorInterpolationFilters="sRGB"
                >
                    <feFlood floodOpacity="0" result="BackgroundImageFix" />
                    <feBlend
                        mode="normal"
                        in="SourceGraphic"
                        in2="BackgroundImageFix"
                        result="shape"
                    />
                    <feGaussianBlur
                        stdDeviation="151"
                        result="effect1_foregroundBlur_1065_8"
                    />
                </filter>
            </defs>
        </svg>
    );
}

export function AuroraBackground({
    children,
    className,
}: {
    children: React.ReactNode;
    className?: string;
}) {
    return (
        <div className={cn('relative overflow-hidden', className)}>
            <div aria-hidden="true" className="absolute inset-0">
                <div className="absolute -top-40 right-0 h-[500px] w-[500px] rounded-full bg-primary/15 blur-3xl" />
                <div className="absolute top-20 -left-40 h-[400px] w-[400px] rounded-full bg-chart-2/15 blur-3xl" />
                <div className="absolute bottom-0 left-1/3 h-[400px] w-[500px] rounded-full bg-chart-1/10 blur-3xl" />
            </div>
            {children}
        </div>
    );
}

export function BackgroundBeams({
    className,
}: {
    className?: string;
}) {
    const paths = React.useMemo(
        () =>
            Array.from({ length: 14 }, (_, i) => ({
                d: `M-380 189S-50 15 216 248s397 216 627 316s422 228 650 224s396-143 572-32s160 232 302 232`,
                offset: i * 26,
            })),
        [],
    );

    return (
        <div
            aria-hidden="true"
            className={cn(
                'pointer-events-none absolute inset-0 z-0 overflow-hidden [mask-image:linear-gradient(to_bottom,white,transparent)]',
                className,
            )}
        >
            <svg
                className="absolute inset-0 h-full w-full"
                viewBox="0 0 1000 700"
                fill="none"
                preserveAspectRatio="none"
            >
                {paths.map((path, i) => (
                    <motion.path
                        key={i}
                        d={path.d}
                        stroke="currentColor"
                        strokeWidth="1"
                        initial={{ pathLength: 0, opacity: 0 }}
                        animate={{ pathLength: 1, opacity: 0.6 - i * 0.035 }}
                        transition={{
                            duration: 2.5 + i * 0.2,
                            ease: 'easeInOut',
                            delay: i * 0.08,
                        }}
                        className="text-primary/20"
                    />
                ))}
            </svg>
        </div>
    );
}

export function BentoGrid({
    children,
    className,
}: {
    children: React.ReactNode;
    className?: string;
}) {
    return (
        <div
            className={cn(
                'grid w-full grid-cols-1 gap-4 md:grid-cols-3',
                className,
            )}
        >
            {children}
        </div>
    );
}

export function BentoCard({
    children,
    className,
    glow = false,
}: {
    children: React.ReactNode;
    className?: string;
    glow?: boolean;
}) {
    return (
        <div
            className={cn(
                'group/bento relative flex flex-col overflow-hidden rounded-xl border bg-card shadow-sm transition-all duration-300',
                glow && 'hover:shadow-[0_0_40px_-12px] hover:shadow-primary/40',
                className,
            )}
        >
            {children}
        </div>
    );
}

export function AnimatedCounter({
    value,
    suffix = '',
    className,
}: {
    value: number;
    suffix?: string;
    className?: string;
}) {
    const [display, setDisplay] = React.useState(0);

    React.useEffect(() => {
        const controls = { current: 0 };
        const duration = 1200;
        const start = performance.now();

        const tick = (now: number) => {
            const progress = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            controls.current = value * eased;
            setDisplay(controls.current);
            if (progress < 1) requestAnimationFrame(tick);
        };

        requestAnimationFrame(tick);
    }, [value]);

    return (
        <span className={className}>
            {new Intl.NumberFormat('en-MA', {
                minimumFractionDigits: 0,
                maximumFractionDigits: 2,
            }).format(display)}
            {suffix}
        </span>
    );
}

export function Marquee({
    children,
    className,
    reverse = false,
}: {
    children: React.ReactNode;
    className?: string;
    reverse?: boolean;
}) {
    return (
        <div className={cn('group flex overflow-hidden', className)}>
            <div
                className="flex shrink-0 animate-marquee gap-6 pr-6 [--gap:1.5rem] group-hover:[animation-play-state:paused] motion-reduce:animate-none"
                style={reverse ? { animationDirection: 'reverse' } : undefined}
            >
                {children}
                {children}
            </div>
        </div>
    );
}
