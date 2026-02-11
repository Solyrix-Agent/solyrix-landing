interface SectionDividerProps {
    variant?: 'gradient' | 'dots' | 'wave';
    className?: string;
}

export default function SectionDivider({ variant = 'gradient', className = '' }: SectionDividerProps) {
    if (variant === 'dots') {
        return (
            <div className={`w-full flex justify-center py-8 md:py-12 ${className}`}>
                <div className="divider-dots" />
            </div>
        );
    }

    if (variant === 'wave') {
        return (
            <div className={`w-full py-8 md:py-12 ${className}`}>
                <svg
                    className="w-full h-4 opacity-30 dark:opacity-20"
                    viewBox="0 0 1200 20"
                    preserveAspectRatio="none"
                >
                    <path
                        d="M0,10 Q300,0 600,10 T1200,10"
                        fill="none"
                        stroke="url(#gradient)"
                        strokeWidth="2"
                    />
                    <defs>
                        <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                            <stop offset="0%" stopColor="transparent" />
                            <stop offset="50%" stopColor="#5271FF" />
                            <stop offset="100%" stopColor="transparent" />
                        </linearGradient>
                    </defs>
                </svg>
            </div>
        );
    }

    // Default gradient variant
    return (
        <div className={`w-full py-8 md:py-12 ${className}`}>
            <div className="divider-gradient max-w-4xl mx-auto" />
        </div>
    );
}
