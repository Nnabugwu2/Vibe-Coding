
import React, { useState, useEffect } from 'react';
import { Unit, Block, BlockType, StandardBlock } from '../types';

interface BlockSpecificationsProps {
    unit: Unit;
    block: Block;
    setBlock: React.Dispatch<React.SetStateAction<Block>>;
    mortarThickness: number;
    setMortarThickness: React.Dispatch<React.SetStateAction<number>>;
    wastage: number;
    setWastage: React.Dispatch<React.SetStateAction<number>>;
    standardBlocks: { metric: StandardBlock[], imperial: StandardBlock[] };
}

const BlockSpecifications: React.FC<BlockSpecificationsProps> = ({ unit, block, setBlock, mortarThickness, setMortarThickness, wastage, setWastage, standardBlocks }) => {
    const [selectedStandardBlockIndex, setSelectedStandardBlockIndex] = useState(0);
    const [customMortar, setCustomMortar] = useState(false);

    const handleBlockTypeChange = (type: BlockType) => {
        setBlock(prev => ({ ...prev, type }));
        if (type === 'standard') {
            const standardBlock = standardBlocks[unit][selectedStandardBlockIndex];
            setBlock(prev => ({ ...prev, ...standardBlock }));
        }
    };
    
    const handleStandardBlockSelect = (index: number) => {
        setSelectedStandardBlockIndex(index);
        const selectedBlock = standardBlocks[unit][index];
        setBlock(prev => ({ ...prev, ...selectedBlock }));
    };

    const handleCustomBlockChange = (field: keyof Block, value: string) => {
        setBlock(prev => ({ ...prev, [field]: parseFloat(value) || 0 }));
    };

    useEffect(() => {
        setSelectedStandardBlockIndex(0);
        if(block.type === 'standard') {
            const defaultBlock = standardBlocks[unit][0];
            setBlock(prev => ({ ...prev, ...defaultBlock }));
        }
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [unit]);

    return (
        <div>
            {/* Block Type */}
            <div className="mb-7">
                <label className="text-[#5d4e37] font-semibold text-base mb-4 flex items-center gap-2">📦 Block Type</label>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div onClick={() => handleBlockTypeChange('standard')} className={`bg-white/30 backdrop-blur-lg border-2 rounded-2xl p-6 text-center cursor-pointer transition-all duration-300 ${block.type === 'standard' ? 'border-[#8b7355]/60 shadow-lg' : 'border-transparent hover:bg-white/40 hover:-translate-y-1'}`}>
                        <div className="text-4xl mb-2">🧱</div>
                        <h4 className="text-[#5d4e37] text-lg font-semibold">Standard Blocks</h4>
                        <p className="text-[#8b7355] text-sm">Common construction blocks</p>
                    </div>
                    <div onClick={() => handleBlockTypeChange('custom')} className={`bg-white/30 backdrop-blur-lg border-2 rounded-2xl p-6 text-center cursor-pointer transition-all duration-300 ${block.type === 'custom' ? 'border-[#8b7355]/60 shadow-lg' : 'border-transparent hover:bg-white/40 hover:-translate-y-1'}`}>
                        <div className="text-4xl mb-2">⚙️</div>
                        <h4 className="text-[#5d4e37] text-lg font-semibold">Custom Size</h4>
                        <p className="text-[#8b7355] text-sm">Enter your own dimensions</p>
                    </div>
                </div>
            </div>

            {/* Block Size Selection */}
            {block.type === 'standard' ? (
                <div className="mb-7">
                    <label className="text-[#5d4e37] font-semibold text-base mb-4 flex items-center gap-2">📏 Select Block Size</label>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                        {standardBlocks[unit].map((b, i) => (
                            <div key={i} onClick={() => handleStandardBlockSelect(i)} className={`bg-white/30 backdrop-blur-lg border-2 rounded-xl p-4 text-center cursor-pointer transition-all duration-300 ${selectedStandardBlockIndex === i ? 'border-[#8b7355]/70 shadow-md' : 'border-transparent hover:bg-white/40 hover:scale-105'}`}>
                                <div className="text-[#5d4e37] font-semibold">{b.name}</div>
                                <div className="text-[#8b7355] text-xs">{`${b.length} × ${b.height} × ${b.width}${unit === 'metric' ? 'mm' : '"'}`}</div>
                            </div>
                        ))}
                    </div>
                </div>
            ) : (
                <div className="mb-7">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                        {['length', 'height', 'width'].map(field => (
                             <div key={field} className="flex flex-col gap-2">
                                <label className="text-[#5d4e37] font-semibold text-sm flex items-center gap-1.5">{field.charAt(0).toUpperCase() + field.slice(1)} ({unit === 'metric' ? 'mm' : 'in'})</label>
                                <input type="number" value={block[field as keyof Block]} onChange={e => handleCustomBlockChange(field as keyof Block, e.target.value)} placeholder={`Enter ${field}`} min="0" className="bg-white/40 backdrop-blur-md border border-white/60 rounded-xl py-3 px-4 text-base text-[#5d4e37] transition-all duration-300 outline-none focus:bg-white/50 focus:border-[#bc8f6b]/80 focus:ring-2 focus:ring-[#bc8f6b]/50 focus:-translate-y-0.5" />
                            </div>
                        ))}
                    </div>
                </div>
            )}
            
            {/* Mortar Joint */}
            <div className="mb-7">
                 <label className="text-[#5d4e37] font-semibold text-base mb-4 flex items-center gap-2">🔧 Mortar Joint Thickness</label>
                 <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                    {[10, 12, 15].map(thick => (
                         <div key={thick} onClick={() => { setMortarThickness(thick); setCustomMortar(false); }} className={`bg-white/30 backdrop-blur-lg border-2 rounded-xl p-4 text-center cursor-pointer transition-all duration-300 ${mortarThickness === thick && !customMortar ? 'border-[#8b7355]/70 shadow-md' : 'border-transparent hover:bg-white/40 hover:scale-105'}`}>
                            <div className="text-[#5d4e37] font-bold text-xl">{thick}mm</div>
                            <div className="text-[#8b7355] text-xs">{thick === 10 ? 'Standard' : thick === 12 ? 'Medium' : 'Large'}</div>
                        </div>
                    ))}
                     <div onClick={() => setCustomMortar(true)} className={`bg-white/30 backdrop-blur-lg border-2 rounded-xl p-4 text-center cursor-pointer transition-all duration-300 ${customMortar ? 'border-[#8b7355]/70 shadow-md' : 'border-transparent hover:bg-white/40 hover:scale-105'}`}>
                        <div className="text-[#5d4e37] font-bold text-xl">⚙️</div>
                        <div className="text-[#8b7355] text-xs">Custom</div>
                    </div>
                 </div>
                 {customMortar && <input type="number" onChange={e => setMortarThickness(parseInt(e.target.value) || 10)} placeholder="Enter thickness (mm)" min="0" className="mt-4 w-full md:w-1/4 bg-white/40 backdrop-blur-md border border-white/60 rounded-xl py-3 px-4 text-base text-[#5d4e37] transition-all duration-300 outline-none focus:bg-white/50 focus:border-[#bc8f6b]/80 focus:ring-2 focus:ring-[#bc8f6b]/50" />}
            </div>

            {/* Wastage Factor */}
            <div>
                 <label className="text-[#5d4e37] font-semibold text-base mb-2 flex items-center gap-2">📊 Wastage Factor</label>
                 <p className="text-[#8b7355] text-sm mb-4">Account for breakage, cutting, and material waste.</p>
                 <div className="text-center text-4xl font-bold text-[#5d4e37] mb-2">{wastage}%</div>
                 <input type="range" min="0" max="25" value={wastage} onChange={e => setWastage(parseInt(e.target.value))} className="w-full h-2 rounded-lg appearance-none cursor-pointer bg-gradient-to-r from-[#bc8f6b]/30 to-[#8b7355]/50" style={{ accentColor: '#8b7355' }} />
                 <div className="flex gap-2 mt-4 flex-wrap">
                    {[5, 10, 15].map(val => (
                         <button key={val} onClick={() => setWastage(val)} className="bg-[#bc8f6b]/20 backdrop-blur-sm border border-[#bc8f6b]/30 text-[#5d4e37] py-1.5 px-4 rounded-lg text-sm font-semibold cursor-pointer transition-all duration-200 hover:bg-[#bc8f6b]/35 hover:scale-105">
                            {val}% {val === 5 ? '(Standard)' : val === 10 ? '(High)' : '(Complex)'}
                         </button>
                    ))}
                 </div>
            </div>
        </div>
    );
};

export default BlockSpecifications;