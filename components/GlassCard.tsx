
import React from 'react';

interface GlassCardProps {
    children: React.ReactNode;
}

const GlassCard: React.FC<GlassCardProps> = ({ children }) => {
    return (
        <div className="bg-white/25 backdrop-blur-2xl rounded-3xl border border-white/40 shadow-lg p-6 md:p-10 transition-all duration-400 mb-8 hover:shadow-2xl">
            {children}
        </div>
    );
};

export default GlassCard;