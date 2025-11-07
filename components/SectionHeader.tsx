
import React from 'react';

interface SectionHeaderProps {
    icon: string;
    title: string;
    subtitle: string;
}

const SectionHeader: React.FC<SectionHeaderProps> = ({ icon, title, subtitle }) => {
    return (
        <div className="mb-8">
            <h2 className="text-3xl font-semibold text-[#5d4e37] mb-2 flex items-center gap-3">
                <span className="text-3xl">{icon}</span>
                {title}
            </h2>
            <p className="text-[#8b7355] text-base md:ml-11">{subtitle}</p>
        </div>
    );
};

export default SectionHeader;