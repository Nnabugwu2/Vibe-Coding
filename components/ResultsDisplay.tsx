
import React from 'react';
import { Results, Unit } from '../types';
import ResultCharts from './ResultCharts';

// Declare global vars from CDNs
declare var jspdf: any;
declare var html2canvas: any;


interface ResultsDisplayProps {
    results: Results;
    unit: Unit;
    wastage: number;
    onReset: () => void;
}

interface ResultCardProps {
    icon: string;
    label: string;
    value: string;
    sublabel?: React.ReactNode;
    primary?: boolean;
}

const ResultCard: React.FC<ResultCardProps> = ({ icon, label, value, sublabel, primary = false }) => {
    const [val, ...unitParts] = value.split(' ');
    const unitText = unitParts.join(' ');

    const primaryValueSize = 'text-[clamp(2.25rem,5vw,3rem)]'; // 36px -> 48px
    const secondaryValueSize = 'text-[clamp(1.75rem,4vw,2.25rem)]'; // 28px -> 36px
    const secondaryUnitSize = 'text-[clamp(1rem,3vw,1.125rem)]'; // 16px -> 18px

    return (
        <div className={`bg-white/30 backdrop-blur-lg rounded-2xl p-6 flex items-center gap-5 transition-all duration-300 hover:bg-white/40 hover:-translate-y-1 hover:shadow-xl ${primary ? 'bg-gradient-to-br from-[#bc8f6b]/30 to-[#8b7355]/30 border-2 border-[#8b7355]/50' : ''}`}>
            <div className="text-4xl md:text-5xl">{icon}</div>
            <div className="flex-1 overflow-hidden">
                <div className="text-[#8b7355] text-sm md:text-base font-semibold mb-1 truncate">{label}</div>
                 {primary ? (
                    <div className={`text-[#5d4e37] font-bold leading-none ${primaryValueSize}`}>{value}</div>
                ) : (
                    <div className="flex items-baseline">
                         <span className={`text-[#5d4e37] font-bold leading-none ${secondaryValueSize}`}>{val}</span>
                         {unitText && <span className={`text-[#8b7355] font-semibold ml-1.5 ${secondaryUnitSize}`}>{unitText}</span>}
                    </div>
                )}
                {sublabel && <div className="text-[#8b7355] text-xs mt-1">{sublabel}</div>}
            </div>
        </div>
    );
};


const BreakdownCard: React.FC<{ icon: string, name: string, children: React.ReactNode }> = ({ icon, name, children }) => (
    <div className="bg-white/25 backdrop-blur-md rounded-2xl border border-white/40 p-5 transition-all duration-300 hover:bg-white/30 hover:-translate-y-0.5">
        <div className="flex items-center gap-3 mb-4 pb-3 border-b-2 border-[#8b7355]/20">
            <span className="text-2xl">{icon}</span>
            <span className="text-[#5d4e37] text-lg font-semibold">{name}</span>
        </div>
        <div className="flex flex-col gap-3 text-sm">{children}</div>
    </div>
);

const BreakdownItem: React.FC<{ label: React.ReactNode, value: string, isTotal?: boolean }> = ({ label, value, isTotal = false }) => (
    <div className={`flex justify-between items-center text-[#6b5d4f] ${isTotal ? 'font-bold text-[#5d4e37] pt-2 border-t-2 border-[#8b7355]/30 mt-1' : ''}`}>
        <span>{label}</span>
        <span className="font-semibold text-[#5d4e37]">{value}</span>
    </div>
);


const ResultsDisplay: React.FC<ResultsDisplayProps> = ({ results, unit, wastage, onReset }) => {
    const areaUnit = unit === 'metric' ? 'm²' : 'ft²';
    const volumeUnit = unit === 'metric' ? 'm³' : 'ft³';

    const handleExportPDF = () => {
        const content = document.getElementById('pdf-content');
        if (content) {
            html2canvas(content, { 
                scale: 2,
                backgroundColor: null,
            }).then((canvas: any) => {
                const imgData = canvas.toDataURL('image/png');
                const { jsPDF } = jspdf; // Destructure the jsPDF constructor from the global jspdf object
                const pdf = new jsPDF('p', 'mm', 'a4'); // Instantiate correctly
                const pdfWidth = pdf.internal.pageSize.getWidth();
                const canvasWidth = canvas.width;
                const canvasHeight = canvas.height;
                const ratio = canvasWidth / canvasHeight;
                const imgWidth = pdfWidth - 20;
                const imgHeight = imgWidth / ratio;
                
                pdf.addImage(imgData, 'PNG', 10, 10, imgWidth, imgHeight);
                pdf.save('block-estimation-results.pdf');
            });
        }
    };

    return (
        <div>
            <div className="flex flex-wrap gap-4 justify-center mb-8">
                 <button onClick={handleExportPDF} className="bg-white/30 backdrop-blur-md border border-white/40 text-[#5d4e37] font-semibold py-3 px-6 rounded-xl flex items-center gap-2 transition-all duration-300 hover:bg-white/40 hover:-translate-y-0.5">
                    <span>📄</span> Export to PDF
                </button>
                 <button onClick={onReset} className="bg-white/30 backdrop-blur-md border border-white/40 text-[#5d4e37] font-semibold py-3 px-6 rounded-xl flex items-center gap-2 transition-all duration-300 hover:bg-white/40 hover:-translate-y-0.5">
                    <span>🔄</span> New Calculation
                </button>
            </div>

            <div id="pdf-content" className="p-4 bg-transparent">
                {/* Summary Cards */}
                <div className="mb-5">
                     <ResultCard
                        primary
                        icon="🧱"
                        label="Total Blocks Needed"
                        value={results.totalBlocks.toLocaleString()}
                        sublabel={<>(Including {results.wastageAmount.toLocaleString()} for wastage)</>}
                    />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-10">
                    <ResultCard icon="📐" label="Total Wall Area" value={`${results.totalArea.toFixed(2)} ${areaUnit}`} />
                    <ResultCard icon="⬜" label="Opening Deductions" value={`${results.openingsArea.toFixed(2)} ${areaUnit}`} />
                    <ResultCard icon="✅" label="Net Wall Area" value={`${results.netArea.toFixed(2)} ${areaUnit}`} />
                </div>
                
                <ResultCharts results={results} unit={unit} />

                {/* Detailed Breakdown */}
                <div className="mb-10">
                    <h3 className="text-2xl font-semibold text-[#5d4e37] mb-5 flex items-center gap-3">
                        <span className="text-2xl">🏗️</span> Detailed Material Breakdown
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                        <BreakdownCard icon="🧱" name="Blocks">
                            <BreakdownItem label="Blocks (no wastage)" value={results.blocksNoWastage.toLocaleString()} />
                            <BreakdownItem label={<>Wastage allowance ({wastage}%)</>} value={results.wastageBlocks.toLocaleString()} />
                            <BreakdownItem label="Total blocks to order" value={results.totalBlocksOrder.toLocaleString()} isTotal />
                        </BreakdownCard>

                        <BreakdownCard icon="🏺" name="Mortar">
                            <BreakdownItem label="Mortar volume" value={`${results.mortarVolume.toFixed(3)} ${volumeUnit}`} />
                            <BreakdownItem label="Cement required" value={`${results.cementBags} bags (50kg)`} />
                            <BreakdownItem label="Sand required" value={`${results.sandVolume.toFixed(3)} ${volumeUnit}`} />
                        </BreakdownCard>
                        
                        <BreakdownCard icon="📊" name="Block Details">
                            <BreakdownItem label="Block size (approx)" value={results.blockSize + (unit === 'metric' ? 'mm' : 'in')} />
                            <BreakdownItem label={<>Blocks per {areaUnit}</>} value={results.blocksPerArea.toFixed(1)} />
                            <BreakdownItem label="Mortar joint" value={`${results.mortarJoint}mm`} />
                        </BreakdownCard>
                    </div>
                </div>
                
                {/* Wall Summary */}
                <div>
                    <h3 className="text-2xl font-semibold text-[#5d4e37] mb-5 flex items-center gap-3">
                        <span className="text-2xl">📏</span> Wall Summary
                    </h3>
                    <div className="bg-white/20 backdrop-blur-sm rounded-xl p-5 border border-white/40">
                        {results.wallSummary.map((wall) => (
                             <div key={wall.name} className="flex justify-between py-3 border-b border-[#8b7355]/15 text-[#6b5d4f] last:border-b-0">
                                 <span><strong>{wall.name}:</strong> {wall.dimensions} {unit === 'metric' ? 'm' : 'ft'}</span>
                                 <strong>{wall.area.toFixed(2)} {areaUnit}</strong>
                             </div>
                        ))}
                    </div>
                </div>

                <div className="mt-10 text-center text-sm text-[#8b7355] p-4 bg-yellow-500/10 rounded-lg border border-yellow-500/20">
                    <p>⚠️ <strong>Note:</strong> These calculations are estimates. Always consult with a professional engineer for structural requirements and verify local building codes.</p>
                </div>
            </div>
        </div>
    );
};

export default ResultsDisplay;