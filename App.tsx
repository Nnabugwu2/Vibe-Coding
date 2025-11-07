
import React, { useState, useCallback } from 'react';
import { Unit, Wall, Opening, Block, Results, BlockType } from './types';
import { STANDARD_BLOCKS, STANDARD_SIZES } from './constants';
import Hero from './components/Hero';
import GlassCard from './components/GlassCard';
import SectionHeader from './components/SectionHeader';
import WallDimensions from './components/WallDimensions';
import Openings from './components/Openings';
import BlockSpecifications from './components/BlockSpecifications';
import ResultsDisplay from './components/ResultsDisplay';

const App: React.FC = () => {
    const [unit, setUnit] = useState<Unit>('metric');
    const [walls, setWalls] = useState<Wall[]>([{ id: 1, length: '', height: '', thickness: '' }]);
    const [doors, setDoors] = useState<Opening[]>([]);
    const [windows, setWindows] = useState<Opening[]>([]);
    const [otherOpenings, setOtherOpenings] = useState<Opening[]>([]);
    const [block, setBlock] = useState<Block>({
        type: 'standard',
        length: STANDARD_BLOCKS.metric[0].length,
        height: STANDARD_BLOCKS.metric[0].height,
        width: STANDARD_BLOCKS.metric[0].width,
    });
    const [mortarThickness, setMortarThickness] = useState<number>(10);
    const [wastage, setWastage] = useState<number>(5);
    const [results, setResults] = useState<Results | null>(null);

    const handleUnitChange = (newUnit: Unit) => {
        setUnit(newUnit);
        // Reset inputs when unit changes to avoid confusion
        setWalls([{ id: 1, length: '', height: '', thickness: '' }]);
        setDoors([]);
        setWindows([]);
        setOtherOpenings([]);
        // Update block to default for new unit
        const defaultBlock = STANDARD_BLOCKS[newUnit][0];
        setBlock(prev => ({
            ...prev,
            length: defaultBlock.length,
            height: defaultBlock.height,
            width: defaultBlock.width,
        }));
    };

    const handleCalculate = useCallback(() => {
        const validWalls = walls.filter(w => parseFloat(w.length) > 0 && parseFloat(w.height) > 0);
        if (validWalls.length === 0) {
            alert('Please enter at least one wall with valid dimensions.');
            return;
        }

        const allOpenings = [...doors, ...windows, ...otherOpenings];
        const validOpenings = allOpenings.filter(o => parseFloat(o.width) > 0 && parseFloat(o.height) > 0);

        let totalWallArea = validWalls.reduce((acc, wall) => acc + (parseFloat(wall.length) * parseFloat(wall.height)), 0);
        let totalOpeningsArea = validOpenings.reduce((acc, opening) => acc + (parseFloat(opening.width) * parseFloat(opening.height)), 0);

        const netWallArea = Math.max(0, totalWallArea - totalOpeningsArea);

        // Convert dimensions to meters or feet for calculation
        const isMetric = unit === 'metric';
        const unitMultiplier = isMetric ? 0.001 : 1 / 12; // mm to m OR in to ft
        
        const blockLength = block.length * unitMultiplier;
        const blockHeight = block.height * unitMultiplier;
        
        const mortarThicknessMeters = mortarThickness * 0.001; // Always in mm, convert to meters

        const effectiveMortar = isMetric ? mortarThicknessMeters : mortarThicknessMeters * 3.28084;

        const blockWithMortarLength = blockLength + effectiveMortar;
        const blockWithMortarHeight = blockHeight + effectiveMortar;
        
        if (blockWithMortarLength <= 0 || blockWithMortarHeight <= 0) {
            alert("Block dimensions including mortar must be greater than zero.");
            return;
        }

        const blockArea = blockWithMortarLength * blockWithMortarHeight;
        const blocksPerUnitArea = 1 / blockArea;
        
        const blocksNoWastage = Math.ceil(netWallArea * blocksPerUnitArea);
        const wastageBlocks = Math.ceil(blocksNoWastage * (wastage / 100));
        const totalBlocks = blocksNoWastage + wastageBlocks;

        const blockWidth = block.width * unitMultiplier;
        const totalWallVolume = validWalls.reduce((acc, wall) => {
            const wallThickness = parseFloat(wall.thickness) || blockWidth;
            return acc + (parseFloat(wall.length) * parseFloat(wall.height) * wallThickness);
        }, 0);
        
        const blocksVolume = blocksNoWastage * blockLength * blockHeight * blockWidth;
        const totalMortarVolume = Math.max(0, totalWallVolume - blocksVolume);

        const cementRatio = 1;
        const sandRatio = 6;
        const totalParts = cementRatio + sandRatio;
        const cementVolume = (totalMortarVolume / totalParts) * cementRatio;
        const sandVolume = (totalMortarVolume / totalParts) * sandRatio;
        
        const cementBagVolume = isMetric ? 0.035 : 1.25; // m³ or ft³
        const cementBags = Math.ceil(cementVolume / cementBagVolume);

        setResults({
            totalBlocks,
            wastageAmount: wastageBlocks,
            totalArea: totalWallArea,
            openingsArea: totalOpeningsArea,
            netArea: netWallArea,
            blocksNoWastage,
            wastageBlocks,
            totalBlocksOrder: totalBlocks,
            mortarVolume: totalMortarVolume,
            cementBags,
            sandVolume,
            blocksPerArea: blocksPerUnitArea,
            mortarJoint: mortarThickness,
            blockSize: `${block.length}x${block.height}x${block.width}`,
            wallSummary: validWalls.map((w, i) => ({
                name: `Wall ${i + 1}`,
                dimensions: `${parseFloat(w.length).toFixed(2)} x ${parseFloat(w.height).toFixed(2)}`,
                area: (parseFloat(w.length) * parseFloat(w.height)),
            }))
        });

        setTimeout(() => {
            document.getElementById('resultsSection')?.scrollIntoView({ behavior: 'smooth' });
        }, 100);

    }, [walls, doors, windows, otherOpenings, block, mortarThickness, wastage, unit]);

    const handleReset = () => {
        setResults(null);
        setWalls([{ id: 1, length: '', height: '', thickness: '' }]);
        setDoors([]);
        setWindows([]);
        setOtherOpenings([]);
        const defaultBlock = STANDARD_BLOCKS[unit][0];
        setBlock({
            type: 'standard',
            length: defaultBlock.length,
            height: defaultBlock.height,
            width: defaultBlock.width,
        });
        setMortarThickness(10);
        setWastage(5);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <div className="container mx-auto p-5 max-w-7xl relative z-10">
            <Hero />
            
            <GlassCard>
                <SectionHeader icon="📐" title="Wall Dimensions" subtitle="Enter the dimensions for each wall section" />
                <WallDimensions
                    walls={walls}
                    setWalls={setWalls}
                    unit={unit}
                    onUnitChange={handleUnitChange}
                />
            </GlassCard>

            <GlassCard>
                <SectionHeader icon="🚪" title="Openings & Deductions" subtitle="Add doors, windows, and other openings to deduct from total area" />
                <Openings
                    unit={unit}
                    doors={doors}
                    setDoors={setDoors}
                    windows={windows}
                    setWindows={setWindows}
                    otherOpenings={otherOpenings}
                    setOtherOpenings={setOtherOpenings}
                    standardSizes={STANDARD_SIZES}
                />
            </GlassCard>

            <GlassCard>
                <SectionHeader icon="🧱" title="Block Specifications" subtitle="Select your block type and dimensions" />
                <BlockSpecifications
                    unit={unit}
                    block={block}
                    setBlock={setBlock}
                    mortarThickness={mortarThickness}
                    setMortarThickness={setMortarThickness}
                    wastage={wastage}
                    setWastage={setWastage}
                    standardBlocks={STANDARD_BLOCKS}
                />
            </GlassCard>

            <div className="flex justify-center my-10">
                <button
                    onClick={handleCalculate}
                    className="bg-gradient-to-br from-[#8b7355]/40 to-[#5d4e37]/40 backdrop-blur-lg border-2 border-[#8b7355]/60 text-[#5d4e37] py-4 px-12 rounded-2xl cursor-pointer font-bold text-xl transition-all duration-300 flex items-center gap-3 shadow-lg hover:from-[#8b7355]/50 hover:to-[#5d4e37]/50 hover:-translate-y-1 hover:shadow-2xl active:translate-y-0"
                >
                    <span className="text-2xl">🧮</span>
                    Calculate Materials
                </button>
            </div>
            
            {results && (
                 <div id="resultsSection" className="animate-fade-in-up">
                    <GlassCard>
                         <SectionHeader icon="📋" title="Calculation Results" subtitle="Your complete material breakdown" />
                         <ResultsDisplay results={results} unit={unit} wastage={wastage} onReset={handleReset} />
                    </GlassCard>
                 </div>
            )}
        </div>
    );
};

export default App;