
import React from 'react';

const Hero: React.FC = () => {
    return (
        <header className="text-center mb-16 pt-8 pb-4">
            <div className="text-6xl mb-5 inline-block animate-[bounce_2s_ease-in-out_infinite]">🏗️</div>
            <h1 className="text-5xl md:text-6xl font-bold text-[#5d4e37] mb-5 text-shadow-lg tracking-tight animate-fade-in-down">
                Professional Block Calculator
            </h1>
            <p className="text-xl text-[#8b7355] mb-4 font-normal animate-fade-in-down" style={{ animationDelay: '0.2s' }}>
                Civil Engineering Productivity Tool
            </p>
            <p className="text-lg text-[#6b5d4f] max-w-3xl mx-auto leading-relaxed mb-10 animate-fade-in-down" style={{ animationDelay: '0.4s' }}>
                Accurately calculate the number of blocks needed for your construction project.
                Simply input your wall dimensions, openings, and block specifications to get
                comprehensive material estimates with professional precision.
            </p>
            <div className="flex justify-center gap-3 md:gap-5 flex-wrap animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
                {['Accurate Calculations', 'Material Breakdown', 'Wastage Factor', 'Imperial & Metric'].map((text) => (
                    <div key={text} className="bg-gradient-to-br from-[#bc8f6b]/30 to-[#8b7355]/30 backdrop-blur-md py-3 px-6 rounded-full border border-white/50 text-[#5d4e37] font-semibold text-sm transition-all duration-300 cursor-default hover:scale-105 hover:shadow-lg">
                        ✓ {text}
                    </div>
                ))}
            </div>
        </header>
    );
};

export default Hero;