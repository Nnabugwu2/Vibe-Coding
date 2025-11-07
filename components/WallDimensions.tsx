
import React from 'react';
import { Wall, Unit } from '../types';

interface WallDimensionsProps {
    walls: Wall[];
    setWalls: React.Dispatch<React.SetStateAction<Wall[]>>;
    unit: Unit;
    onUnitChange: (unit: Unit) => void;
}

const WallCard: React.FC<{ wall: Wall; onUpdate: (id: number, field: keyof Omit<Wall, 'id'>, value: string) => void; onRemove: (id: number) => void; canRemove: boolean; unit: Unit }> = ({ wall, onUpdate, onRemove, canRemove, unit }) => (
    <div className="bg-white/30 backdrop-blur-lg rounded-2xl border border-white/50 p-6 mb-4 transition-all duration-300 hover:bg-white/40 hover:translate-x-1 animate-slide-in">
        <div className="flex justify-between items-center mb-5">
            <h3 className="text-lg text-[#5d4e37] font-semibold flex items-center gap-2">
                <span>🧱</span> Wall {wall.id}
            </h3>
            {canRemove && (
                <button onClick={() => onRemove(wall.id)} className="bg-gradient-to-br from-red-400/30 to-red-600/30 backdrop-blur-md border border-white/50 text-red-800 py-1.5 px-4 rounded-lg cursor-pointer font-semibold text-sm transition-all duration-300 hover:bg-red-400/50 hover:scale-105">
                    Remove
                </button>
            )}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {['length', 'height', 'thickness'].map((field) => (
                <div key={field} className="flex flex-col gap-2">
                    <label className="text-[#5d4e37] font-semibold text-sm flex items-center gap-1.5">
                        {field === 'length' ? '📏' : field === 'height' ? '⬆️' : '↔️'}
                        {field.charAt(0).toUpperCase() + field.slice(1)} ({unit === 'metric' ? 'm' : 'ft'})
                    </label>
                    <input
                        type="number"
                        value={wall[field as keyof Omit<Wall, 'id'>]}
                        onChange={(e) => onUpdate(wall.id, field as keyof Omit<Wall, 'id'>, e.target.value)}
                        placeholder={`Enter ${field}`}
                        min="0"
                        step="0.01"
                        className="bg-white/40 backdrop-blur-md border border-white/60 rounded-xl py-3 px-4 text-base text-[#5d4e37] transition-all duration-300 outline-none focus:bg-white/50 focus:border-[#bc8f6b]/80 focus:ring-2 focus:ring-[#bc8f6b]/50 focus:-translate-y-0.5 placeholder:text-[#5d4e37]/50"
                    />
                </div>
            ))}
        </div>
    </div>
);

const WallDimensions: React.FC<WallDimensionsProps> = ({ walls, setWalls, unit, onUnitChange }) => {
    const addWall = () => {
        setWalls(prev => [...prev, { id: (prev[prev.length - 1]?.id || 0) + 1, length: '', height: '', thickness: '' }]);
    };
    const removeWall = (id: number) => {
        setWalls(prev => prev.filter(wall => wall.id !== id));
    };
    const updateWall = (id: number, field: keyof Omit<Wall, 'id'>, value: string) => {
        setWalls(prev => prev.map(wall => wall.id === id ? { ...wall, [field]: value } : wall));
    };

    return (
        <>
            <div className="flex justify-end gap-2 mb-6">
                <button onClick={() => onUnitChange('metric')} className={`py-2 px-5 rounded-lg font-semibold text-sm transition-all duration-300 backdrop-blur-md border border-white/40 ${unit === 'metric' ? 'bg-gradient-to-br from-[#bc8f6b]/40 to-[#8b7355]/40 text-[#5d4e37] border-[#bc8f6b]/60' : 'bg-white/30 text-[#8b7355] hover:scale-105'}`}>
                    Metric (m)
                </button>
                <button onClick={() => onUnitChange('imperial')} className={`py-2 px-5 rounded-lg font-semibold text-sm transition-all duration-300 backdrop-blur-md border border-white/40 ${unit === 'imperial' ? 'bg-gradient-to-br from-[#bc8f6b]/40 to-[#8b7355]/40 text-[#5d4e37] border-[#bc8f6b]/60' : 'bg-white/30 text-[#8b7355] hover:scale-105'}`}>
                    Imperial (ft)
                </button>
            </div>
            <div className="mb-4">
                {walls.map(wall => (
                    <WallCard key={wall.id} wall={wall} onUpdate={updateWall} onRemove={removeWall} canRemove={walls.length > 1} unit={unit} />
                ))}
            </div>
            <button onClick={addWall} className="bg-gradient-to-br from-[#8b7355]/30 to-[#5d4e37]/30 backdrop-blur-md border-2 border-dashed border-[#8b7355]/50 text-[#5d4e37] py-4 px-6 rounded-2xl cursor-pointer font-semibold text-base w-full transition-all duration-300 flex items-center justify-center gap-2 hover:bg-[#8b7355]/40 hover:border-[#8b7355]/80 hover:-translate-y-0.5 hover:shadow-lg">
                <span className="text-xl">➕</span> Add Another Wall
            </button>
        </>
    );
};

export default WallDimensions;