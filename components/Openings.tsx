
import React from 'react';
import { Opening, Unit, StandardSize } from '../types';

interface OpeningsProps {
    unit: Unit;
    doors: Opening[];
    setDoors: React.Dispatch<React.SetStateAction<Opening[]>>;
    windows: Opening[];
    setWindows: React.Dispatch<React.SetStateAction<Opening[]>>;
    otherOpenings: Opening[];
    setOtherOpenings: React.Dispatch<React.SetStateAction<Opening[]>>;
    standardSizes: {
        doors: { metric: StandardSize[], imperial: StandardSize[] },
        windows: { metric: StandardSize[], imperial: StandardSize[] }
    };
}

const OpeningCard: React.FC<{ opening: Opening, type: string, onUpdate: (id: number, field: keyof Omit<Opening, 'id'>, value: string) => void, onRemove: (id: number) => void, unit: Unit, icon: string, name: string }> = ({ opening, onUpdate, onRemove, unit, icon, name }) => (
    <div className="bg-white/30 backdrop-blur-lg rounded-xl border border-white/50 p-5 mb-3 transition-all duration-300 hover:bg-white/35 hover:translate-x-1 animate-slide-in">
        <div className="flex justify-between items-center mb-4">
            <h4 className="text-base text-[#5d4e37] font-semibold flex items-center gap-2">
                <span>{icon}</span> {name} {opening.id}
            </h4>
            <button onClick={() => onRemove(opening.id)} className="bg-gradient-to-br from-red-400/25 to-red-600/25 backdrop-blur-md border border-white/40 text-red-800/80 py-1 px-3 rounded-md cursor-pointer font-semibold text-xs transition-all duration-300 hover:bg-red-400/40 hover:scale-105">
                Remove
            </button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {['width', 'height'].map((field) => (
                <div key={field} className="flex flex-col gap-2">
                    <label className="text-[#5d4e37] font-semibold text-sm flex items-center gap-1.5">
                        {field === 'width' ? '↔️' : '⬆️'} {field.charAt(0).toUpperCase() + field.slice(1)} ({unit === 'metric' ? 'm' : 'ft'})
                    </label>
                    <input
                        type="number"
                        value={opening[field as keyof Omit<Opening, 'id'>]}
                        onChange={(e) => onUpdate(opening.id, field as keyof Omit<Opening, 'id'>, e.target.value)}
                        placeholder={field.charAt(0).toUpperCase() + field.slice(1)}
                        min="0"
                        step="0.01"
                        className="bg-white/40 backdrop-blur-md border border-white/60 rounded-xl py-2 px-3 text-sm text-[#5d4e37] transition-all duration-300 outline-none focus:bg-white/50 focus:border-[#bc8f6b]/80 focus:ring-2 focus:ring-[#bc8f6b]/50 focus:-translate-y-0.5 placeholder:text-[#5d4e37]/50"
                    />
                </div>
            ))}
        </div>
    </div>
);

const OpeningSection: React.FC<{
    type: 'door' | 'window' | 'other';
    openings: Opening[];
    setOpenings: React.Dispatch<React.SetStateAction<Opening[]>>;
    unit: Unit;
    title: string;
    icon: string;
    standardSizesForType?: StandardSize[];
}> = ({ type, openings, setOpenings, unit, title, icon, standardSizesForType }) => {
    const addOpening = () => setOpenings(prev => [...prev, { id: (prev[prev.length - 1]?.id || 0) + 1, width: '', height: '' }]);
    const removeOpening = (id: number) => setOpenings(prev => prev.filter(o => o.id !== id));
    const updateOpening = (id: number, field: keyof Omit<Opening, 'id'>, value: string) => {
        setOpenings(prev => prev.map(o => o.id === id ? { ...o, [field]: value } : o));
    };
     const selectStandardSize = (id: number, width: number, height: number) => {
        setOpenings(prev => prev.map(o => o.id === id ? { ...o, width: String(width), height: String(height) } : o));
    };

    return (
        <div className="mb-8">
            <h3 className="text-xl text-[#5d4e37] font-semibold mb-5 flex items-center gap-2 pb-3 border-b-2 border-[#8b7355]/20">
                <span>{icon}</span> {title}
            </h3>
            <div className="mb-4">
                {openings.map(opening => (
                    <div key={opening.id}>
                        {standardSizesForType && (
                             <div className="flex gap-2 mb-2 flex-wrap">
                                {standardSizesForType.map(size => (
                                    <button key={size.label} onClick={() => selectStandardSize(opening.id, size.width, size.height)} className="bg-[#bc8f6b]/20 backdrop-blur-sm border border-[#bc8f6b]/30 text-[#5d4e37] py-1 px-3 rounded-md text-xs cursor-pointer transition-all duration-200 hover:bg-[#bc8f6b]/35 hover:scale-105">
                                        {size.label}
                                    </button>
                                ))}
                            </div>
                        )}
                        <OpeningCard opening={opening} type={type} onUpdate={updateOpening} onRemove={removeOpening} unit={unit} icon={icon} name={title.slice(0, -1)} />
                    </div>
                ))}
            </div>
            <button onClick={addOpening} className="bg-gradient-to-br from-[#8b7355]/25 to-[#5d4e37]/25 backdrop-blur-md border-2 border-dashed border-[#8b7355]/40 text-[#5d4e37] py-3 px-5 rounded-xl cursor-pointer font-semibold text-sm w-full transition-all duration-300 flex items-center justify-center gap-2 hover:bg-[#8b7355]/35 hover:border-[#8b7355]/70 hover:-translate-y-0.5">
                <span className="text-lg">➕</span> Add {title.slice(0, -1)}
            </button>
        </div>
    );
};

const Openings: React.FC<OpeningsProps> = (props) => {
    return (
        <>
            <OpeningSection type="door" openings={props.doors} setOpenings={props.setDoors} unit={props.unit} title="Doors" icon="🚪" standardSizesForType={props.standardSizes.doors[props.unit]}/>
            <OpeningSection type="window" openings={props.windows} setOpenings={props.setWindows} unit={props.unit} title="Windows" icon="🪟" standardSizesForType={props.standardSizes.windows[props.unit]} />
            <OpeningSection type="other" openings={props.otherOpenings} setOpenings={props.setOtherOpenings} unit={props.unit} title="Other Openings" icon="⬜" />
        </>
    );
};

export default Openings;